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

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import fr.gouv.vitam.access.external.client.AccessExternalClient;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.database.builder.query.BooleanQuery;
import fr.gouv.vitam.common.database.builder.query.VitamFieldsHelper;
import fr.gouv.vitam.common.database.builder.request.exception.InvalidCreateOperationException;
import fr.gouv.vitam.common.database.builder.request.multiple.SelectMultiQuery;
import fr.gouv.vitam.common.exception.VitamClientException;
import fr.gouv.vitam.common.json.JsonHandler;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitam.common.model.RequestResponseOK;
import fr.gouv.vitam.common.model.elimination.EliminationRequestBody;
import fr.gouv.vitamui.commons.api.dsl.VitamQueryHelper;
import fr.gouv.vitamui.commons.api.exception.ApplicationServerException;
import fr.gouv.vitamui.commons.api.exception.BadRequestException;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import fr.gouv.vitamui.commons.api.exception.NotFoundException;
import fr.gouv.vitamui.commons.api.utils.NonSortableFields;
import fr.gouv.vitamui.commons.vitam.access.client.AccessContractId;
import fr.gouv.vitamui.commons.vitam.access.client.VitamAccessClientFactory;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.EliminationApi;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.ObjectsApi;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.UnitsApi;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.domain.OriginatingAgencyReassignmentRequest;
import fr.gouv.vitamui.commons.vitam.api.dto.VitamUISearchResponseDto;
import fr.gouv.vitamui.commons.vitam.api.util.VitamAccessCalls;
import fr.gouv.vitamui.commons.vitam.api.util.VitamCallContexts;
import fr.gouv.vitamui.commons.vitam.api.util.VitamFile;
import fr.gouv.vitamui.commons.vitam.api.util.VitamResponseHandler;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.client.RestClient.ResponseSpec;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.function.Supplier;

import static fr.gouv.vitam.common.database.builder.query.QueryHelper.eq;
import static fr.gouv.vitam.common.database.builder.query.QueryHelper.in;
import static fr.gouv.vitam.common.database.builder.query.QueryHelper.or;

public class UnitCommonService {

    @SuppressWarnings("unused")
    private static final Logger LOGGER = LoggerFactory.getLogger(UnitCommonService.class);

    private final AccessExternalClient accessExternalClient;

    private final VitamAccessClientFactory accessClientFactory;

    public UnitCommonService(
        final AccessExternalClient accessExternalClient,
        final VitamAccessClientFactory accessClientFactory
    ) {
        this.accessExternalClient = accessExternalClient;
        this.accessClientFactory = accessClientFactory;
    }

    private UnitsApi unitsApi(final VitamContext vitamContext) {
        return accessClientFactory.unitsApi(VitamCallContexts.of(vitamContext), accessContract(vitamContext));
    }

    static AccessContractId accessContract(final VitamContext vitamContext) {
        final String accessContract = vitamContext.getAccessContract();
        if (accessContract == null || accessContract.isBlank()) {
            throw new BadRequestException("The access contract is mandatory to read or update the archive units");
        }
        return new AccessContractId(accessContract);
    }

    static <T> RequestResponse<T> toRequestResponse(final ResponseSpec responseSpec, final Class<T> resultType) {
        return VitamAccessCalls.toRequestResponse("units", responseSpec, resultType);
    }

    static <T> T call(final Supplier<T> call) {
        return VitamAccessCalls.call("units", call);
    }

    private RequestResponse<JsonNode> toJson(final ResponseSpec responseSpec) {
        return toRequestResponse(responseSpec, JsonNode.class);
    }

    public RequestResponse<JsonNode> searchUnits(final JsonNode dslQuery, final VitamContext vitamContext)
        throws VitamClientException {
        VitamQueryHelper.stripNonSortableOrderBy(NonSortableFields.UNIT_COLLECTION, dslQuery);
        return call(() -> toJson(unitsApi(vitamContext).searchUnitsWithResponseSpec(dslQuery)));
    }

    public RequestResponse<JsonNode> searchUnitsWithErrors(
        final Optional<String> unitId,
        final JsonNode dslQuery,
        final VitamContext vitamContext
    ) throws VitamClientException {
        VitamQueryHelper.stripNonSortableOrderBy(NonSortableFields.UNIT_COLLECTION, dslQuery);
        if (unitId.isPresent()) {
            // As the Vitam Java client, an error is thrown when reading by id
            return call(() -> selectUnitById(unitId.get(), dslQuery, vitamContext));
        }
        try {
            return toJson(unitsApi(vitamContext).searchUnitsWithResponseSpec(dslQuery));
        } catch (final RestClientResponseException e) {
            // As the Vitam Java client, the VitamError is returned to the caller, which hands it over to the user
            LOGGER.error("Vitam error while searching the units: status {}", e.getStatusCode().value());
            return VitamAccessCalls.toVitamError(e);
        } catch (final RestClientException e) {
            throw VitamAccessCalls.toInternalServerException("units", e);
        }
    }

    /**
     * Reads an archive unit by id with the projection of the DSL. The v2 read by id has no body and returns all the
     * fields: a projection goes through the search on the id, an unknown id being a 404 as for the read by id.
     */
    private RequestResponse<JsonNode> selectUnitById(
        final String unitId,
        final JsonNode dslQuery,
        final VitamContext vitamContext
    ) {
        final JsonNode projection = dslQuery == null ? null : dslQuery.get("$projection");
        if (projection == null || projection.isEmpty()) {
            return toJson(unitsApi(vitamContext).getUnitWithResponseSpec(unitId));
        }
        final ObjectNode search = JsonHandler.createObjectNode();
        search.putArray("$roots");
        search.putArray("$query").addObject().putObject("$eq").put(VitamFieldsHelper.id(), unitId);
        search.set("$filter", JsonHandler.createObjectNode());
        search.set("$projection", projection);
        final RequestResponse<JsonNode> result = toJson(unitsApi(vitamContext).searchUnitsWithResponseSpec(search));
        if (result instanceof RequestResponseOK<JsonNode> ok && ok.getResults().isEmpty()) {
            throw new NotFoundException("Vitam not found error: status: 404, message: Archive unit not found");
        }
        return result;
    }

    public RequestResponse<JsonNode> searchUnitsWithInheritedRules(
        final JsonNode dslQuery,
        final VitamContext vitamContext
    ) throws VitamClientException {
        VitamQueryHelper.stripNonSortableOrderBy(NonSortableFields.UNIT_COLLECTION, dslQuery);
        return call(() -> toJson(unitsApi(vitamContext).searchUnitsWithInheritedRulesWithResponseSpec(dslQuery)));
    }

    public RequestResponse<JsonNode> findObjectMetadataById(final String unitId, final VitamContext vitamContext)
        throws VitamClientException {
        return call(() -> toObjects(objectsApi(vitamContext).getUnitObjectGroupWithResponseSpec(unitId)));
    }

    /**
     * Reads the object group of an archive unit with the projection of the DSL. The v2 read by unit has no body and
     * returns all the fields: a projection goes through the search of the object groups of the unit, an unknown object
     * group being a 404 as for the read by unit.
     */
    public RequestResponse<JsonNode> findObjectMetadataById(
        final String unitId,
        final JsonNode dslQuery,
        final VitamContext vitamContext
    ) throws VitamClientException {
        final JsonNode projection = dslQuery == null ? null : dslQuery.get("$projection");
        if (projection == null || projection.isEmpty()) {
            return findObjectMetadataById(unitId, vitamContext);
        }
        final ObjectNode search = JsonHandler.createObjectNode();
        search.putArray("$query").addObject().putObject("$eq").put(VitamFieldsHelper.unitups(), unitId);
        search.set("$projection", projection);
        return call(() -> {
            final RequestResponse<JsonNode> result = toObjects(
                objectsApi(vitamContext).searchObjectGroupsWithResponseSpec(search)
            );
            if (result instanceof RequestResponseOK<JsonNode> ok && ok.getResults().isEmpty()) {
                throw new NotFoundException("Vitam not found error: status: 404, message: Object group not found");
            }
            return result;
        });
    }

    private ObjectsApi objectsApi(final VitamContext vitamContext) {
        return accessClientFactory.objectsApi(VitamCallContexts.of(vitamContext), accessContract(vitamContext));
    }

    private static RequestResponse<JsonNode> toObjects(final ResponseSpec responseSpec) {
        return VitamAccessCalls.toRequestResponse("objects", responseSpec, JsonNode.class);
    }

    /**
     * Downloads the binary object of an archive unit, as a file streamed from Vitam to be closed by the caller. A
     * failure is thrown as the exception of its status (e.g. 460 when the object is on an asynchronous offer).
     */
    public VitamFile getObjectStreamByUnitId(
        final String unitId,
        final String usage,
        final int version,
        final VitamContext vitamContext
    ) throws VitamClientException {
        return VitamAccessCalls.call(
            "objects",
            () ->
                VitamAccessCalls.toFile(
                    objectsApi(vitamContext).downloadUnitObjectWithResponseSpec(unitId, usage, version)
                )
        );
    }

    /**
     * Search archive unit by id.
     *
     * @param unitId
     * @param vitamContext
     * @return
     * @throws VitamClientException
     */
    public RequestResponse<JsonNode> findUnitById(final String unitId, final VitamContext vitamContext)
        throws VitamClientException {
        return call(() -> toJson(unitsApi(vitamContext).getUnitWithResponseSpec(unitId)));
    }

    /**
     * Search archive unit by id.
     *
     * @param unitId
     * @param vitamContext
     * @return
     * @throws VitamClientException
     */
    public RequestResponse<JsonNode> findUnitWithInheritedRulesById(
        final String unitId,
        final VitamContext vitamContext
    ) throws VitamClientException {
        final String validatedUnitId = Optional.ofNullable(unitId)
            .filter(StringUtils::isNotEmpty)
            .orElseThrow(() -> new IllegalArgumentException("No unitId has been set."));
        final SelectMultiQuery select = new SelectMultiQuery();
        select.addProjection(JsonHandler.createObjectNode());
        try {
            select.setQuery(eq(VitamFieldsHelper.id(), validatedUnitId));
        } catch (final InvalidCreateOperationException exception) {
            throw new ApplicationServerException("An error occured while creating vitam query", exception);
        }

        return call(
            () -> toJson(unitsApi(vitamContext).searchUnitsWithInheritedRulesWithResponseSpec(select.getFinalSelect()))
        );
    }

    /**
     * Search archive unit by a list of identifiers.
     *
     * @param unitIds Identifiers of the units.
     * @param vitamContext Vitam context allowing to perform the request.
     * @return The Vitam response
     * @throws VitamClientException
     */
    public RequestResponse<JsonNode> findUnitWithInheritedRulesByIds(
        final List<String> unitIds,
        final VitamContext vitamContext
    ) throws VitamClientException {
        final String[] validatedUnitIds = unitIds
            .stream()
            .filter(StringUtils::isNotEmpty)
            .distinct()
            .toArray(String[]::new);
        if (validatedUnitIds.length < 1) {
            throw new IllegalArgumentException("No unitId has been set.");
        }
        final SelectMultiQuery select = new SelectMultiQuery();
        select.addProjection(JsonHandler.createObjectNode());
        try {
            select.setQuery(in(VitamFieldsHelper.id(), validatedUnitIds));
        } catch (final InvalidCreateOperationException exception) {
            throw new ApplicationServerException("An error occured while creating vitam query", exception);
        }

        return call(
            () -> toJson(unitsApi(vitamContext).searchUnitsWithInheritedRulesWithResponseSpec(select.getFinalSelect()))
        );
    }

    /**
     * update archive unit by id
     *
     * @param vitamContext
     * @param updateQuery
     * @param unitId
     * @return
     * @throws VitamClientException
     */
    public RequestResponse<JsonNode> updateUnitById(
        final VitamContext vitamContext,
        final JsonNode updateQuery,
        final String unitId
    ) throws VitamClientException {
        return call(() -> toJson(unitsApi(vitamContext).updateUnitWithResponseSpec(unitId, updateQuery)));
    }

    /**
     * Launches the bulk update of archive units, which are updated one by one with their own query: the identifier of
     * the operation is the X-Request-Id header of the response.
     */
    public RequestResponse<JsonNode> bulkAtomicUpdateUnits(final VitamContext vitamContext, final JsonNode bulkQuery) {
        return call(() -> toJson(unitsApi(vitamContext).bulkUpdateUnitsWithResponseSpec(bulkQuery)));
    }

    public RequestResponse<JsonNode> findByIdIn(final Collection<String> idList, final VitamContext vitamContext)
        throws VitamClientException {
        final SelectMultiQuery select = new SelectMultiQuery();
        try {
            final BooleanQuery orId = or();
            for (final String id : idList) {
                orId.add(eq(VitamFieldsHelper.id(), id));
            }
            select.addQueries(orId);
        } catch (final InvalidCreateOperationException e) {
            throw new ApplicationServerException("An error occured while creating vitam query", e);
        }
        final ObjectNode query = select.getFinalSelect();
        LOGGER.debug("findByIdIn: vitamContext {}, query {}", vitamContext, query);
        return searchUnits(select.getFinalSelect(), vitamContext);
    }

    public VitamUISearchResponseDto getByIdIn(final Collection<String> idList, final VitamContext vitamContext) {
        VitamUISearchResponseDto response;
        RequestResponse<JsonNode> jsonResponse;
        try {
            jsonResponse = findByIdIn(idList, vitamContext);
        } catch (final VitamClientException e) {
            throw new InternalServerException("Error while calling vitam", e);
        }
        try {
            response = VitamResponseHandler.extractSearchResponse(jsonResponse.toJsonNode());
        } catch (final IOException e) {
            throw new InternalServerException("Error while parsing vitam response", e);
        }
        return response;
    }

    public RequestResponse<JsonNode> startEliminationAction(
        final EliminationRequestBody eliminationRequest,
        final VitamContext vitamContext
    ) {
        return EliminationService.start(
            accessClientFactory,
            vitamContext,
            eliminationRequest,
            EliminationApi::createEliminationActionWithResponseSpec
        );
    }

    public RequestResponse<JsonNode> massUpdateUnits(final VitamContext vitamContext, final JsonNode updateQuery)
        throws VitamClientException {
        return call(() -> toJson(unitsApi(vitamContext).massUpdateUnitsWithResponseSpec(updateQuery)));
    }

    /**
     * update Archive Unit Rules
     *
     * @param vitamContext
     * @param updateQuery
     * @return
     * @throws VitamClientException
     */
    public RequestResponse<JsonNode> massUpdateUnitsRules(final VitamContext vitamContext, final JsonNode updateQuery)
        throws VitamClientException {
        return call(() -> toJson(unitsApi(vitamContext).massUpdateUnitsRulesWithResponseSpec(updateQuery)));
    }

    /**
     * computed Inherited Rules
     *
     * @param vitamContext
     * @param dslQuery
     * @return
     * @throws VitamClientException
     */
    public RequestResponse<JsonNode> computedInheritedRules(final VitamContext vitamContext, final JsonNode dslQuery)
        throws VitamClientException {
        VitamQueryHelper.stripNonSortableOrderBy(NonSortableFields.UNIT_COLLECTION, dslQuery);
        return call(() -> toJson(unitsApi(vitamContext).computeUnitsInheritedRulesWithResponseSpec(dslQuery)));
    }

    /**
     * select Units With Inherited Rules
     *
     * @param vitamContext
     * @param dslQuery
     * @return
     * @throws VitamClientException
     */
    public RequestResponse<JsonNode> selectUnitsWithInheritedRules(
        final VitamContext vitamContext,
        final JsonNode dslQuery
    ) throws VitamClientException {
        VitamQueryHelper.stripNonSortableOrderBy(NonSortableFields.UNIT_COLLECTION, dslQuery);
        return call(() -> toJson(unitsApi(vitamContext).searchUnitsWithInheritedRulesWithResponseSpec(dslQuery)));
    }

    /**
     * reclassification
     *
     * @param vitamContext
     * @param dslQuery
     * @return
     * @throws VitamClientException
     */
    public RequestResponse<JsonNode> reclassification(final VitamContext vitamContext, final JsonNode dslQuery)
        throws VitamClientException {
        if (dslQuery == null || !dslQuery.isArray()) {
            throw new BadRequestException("The reclassification queries must be a JSON array");
        }
        final List<Object> queries = new ArrayList<>();
        dslQuery.forEach(queries::add);
        return call(
            () ->
                VitamAccessCalls.toRequestResponse(
                    "reclassification",
                    accessClientFactory
                        .reclassificationsApi(VitamCallContexts.of(vitamContext), accessContract(vitamContext))
                        .createReclassificationWithResponseSpec(queries),
                    JsonNode.class
                )
        );
    }

    public RequestResponse<JsonNode> reassignment(
        final VitamContext vitamContext,
        final JsonNode dslQuery,
        final String sourceOriginatingAgency,
        final String targetOriginatingAgency,
        final boolean propagateToObjectGroups
    ) throws VitamClientException {
        final OriginatingAgencyReassignmentRequest request = new OriginatingAgencyReassignmentRequest()
            .dslRequest(dslQuery)
            .sourceOriginatingAgency(sourceOriginatingAgency)
            .targetOriginatingAgency(targetOriginatingAgency)
            .propagateToObjectGroups(propagateToObjectGroups);
        return call(() -> toJson(unitsApi(vitamContext).reassignOriginatingAgencyWithResponseSpec(request)));
    }
}
