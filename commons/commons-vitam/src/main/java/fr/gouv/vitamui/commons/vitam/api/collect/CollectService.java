/*
 *
 *  * Copyright French Prime minister Office/SGMAP/DINSIC/Vitam Program (2015-2022)
 *  *
 *  * contact.vitam@culture.gouv.fr
 *  *
 *  * This software is a computer program whose purpose is to implement a digital archiving back-office system managing
 *  * high volumetry securely and efficiently.
 *  *
 *  * This software is governed by the CeCILL 2.1 license under French law and abiding by the rules of distribution of free
 *  * software. You can use, modify and/ or redistribute the software under the terms of the CeCILL 2.1 license as
 *  * circulated by CEA, CNRS and INRIA at the following URL "https://cecill.info".
 *  *
 *  * As a counterpart to the access to the source code and rights to copy, modify and redistribute granted by the license,
 *  * users are provided only with a limited warranty and the software's author, the holder of the economic rights, and the
 *  * successive licensors have only limited liability.
 *  *
 *  * In this respect, the user's attention is drawn to the risks associated with loading, using, modifying and/or
 *  * developing or reproducing the software by the user in light of its specific status of free software, that may mean
 *  * that it is complicated to manipulate, and that also therefore means that it is reserved for developers and
 *  * experienced professionals having in-depth computer knowledge. Users are therefore encouraged to load and test the
 *  * software's suitability as regards their requirements in conditions enabling the security of their systems and/or data
 *  * to be ensured and, more generally, to use and operate it in the same conditions as regards security.
 *  *
 *  * The fact that you are presently reading this means that you have had knowledge of the CeCILL 2.1 license and that you
 *  * accept its terms.
 *
 */

package fr.gouv.vitamui.commons.vitam.api.collect;

import com.fasterxml.jackson.databind.JsonNode;
import fr.gouv.vitam.common.GlobalDataRest;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.error.VitamError;
import fr.gouv.vitam.common.exception.InvalidParseOperationException;
import fr.gouv.vitam.common.json.JsonHandler;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitam.common.model.RequestResponseOK;
import fr.gouv.vitamui.commons.api.dsl.VitamQueryHelper;
import fr.gouv.vitamui.commons.api.exception.InsufficientStorageException;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import fr.gouv.vitamui.commons.api.exception.UnexpectedSettingsException;
import fr.gouv.vitamui.commons.api.exception.VitamUIException;
import fr.gouv.vitamui.commons.api.utils.NonSortableFields;
import fr.gouv.vitamui.commons.vitam.api.util.VitamCallContexts;
import fr.gouv.vitamui.commons.vitam.api.util.VitamFile;
import fr.gouv.vitamui.commons.vitam.api.util.VitamRestUtils;
import fr.gouv.vitamui.commons.vitam.collect.client.VitamCollectClientFactory;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.MetadataApi;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.ProjectsApi;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.TransactionsApi;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.CriteriaProjectDto;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.CriteriaTransactionDto;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.DeletionRequestBody;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.ProjectDto;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.RequestResponseOKUploadSipResult;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.TransactionDto;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestClient.ResponseSpec;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;

import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.function.Supplier;

/**
 * Calls to the Vitam collect external API, with the client generated from its OpenAPI specification.
 * <p>
 * The responses that carry data are returned as {@link RequestResponse} of {@link JsonNode}, built from the JSON body
 * returned by Vitam. A Vitam error is thrown as the {@link VitamUIException} of its HTTP status (see
 * {@link VitamRestUtils#toVitamUIException(RestClientResponseException)}), e.g. a
 * {@link fr.gouv.vitamui.commons.api.exception.NotFoundException} for a 404, and an
 * {@link InsufficientStorageException} when the collect working storage is full (507). Files are sent and returned
 * as streams, never loaded in memory.
 */
public class CollectService {

    private static final Logger LOGGER = LoggerFactory.getLogger(CollectService.class);

    public static final String TRANSACTION_ID = "transactionId : {}";
    public static final String PROJECT_ID = "projectId : {}";

    /** Encoding of the file names of the ZIP archives uploaded to a transaction. */
    private static final String ZIP_FILE_NAMES_ENCODING = StandardCharsets.UTF_8.name();

    private static final String ERRORS_DETAILS = "errorsDetails";

    private final VitamCollectClientFactory collectClientFactory;

    public CollectService(final VitamCollectClientFactory collectClientFactory) {
        this.collectClientFactory = collectClientFactory;
    }

    /**
     * Search the units of a transaction, after removing the sorts that Vitam cannot apply.
     *
     * @throws UnexpectedSettingsException if the query tracks the total hits while the Vitam platform forbids it
     */
    public RequestResponse<JsonNode> searchUnitsByTransactionId(
        final String transactionId,
        JsonNode searchQuery,
        final VitamContext vitamContext
    ) {
        LOGGER.debug(TRANSACTION_ID, transactionId);
        VitamQueryHelper.stripNonSortableOrderBy(NonSortableFields.UNIT_COLLECTION, searchQuery);
        try {
            return toRequestResponse(
                transactionsApi(vitamContext).searchUnitsWithResponseSpec(transactionId, searchQuery)
            );
        } catch (final RestClientResponseException e) {
            if (VitamRestUtils.hasDescriptionContainingTotalTrackHitsError(e.getResponseBodyAsString())) {
                throw new UnexpectedSettingsException("Vitam forbidden settings error: \"");
            }
            throw toVitamUIException(e);
        }
    }

    public RequestResponse<JsonNode> searchUnitsByTransaction(
        final String transactionId,
        JsonNode searchQuery,
        final VitamContext vitamContext
    ) {
        LOGGER.debug(TRANSACTION_ID, transactionId);
        return call(
            () ->
                toRequestResponse(transactionsApi(vitamContext).searchUnitsWithResponseSpec(transactionId, searchQuery))
        );
    }

    public RequestResponse<JsonNode> initProject(final VitamContext vitamContext, final ProjectDto projectDto) {
        LOGGER.debug(PROJECT_ID, projectDto.getHashId());
        return call(() -> toRequestResponse(projectsApi(vitamContext).createProjectWithResponseSpec(projectDto)));
    }

    public RequestResponse<JsonNode> initTransaction(
        final VitamContext vitamContext,
        final TransactionDto transactionDto,
        String projectId
    ) {
        LOGGER.debug(TRANSACTION_ID, transactionDto.getHashId());
        return call(
            () ->
                toRequestResponse(
                    projectsApi(vitamContext).createTransactionWithResponseSpec(projectId, transactionDto)
                )
        );
    }

    /** Replaces the project designated by its identifier ({@code #id}). */
    public RequestResponse<JsonNode> updateProject(final VitamContext vitamContext, final ProjectDto projectDto) {
        LOGGER.debug(PROJECT_ID, projectDto.getHashId());
        return call(
            () ->
                toRequestResponse(
                    projectsApi(vitamContext).updateProjectWithResponseSpec(projectDto.getHashId(), projectDto)
                )
        );
    }

    /** Replaces the transaction designated by its identifier ({@code #id}). */
    public RequestResponse<JsonNode> updateTransaction(
        final VitamContext vitamContext,
        final TransactionDto transactionDto
    ) {
        LOGGER.debug(TRANSACTION_ID, transactionDto.getHashId());
        return call(
            () ->
                toRequestResponse(
                    transactionsApi(vitamContext).updateTransactionWithResponseSpec(
                        transactionDto.getHashId(),
                        transactionDto
                    )
                )
        );
    }

    public RequestResponse<JsonNode> getProjects(final VitamContext vitamContext) {
        return call(() -> toRequestResponse(projectsApi(vitamContext).getProjectsWithResponseSpec()));
    }

    public RequestResponse<JsonNode> getTransactionsByProject(final String projectId, final VitamContext vitamContext) {
        LOGGER.debug(PROJECT_ID, projectId);
        return call(
            () -> toRequestResponse(projectsApi(vitamContext).getProjectTransactionsWithResponseSpec(projectId))
        );
    }

    public RequestResponse<JsonNode> searchProject(
        final VitamContext vitamContext,
        CriteriaProjectDto criteriaProjectDto
    ) {
        return call(
            () -> toRequestResponse(projectsApi(vitamContext).searchProjectsWithResponseSpec(criteriaProjectDto))
        );
    }

    /**
     * Search transactions, for every project of the tenant, according to criteria
     */
    public RequestResponse<JsonNode> searchTransactions(
        final VitamContext vitamContext,
        CriteriaTransactionDto criteriaTransactionDto
    ) {
        return call(
            () ->
                toRequestResponse(
                    transactionsApi(vitamContext).searchTransactionsWithResponseSpec(criteriaTransactionDto)
                )
        );
    }

    /**
     * Upload, as a stream, a ZIP archive to a transaction.
     *
     * @return a response with the http code 200 when the archive is uploaded; when Vitam refuses the archive with the
     * details of its errors, the {@link VitamError} returned by Vitam, with these details, to be shown to the user
     */
    public RequestResponse<JsonNode> uploadProjectZip(
        final VitamContext vitamContext,
        final String transactionId,
        final String attachmentId,
        final InputStream inputStream
    ) {
        LOGGER.debug("upload zip by transaction id : {}", transactionId);
        try {
            transactionsApi(vitamContext).uploadArchiveToTransaction(
                transactionId,
                new InputStreamResource(inputStream),
                ZIP_FILE_NAMES_ENCODING,
                attachmentId
            );
            return new RequestResponseOK<JsonNode>().setHttpCode(HttpStatus.OK.value());
        } catch (final RestClientResponseException e) {
            return refusalWithDetails(e);
        } catch (final RestClientException e) {
            throw toInternalServerException(e);
        }
    }

    /**
     * Upload, as a stream, a SIP to a transaction.
     *
     * @return the response of Vitam, with the identifier of the upload request
     */
    public RequestResponseOKUploadSipResult uploadSipToTransaction(
        final VitamContext vitamContext,
        final String transactionId,
        final String attachmentId,
        final InputStream inputStream
    ) {
        LOGGER.debug("upload SIP by transaction id : {}", transactionId);
        return call(
            () ->
                transactionsApi(vitamContext).uploadSip(
                    transactionId,
                    new InputStreamResource(inputStream),
                    attachmentId
                )
        );
    }

    public RequestResponse<JsonNode> getProjectById(final VitamContext vitamContext, final String projectId) {
        LOGGER.debug("get project by id : {}", projectId);
        return call(() -> toRequestResponse(projectsApi(vitamContext).getProjectByIdWithResponseSpec(projectId)));
    }

    public RequestResponse<JsonNode> getLastTransactionForProjectId(
        final VitamContext vitamContext,
        final String projectId
    ) {
        LOGGER.debug("get last transaction by project id : {}", projectId);
        return call(
            () -> toRequestResponse(projectsApi(vitamContext).getProjectTransactionsWithResponseSpec(projectId))
        );
    }

    /**
     * Get an object group by its id
     *
     * @param vitamContext security context
     * @param objectId object group id
     * @return RequestResponse<JsonNode>
     */
    public RequestResponse<JsonNode> getObjectById(final VitamContext vitamContext, final String objectId) {
        LOGGER.debug("objectId : {}", objectId);
        return call(() -> toRequestResponse(metadataApi(vitamContext).getObjectGroupByIdWithResponseSpec(objectId)));
    }

    /**
     * Download, as a stream, the binary of the object of a unit, by usage and version
     *
     * @param unitId unit id
     * @param usage usage
     * @param version version
     * @param vitamContext security context
     * @return the binary of the object, streamed from Vitam: to close once read
     */
    public VitamFile getObjectStreamByUnitId(
        final String unitId,
        final String usage,
        final int version,
        final VitamContext vitamContext
    ) {
        return call(
            () ->
                VitamFile.of(
                    metadataApi(vitamContext)
                        .downloadBinaryWithResponseSpec(unitId, usage, version)
                        .toEntity(InputStream.class)
                )
        );
    }

    public void deleteProjectById(final VitamContext vitamContext, final String projectId) {
        LOGGER.debug(PROJECT_ID, projectId);
        run(() -> projectsApi(vitamContext).deleteProjectById(projectId));
    }

    /**
     * Close a transaction: Vitam then validates it and generates its SIP.
     *
     * @param validationMode validation mode; {@code null} for the default mode of Vitam (VALIDATE)
     */
    public void validateTransaction(
        final VitamContext vitamContext,
        final String idTransaction,
        final TransactionValidationMode validationMode
    ) {
        LOGGER.debug(TRANSACTION_ID, idTransaction);
        run(
            () ->
                transactionsApi(vitamContext).closeTransaction(
                    idTransaction,
                    validationMode == null ? null : validationMode.name()
                )
        );
    }

    public void sendTransaction(final VitamContext vitamContext, final String idTransaction) {
        LOGGER.debug(TRANSACTION_ID, idTransaction);
        run(() -> transactionsApi(vitamContext).sendTransaction(idTransaction));
    }

    public void reopenTransaction(final VitamContext vitamContext, final String idTransaction) {
        LOGGER.debug(TRANSACTION_ID, idTransaction);
        run(() -> transactionsApi(vitamContext).reopenTransaction(idTransaction));
    }

    public void abortTransaction(final VitamContext vitamContext, final String idTransaction) {
        LOGGER.debug(TRANSACTION_ID, idTransaction);
        run(() -> transactionsApi(vitamContext).abortTransaction(idTransaction));
    }

    public RequestResponse<JsonNode> getTransactionById(VitamContext vitamContext, String transactionId) {
        LOGGER.debug(TRANSACTION_ID, transactionId);
        return call(
            () -> toRequestResponse(transactionsApi(vitamContext).getTransactionByIdWithResponseSpec(transactionId))
        );
    }

    public RequestResponse<JsonNode> findUnitById(String unitId, VitamContext vitamContext) {
        LOGGER.debug("Unit ID : {}", unitId);
        return call(() -> toRequestResponse(metadataApi(vitamContext).getUnitByIdWithResponseSpec(unitId)));
    }

    /**
     * Update the units of a transaction with a CSV file, sent as a stream.
     *
     * @param vitamContext The vitam context
     * @param transactionId The transaction identifier
     * @param csvFile The csv File to update units
     * @return the response of Vitam; when Vitam refuses the file with the details of its errors, the
     * {@link VitamError} returned by Vitam (http code 400), with these details, to be shown to the user
     */
    public RequestResponse<JsonNode> updateCollectArchiveUnitsWithCsv(
        VitamContext vitamContext,
        String transactionId,
        InputStream csvFile
    ) {
        LOGGER.debug(TRANSACTION_ID, transactionId);
        try {
            return toRequestResponse(
                transactionsApi(vitamContext).updateUnitsWithCsvMetadataWithResponseSpec(
                    transactionId,
                    new InputStreamResource(csvFile)
                )
            );
        } catch (final RestClientResponseException e) {
            return refusalWithDetails(e);
        } catch (final RestClientException e) {
            throw toInternalServerException(e);
        }
    }

    /**
     * Apply a batch of update queries to the units of a transaction.
     *
     * @return the response of Vitam, with the identifier of the operation in its {@code X-Request-Id} header
     */
    public RequestResponse<JsonNode> bulkUpdateUnits(
        final VitamContext vitamContext,
        final String transactionId,
        final JsonNode updateQueries
    ) {
        LOGGER.debug(TRANSACTION_ID, transactionId);
        return call(
            () ->
                toRequestResponse(
                    transactionsApi(vitamContext).bulkUpdateUnitsWithResponseSpec(transactionId, updateQueries)
                )
        );
    }

    public JsonNode selectUnitWithInheritedRules(
        final JsonNode dslQuery,
        String transactionId,
        final VitamContext vitamContext
    ) {
        VitamQueryHelper.stripNonSortableOrderBy(NonSortableFields.UNIT_COLLECTION, dslQuery);
        return call(
            () ->
                transactionsApi(vitamContext)
                    .searchUnitsWithInheritedRulesWithResponseSpec(transactionId, dslQuery)
                    .body(JsonNode.class)
        );
    }

    /**
     * Download the SIP of a transaction (ZIP file)
     *
     * @param vitamContext security context
     * @param transactionId transaction id
     * @return the SIP, streamed from Vitam: to close once read
     */
    public VitamFile downloadSipTransaction(final VitamContext vitamContext, final String transactionId) {
        LOGGER.debug(TRANSACTION_ID, transactionId);
        return call(
            () ->
                VitamFile.of(
                    transactionsApi(vitamContext).downloadSipWithResponseSpec(transactionId).toEntity(InputStream.class)
                )
        );
    }

    public RequestResponse<JsonNode> startDeletionAction(
        VitamContext vitamContext,
        String transactionId,
        DeletionRequestBody deletionRequestBody
    ) {
        return call(
            () ->
                toRequestResponse(
                    transactionsApi(vitamContext).deleteUnitsWithResponseSpec(transactionId, deletionRequestBody)
                )
        );
    }

    public RequestResponse<JsonNode> reclassification(
        final VitamContext vitamContext,
        final String transactionId,
        final JsonNode dslQuery
    ) {
        return call(
            () ->
                toRequestResponse(
                    transactionsApi(vitamContext).reclassifyUnitsWithResponseSpec(transactionId, dslQuery)
                )
        );
    }

    private ProjectsApi projectsApi(final VitamContext vitamContext) {
        return collectClientFactory.projectsApi(VitamCallContexts.of(vitamContext));
    }

    private TransactionsApi transactionsApi(final VitamContext vitamContext) {
        return collectClientFactory.transactionsApi(VitamCallContexts.of(vitamContext));
    }

    private MetadataApi metadataApi(final VitamContext vitamContext) {
        return collectClientFactory.metadataApi(VitamCallContexts.of(vitamContext));
    }

    /** The JSON body returned by Vitam, with the http code and the request id of the response. */
    private static RequestResponse<JsonNode> toRequestResponse(final ResponseSpec responseSpec) {
        final ResponseEntity<JsonNode> response = responseSpec.toEntity(JsonNode.class);
        final RequestResponseOK<JsonNode> requestResponse;
        try {
            requestResponse = response.getBody() == null
                ? new RequestResponseOK<>()
                : RequestResponseOK.getFromJsonNode(response.getBody());
        } catch (final InvalidParseOperationException e) {
            throw new InternalServerException("Unable to parse the response of Vitam collect", e);
        }
        requestResponse.setHttpCode(response.getStatusCode().value());
        final String requestId = response.getHeaders().getFirst(GlobalDataRest.X_REQUEST_ID);
        if (requestId != null) {
            requestResponse.addHeader(GlobalDataRest.X_REQUEST_ID, requestId);
        }
        return requestResponse;
    }

    /**
     * The refusal (400) returned by Vitam with the details of its errors, to be shown to the user.
     *
     * @throws VitamUIException the exception of the status of any other error of Vitam
     */
    private static RequestResponse<JsonNode> refusalWithDetails(final RestClientResponseException exception) {
        if (exception.getStatusCode().value() == HttpStatus.BAD_REQUEST.value()) {
            final VitamError<JsonNode> refusal = toVitamErrorWithDetails(exception.getResponseBodyAsString());
            if (refusal != null) {
                return refusal;
            }
        }
        throw toVitamUIException(exception);
    }

    /** The error returned by Vitam, if it holds the details of the errors (e.g. of the files of an archive). */
    private static VitamError<JsonNode> toVitamErrorWithDetails(final String body) {
        try {
            final JsonNode error = JsonHandler.getFromString(body);
            final JsonNode errorsDetails = error.get(ERRORS_DETAILS);
            if (errorsDetails == null || !errorsDetails.isArray() || errorsDetails.isEmpty()) {
                return null;
            }
            return VitamError.getFromJsonNode(error);
        } catch (final InvalidParseOperationException e) {
            LOGGER.debug("Vitam collect error is not a VitamError", e);
            return null;
        }
    }

    private static <T> T call(final Supplier<T> call) {
        try {
            return call.get();
        } catch (final RestClientResponseException e) {
            throw toVitamUIException(e);
        } catch (final RestClientException e) {
            throw toInternalServerException(e);
        }
    }

    private static void run(final Runnable call) {
        call(() -> {
            call.run();
            return null;
        });
    }

    private static VitamUIException toVitamUIException(final RestClientResponseException exception) {
        final VitamUIException vitamUIException = VitamRestUtils.toVitamUIException(exception);
        if (exception.getStatusCode().value() == HttpStatus.INSUFFICIENT_STORAGE.value()) {
            return new InsufficientStorageException(vitamUIException.getMessage(), exception);
        }
        return vitamUIException;
    }

    private static InternalServerException toInternalServerException(final RestClientException exception) {
        LOGGER.error("Vitam collect call failed", exception);
        return new InternalServerException("Vitam collect call failed: " + exception.getMessage(), exception);
    }
}
