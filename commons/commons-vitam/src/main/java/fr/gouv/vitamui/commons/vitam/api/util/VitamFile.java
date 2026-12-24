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

import jakarta.ws.rs.core.Response;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;

import java.io.Closeable;
import java.io.IOException;
import java.io.InputStream;

/**
 * A file streamed from Vitam: its content, to be closed once copied, with its Content-Type and Content-Disposition.
 * <p>
 * Independent of the client that fetched it: Vitam Java clients (JAX-RS {@link Response}) or clients generated from
 * the Vitam OpenAPI specifications ({@link ResponseEntity}).
 */
public final class VitamFile implements Closeable {

    private final InputStream content;
    private final String contentType;
    private final String contentDisposition;
    private final Closeable resource;

    private VitamFile(
        final InputStream content,
        final String contentType,
        final String contentDisposition,
        final Closeable resource
    ) {
        this.content = content;
        this.contentType = contentType;
        this.contentDisposition = contentDisposition;
        this.resource = resource;
    }

    /** File returned by a client generated from a Vitam OpenAPI specification. */
    public static VitamFile of(final ResponseEntity<InputStream> response) {
        final HttpHeaders headers = response.getHeaders();
        return new VitamFile(
            response.getBody(),
            headers.getFirst(HttpHeaders.CONTENT_TYPE),
            headers.getFirst(HttpHeaders.CONTENT_DISPOSITION),
            null
        );
    }

    /**
     * File returned by a Vitam Java client; {@code null} if there is no response. The response is closed if its entity
     * cannot be read, as no file then holds it.
     */
    public static VitamFile of(final Response response) {
        if (response == null) {
            return null;
        }
        try {
            return new VitamFile(
                response.readEntity(InputStream.class),
                response.getHeaderString(HttpHeaders.CONTENT_TYPE),
                response.getHeaderString(HttpHeaders.CONTENT_DISPOSITION),
                response::close
            );
        } catch (final RuntimeException readError) {
            try {
                response.close();
            } catch (final RuntimeException closeError) {
                readError.addSuppressed(closeError);
            }
            throw readError;
        }
    }

    public VitamFile withContentDisposition(final String newContentDisposition) {
        return new VitamFile(content, contentType, newContentDisposition, resource);
    }

    public InputStream getContent() {
        return content;
    }

    public String getContentType() {
        return contentType;
    }

    public String getContentDisposition() {
        return contentDisposition;
    }

    @Override
    public void close() throws IOException {
        try (resource) {
            if (content != null) {
                content.close();
            }
        }
    }
}
