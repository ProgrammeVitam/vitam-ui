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

package fr.gouv.vitamui.commons.vitam.api.access;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import fr.gouv.vitam.access.external.client.AccessExternalClient;
import fr.gouv.vitam.access.external.client.AdminExternalClient;
import fr.gouv.vitam.access.external.common.exception.AccessExternalClientServerException;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.database.builder.query.BooleanQuery;
import fr.gouv.vitam.common.database.builder.query.CompareQuery;
import fr.gouv.vitam.common.database.builder.query.QueryHelper;
import fr.gouv.vitam.common.database.builder.request.exception.InvalidCreateOperationException;
import fr.gouv.vitam.common.database.builder.request.single.Select;
import fr.gouv.vitam.common.exception.AccessUnauthorizedException;
import fr.gouv.vitam.common.exception.InvalidParseOperationException;
import fr.gouv.vitam.common.exception.VitamClientException;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitam.common.model.logbook.LogbookLifecycle;
import fr.gouv.vitam.common.model.logbook.LogbookOperation;
import fr.gouv.vitam.common.model.traceability.chainaudit.TraceabilityChainAuditRequest;
import fr.gouv.vitamui.commons.api.exception.ApplicationServerException;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import fr.gouv.vitamui.commons.rest.enums.ContentDispositionType;
import fr.gouv.vitamui.commons.utils.JsonUtils;
import fr.gouv.vitamui.commons.vitam.api.dto.HistoryEventDto;
import fr.gouv.vitamui.commons.vitam.api.dto.LogbookOperationsCommonResponseDto;
import fr.gouv.vitamui.commons.vitam.api.util.EvIdAppSessionParser;
import fr.gouv.vitamui.commons.vitam.api.util.VitamCallContexts;
import fr.gouv.vitamui.commons.vitam.api.util.VitamFile;
import fr.gouv.vitamui.commons.vitam.api.util.VitamRestUtils;
import fr.gouv.vitamui.commons.vitam.ingest.client.VitamIngestClientFactory;
import fr.gouv.vitamui.commons.vitam.ingest.openapiclient.IngestApi;
import jakarta.annotation.Nullable;
import jakarta.ws.rs.core.Response;
import org.apache.commons.collections4.CollectionUtils;
import org.apache.hc.core5.http.HttpStatus;
import org.checkerframework.checker.nullness.qual.NonNull;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ContentDisposition;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClientResponseException;

import java.io.InputStream;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import static fr.gouv.vitamui.commons.vitam.api.util.VitamRestUtils.responseMapping;

public class LogbookService {

    @SuppressWarnings("unused")
    private static final Logger LOGGER = LoggerFactory.getLogger(LogbookService.class);

    private static final String DIP_REPORT = "dip";
    private static final String TRANSFER_REPORT = "transfersip";
    private static final String BATCH_REPORT = "batchreport";
    private static final String RULE_REPORT = "report";
    private static final String OBJECT_REPORT = "object";

    private static final String CAS_CONTEXT = "Contexte CAS";

    private static final Set<String> INGEST_ALLOWED_TYPES_PROC = Set.of("MASTERDATA", "INGEST", "INGEST_TEST");
    private final AccessExternalClient accessExternalClient;

    private final VitamIngestClientFactory vitamIngestClientFactory;

    private final AdminExternalClient adminExternalClient;

    public LogbookService(
        final AccessExternalClient accessExternalClient,
        final VitamIngestClientFactory vitamIngestClientFactory,
        final AdminExternalClient adminExternalClient
    ) {
        this.accessExternalClient = accessExternalClient;
        this.vitamIngestClientFactory = vitamIngestClientFactory;
        this.adminExternalClient = adminExternalClient;
    }

    /**
     * Gets an operation by id.
     *
     * @param operationId
     * @param vitamContext
     * @return
     * @throws VitamClientException
     */
    public RequestResponse<LogbookOperation> selectOperationbyId(
        final String operationId,
        final VitamContext vitamContext
    ) throws VitamClientException {
        final RequestResponse<LogbookOperation> response = accessExternalClient.selectOperationbyId(
            vitamContext,
            operationId,
            new Select().getFinalSelectById()
        );
        VitamRestUtils.checkResponse(response, HttpStatus.SC_OK, HttpStatus.SC_ACCEPTED);
        return response;
    }

    /**
     * Finds {@link LogbookLifecycle} by archive unit id.
     *
     * @param unitId
     * @param vitamContext
     * @return
     * @throws VitamClientException
     */
    public RequestResponse<LogbookLifecycle> findUnitLifeCyclesByUnitId(
        final String unitId,
        final VitamContext vitamContext
    ) throws VitamClientException {
        final RequestResponse<LogbookLifecycle> jsonResponse = accessExternalClient.selectUnitLifeCycleById(
            vitamContext,
            unitId,
            new Select().getFinalSelectById()
        );
        VitamRestUtils.checkResponse(jsonResponse);
        return jsonResponse;
    }

    /**
     * Finds {@link LogbookLifecycle} by archive unit id.
     *
     * @param unitId
     * @param vitamContext
     * @return
     * @throws VitamClientException
     */
    public RequestResponse<LogbookLifecycle> findObjectGroupLifeCyclesByUnitId(
        final String unitId,
        final VitamContext vitamContext
    ) throws VitamClientException {
        final RequestResponse<LogbookLifecycle> jsonResponse = accessExternalClient.selectObjectGroupLifeCycleById(
            vitamContext,
            unitId,
            new Select().getFinalSelectById()
        );
        VitamRestUtils.checkResponse(jsonResponse);
        return jsonResponse;
    }

    public RequestResponse<LogbookOperation> selectOperations(final JsonNode select, final VitamContext vitamContext)
        throws VitamClientException {
        LOGGER.debug("selectOperations : select query {}, vitamContext {}", select, vitamContext);
        final RequestResponse<LogbookOperation> response = accessExternalClient.selectOperations(vitamContext, select);
        VitamRestUtils.checkResponse(response, HttpStatus.SC_OK, HttpStatus.SC_ACCEPTED);
        return response;
    }

    /**
     * @param identifier
     * @param collectionName
     * @param vitamContext
     * @return
     * @throws VitamClientException
     */
    public List<HistoryEventDto> findEventsByIdentifierAndCollectionNames(
        final String identifier,
        final String collectionName,
        final VitamContext vitamContext,
        @Nullable final List<String> eventTypesFilter
    ) throws VitamClientException {
        LOGGER.debug(
            "findEventsByIdentifierAndCollectionNames for : identifier {}, collection {}, vitamContext {}",
            identifier,
            collectionName,
            vitamContext
        );
        final ObjectNode select = buildOperationQuery(buildQuery(identifier, collectionName));

        final RequestResponse<LogbookOperation> response = selectOperations(select, vitamContext);

        return toHistoryEvents(response, eventTypesFilter)
            .stream()
            // Only keep events matching identifier and collection name
            .filter(e -> identifier.equals(e.getObId()) && collectionName.equalsIgnoreCase(e.getObIdReq()))
            .collect(Collectors.toList());
    }

    public @NonNull List<HistoryEventDto> toHistoryEvents(
        RequestResponse<LogbookOperation> response,
        @Nullable final List<String> eventTypesFilter
    ) {
        final JsonNode body = response.toJsonNode();
        try {
            return JsonUtils.treeToValue(body, LogbookOperationsCommonResponseDto.class, false)
                .getResults()
                .stream()
                // Using flatMap to mix events from potentially several results in a unique list
                .flatMap(logbookOperationDto -> {
                    final String evIdAppSession = logbookOperationDto.getEvIdAppSession();
                    final boolean isCAS = CAS_CONTEXT.equals(EvIdAppSessionParser.parseApiContextId(evIdAppSession));

                    final String user = EvIdAppSessionParser.parseUserId(isCAS ? null : evIdAppSession);
                    final String subrogator = EvIdAppSessionParser.parseSubrogatorId(isCAS ? null : evIdAppSession);

                    return logbookOperationDto.getEvents().stream().map(e -> new HistoryEventDto(e, user, subrogator));
                })
                // Only keep events of the corresponding types (if set)
                // FIXME: why are we filtering on outDetail and not type (N.B.: this is a port of some code that was previously in Angular)?
                .filter(
                    e ->
                        CollectionUtils.isEmpty(eventTypesFilter) ||
                        eventTypesFilter.stream().anyMatch(et -> e.getOutDetail().contains(et))
                )
                .collect(Collectors.toList());
        } catch (final JsonProcessingException e) {
            throw new InternalServerException(VitamRestUtils.PARSING_ERROR_MSG, e);
        }
    }

    public RequestResponse<LogbookOperation> findEvents(
        final List<String> ids,
        String collectionName,
        final VitamContext vitamContext
    ) {
        LOGGER.debug(
            "findEventsByIdentifiersAndCollectionName for : identifier {}, collection {}, vitamContext {}",
            ids,
            collectionName,
            vitamContext
        );

        try {
            final Select select = new Select();
            select.addUsedProjection("events", "evIdAppSession");
            select.setQuery(buildOrQuery(ids, collectionName));
            select.addOrderByDescFilter("events.evDateTime");
            final ObjectNode resultSelect = select.getFinalSelect();
            final RequestResponse<LogbookOperation> response = accessExternalClient.selectOperations(
                vitamContext,
                resultSelect
            );
            VitamRestUtils.checkResponse(response, HttpStatus.SC_OK, HttpStatus.SC_ACCEPTED);
            return response;
        } catch (final InvalidCreateOperationException | InvalidParseOperationException | VitamClientException e) {
            throw new ApplicationServerException("An error occurred while fetching logbook operations", e);
        }
    }

    private ObjectNode buildOperationQuery(BooleanQuery query) {
        try {
            final Select select = new Select();
            select.addUsedProjection("events", "evIdAppSession");
            select.setQuery(query);
            select.addOrderByDescFilter("events.evDateTime");
            return select.getFinalSelect();
        } catch (final InvalidCreateOperationException | InvalidParseOperationException e) {
            throw new ApplicationServerException("An error occurred while creating vitam query", e);
        }
    }

    private static BooleanQuery buildQuery(String obId, String obIdReq) {
        try {
            final CompareQuery obIdQuery = QueryHelper.eq("events.obId", obId);
            final CompareQuery obIdReqQuery = QueryHelper.eq("events.obIdReq", obIdReq);
            final BooleanQuery andQuery = QueryHelper.and();
            andQuery.add(obIdQuery, obIdReqQuery);
            return andQuery;
        } catch (InvalidCreateOperationException exception) {
            throw new ApplicationServerException("An error occurred while creating vitam query", exception);
        }
    }

    private BooleanQuery buildOrQuery(List<String> identifiers, String collectionName) {
        try {
            final BooleanQuery obIdQuery = QueryHelper.or();
            for (String identifier : identifiers) {
                obIdQuery.add(QueryHelper.eq("events.obId", identifier));
            }
            final CompareQuery obIdReqQuery = QueryHelper.eq("events.obIdReq", collectionName);
            final BooleanQuery andQuery = QueryHelper.and();
            andQuery.add(obIdQuery, obIdReqQuery);
            return andQuery;
        } catch (InvalidCreateOperationException e) {
            throw new ApplicationServerException("An error occurred while creating vitam query", e);
        }
    }

    public ObjectNode buildQuery(List<String> userIdentifiers, String collectionName) {
        BooleanQuery query = buildOrQuery(userIdentifiers, collectionName);
        return buildOperationQuery(query);
    }

    public RequestResponse checkTraceability(final VitamContext context, final JsonNode query)
        throws AccessExternalClientServerException, InvalidParseOperationException, AccessUnauthorizedException {
        return adminExternalClient.checkTraceabilityOperation(context, query);
    }

    /**
     * Launch a traceability chain audit on the given chain type and period.
     */
    public RequestResponse<JsonNode> traceabilityChainAudit(
        final VitamContext context,
        final TraceabilityChainAuditRequest request
    ) throws AccessExternalClientServerException, InvalidParseOperationException {
        return adminExternalClient.traceabilityChainAudit(context, request);
    }

    /**
     * Download the manifest of an ingest operation
     *
     * @param id The id of the operation
     * @param vitamContext The Vitam context
     * @return
     */
    public VitamFile downloadManifest(final String id, final VitamContext vitamContext) {
        return downloadIngestOperationObject(id, vitamContext, IngestObject.MANIFEST);
    }

    /**
     * Download the Archive Transfer Reply of an ingest operation
     *
     * @param id The id of the operation
     * @param vitamContext The Vitam context
     * @return
     */
    public VitamFile downloadAtr(final String id, final VitamContext vitamContext) {
        return downloadIngestOperationObject(id, vitamContext, IngestObject.ARCHIVE_TRANSFER_REPLY);
    }

    /** Objects of an ingest operation, downloaded with the Vitam ingest external API. */
    public enum IngestObject {
        /** File name kept from the Vitam Java client collection names. */
        MANIFEST("MANIFESTS"),
        ARCHIVE_TRANSFER_REPLY("ARCHIVETRANSFERREPLY");

        private final String fileNamePrefix;

        IngestObject(final String fileNamePrefix) {
            this.fileNamePrefix = fileNamePrefix;
        }
    }

    public VitamFile downloadIngestOperationObject(
        final String id,
        final VitamContext vitamContext,
        final IngestObject ingestObject
    ) {
        try {
            // Check operation type
            final LogbookOperationsCommonResponseDto operation = responseMapping(
                selectOperationbyId(id, vitamContext).toJsonNode(),
                LogbookOperationsCommonResponseDto.class
            );
            if (operation == null || operation.getResults() == null || operation.getResults().isEmpty()) {
                throw new IllegalArgumentException(
                    "Unable to download object of operation " + id + ": the operation does not exist"
                );
            }
            if (!INGEST_ALLOWED_TYPES_PROC.contains(operation.getResults().getFirst().getEvTypeProc())) {
                throw new IllegalArgumentException(
                    "Unable to download object of operation " +
                    id +
                    ": the operation is not an ingest or master data one"
                );
            }

            final IngestApi ingestApi = vitamIngestClientFactory.ingestApi(VitamCallContexts.of(vitamContext));
            final ResponseEntity<InputStream> response =
                switch (ingestObject) {
                    case MANIFEST -> ingestApi.downloadManifestWithResponseSpec(id).toEntity(InputStream.class);
                    case ARCHIVE_TRANSFER_REPLY -> ingestApi
                        .downloadArchiveTransferReplyWithResponseSpec(id)
                        .toEntity(InputStream.class);
                };

            final ContentDisposition.Builder contentDispositionBuilder = ContentDisposition.builder(
                ContentDispositionType.ATTACHMENT.getValue()
            );
            contentDispositionBuilder.filename(String.format(ingestObject.fileNamePrefix + "_%s.xml", id));
            return VitamFile.of(response).withContentDisposition(contentDispositionBuilder.build().toString());
        } catch (final RestClientResponseException exception) {
            LOGGER.error("Download {} id={}", ingestObject, id, exception);
            throw VitamRestUtils.toVitamUIException(exception);
        } catch (final VitamClientException | ResourceAccessException exception) {
            LOGGER.error("Download {} id={}", ingestObject, id, exception);
            throw new ApplicationServerException(exception.getMessage(), exception);
        }
    }

    public VitamFile downloadReport(final String id, final String downloadType, final VitamContext vitamContext)
        throws VitamClientException {
        final Response response;
        switch (downloadType) {
            case TRANSFER_REPORT:
                response = accessExternalClient.getTransferById(vitamContext, id);
                break;
            case DIP_REPORT:
                response = accessExternalClient.getDIPById(vitamContext, id);
                break;
            case BATCH_REPORT:
                response = adminExternalClient.downloadBatchReport(vitamContext, id);
                break;
            case RULE_REPORT:
                response = adminExternalClient.downloadRulesReport(vitamContext, id);
                break;
            case OBJECT_REPORT:
                return downloadAtr(id, vitamContext);
            default:
                response = null;
        }
        return VitamFile.of(response);
    }
}
