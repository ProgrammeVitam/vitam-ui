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

package fr.gouv.vitamui.collect.server.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import fr.gouv.vitam.collect.common.dto.CriteriaProjectDto;
import fr.gouv.vitam.collect.common.dto.ProjectDto;
import fr.gouv.vitam.collect.common.dto.TransactionDto;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.error.VitamError;
import fr.gouv.vitam.common.error.VitamErrorDetails;
import fr.gouv.vitam.common.exception.InvalidParseOperationException;
import fr.gouv.vitam.common.exception.VitamClientException;
import fr.gouv.vitam.common.json.JsonHandler;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitam.common.model.RequestResponseOK;
import fr.gouv.vitam.common.model.administration.AccessContractModel;
import fr.gouv.vitamui.collect.common.dto.CollectProjectDescriptionDto;
import fr.gouv.vitamui.collect.common.dto.CollectProjectDto;
import fr.gouv.vitamui.collect.common.dto.CollectTransactionDto;
import fr.gouv.vitamui.collect.server.service.converters.ProjectConverter;
import fr.gouv.vitamui.collect.server.service.converters.TransactionConverter;
import fr.gouv.vitamui.commons.api.domain.PaginatedValuesDto;
import fr.gouv.vitamui.commons.api.exception.InsufficientStorageException;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import fr.gouv.vitamui.commons.vitam.api.collect.CollectService;
import jakarta.ws.rs.core.Response;
import org.apache.commons.beanutils.BeanUtils;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.mockito.junit.jupiter.MockitoExtension;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;
import uk.co.jemos.podam.api.PodamFactory;
import uk.co.jemos.podam.api.PodamFactoryImpl;

import java.io.InputStream;
import java.lang.reflect.InvocationTargetException;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;

@ExtendWith(MockitoExtension.class)
@MockitoSettings(strictness = Strictness.LENIENT)
class ProjectServiceTest {

    @InjectMocks
    ProjectService projectService;

    @Mock
    CollectService collectService;

    @Mock
    ExternalParametersService externalParametersService;

    final PodamFactory factory = new PodamFactoryImpl();
    final VitamContext vitamContext = new VitamContext(1);
    ObjectMapper objectMapper = new ObjectMapper();

    private static final String PROJECT_ID = "PROJECT_ID_FOR_LIFE";

    @Test
    void shouldCreateProjectWithSuccess() throws VitamClientException, JsonProcessingException {
        // GIVEN
        final ProjectDto projectDto = factory.manufacturePojo(ProjectDto.class);
        RequestResponseOK<ProjectDto> responseFromVitam = new RequestResponseOK<>();
        responseFromVitam.setHttpCode(200);
        responseFromVitam.setHits(1, 1, 1, 1);
        responseFromVitam.addResult(projectDto);

        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(responseFromVitam)).build()
        );

        Mockito.when(collectService.initProject(any(), any())).thenReturn(mockResponse);

        // WHEN
        CollectProjectDto resultedProject = projectService.createProject(
            ProjectConverter.toVitamuiCollectProjectDto(projectDto),
            vitamContext
        );

        // THEN
        assertNotNull(resultedProject);
        assertEquals(projectDto.getName(), resultedProject.getName());
        assertEquals(projectDto.getArchivalAgreement(), resultedProject.getArchivalAgreement());
        assertEquals(projectDto.getLegalStatus(), resultedProject.getLegalStatus());
        assertEquals(projectDto.getAcquisitionInformation(), resultedProject.getAcquisitionInformation());
        assertEquals(projectDto.getUnitUp(), resultedProject.getUnitUp());
        assertEquals(projectDto.getTenant(), resultedProject.getTenant());
        assertEquals(projectDto.getAutomaticIngest(), resultedProject.getAutomaticIngest());
        // TODO : This is a bug in BackEnd : should get the correct status OPEN and not a random one sended in request!
        //        assertEquals("OPEN", resultedProject.getStatus());
    }

    @Test
    void shouldThrowExceptionWhenCreateProject() throws VitamClientException, JsonProcessingException {
        // GIVEN
        final ProjectDto projectDto = factory.manufacturePojo(ProjectDto.class);
        RequestResponse<ProjectDto> responseFromVitam = new RequestResponse<>() {
            @Override
            public Response toResponse() {
                return null;
            }
        };
        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(responseFromVitam)).build()
        );
        Mockito.when(collectService.initProject(any(), any())).thenReturn(mockResponse);

        // WHEN
        assertThrows(InternalServerException.class, () -> {
            projectService.createProject(ProjectConverter.toVitamuiCollectProjectDto(projectDto), vitamContext);
        });
    }

    @Test
    void shouldCreateTransactiontWithSuccess() throws VitamClientException, JsonProcessingException {
        // GIVEN
        final ProjectDto projectDto = factory.manufacturePojo(ProjectDto.class);
        projectDto.setAutomaticIngest(Boolean.TRUE);
        RequestResponseOK<ProjectDto> projectResponseFromVitam = new RequestResponseOK<>();
        projectResponseFromVitam.setHttpCode(200);
        projectResponseFromVitam.setHits(1, 1, 1, 1);
        projectResponseFromVitam.addResult(projectDto);
        RequestResponse<JsonNode> mockProjectResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(projectResponseFromVitam)).build()
        );
        Mockito.when(collectService.getProjectById(vitamContext, PROJECT_ID)).thenReturn(mockProjectResponse);

        final TransactionDto transactionDto = factory.manufacturePojo(TransactionDto.class);
        transactionDto.setAutomaticIngest(Boolean.TRUE);
        RequestResponseOK<TransactionDto> responseFromVitam = new RequestResponseOK<>();
        responseFromVitam.setHttpCode(200);
        responseFromVitam.setHits(1, 1, 1, 1);
        responseFromVitam.addResult(transactionDto);

        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(responseFromVitam)).build()
        );

        Mockito.when(collectService.initTransaction(eq(vitamContext), any(), eq(PROJECT_ID))).thenReturn(mockResponse);

        // WHEN
        CollectTransactionDto resultedTransaction = projectService.createTransactionForProject(
            TransactionConverter.toVitamUiDto(transactionDto),
            PROJECT_ID,
            vitamContext
        );

        // THEN
        assertNotNull(resultedTransaction);
        assertEquals(transactionDto.getName(), resultedTransaction.getName());
        assertEquals(transactionDto.getArchivalAgreement(), resultedTransaction.getArchivalAgreement());
        assertEquals(transactionDto.getLegalStatus(), resultedTransaction.getLegalStatus());
        assertEquals(transactionDto.getAcquisitionInformation(), resultedTransaction.getAcquisitionInformation());
        assertEquals(transactionDto.getProjectId(), resultedTransaction.getProjectId());

        // the transaction's automaticIngest flag must always reflect its parent project's, regardless of what the
        // caller sent (bug #17223)
        Mockito.verify(collectService).initTransaction(
            eq(vitamContext),
            Mockito.argThat(sentTransactionDto -> Boolean.TRUE.equals(sentTransactionDto.getAutomaticIngest())),
            eq(PROJECT_ID)
        );
    }

    @Test
    void shouldThrowExceptionWhenCreateTransaction() throws VitamClientException, JsonProcessingException {
        // GIVEN
        final ProjectDto projectDto = factory.manufacturePojo(ProjectDto.class);
        RequestResponseOK<ProjectDto> projectResponseFromVitam = new RequestResponseOK<>();
        projectResponseFromVitam.setHttpCode(200);
        projectResponseFromVitam.setHits(1, 1, 1, 1);
        projectResponseFromVitam.addResult(projectDto);
        RequestResponse<JsonNode> mockProjectResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(projectResponseFromVitam)).build()
        );
        Mockito.when(collectService.getProjectById(vitamContext, PROJECT_ID)).thenReturn(mockProjectResponse);

        final TransactionDto transactionDto = factory.manufacturePojo(TransactionDto.class);
        RequestResponse<ProjectDto> responseFromVitam = new RequestResponse<>() {
            @Override
            public Response toResponse() {
                return null;
            }
        };
        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(responseFromVitam)).build()
        );
        Mockito.when(collectService.initTransaction(eq(vitamContext), any(), eq(PROJECT_ID))).thenReturn(mockResponse);

        // WHEN
        assertThrows(
            InternalServerException.class,
            () ->
                projectService.createTransactionForProject(
                    TransactionConverter.toVitamUiDto(transactionDto),
                    PROJECT_ID,
                    vitamContext
                )
        );
    }

    @Test
    void shouldGetAllPaginatedProjectsWithoutCriteria() throws VitamClientException, JsonProcessingException {
        // GIVEN
        final List<ProjectDto> projects = factory.manufacturePojo(ArrayList.class, ProjectDto.class);
        RequestResponseOK<ProjectDto> responseFromVitam = new RequestResponseOK<>();
        responseFromVitam.setHttpCode(200);
        responseFromVitam.setHits(projects.size(), 1, 1000, projects.size());
        responseFromVitam.addAllResults(projects);
        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(responseFromVitam)).build()
        );
        Mockito.when(collectService.searchProject(eq(vitamContext), any(CriteriaProjectDto.class))).thenReturn(
            mockResponse
        );
        objectMapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        projectService = new ProjectService(collectService, objectMapper, externalParametersService);

        // WHEN
        PaginatedValuesDto<CollectProjectDto> paginatedProjects = projectService.getAllProjectsPaginated(
            1,
            1,
            Optional.empty(),
            Optional.empty(),
            Optional.empty(),
            vitamContext
        );

        // THEN
        assertNotNull(paginatedProjects);
        paginatedProjects.getValues().forEach(elmt -> assertNotNull(elmt.getId()));
    }

    @Test
    void shouldGetAllPaginatedProjectsWithCriteria()
        throws VitamClientException, JsonProcessingException, InvalidParseOperationException {
        // GIVEN
        final List<ProjectDto> projects = factory.manufacturePojo(ArrayList.class, ProjectDto.class);
        RequestResponseOK<ProjectDto> responseFromVitam = new RequestResponseOK<>();
        responseFromVitam.setHttpCode(200);
        responseFromVitam.setHits(projects.size(), 1, 1000, projects.size());
        responseFromVitam.addAllResults(projects);
        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(responseFromVitam)).build()
        );
        Mockito.when(collectService.searchProject(any(), any())).thenReturn(mockResponse);
        ObjectNode criteriaNode = JsonHandler.createObjectNode().put("testKey", "testValue");
        objectMapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        projectService = new ProjectService(collectService, objectMapper, externalParametersService);

        // WHEN
        PaginatedValuesDto<CollectProjectDto> paginatedProjects = projectService.getAllProjectsPaginated(
            1,
            1,
            Optional.of(JsonHandler.writeAsString(criteriaNode)),
            Optional.empty(),
            Optional.empty(),
            vitamContext
        );

        // THEN
        assertNotNull(paginatedProjects);
        paginatedProjects.getValues().forEach(elmt -> assertNotNull(elmt.getId()));
    }

    @Test
    void shouldReturnTotalElementsAndPageInfoWhenAccessContractAllowsEveryOriginatingAgency()
        throws VitamClientException, JsonProcessingException {
        // GIVEN
        Mockito.when(externalParametersService.retrieveAccessContract()).thenReturn(
            new AccessContractModel().setEveryOriginatingAgency(true)
        );
        final List<ProjectDto> projects = factory.manufacturePojo(ArrayList.class, ProjectDto.class);
        RequestResponseOK<ProjectDto> responseFromVitam = new RequestResponseOK<>();
        responseFromVitam.setHttpCode(200);
        responseFromVitam.setHits(projects.size(), 1, 1000, projects.size());
        responseFromVitam.addAllResults(projects);
        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(responseFromVitam)).build()
        );
        Mockito.when(collectService.searchProject(eq(vitamContext), any(CriteriaProjectDto.class))).thenReturn(
            mockResponse
        );
        objectMapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        projectService = new ProjectService(collectService, objectMapper, externalParametersService);

        // WHEN
        PaginatedValuesDto<CollectProjectDto> paginatedProjects = projectService.getAllProjectsPaginated(
            1,
            1,
            Optional.empty(),
            Optional.empty(),
            Optional.empty(),
            vitamContext
        );

        // THEN
        assertEquals(projects.size(), paginatedProjects.getValues().size());
        assertEquals(projects.size(), paginatedProjects.getTotalElements());
        assertEquals(1, paginatedProjects.getPageNum());
        assertEquals(ProjectService.MAX_RESULTS, paginatedProjects.getPageSize());
        assertEquals(false, paginatedProjects.isHasMore());
    }

    @Test
    void shouldThrowExceptionWhenGetAllPaginatedProjects() throws VitamClientException, JsonProcessingException {
        // GIVEN
        Mockito.when(externalParametersService.retrieveAccessContract()).thenThrow(VitamClientException.class);

        // WHEN
        assertThrows(
            InternalServerException.class,
            () ->
                projectService.getAllProjectsPaginated(
                    1,
                    1,
                    Optional.empty(),
                    Optional.empty(),
                    Optional.empty(),
                    vitamContext
                )
        );
    }

    @Test
    void shouldStreamUploadWithSuccess() throws VitamClientException {
        // GIVEN
        Mockito.when(collectService.uploadProjectZip(any(), any(), any(), any())).thenReturn(new RequestResponseOK());
        InputStream csvFileInputStream =
            ProjectService.class.getClassLoader()
                .getResourceAsStream("data/updateCollectArchiveUnits/collect_metadata.csv");

        // THEN
        assertDoesNotThrow(
            () ->
                projectService.streamingUpload(
                    csvFileInputStream,
                    "FAKE_TRANSACTION_ID",
                    null,
                    "FAKE_VALUE",
                    vitamContext
                )
        );
    }

    @Test
    void shouldThrowExceptionWhenStreamUpload() throws VitamClientException, JsonProcessingException {
        // GIVEN
        VitamClientException exception = new VitamClientException("error message");
        List<VitamErrorDetails> errorDetailsList = List.of(new VitamErrorDetails("ERROR_KEY", null));
        exception.setVitamError(
            new VitamError<>("BAD_REQUEST")
                .setHttpCode(400)
                .setContext("Collect")
                .setMessage("error message")
                .setErrorsDetails(errorDetailsList)
        );
        Mockito.when(collectService.uploadProjectZip(any(), any(), any(), any())).thenThrow(exception);
        InputStream csvFileInputStream =
            ProjectService.class.getClassLoader()
                .getResourceAsStream("data/updateCollectArchiveUnits/collect_metadata.csv");

        JsonNode expectedResponse = objectMapper.readTree(
            "{\n" +
            "  \"httpCode\" : 400,\n" +
            "  \"code\" : \"BAD_REQUEST\",\n" +
            "  \"context\" : \"Collect\",\n" +
            "  \"message\" : \"error message\",\n" +
            "  \"errorsDetails\" : [ {\n" +
            "    \"key\" : \"ERROR_KEY\"\n" +
            "  } ]\n" +
            "}"
        );

        // THEN

        JsonNode response = projectService.streamingUpload(
            csvFileInputStream,
            "FAKE_TRANSACTION_ID",
            null,
            "FAKE_VALUE",
            vitamContext
        );

        assertNotNull(response);
        assertEquals(response, expectedResponse);
    }

    @Test
    void shouldThrowInsufficientStorageExceptionWhenStreamUploadZipQuotaExceeded() throws VitamClientException {
        // GIVEN
        final String quotaMessage =
            "The storage quota allocated to your tenant has been reached. Please contact the administrator.";
        VitamClientException exception = new VitamClientException(quotaMessage);
        exception.setVitamError(new VitamError<>("INSUFFICIENT_STORAGE").setHttpCode(507).setMessage(quotaMessage));
        Mockito.when(collectService.uploadProjectZip(any(), any(), any(), any())).thenThrow(exception);
        InputStream csvFileInputStream =
            ProjectService.class.getClassLoader()
                .getResourceAsStream("data/updateCollectArchiveUnits/collect_metadata.csv");

        // THEN
        InsufficientStorageException thrown = assertThrows(
            InsufficientStorageException.class,
            () ->
                projectService.streamingUpload(
                    csvFileInputStream,
                    "FAKE_TRANSACTION_ID",
                    null,
                    "FAKE_VALUE",
                    vitamContext
                )
        );
        assertEquals(quotaMessage, thrown.getMessage());
    }

    @Test
    void shouldThrowInsufficientStorageExceptionWhenStreamUploadSipQuotaExceeded() throws VitamClientException {
        // GIVEN
        final String quotaMessage =
            "The storage quota allocated to your tenant has been reached. Please contact the administrator.";
        VitamClientException exception = new VitamClientException(quotaMessage);
        exception.setVitamError(new VitamError<>("INSUFFICIENT_STORAGE").setHttpCode(507).setMessage(quotaMessage));
        Mockito.when(collectService.uploadSipToTransaction(any(), any(), any(), any())).thenThrow(exception);
        InputStream csvFileInputStream =
            ProjectService.class.getClassLoader()
                .getResourceAsStream("data/updateCollectArchiveUnits/collect_metadata.csv");

        // THEN
        InsufficientStorageException thrown = assertThrows(
            InsufficientStorageException.class,
            () -> projectService.streamingUploadSip(csvFileInputStream, "FAKE_TRANSACTION_ID", null, vitamContext)
        );
        assertEquals(quotaMessage, thrown.getMessage());
    }

    @Test
    void shouldUpdateProjectDescriptionWithSuccess()
        throws VitamClientException, JsonProcessingException, InvocationTargetException, IllegalAccessException {
        // GIVEN
        final ProjectDto projectDto = factory.manufacturePojo(ProjectDto.class);
        RequestResponseOK<ProjectDto> responseFromVitam = new RequestResponseOK<>();
        responseFromVitam.setHttpCode(200);
        responseFromVitam.setHits(1, 1, 1, 1);
        responseFromVitam.addResult(projectDto);

        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(responseFromVitam)).build()
        );

        Mockito.when(collectService.getProjectById(vitamContext, PROJECT_ID)).thenReturn(mockResponse);
        Mockito.when(collectService.updateProject(vitamContext, projectDto)).thenReturn(mockResponse);

        // WHEN
        final CollectProjectDto vitamuiCollectProjectDto = ProjectConverter.toVitamuiCollectProjectDto(projectDto);
        final CollectProjectDescriptionDto projectDescriptionDto = new CollectProjectDescriptionDto();
        BeanUtils.copyProperties(projectDescriptionDto, vitamuiCollectProjectDto);

        CollectProjectDto updatedProject = projectService.updateDescription(
            PROJECT_ID,
            projectDescriptionDto,
            vitamContext
        );

        // THEN
        assertNotNull(updatedProject);
        assertEquals(projectDto.getName(), updatedProject.getName());
        assertEquals(projectDto.getArchivalAgreement(), updatedProject.getArchivalAgreement());
        assertEquals(projectDto.getLegalStatus(), updatedProject.getLegalStatus());
        assertEquals(projectDto.getAcquisitionInformation(), updatedProject.getAcquisitionInformation());
        assertEquals(projectDto.getUnitUp(), updatedProject.getUnitUp());
    }

    @Test
    void shouldThrowExceptionWhenUpdateProject()
        throws VitamClientException, JsonProcessingException, InvocationTargetException, IllegalAccessException {
        // GIVEN
        final ProjectDto projectDto = factory.manufacturePojo(ProjectDto.class);
        RequestResponse<ProjectDto> responseFromVitam = new RequestResponse<>() {
            @Override
            public Response toResponse() {
                return null;
            }
        };
        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(responseFromVitam)).build()
        );

        Mockito.when(collectService.getProjectById(vitamContext, PROJECT_ID)).thenReturn(mockResponse);
        Mockito.when(collectService.updateProject(vitamContext, projectDto)).thenReturn(mockResponse);

        final CollectProjectDto vitamuiCollectProjectDto = ProjectConverter.toVitamuiCollectProjectDto(projectDto);
        final CollectProjectDescriptionDto projectDescriptionDto = new CollectProjectDescriptionDto();
        BeanUtils.copyProperties(projectDescriptionDto, vitamuiCollectProjectDto);

        // THEN
        assertThrows(
            InternalServerException.class,
            () -> projectService.updateDescription(PROJECT_ID, projectDescriptionDto, vitamContext)
        );
    }

    @Test
    void shouldGetProjectByIdWithSuccess() throws VitamClientException, JsonProcessingException {
        // GIVEN
        final ProjectDto projectDto = factory.manufacturePojo(ProjectDto.class);
        RequestResponseOK<ProjectDto> responseFromVitam = new RequestResponseOK<>();
        responseFromVitam.setHttpCode(200);
        responseFromVitam.setHits(1, 1, 1, 1);
        responseFromVitam.addResult(projectDto);

        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(responseFromVitam)).build()
        );

        Mockito.when(collectService.getProjectById(vitamContext, PROJECT_ID)).thenReturn(mockResponse);

        // WHEN
        CollectProjectDto updatedProject = projectService.getProjectById(PROJECT_ID, vitamContext);

        // THEN
        assertNotNull(updatedProject);
        assertEquals(projectDto.getName(), updatedProject.getName());
        assertEquals(projectDto.getArchivalAgreement(), updatedProject.getArchivalAgreement());
        assertEquals(projectDto.getLegalStatus(), updatedProject.getLegalStatus());
        assertEquals(projectDto.getAcquisitionInformation(), updatedProject.getAcquisitionInformation());
        assertEquals(projectDto.getUnitUp(), updatedProject.getUnitUp());
    }

    @Test
    void shouldThrowExceptionWhenGetProjectById() throws VitamClientException, JsonProcessingException {
        // GIVEN
        RequestResponse<ProjectDto> responseFromVitam = new RequestResponse<>() {
            @Override
            public Response toResponse() {
                return null;
            }
        };
        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(responseFromVitam)).build()
        );

        Mockito.when(collectService.getProjectById(vitamContext, PROJECT_ID)).thenReturn(mockResponse);

        // THEN
        assertThrows(VitamClientException.class, () -> projectService.getProjectById(PROJECT_ID, vitamContext));
    }

    @Test
    void shouldDeleteProjectWithSuccess() throws VitamClientException, JsonProcessingException {
        // GIVEN
        RequestResponseOK<ProjectDto> responseFromVitam = new RequestResponseOK<>();
        responseFromVitam.setHttpCode(200);
        responseFromVitam.setHits(1, 1, 1, 1);
        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(responseFromVitam)).build()
        );
        Mockito.when(collectService.deleteProjectById(vitamContext, PROJECT_ID)).thenReturn(mockResponse);

        // THEN
        assertDoesNotThrow(() -> projectService.deleteProjectById(PROJECT_ID, vitamContext));
    }

    @Test
    void shouldThrowExceptionWhenDeleteProject() throws VitamClientException, JsonProcessingException {
        // GIVEN
        Mockito.when(collectService.deleteProjectById(vitamContext, PROJECT_ID)).thenThrow(VitamClientException.class);

        // THEN
        assertThrows(VitamClientException.class, () -> projectService.deleteProjectById(PROJECT_ID, vitamContext));
    }

    @Test
    void shouldGetAllPaginatedTransactions() throws VitamClientException, JsonProcessingException {
        // GIVEN
        final List<TransactionDto> transactionDtos = factory.manufacturePojo(ArrayList.class, TransactionDto.class);
        RequestResponseOK<TransactionDto> responseFromVitam = new RequestResponseOK<>();
        responseFromVitam.setHttpCode(200);
        responseFromVitam.setHits(transactionDtos.size(), 1, 1000, transactionDtos.size());
        responseFromVitam.addAllResults(transactionDtos);
        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(responseFromVitam)).build()
        );
        Mockito.when(collectService.getTransactionsByProject(PROJECT_ID, vitamContext)).thenReturn(mockResponse);
        objectMapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        projectService = new ProjectService(collectService, objectMapper, externalParametersService);

        // WHEN
        PaginatedValuesDto<CollectTransactionDto> fakePaginatedTransactions =
            projectService.getTransactionsByProjectPaginated(
                PROJECT_ID,
                1,
                1,
                Optional.empty(),
                Optional.empty(),
                vitamContext
            );

        // THEN
        assertNotNull(fakePaginatedTransactions);
        fakePaginatedTransactions.getValues().forEach(elmt -> assertNotNull(elmt.getId()));
    }

    @Test
    void shouldThrowExceptionWhenGetTransactionsPaginated() throws VitamClientException, JsonProcessingException {
        // GIVEN
        RequestResponse<ProjectDto> responseFromVitam = new RequestResponse<>() {
            @Override
            public Response toResponse() {
                return null;
            }
        };
        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(responseFromVitam)).build()
        );
        Mockito.when(collectService.getTransactionsByProject(PROJECT_ID, vitamContext)).thenReturn(mockResponse);

        // WHEN
        assertThrows(
            VitamClientException.class,
            () ->
                projectService.getTransactionsByProjectPaginated(
                    PROJECT_ID,
                    1,
                    1,
                    Optional.empty(),
                    Optional.empty(),
                    vitamContext
                )
        );
    }

    @Test
    void shouldGetLastTransactionByProjectIdWithSuccess() throws VitamClientException, JsonProcessingException {
        // GIVEN
        final List<TransactionDto> transactionDtos = factory.manufacturePojo(ArrayList.class, TransactionDto.class);
        RequestResponseOK<TransactionDto> responseFromVitam = new RequestResponseOK<>();
        responseFromVitam.setHttpCode(200);
        responseFromVitam.setHits(transactionDtos.size(), 1, 1000, transactionDtos.size());
        responseFromVitam.addAllResults(transactionDtos);
        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(responseFromVitam)).build()
        );
        objectMapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        projectService = new ProjectService(collectService, objectMapper, externalParametersService);

        Mockito.when(collectService.getLastTransactionForProjectId(vitamContext, PROJECT_ID)).thenReturn(mockResponse);

        // WHEN
        CollectTransactionDto lastTransaction = projectService.getLastTransactionForProjectId(PROJECT_ID, vitamContext);

        // THEN
        assertNotNull(lastTransaction);
        final TransactionDto lastTransactionDto = transactionDtos.get(transactionDtos.size() - 1);
        assertEquals(lastTransactionDto.getName(), lastTransaction.getName());
        assertEquals(lastTransactionDto.getArchivalAgreement(), lastTransaction.getArchivalAgreement());
        assertEquals(lastTransactionDto.getLegalStatus(), lastTransaction.getLegalStatus());
        assertEquals(lastTransactionDto.getAcquisitionInformation(), lastTransaction.getAcquisitionInformation());
        assertEquals(lastTransactionDto.getProjectId(), lastTransaction.getProjectId());
    }

    @Test
    void shouldThrowExceptionWhenGetLastTransactionByProjectId() throws VitamClientException, JsonProcessingException {
        // GIVEN
        objectMapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        projectService = new ProjectService(collectService, objectMapper, externalParametersService);

        Mockito.when(collectService.getLastTransactionForProjectId(vitamContext, PROJECT_ID)).thenThrow(
            VitamClientException.class
        );

        // THEN
        assertThrows(
            VitamClientException.class,
            () -> projectService.getLastTransactionForProjectId(PROJECT_ID, vitamContext)
        );
    }
}
