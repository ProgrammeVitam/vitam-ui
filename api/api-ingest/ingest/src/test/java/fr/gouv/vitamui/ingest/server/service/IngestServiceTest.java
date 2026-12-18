/*
 *
 *  Copyright French Prime minister Office/SGMAP/DINSIC/Vitam Program (2019-2022)
 *  and the signatories of the "VITAM - Accord du Contributeur" agreement.
 *
 *  contact@programmevitam.fr
 *
 *  This software is a computer program whose purpose is to implement
 *  implement a digital archiving front-office system for the secure and
 *  efficient high volumetry VITAM solution.
 *
 *  This software is governed by the CeCILL-C license under French law and
 *  abiding by the rules of distribution of free software.  You can  use,
 *  modify and/ or redistribute the software under the terms of the CeCILL-C
 *  license as circulated by CEA, CNRS and INRIA at the following URL
 *  "http://www.cecill.info".
 *
 *  As a counterpart to the access to the source code and  rights to copy,
 *  modify and redistribute granted by the license, users are provided only
 *  with a limited warranty  and the software's author,  the holder of the
 *  economic rights,  and the successive licensors  have only  limited
 *  liability.
 *
 *  In this respect, the user's attention is drawn to the risks associated
 *  with loading,  using,  modifying and/or developing or reproducing the
 *  software by the user in light of its specific status of free software,
 *  that may mean  that it is complicated to manipulate,  and  that  also
 *  therefore means  that it is reserved for developers  and  experienced
 *  professionals having in-depth computer knowledge. Users are therefore
 *  encouraged to load and test the software's suitability as regards their
 *  requirements in conditions enabling the security of their systems and/or
 *  data to be ensured and,  more generally, to use and operate it in the
 *  same conditions as regards security.
 *
 *  The fact that you are presently reading this means that you have had
 *  knowledge of the CeCILL-C license and that you accept its terms.
 *
 */

package fr.gouv.vitamui.ingest.server.service;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.exception.VitamClientException;
import fr.gouv.vitam.common.model.RequestResponseOK;
import fr.gouv.vitam.common.model.administration.AccessContractModel;
import fr.gouv.vitam.common.model.logbook.LogbookOperation;
import fr.gouv.vitamui.commons.api.CommonConstants;
import fr.gouv.vitamui.commons.api.domain.GroupDto;
import fr.gouv.vitamui.commons.api.domain.ProfileDto;
import fr.gouv.vitamui.commons.api.domain.Role;
import fr.gouv.vitamui.commons.api.domain.ServicesData;
import fr.gouv.vitamui.commons.api.exception.BadRequestException;
import fr.gouv.vitamui.commons.api.exception.ForbiddenException;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import fr.gouv.vitamui.commons.api.exception.NotFoundException;
import fr.gouv.vitamui.commons.security.client.dto.AuthUserDto;
import fr.gouv.vitamui.commons.vitam.api.access.LogbookService;
import fr.gouv.vitamui.commons.vitam.api.administration.AccessContractCommonService;
import fr.gouv.vitamui.commons.vitam.client.ApplicationSessionId;
import fr.gouv.vitamui.commons.vitam.client.Tenant;
import fr.gouv.vitamui.commons.vitam.client.VitamCallContext;
import fr.gouv.vitamui.commons.vitam.ingest.client.VitamIngestClientFactory;
import fr.gouv.vitamui.commons.vitam.ingest.openapiclient.IngestApi;
import fr.gouv.vitamui.iam.security.authentication.AuthenticationToken;
import fr.gouv.vitamui.iam.security.service.ExternalParametersService;
import fr.gouv.vitamui.iam.security.service.SecurityService;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;

import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.isNull;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class IngestServiceTest {

    @Mock
    private ExternalParametersService externalParametersService;

    @Mock
    private LogbookService logbookService;

    @Mock
    private AccessContractCommonService accessContractCommonService;

    @Mock
    private IngestAccessContractService ingestAccessContractService;

    @Spy
    private ObjectMapper objectMapper = new ObjectMapper();

    @Mock
    private SecurityService securityService;

    @Mock
    private VitamIngestClientFactory vitamIngestClientFactory;

    @Mock
    private IngestApi ingestApi;

    @InjectMocks
    private IngestService ingestService;

    @BeforeEach
    public void beforeEach() {
        objectMapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        ingestAccessContractService = new IngestAccessContractService(accessContractCommonService, objectMapper);
        VitamContext vitamContext = new VitamContext(1).setAccessContract("ContratTNR");
        lenient().doReturn(vitamContext).when(externalParametersService).buildVitamContextFromExternalParam();
    }

    /**
     * Test for <a href="https://assistance.programmevitam.fr/plugins/tracker/?aid=13172">#13172 bug</a>
     */
    @Test
    void getAllPaginatedWhenEmptyOriginatingAgenciesAndEveryOriginatingAgencyIsFalse() throws VitamClientException {
        final VitamContext vitamContext = new VitamContext(1);
        final String accessContract = "AccessContract42";
        final String criteria = "{\"evTypeProc\":\"INGEST\"}";
        vitamContext.setAccessContract(accessContract);
        when(externalParametersService.buildVitamContextFromExternalParam()).thenReturn(vitamContext);
        final AccessContractModel accessContractModel = new AccessContractModel();
        accessContractModel.setEveryOriginatingAgency(false);
        accessContractModel.setOriginatingAgencies(Collections.emptySet());

        final LogbookOperation logbookOperation = new LogbookOperation();
        logbookOperation.setEvId("1");
        logbookOperation.setEvents(Collections.emptyList());
        when(logbookService.selectOperations(any(JsonNode.class), any(VitamContext.class))).thenReturn(
            new RequestResponseOK<LogbookOperation>().addResult(logbookOperation).setHttpCode(200)
        );

        Assertions.assertDoesNotThrow(
            () -> ingestService.getAllPaginated(0, 10, Optional.empty(), Optional.empty(), Optional.of(criteria))
        );
    }

    @Test
    void streamingUpload_should_require_scheme_import_role_for_scheme_workflows() {
        authenticateWith(ServicesData.ROLE_CREATE_INGEST);

        for (final String workflow : List.of("HOLDING_SCHEME", "FILING_SCHEME")) {
            Assertions.assertThrows(
                ForbiddenException.class,
                () -> ingestService.streamingUpload(InputStream.nullInputStream(), workflow, "RESUME")
            );
        }
        verifyNoInteractions(vitamIngestClientFactory);
    }

    @Test
    void streamingUpload_should_require_ingest_role_for_other_workflows() {
        authenticateWith(ServicesData.ROLE_CREATE_HOLDING_FILLING_SCHEME_ROLE);

        Assertions.assertThrows(
            ForbiddenException.class,
            () -> ingestService.streamingUpload(InputStream.nullInputStream(), "DEFAULT_WORKFLOW", "RESUME")
        );
        verifyNoInteractions(vitamIngestClientFactory);
    }

    @Test
    void streamingUpload_should_ignore_roles_granted_on_other_tenants() {
        // The user has ROLE_CREATE_INGEST on another tenant, but only the scheme import role on the current one
        final AuthUserDto user = new AuthUserDto();
        final GroupDto profileGroup = new GroupDto();
        profileGroup.setProfiles(
            List.of(
                profile(1, ServicesData.ROLE_CREATE_INGEST),
                profile(2, ServicesData.ROLE_CREATE_HOLDING_FILLING_SCHEME_ROLE)
            )
        );
        user.setProfileGroup(profileGroup);
        when(securityService.getAuthentication()).thenReturn(
            new AuthenticationToken(user, null, null, List.of(ServicesData.ROLE_CREATE_HOLDING_FILLING_SCHEME_ROLE))
        );

        Assertions.assertThrows(
            ForbiddenException.class,
            () -> ingestService.streamingUpload(InputStream.nullInputStream(), "DEFAULT_WORKFLOW", "RESUME")
        );
        verifyNoInteractions(vitamIngestClientFactory);
    }

    @Test
    void streamingUpload_should_send_the_upload_when_the_role_is_granted() throws Exception {
        authenticateWith(ServicesData.ROLE_CREATE_INGEST);
        when(securityService.getTenantIdentifier()).thenReturn(1);
        when(securityService.getApplicationId()).thenReturn("MyApplicationId");
        when(
            vitamIngestClientFactory.ingestApi(
                VitamCallContext.of(new Tenant(1)).withApplicationSessionId(new ApplicationSessionId("MyApplicationId"))
            )
        ).thenReturn(ingestApi);
        when(
            ingestApi.uploadSipWithHttpInfo(
                eq("DEFAULT_WORKFLOW"),
                eq("RESUME"),
                any(InputStreamResource.class),
                isNull(),
                isNull()
            )
        ).thenReturn(ResponseEntity.accepted().header("X-Request-Id", "operationId").build());

        final ResponseEntity<Void> response = ingestService.streamingUpload(
            InputStream.nullInputStream(),
            "DEFAULT_WORKFLOW",
            "RESUME"
        );

        Assertions.assertEquals("operationId", response.getHeaders().getFirst(CommonConstants.X_OPERATION_ID_HEADER));
        verify(ingestApi).uploadSipWithHttpInfo(
            eq("DEFAULT_WORKFLOW"),
            eq("RESUME"),
            any(InputStreamResource.class),
            isNull(),
            isNull()
        );
    }

    @Test
    void shouldConvertTheVitamErrorOfARefusedUpload() {
        givenAnIngestApiFailingWith(
            HttpClientErrorException.create(
                HttpStatus.BAD_REQUEST,
                "Bad Request",
                HttpHeaders.EMPTY,
                "{\"httpCode\":400,\"message\":\"Invalid SIP\"}".getBytes(StandardCharsets.UTF_8),
                StandardCharsets.UTF_8
            )
        );

        final BadRequestException exception = Assertions.assertThrows(BadRequestException.class, this::upload);

        Assertions.assertTrue(exception.getMessage().contains("Invalid SIP"), exception.getMessage());
    }

    @Test
    void shouldConvertTheVitamErrorOfAnUnavailableIngestService() {
        givenAnIngestApiFailingWith(
            HttpServerErrorException.create(
                HttpStatus.SERVICE_UNAVAILABLE,
                "Service Unavailable",
                HttpHeaders.EMPTY,
                "{\"httpCode\":503,\"message\":\"Ingest external unavailable\"}".getBytes(StandardCharsets.UTF_8),
                StandardCharsets.UTF_8
            )
        );

        final InternalServerException exception = Assertions.assertThrows(InternalServerException.class, this::upload);

        Assertions.assertTrue(exception.getMessage().contains("Ingest external unavailable"), exception.getMessage());
    }

    @Test
    void shouldReportAnUploadToAVitamThatCannotBeReached() {
        givenAnIngestApiFailingWith(new ResourceAccessException("Connection refused"));

        final InternalServerException exception = Assertions.assertThrows(InternalServerException.class, this::upload);

        Assertions.assertEquals("Error sending upload to vitam", exception.getMessage());
    }

    @Test
    void shouldConvertTheVitamErrorOfTheAtrOfAnUnknownOperation() {
        when(vitamIngestClientFactory.ingestApi(any())).thenReturn(ingestApi);
        when(ingestApi.downloadArchiveTransferReply("unknown")).thenThrow(
            HttpClientErrorException.create(
                HttpStatus.NOT_FOUND,
                "Not Found",
                HttpHeaders.EMPTY,
                "{\"httpCode\":404,\"message\":\"Ingest external not found\"}".getBytes(StandardCharsets.UTF_8),
                StandardCharsets.UTF_8
            )
        );

        Assertions.assertThrows(
            NotFoundException.class,
            () -> ingestService.getAtrAsString(new VitamContext(1), "unknown")
        );
    }

    private void givenAnIngestApiFailingWith(final RuntimeException exception) {
        authenticateWith(ServicesData.ROLE_CREATE_INGEST);
        when(securityService.getTenantIdentifier()).thenReturn(1);
        when(securityService.getApplicationId()).thenReturn("MyApplicationId");
        when(vitamIngestClientFactory.ingestApi(any())).thenReturn(ingestApi);
        when(ingestApi.uploadSipWithHttpInfo(any(), any(), any(), any(), any())).thenThrow(exception);
    }

    private ResponseEntity<Void> upload() {
        return ingestService.streamingUpload(InputStream.nullInputStream(), "DEFAULT_WORKFLOW", "RESUME");
    }

    private void authenticateWith(final String... roles) {
        when(securityService.getAuthentication()).thenReturn(
            new AuthenticationToken(new AuthUserDto(), null, null, List.of(roles))
        );
    }

    private static ProfileDto profile(final int tenantIdentifier, final String roleName) {
        final ProfileDto profile = new ProfileDto();
        profile.setTenantIdentifier(tenantIdentifier);
        profile.setEnabled(true);
        profile.setRoles(List.of(new Role(roleName)));
        return profile;
    }
}
