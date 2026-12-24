/*
 * Copyright French Prime minister Office/SGMAP/DINSIC/Vitam Program (2015-2022)
 *
 * contact.vitam@culture.gouv.fr
 *
 * This software is a computer program whose purpose is to implement a digital archiving back-office system managing
 * high volumetry securely and efficiently.
 *
 * This software is governed by the CeCILL 2.1 license under French law and abiding by the rules of distribution of free
 * software. You can use, modify and/ or redistribute the software under the terms of the CeCILL 2.1 license as
 * circulated by CEA, CNRS and INRIA at the following URL "https://cecill.info".
 *
 * As a counterpart to the access to the source code and rights to copy, modify and redistribute granted by the license,
 * users are provided only with a limited warranty and the software's author, the holder of the economic rights, and the
 * successive licensors have only limited liability.
 *
 * In this respect, the user's attention is drawn to the risks associated with loading, using, modifying and/or
 * developing or reproducing the software by the user in light of its specific status of free software, that may mean
 * that it is complicated to manipulate, and that also therefore means that it is reserved for developers and
 * experienced professionals having in-depth computer knowledge. Users are therefore encouraged to load and test the
 * software's suitability as regards their requirements in conditions enabling the security of their systems and/or data
 * to be ensured and, more generally, to use and operate it in the same conditions as regards security.
 *
 * The fact that you are presently reading this means that you have had knowledge of the CeCILL 2.1 license and that you
 * accept its terms.
 *
 *
 */
package fr.gouv.vitamui.referential.server.service.managementcontract.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import fr.gouv.vitam.access.external.common.exception.AccessExternalClientException;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.database.builder.request.exception.InvalidCreateOperationException;
import fr.gouv.vitam.common.database.builder.request.single.Select;
import fr.gouv.vitam.common.exception.InvalidParseOperationException;
import fr.gouv.vitam.common.exception.VitamClientException;
import fr.gouv.vitam.common.json.JsonHandler;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitam.common.model.administration.ManagementContractModel;
import fr.gouv.vitamui.commons.api.domain.DirectionDto;
import fr.gouv.vitamui.commons.api.domain.ManagementContractDto;
import fr.gouv.vitamui.commons.api.domain.PaginatedValuesDto;
import fr.gouv.vitamui.commons.api.exception.ConflictException;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import fr.gouv.vitamui.commons.vitam.api.access.LogbookService;
import fr.gouv.vitamui.commons.vitam.api.administration.ManagementContractCommonService;
import fr.gouv.vitamui.commons.vitam.api.dto.HistoryEventDto;
import fr.gouv.vitamui.iam.security.service.SecurityService;
import fr.gouv.vitamui.referential.common.dsl.VitamQueryHelper;
import fr.gouv.vitamui.referential.common.dto.ManagementContractResponseDto;
import fr.gouv.vitamui.referential.common.dto.ManagementContractVitamDto;
import fr.gouv.vitamui.referential.common.service.VitamUIManagementContractCommonService;
import fr.gouv.vitamui.referential.server.service.AbstractService;
import fr.gouv.vitamui.referential.server.service.managementcontract.ManagementContractDtoToModelConverter;
import fr.gouv.vitamui.referential.server.service.managementcontract.ManagementContractModelToDtoConverter;
import fr.gouv.vitamui.referential.server.service.managementcontract.PatchManagementContractModel;
import fr.gouv.vitamui.referential.server.service.managementcontract.converter.ManagementContractConverter;
import jakarta.ws.rs.core.Response;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class ManagementContractService extends AbstractService {

    private static final Logger LOGGER = LoggerFactory.getLogger(ManagementContractService.class);

    private static final String MANAGEMENT_CONTRACT_NOT_FOUND = "Unable to find Management Contracts";
    private static final String MANAGEMENT_CONTRACT_EVENT_ID_APP_SESSION = "Management Contracts EvIdAppSession : {} ";
    private static final String MANAGEMENT_CONTRACT_NOT_PATCH = "Can't patch management contract";
    private static final String PERSISTENT_IDENTIFIER_POLICY = "PersistentIdentifierPolicy";

    private final ObjectMapper objectMapper;

    private final ManagementContractConverter converter;

    private final ManagementContractCommonService managementContractCommonService;

    private final VitamUIManagementContractCommonService vitamUIManagementContractCommonService;

    private final LogbookService logbookService;

    private ManagementContractDtoToModelConverter managementContractDtoToModelConverter;
    private ManagementContractModelToDtoConverter managementContractModelToDtoConverter;

    public ManagementContractService(
        final ManagementContractCommonService managementContractCommonService,
        final VitamUIManagementContractCommonService vitamUIManagementContractCommonService,
        final ObjectMapper objectMapper,
        final ManagementContractConverter converter,
        final LogbookService logbookService,
        final SecurityService securityService
    ) {
        super(securityService);
        this.managementContractCommonService = managementContractCommonService;
        this.vitamUIManagementContractCommonService = vitamUIManagementContractCommonService;
        this.objectMapper = objectMapper;
        this.converter = converter;
        this.logbookService = logbookService;
    }

    public List<ManagementContractDto> getAll(VitamContext vitamContext) {
        final RequestResponse<ManagementContractModel> requestResponse;
        try {
            LOGGER.debug(MANAGEMENT_CONTRACT_EVENT_ID_APP_SESSION, vitamContext.getApplicationSessionId());
            requestResponse = managementContractCommonService.findManagementContracts(
                vitamContext,
                new Select().getFinalSelect()
            );
            final ManagementContractResponseDto managementContractResponseDto = objectMapper.treeToValue(
                requestResponse.toJsonNode(),
                ManagementContractResponseDto.class
            );

            return converter.convertVitamListMgtContractToVitamUIMgtContractDtos(
                managementContractResponseDto.getResults()
            );
        } catch (VitamClientException | JsonProcessingException e) {
            LOGGER.error(MANAGEMENT_CONTRACT_NOT_FOUND + e.getMessage());
            throw new InternalServerException(MANAGEMENT_CONTRACT_NOT_FOUND, e);
        }
    }

    public ManagementContractDto getOne(VitamContext vitamContext, String identifier) {
        try {
            LOGGER.debug(MANAGEMENT_CONTRACT_EVENT_ID_APP_SESSION, vitamContext.getApplicationSessionId());
            RequestResponse<ManagementContractModel> requestResponse =
                managementContractCommonService.findManagementContractById(vitamContext, identifier);
            final ManagementContractResponseDto managementContractResponseDto = objectMapper.treeToValue(
                requestResponse.toJsonNode(),
                ManagementContractResponseDto.class
            );

            return managementContractResponseDto.getResults().isEmpty()
                ? null
                : converter.convertVitamMgtContractToVitamUiDto(managementContractResponseDto.getResults().get(0));
        } catch (VitamClientException | JsonProcessingException exception) {
            LOGGER.error("Unable to get Management Contract");
            throw new InternalServerException("Unable to get Management Contract", exception);
        }
    }

    public PaginatedValuesDto<ManagementContractDto> getAllPaginated(
        final Integer pageNumber,
        final Integer size,
        final Optional<String> orderBy,
        final Optional<DirectionDto> direction,
        VitamContext vitamContext,
        Optional<String> criteria
    ) {
        Map<String, Object> vitamCriteria = new HashMap<>();
        JsonNode query;
        LOGGER.debug(MANAGEMENT_CONTRACT_EVENT_ID_APP_SESSION, vitamContext.getApplicationSessionId());
        try {
            if (criteria.isPresent()) {
                TypeReference<HashMap<String, Object>> typRef = new TypeReference<>() {};
                vitamCriteria = objectMapper.readValue(criteria.get(), typRef);
            }
            query = VitamQueryHelper.createQueryDSL(vitamCriteria, pageNumber, size, orderBy, direction);
        } catch (InvalidParseOperationException | InvalidCreateOperationException ioe) {
            LOGGER.error("Can't create dsl query to get paginated management contracts");
            throw new InternalServerException("Can't create dsl query to get paginated management contracts", ioe);
        } catch (IOException e) {
            LOGGER.error("Can't parse criteria as Vitam query");
            throw new InternalServerException("Can't parse criteria as Vitam query", e);
        }

        ManagementContractResponseDto results = this.findAll(vitamContext, query);
        boolean hasMore = pageNumber * size + results.getHits().getSize() < results.getHits().getTotal();

        final List<ManagementContractDto> valuesDto = converter.convertVitamListMgtContractToVitamUIMgtContractDtos(
            results.getResults()
        );
        LOGGER.debug("Vitam UI DTO: {}", valuesDto);
        return new PaginatedValuesDto<>(valuesDto, pageNumber, results.getHits().getSize(), hasMore);
    }

    public ManagementContractResponseDto findAll(VitamContext vitamContext, JsonNode query) {
        final RequestResponse<ManagementContractModel> requestResponse;
        try {
            LOGGER.debug(MANAGEMENT_CONTRACT_EVENT_ID_APP_SESSION, vitamContext.getApplicationSessionId());
            requestResponse = managementContractCommonService.findManagementContracts(vitamContext, query);
            final ManagementContractResponseDto managementContractResponseDto = objectMapper.convertValue(
                requestResponse.toJsonNode(),
                ManagementContractResponseDto.class
            );
            LOGGER.debug("VITAM DTO: {}", managementContractResponseDto);
            return managementContractResponseDto;
        } catch (VitamClientException exception) {
            LOGGER.error(MANAGEMENT_CONTRACT_NOT_FOUND + exception);
            throw new InternalServerException(MANAGEMENT_CONTRACT_NOT_FOUND, exception);
        }
    }

    public Boolean check(VitamContext vitamContext, ManagementContractDto managementContractDto) {
        try {
            LOGGER.debug(MANAGEMENT_CONTRACT_EVENT_ID_APP_SESSION, vitamContext.getApplicationSessionId());
            Integer managementContractCheckedTenant =
                managementContractCommonService.checkAbilityToCreateManagementContractInVitam(
                    converter.convertVitamUiListMgtContractToVitamListMgtContract(
                        Collections.singletonList(managementContractDto)
                    ),
                    vitamContext.getApplicationSessionId()
                );
            return !vitamContext.getTenantId().equals(managementContractCheckedTenant);
        } catch (ConflictException e) {
            LOGGER.error("Error while checking management Contract", e.getMessage());
            return true;
        }
    }

    public ManagementContractDto create(VitamContext vitamContext, ManagementContractDto managementContractDto) {
        try {
            LOGGER.debug(MANAGEMENT_CONTRACT_EVENT_ID_APP_SESSION, vitamContext.getApplicationSessionId());
            RequestResponse requestResponse = managementContractCommonService.createManagementContracts(
                vitamContext,
                Collections.singletonList(converter.convertVitamUiManagementContractToVitamMgt(managementContractDto))
            );
            final ManagementContractVitamDto managementContractModelDto = objectMapper.treeToValue(
                requestResponse.toJsonNode(),
                ManagementContractVitamDto.class
            );
            return converter.convertVitamMgtContractToVitamUiDto(managementContractModelDto);
        } catch (InvalidParseOperationException | AccessExternalClientException | IOException e) {
            LOGGER.error("Can't create management contract");
            throw new InternalServerException("Can't create management contract", e);
        }
    }

    public ManagementContractDto patch(VitamContext vitamContext, final ManagementContractDto managementContractDto)
        throws AccessExternalClientException, InvalidParseOperationException, JsonProcessingException {
        final String identifier = managementContractDto.getIdentifier();
        final ManagementContractModel managementContractModel = managementContractDtoToModelConverter.convert(
            managementContractDto
        );
        final String serializedManagementContractModel = objectMapper.writeValueAsString(managementContractModel);
        final PatchManagementContractModel patchManagementContractModel = objectMapper.readValue(
            serializedManagementContractModel,
            PatchManagementContractModel.class
        );
        // An empty list is dropped by the serialization above (ManagementContractModel is NON_EMPTY):
        // it must be explicitly unset to remove the existing policies.
        final boolean unsetPersistentIdentifierPolicy =
            managementContractDto.getPersistentIdentifierPolicyList() != null &&
            managementContractDto.getPersistentIdentifierPolicyList().isEmpty();
        final JsonNode patchQuery = buildPatchQuery(patchManagementContractModel, unsetPersistentIdentifierPolicy);
        final RequestResponse<?> requestResponse = vitamUIManagementContractCommonService.patchManagementContract(
            vitamContext,
            identifier,
            patchQuery
        );
        if (Response.Status.OK.getStatusCode() != requestResponse.getHttpCode()) {
            throw new AccessExternalClientException(MANAGEMENT_CONTRACT_NOT_PATCH);
        }

        return getOne(vitamContext, identifier);
    }

    public List<HistoryEventDto> findHistoryByIdentifier(VitamContext vitamContext, final String id)
        throws VitamClientException {
        try {
            LOGGER.debug(MANAGEMENT_CONTRACT_EVENT_ID_APP_SESSION, vitamContext.getApplicationSessionId());
            return logbookService.toHistoryEvents(
                logbookService.selectOperations(VitamQueryHelper.buildOperationQuery(id), vitamContext),
                List.of("STP_UPDATE_MANAGEMENT_CONTRACT", "STP_IMPORT_MANAGEMENT_CONTRACT")
            );
        } catch (InvalidCreateOperationException e) {
            LOGGER.error("Unable to fetch history");
            throw new InternalServerException("Unable to fetch history", e);
        }
    }

    @Autowired
    public void setManagementContractDtoToModelConverter(
        ManagementContractDtoToModelConverter managementContractDtoToModelConverter
    ) {
        this.managementContractDtoToModelConverter = managementContractDtoToModelConverter;
    }

    @Autowired
    public void setManagementContractModelToDtoConverter(
        ManagementContractModelToDtoConverter managementContractModelToDtoConverter
    ) {
        this.managementContractModelToDtoConverter = managementContractModelToDtoConverter;
    }

    private JsonNode buildPatchQuery(
        PatchManagementContractModel patchManagementContractModel,
        boolean unsetPersistentIdentifierPolicy
    ) {
        final JsonNode jsonNode = objectMapper.valueToTree(patchManagementContractModel);
        final ArrayNode actions = JsonHandler.createArrayNode();

        // VITAM rejects an empty $set, which happens when the patch only clears the policies
        if (!jsonNode.isEmpty() || !unsetPersistentIdentifierPolicy) {
            final ObjectNode action = JsonHandler.createObjectNode();
            action.set("$set", jsonNode);
            actions.add(action);
        }

        if (unsetPersistentIdentifierPolicy) {
            final ObjectNode unsetAction = JsonHandler.createObjectNode();
            unsetAction.set("$unset", JsonHandler.createArrayNode().add(PERSISTENT_IDENTIFIER_POLICY));
            actions.add(unsetAction);
        }

        final ObjectNode query = JsonHandler.createObjectNode();
        query.set("$action", actions);

        return query;
    }

    public List<ManagementContractDto> getAll() {
        VitamContext vitamContext = buildVitamContext();
        return this.getAll(vitamContext);
    }

    public ManagementContractDto getOne(String id) {
        VitamContext vitamContext = buildVitamContext();
        return this.getOne(vitamContext, id);
    }

    public PaginatedValuesDto<ManagementContractDto> getAllPaginated(
        final Integer page,
        final Integer size,
        final Optional<String> criteria,
        final Optional<String> orderBy,
        final Optional<DirectionDto> direction
    ) {
        VitamContext vitamContext = buildVitamContext();
        return this.getAllPaginated(page, size, orderBy, direction, vitamContext, criteria);
    }

    public ManagementContractDto create(ManagementContractDto managementContractDto) {
        VitamContext vitamContext = buildVitamContext();
        return this.create(vitamContext, managementContractDto);
    }

    public ManagementContractDto patch(final Map<String, Object> partialDto) {
        VitamContext vitamContext = buildVitamContext();
        try {
            ManagementContractDto dto = objectMapper.convertValue(partialDto, ManagementContractDto.class);
            return this.patch(vitamContext, dto);
        } catch (AccessExternalClientException | InvalidParseOperationException | JsonProcessingException e) {
            LOGGER.error("Unable to patch management contract: {}", e.getMessage());
            throw new InternalServerException("Unable to patch management contract", e);
        }
    }

    public Boolean check(ManagementContractDto managementContractDto) {
        VitamContext vitamContext = buildVitamContext();
        return this.check(vitamContext, managementContractDto);
    }

    public List<HistoryEventDto> findHistoryById(String id) throws VitamClientException {
        VitamContext vitamContext = buildVitamContext();

        return this.findHistoryByIdentifier(vitamContext, id);
    }
}
