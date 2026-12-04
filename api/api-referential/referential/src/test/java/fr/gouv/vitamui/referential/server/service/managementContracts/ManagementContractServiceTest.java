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

package fr.gouv.vitamui.referential.server.service.managementContracts;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.database.builder.request.single.Select;
import fr.gouv.vitam.common.exception.VitamClientException;
import fr.gouv.vitam.common.model.RequestResponseOK;
import fr.gouv.vitam.common.model.administration.ManagementContractModel;
import fr.gouv.vitam.common.model.logbook.LogbookOperation;
import fr.gouv.vitamui.commons.api.domain.ManagementContractDto;
import fr.gouv.vitamui.commons.api.domain.PersistentIdentifierPolicyMgtContractDto;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import fr.gouv.vitamui.commons.vitam.api.access.LogbookService;
import fr.gouv.vitamui.commons.vitam.api.administration.ManagementContractCommonService;
import fr.gouv.vitamui.iam.security.service.SecurityService;
import fr.gouv.vitamui.referential.common.service.VitamUIManagementContractCommonService;
import fr.gouv.vitamui.referential.server.service.managementcontract.ManagementContractDtoToModelConverter;
import fr.gouv.vitamui.referential.server.service.managementcontract.ManagementContractModelToDtoConverter;
import fr.gouv.vitamui.referential.server.service.managementcontract.converter.ManagementContractConverter;
import fr.gouv.vitamui.referential.server.service.managementcontract.service.ManagementContractService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;

import java.util.Collections;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatCode;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
@MockitoSettings(strictness = Strictness.LENIENT)
class ManagementContractServiceTest {

    @Mock
    private LogbookService logbookService;

    @Mock
    private VitamUIManagementContractCommonService vitamUIManagementContractCommonService;

    @Mock
    private ManagementContractCommonService managementContractCommonService;

    @Mock
    private SecurityService securityService;

    @InjectMocks
    private ManagementContractService managementContractService;

    @BeforeEach
    public void setUp() throws Exception {
        ObjectMapper objectMapper = new ObjectMapper();
        objectMapper.disable(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        ManagementContractConverter converter = new ManagementContractConverter();
        managementContractService = new ManagementContractService(
            managementContractCommonService,
            vitamUIManagementContractCommonService,
            objectMapper,
            converter,
            logbookService,
            securityService
        );
        managementContractService.setManagementContractDtoToModelConverter(new ManagementContractDtoToModelConverter());
        managementContractService.setManagementContractModelToDtoConverter(new ManagementContractModelToDtoConverter());
    }

    @Test
    void getOne_should_return_ok_when_vitamclient_ok() throws VitamClientException {
        VitamContext vitamContext = new VitamContext(0);
        String identifier = "identifier";
        when(
            managementContractCommonService.findManagementContractById(any(VitamContext.class), any(String.class))
        ).thenReturn(new RequestResponseOK<ManagementContractModel>().setHttpCode(200));

        assertThatCode(() -> managementContractService.getOne(vitamContext, identifier)).doesNotThrowAnyException();
    }

    @Test
    void getOne_should_throw_InternalServerException_when_vitamclient_400() throws VitamClientException {
        VitamContext vitamContext = new VitamContext(0);
        String identifier = "identifier";

        when(
            managementContractCommonService.findManagementContractById(any(VitamContext.class), any(String.class))
        ).thenReturn(new RequestResponseOK<ManagementContractModel>().setHttpCode(400));

        assertThatCode(() -> managementContractService.getOne(vitamContext, identifier)).doesNotThrowAnyException();
    }

    @Test
    void getOne_should_throw_InternalServerException_when_vitamclient_throws_vitamclientexception()
        throws VitamClientException {
        VitamContext vitamContext = new VitamContext(0);
        String identifier = "identifier";

        when(
            managementContractCommonService.findManagementContractById(any(VitamContext.class), any(String.class))
        ).thenThrow(new VitamClientException("Exception thrown by vitam"));

        assertThatCode(() -> managementContractService.getOne(vitamContext, identifier)).isInstanceOf(
            InternalServerException.class
        );
    }

    @Test
    void getAll_should_return_ok_when_vitamclient_ok() throws VitamClientException {
        VitamContext vitamContext = new VitamContext(0);

        when(
            managementContractCommonService.findManagementContracts(vitamContext, new Select().getFinalSelect())
        ).thenReturn(new RequestResponseOK<ManagementContractModel>().setHttpCode(400));

        assertThatCode(() -> managementContractService.getAll(vitamContext)).doesNotThrowAnyException();
    }

    @Test
    void findHistoryByIdentifier_should_return_ok_when_vitamclient_ok() throws VitamClientException {
        VitamContext vitamContext = new VitamContext(0);
        String identifier = "identifier";
        when(logbookService.selectOperations(any(JsonNode.class), any(VitamContext.class))).thenReturn(
            new RequestResponseOK<LogbookOperation>().setHttpCode(200)
        );

        assertThatCode(
            () -> managementContractService.findHistoryByIdentifier(vitamContext, identifier)
        ).doesNotThrowAnyException();
    }

    @Test
    void findAll_should_return_ok_when_vitamclient_ok() throws VitamClientException {
        VitamContext vitamContext = new VitamContext(0);
        JsonNode jsonQuery = new Select().getFinalSelect();

        when(
            managementContractCommonService.findManagementContracts(vitamContext, new Select().getFinalSelect())
        ).thenReturn(new RequestResponseOK<ManagementContractModel>().setHttpCode(400));

        assertThatCode(() -> managementContractService.findAll(vitamContext, jsonQuery)).doesNotThrowAnyException();
    }

    @Test
    void patch_should_unset_persistent_identifier_policy_given_empty_list() throws Exception {
        ManagementContractDto managementContractDto = buildManagementContractDto(Collections.emptyList());

        JsonNode query = patchAndCaptureQuery(managementContractDto);

        assertThat(query.get("$action")).hasSize(2);
        assertThat(query.get("$action").get(0).get("$set").get("Name").asText()).isEqualTo("name");
        assertThat(query.get("$action").get(0).get("$set").has("PersistentIdentifierPolicy")).isFalse();
        assertThat(query.get("$action").get(1).get("$unset")).hasSize(1);
        assertThat(query.get("$action").get(1).get("$unset").get(0).asText()).isEqualTo("PersistentIdentifierPolicy");
    }

    @Test
    void patch_should_only_unset_persistent_identifier_policy_given_empty_list_and_no_other_field() throws Exception {
        ManagementContractDto managementContractDto = buildManagementContractDto(Collections.emptyList());
        managementContractDto.setName(null);

        JsonNode query = patchAndCaptureQuery(managementContractDto);

        assertThat(query.get("$action")).hasSize(1);
        assertThat(query.get("$action").get(0).has("$set")).isFalse();
        assertThat(query.get("$action").get(0).get("$unset").get(0).asText()).isEqualTo("PersistentIdentifierPolicy");
    }

    @Test
    void patch_should_not_touch_persistent_identifier_policy_given_null_list() throws Exception {
        ManagementContractDto managementContractDto = buildManagementContractDto(null);

        JsonNode query = patchAndCaptureQuery(managementContractDto);

        assertThat(query.get("$action")).hasSize(1);
        assertThat(query.get("$action").get(0).get("$set").has("PersistentIdentifierPolicy")).isFalse();
    }

    @Test
    void patch_should_set_persistent_identifier_policy_given_non_empty_list() throws Exception {
        PersistentIdentifierPolicyMgtContractDto policy = new PersistentIdentifierPolicyMgtContractDto();
        policy.setPersistentIdentifierPolicyType("ARK");
        policy.setPersistentIdentifierUnit(true);
        policy.setPersistentIdentifierAuthority("12345");
        policy.setPersistentIdentifierUsages(Collections.emptyList());
        ManagementContractDto managementContractDto = buildManagementContractDto(List.of(policy));

        JsonNode query = patchAndCaptureQuery(managementContractDto);

        assertThat(query.get("$action")).hasSize(1);
        JsonNode policies = query.get("$action").get(0).get("$set").get("PersistentIdentifierPolicy");
        assertThat(policies).hasSize(1);
        assertThat(policies.get(0).get("PersistentIdentifierAuthority").asText()).isEqualTo("12345");
    }

    private ManagementContractDto buildManagementContractDto(
        List<PersistentIdentifierPolicyMgtContractDto> persistentIdentifierPolicyList
    ) {
        ManagementContractDto managementContractDto = new ManagementContractDto();
        managementContractDto.setIdentifier("MC-000001");
        managementContractDto.setName("name");
        managementContractDto.setPersistentIdentifierPolicyList(persistentIdentifierPolicyList);
        return managementContractDto;
    }

    private JsonNode patchAndCaptureQuery(ManagementContractDto managementContractDto) throws Exception {
        VitamContext vitamContext = new VitamContext(0);
        when(
            vitamUIManagementContractCommonService.patchManagementContract(
                any(VitamContext.class),
                eq("MC-000001"),
                any(JsonNode.class)
            )
        ).thenAnswer(invocation -> new RequestResponseOK<>().setHttpCode(200));
        when(
            managementContractCommonService.findManagementContractById(any(VitamContext.class), any(String.class))
        ).thenReturn(new RequestResponseOK<ManagementContractModel>().setHttpCode(200));

        managementContractService.patch(vitamContext, managementContractDto);

        ArgumentCaptor<JsonNode> queryCaptor = ArgumentCaptor.forClass(JsonNode.class);
        verify(vitamUIManagementContractCommonService).patchManagementContract(
            any(VitamContext.class),
            eq("MC-000001"),
            queryCaptor.capture()
        );
        return queryCaptor.getValue();
    }
}
