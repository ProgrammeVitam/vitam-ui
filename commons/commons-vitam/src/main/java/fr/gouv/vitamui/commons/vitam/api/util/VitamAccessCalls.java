/**
 * Copyright French Prime minister Office/SGMAP/DINSIC/Vitam Program (2019-2020)
 * and the signatories of the "VITAM - Accord du Contributeur" agreement.
 *
 * contact@programmevitam.fr
 *
 * This software is a computer program whose purpose is to implement
 * implement a digital archiving front-office system for the secure and
 * efficient high volumetry VITAM solution.
 *
 * This software is governed by the CeCILL-C license under French law and
 * abiding by the rules of distribution of free software.  You can  use,
 * modify and/ or redistribute the software under the terms of the CeCILL-C
 * license as circulated by CEA, CNRS and INRIA at the following URL
 * "http://www.cecill.info".
 *
 * As a counterpart to the access to the source code and  rights to copy,
 * modify and redistribute granted by the license, users are provided only
 * with a limited warranty  and the software's author,  the holder of the
 * economic rights,  and the successive licensors  have only  limited
 * liability.
 *
 * In this respect, the user's attention is drawn to the risks associated
 * with loading,  using,  modifying and/or developing or reproducing the
 * software by the user in light of its specific status of free software,
 * that may mean  that it is complicated to manipulate,  and  that  also
 * therefore means  that it is reserved for developers  and  experienced
 * professionals having in-depth computer knowledge. Users are therefore
 * encouraged to load and test the software's suitability as regards their
 * requirements in conditions enabling the security of their systems and/or
 * data to be ensured and,  more generally, to use and operate it in the
 * same conditions as regards security.
 *
 * The fact that you are presently reading this means that you have had
 * knowledge of the CeCILL-C license and that you accept its terms.
 */
package fr.gouv.vitamui.commons.vitam.api.util;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.exc.InvalidFormatException;
import fr.gouv.vitam.common.GlobalDataRest;
import fr.gouv.vitam.common.error.VitamError;
import fr.gouv.vitam.common.exception.InvalidParseOperationException;
import fr.gouv.vitam.common.json.JsonHandler;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitam.common.model.RequestResponseOK;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestClient.ResponseSpec;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;

import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.util.function.Supplier;

/**
 * Helpers shared by the services calling Vitam with the client generated from the access external OpenAPI
 * specification: the response is returned as a {@link RequestResponse} parsed from the JSON body of Vitam, a Vitam error
 * is thrown as the {@link fr.gouv.vitamui.commons.api.exception.VitamUIException} of its HTTP status, a failure to reach
 * Vitam as an {@link InternalServerException}.
 */
public final class VitamAccessCalls {

    private static final Logger LOGGER = LoggerFactory.getLogger(VitamAccessCalls.class);

    /** Strict: a field of a Vitam request unknown to the specification is an error, not silently dropped. */
    private static final ObjectMapper REQUEST_MAPPER = new ObjectMapper()
        .setSerializationInclusion(JsonInclude.Include.NON_NULL);

    private VitamAccessCalls() {}

    /**
     * Converts a request model of the Vitam Java clients to the one generated from the specification, through its JSON
     * form, serialized as the Vitam clients do (the same names on both sides).
     */
    public static <T> T convertRequest(final String subject, final Object request, final Class<T> requestType) {
        try {
            return REQUEST_MAPPER.convertValue(request, requestType);
        } catch (final IllegalArgumentException e) {
            throw new InternalServerException("Unable to build the request of the Vitam " + subject + " call", e);
        }
    }

    /**
     * Reads the response, parsing the results as {@code resultType}; the HTTP status and the request id of Vitam are kept.
     *
     * @param subject what is called, for the error messages (e.g. "logbook")
     */
    public static <T> RequestResponse<T> toRequestResponse(
        final String subject,
        final ResponseSpec responseSpec,
        final Class<T> resultType
    ) {
        final ResponseEntity<JsonNode> response = responseSpec.toEntity(JsonNode.class);
        if (!response.getStatusCode().is2xxSuccessful()) {
            // e.g. a redirection of a persistent identifier: not an answer to hand over to the callers
            throw VitamRestUtils.toVitamUIException(
                new RestClientResponseException(
                    "Unexpected status " + response.getStatusCode().value(),
                    response.getStatusCode(),
                    "",
                    response.getHeaders(),
                    null,
                    null
                )
            );
        }
        final RequestResponseOK<T> requestResponse;
        try {
            requestResponse = response.getBody() == null
                ? new RequestResponseOK<>()
                : RequestResponseOK.getFromJsonNode(response.getBody(), resultType);
        } catch (final InvalidParseOperationException e) {
            throw new InternalServerException("Unable to parse the response of the Vitam " + subject, e);
        }
        requestResponse.setHttpCode(response.getStatusCode().value());
        final String requestId = response.getHeaders().getFirst(GlobalDataRest.X_REQUEST_ID);
        if (requestId != null) {
            requestResponse.addHeader(GlobalDataRest.X_REQUEST_ID, requestId);
        }
        return requestResponse;
    }

    /**
     * Reads a binary response as a file streamed from Vitam: the content is not loaded in memory, and the HTTP response
     * is released when the file is closed. A failure status is thrown as a {@link RestClientResponseException} (the
     * body of a VitamError being read and the response released by the client), as {@link #call} then converts it.
     */
    public static VitamFile toFile(final ResponseSpec responseSpec) {
        final ResponseEntity<InputStreamResource> response = responseSpec.toEntity(InputStreamResource.class);
        final InputStream content;
        try {
            content = response.getBody() == null ? InputStream.nullInputStream() : response.getBody().getInputStream();
        } catch (final IOException e) {
            throw new UncheckedIOException(e);
        }
        if (!response.getStatusCode().is2xxSuccessful()) {
            closeQuietly(content);
            throw VitamRestUtils.toVitamUIException(
                new RestClientResponseException(
                    "Unexpected status " + response.getStatusCode().value(),
                    response.getStatusCode(),
                    "",
                    response.getHeaders(),
                    null,
                    null
                )
            );
        }
        return VitamFile.of(
            ResponseEntity.status(response.getStatusCode()).headers(response.getHeaders()).body(content)
        );
    }

    private static void closeQuietly(final InputStream content) {
        if (content != null) {
            try {
                content.close();
            } catch (final IOException e) {
                LOGGER.debug("Unable to close the response of Vitam", e);
            }
        }
    }

    /** Runs a call, converting the errors as described on the class. */
    public static <T> T call(final String subject, final Supplier<T> call) {
        try {
            return call.get();
        } catch (final RestClientResponseException e) {
            throw VitamRestUtils.toVitamUIException(e);
        } catch (final RestClientException e) {
            throw toInternalServerException(subject, e);
        }
    }

    public static InternalServerException toInternalServerException(
        final String subject,
        final RestClientException exception
    ) {
        LOGGER.error("Vitam {} call failed", subject, exception);
        return new InternalServerException("Vitam " + subject + " call failed: " + exception.getMessage(), exception);
    }

    /**
     * The VitamError returned by Vitam, as the Vitam Java client returned it to the callers that do not check the
     * status of the response; an empty one holding the status when the body is not a VitamError.
     */
    public static RequestResponse<JsonNode> toVitamError(final RestClientResponseException exception) {
        final int status = exception.getStatusCode().value();
        VitamError<JsonNode> error = null;
        final String body = exception.getResponseBodyAsString();
        if (body != null && body.contains("httpCode")) {
            try {
                error = JsonHandler.getFromStringAsTypeReference(
                    body,
                    new com.fasterxml.jackson.core.type.TypeReference<VitamError<JsonNode>>() {}
                );
            } catch (final InvalidParseOperationException | InvalidFormatException e) {
                LOGGER.warn("The response of Vitam is not a VitamError", e);
            }
        }
        if (error == null) {
            error = new VitamError<JsonNode>("").setHttpCode(status);
        }
        final String requestId = exception.getResponseHeaders() == null
            ? null
            : exception.getResponseHeaders().getFirst(GlobalDataRest.X_REQUEST_ID);
        if (requestId != null) {
            error.addHeader(GlobalDataRest.X_REQUEST_ID, requestId);
        }
        return error;
    }
}
