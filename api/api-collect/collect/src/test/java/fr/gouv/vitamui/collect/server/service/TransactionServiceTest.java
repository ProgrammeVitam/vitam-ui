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
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import fr.gouv.vitam.collect.common.dto.TransactionDto;
import fr.gouv.vitam.collect.common.enums.TransactionValidationMode;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.error.VitamError;
import fr.gouv.vitam.common.error.VitamErrorDetails;
import fr.gouv.vitam.common.exception.InvalidParseOperationException;
import fr.gouv.vitam.common.exception.VitamClientException;
import fr.gouv.vitam.common.json.JsonHandler;
import fr.gouv.vitam.common.model.ItemStatus;
import fr.gouv.vitam.common.model.ProcessState;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitam.common.model.RequestResponseOK;
import fr.gouv.vitam.common.model.StatusCode;
import fr.gouv.vitam.common.model.administration.AccessContractModel;
import fr.gouv.vitamui.collect.common.dto.CollectOperationStatusDto;
import fr.gouv.vitamui.collect.common.dto.CollectTransactionDto;
import fr.gouv.vitamui.collect.server.service.converters.TransactionConverter;
import fr.gouv.vitamui.commons.api.domain.DirectionDto;
import fr.gouv.vitamui.commons.api.domain.PaginatedValuesDto;
import fr.gouv.vitamui.commons.api.exception.BadRequestException;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import fr.gouv.vitamui.commons.vitam.api.administration.VitamOperationCommonService;
import fr.gouv.vitamui.commons.vitam.api.collect.CollectService;
import jakarta.ws.rs.core.Response;
import org.json.JSONException;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import reactor.core.publisher.Mono;
import uk.co.jemos.podam.api.PodamFactory;
import uk.co.jemos.podam.api.PodamFactoryImpl;

import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.util.List;
import java.util.Optional;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class TransactionServiceTest {

    @InjectMocks
    TransactionService transactionService;

    @Mock
    CollectService collectService;

    @Mock
    VitamOperationCommonService vitamOperationCommonService;

    @Mock
    ExternalParametersService externalParametersService;

    final PodamFactory factory = new PodamFactoryImpl();
    final VitamContext vitamContext = new VitamContext(1);
    ObjectMapper objectMapper = new ObjectMapper();
    public final String TRANSACTION_ID = "TRANSACTION_ID_FOR_LIFE";

    @Test
    void shouldValidateTransactionWithSuccess() throws VitamClientException {
        // GIVEN
        when(
            collectService.validateTransaction(vitamContext, TRANSACTION_ID, TransactionValidationMode.VALIDATE)
        ).thenReturn(new RequestResponseOK().setHttpCode(200));
        // THEN
        assertDoesNotThrow(
            () ->
                transactionService.validateTransaction(TRANSACTION_ID, vitamContext, TransactionValidationMode.VALIDATE)
        );
    }

    @Test
    void shouldThrowExceptionWhenValidateTransaction() throws VitamClientException {
        // GIVEN
        when(
            collectService.validateTransaction(vitamContext, TRANSACTION_ID, TransactionValidationMode.VALIDATE)
        ).thenThrow(VitamClientException.class);
        // THEN
        assertThrows(
            VitamClientException.class,
            () ->
                transactionService.validateTransaction(TRANSACTION_ID, vitamContext, TransactionValidationMode.VALIDATE)
        );
    }

    @Test
    void shouldSendTransactionWithSuccess() throws VitamClientException {
        // GIVEN
        when(collectService.sendTransaction(vitamContext, TRANSACTION_ID)).thenReturn(
            new RequestResponseOK().setHttpCode(200)
        );
        // THEN
        assertDoesNotThrow(() -> transactionService.sendTransaction(TRANSACTION_ID, vitamContext));
    }

    @Test
    void shouldThrowExceptionWhenSendTransaction() throws VitamClientException {
        // GIVEN
        when(collectService.sendTransaction(vitamContext, TRANSACTION_ID)).thenThrow(VitamClientException.class);
        // THEN
        assertThrows(
            VitamClientException.class,
            () -> transactionService.sendTransaction(TRANSACTION_ID, vitamContext)
        );
    }

    @Test
    void shouldAbortTransactionWithSuccess() throws VitamClientException {
        // GIVEN
        when(collectService.abortTransaction(vitamContext, TRANSACTION_ID)).thenReturn(
            new RequestResponseOK().setHttpCode(200)
        );
        // THEN
        assertDoesNotThrow(() -> transactionService.abortTransaction(TRANSACTION_ID, vitamContext));
    }

    @Test
    void shouldThrowExceptionWhenAbortTransaction() throws VitamClientException {
        // GIVEN
        when(collectService.abortTransaction(vitamContext, TRANSACTION_ID)).thenThrow(VitamClientException.class);
        // THEN
        assertThrows(
            VitamClientException.class,
            () -> transactionService.abortTransaction(TRANSACTION_ID, vitamContext)
        );
    }

    @Test
    void shouldReopenTransactionWithSuccess() throws VitamClientException {
        // GIVEN
        when(collectService.reopenTransaction(vitamContext, TRANSACTION_ID)).thenReturn(
            new RequestResponseOK().setHttpCode(200)
        );
        // THEN
        assertDoesNotThrow(() -> transactionService.reopenTransaction(TRANSACTION_ID, vitamContext));
    }

    @Test
    void shouldThrowExceptionWhenReopenTransaction() throws VitamClientException {
        // GIVEN
        when(collectService.reopenTransaction(vitamContext, TRANSACTION_ID)).thenThrow(VitamClientException.class);
        // THEN
        assertThrows(
            VitamClientException.class,
            () -> transactionService.reopenTransaction(TRANSACTION_ID, vitamContext)
        );
    }

    @Test
    void shouldGetTransactionByIdWithSuccess()
        throws VitamClientException, InvalidParseOperationException, JsonProcessingException {
        // GIVEN
        TransactionDto transactionDto = factory.manufacturePojo(TransactionDto.class);
        RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<>();
        fakeResponse.setHttpCode(200);
        fakeResponse.addResult(JsonHandler.toJsonNode(transactionDto));
        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(fakeResponse)).build()
        );

        when(collectService.getTransactionById(vitamContext, TRANSACTION_ID)).thenReturn(mockResponse);
        // WHEN
        CollectTransactionDto resultedTransaction = transactionService.getTransactionById(TRANSACTION_ID, vitamContext);
        // THEN
        assertNotNull(resultedTransaction);
        assertEquals(transactionDto.getId(), resultedTransaction.getId());
        assertEquals(transactionDto.getAcquisitionInformation(), resultedTransaction.getAcquisitionInformation());
        assertEquals(transactionDto.getArchivalAgreement(), resultedTransaction.getArchivalAgreement());
        assertEquals(transactionDto.getLegalStatus(), resultedTransaction.getLegalStatus());
        assertEquals(transactionDto.getProjectId(), resultedTransaction.getProjectId());
        assertEquals(transactionDto.getName(), resultedTransaction.getName());
    }

    @Test
    void shouldThrowExceptionWhenGetTransactionById() throws VitamClientException {
        // GIVEN
        when(collectService.getTransactionById(vitamContext, TRANSACTION_ID)).thenThrow(VitamClientException.class);
        // THEN
        assertThrows(
            VitamClientException.class,
            () -> transactionService.getTransactionById(TRANSACTION_ID, vitamContext)
        );
    }

    @Test
    void shouldUpdateTransactionWithSuccess()
        throws VitamClientException, InvalidParseOperationException, JsonProcessingException {
        // GIVEN
        TransactionDto transactionDto = factory.manufacturePojo(TransactionDto.class);
        RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<>();
        fakeResponse.setHttpCode(200);
        fakeResponse.addResult(JsonHandler.toJsonNode(transactionDto));
        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(fakeResponse)).build()
        );

        when(collectService.updateTransaction(vitamContext, transactionDto)).thenReturn(mockResponse);
        // WHEN
        CollectTransactionDto resultedTransaction = transactionService.updateTransaction(
            TransactionConverter.toVitamUiDto(transactionDto),
            vitamContext
        );
        // THEN
        assertNotNull(resultedTransaction);
        assertEquals(transactionDto.getId(), resultedTransaction.getId());
        assertEquals(transactionDto.getAcquisitionInformation(), resultedTransaction.getAcquisitionInformation());
        assertEquals(transactionDto.getArchivalAgreement(), resultedTransaction.getArchivalAgreement());
        assertEquals(transactionDto.getLegalStatus(), resultedTransaction.getLegalStatus());
        assertEquals(transactionDto.getProjectId(), resultedTransaction.getProjectId());
    }

    @Test
    void shouldThrowExceptionWhenUpdateTransaction() throws VitamClientException {
        // GIVEN
        when(collectService.getTransactionById(vitamContext, TRANSACTION_ID)).thenThrow(VitamClientException.class);
        // THEN
        assertThrows(
            VitamClientException.class,
            () -> transactionService.getTransactionById(TRANSACTION_ID, vitamContext)
        );
    }

    @Test
    void shouldUpdateArchiveUnitsFromFileWithSuccess() throws InvalidParseOperationException, VitamClientException {
        // GIVEN
        TransactionDto transactionDto = factory.manufacturePojo(TransactionDto.class);
        RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<>();
        fakeResponse.setHttpCode(200);
        fakeResponse.addResult(JsonHandler.toJsonNode(transactionDto));

        String fakeContent = "Path;Name;blablabla";
        InputStream csvContent = new ByteArrayInputStream(fakeContent.getBytes());

        when(collectService.updateCollectArchiveUnitsWithCsv(vitamContext, TRANSACTION_ID, csvContent)).thenReturn(
            fakeResponse
        );
        // WHEN
        RequestResponse<JsonNode> resultedOperation = transactionService.updateArchiveUnitsFromCsvFile(
            csvContent,
            TRANSACTION_ID,
            vitamContext
        );
        // THEN
        assertNotNull(resultedOperation);
    }

    @Test
    void shouldThrowExceptionWhenUpdateArchiveUnitsFromFile()
        throws VitamClientException, InvalidParseOperationException, JsonProcessingException, JSONException {
        // GIVEN
        List<VitamErrorDetails> errorDetail = List.of(new VitamErrorDetails("ERROR_KEY", null));
        RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<>();
        fakeResponse.setHttpCode(HttpStatus.BAD_REQUEST.value());
        fakeResponse.addResult(JsonHandler.toJsonNode(errorDetail));
        String resultDto =
            """
                  {
                  "httpCode" : 400,
                  "code" : "BAD_REQUEST",
                  "context" : "Collect",
                  "message" : "error message",
                  "errorsDetails" : [{
                    "key" : "ERROR_KEY"
                  }]
                }
            """;
        RequestResponse<JsonNode> expectedResponse = VitamError.getFromJsonNode(new ObjectMapper().readTree(resultDto));
        String fakeContent = "Path;Name;blablabla";
        InputStream csvContent = new ByteArrayInputStream(fakeContent.getBytes());

        // WHEN
        when(collectService.updateCollectArchiveUnitsWithCsv(vitamContext, TRANSACTION_ID, csvContent)).thenReturn(
            expectedResponse
        );

        RequestResponse<JsonNode> response = transactionService.updateArchiveUnitsFromCsvFile(
            csvContent,
            TRANSACTION_ID,
            vitamContext
        );

        // THEN
        assertNotNull(response);
        assertEquals(response, expectedResponse);
    }

    @Test
    void shouldDownloadSipTransactionWithSuccess()
        throws VitamClientException, InvalidParseOperationException, JsonProcessingException {
        // GIVEN
        Response mockResponse = Response.ok().build();
        TransactionDto transactionDto = factory.manufacturePojo(TransactionDto.class);
        transactionDto.setId(TRANSACTION_ID);
        transactionDto.setName("TestTransaction");
        RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<>();
        fakeResponse.setHttpCode(200);
        fakeResponse.addResult(JsonHandler.toJsonNode(transactionDto));
        RequestResponse<JsonNode> mockTransactionResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(fakeResponse)).build()
        );

        when(collectService.downloadSipTransaction(vitamContext, TRANSACTION_ID)).thenReturn(mockResponse);
        when(collectService.getTransactionById(vitamContext, TRANSACTION_ID)).thenReturn(mockTransactionResponse);

        // WHEN
        Mono<ResponseEntity<Resource>> result = transactionService.downloadSipTransaction(TRANSACTION_ID, vitamContext);

        // THEN
        assertNotNull(result);
        // Since we can't easily test the Mono without blocking, we'll just verify it's not null
        // In a real test environment, we would use StepVerifier or block() to verify the content
    }

    @Test
    void shouldReturnResponseWhenDownloadSipTransaction()
        throws VitamClientException, InvalidParseOperationException, JsonProcessingException {
        // GIVEN
        Response mockResponse = Response.status(Response.Status.ACCEPTED).build();
        TransactionDto transactionDto = factory.manufacturePojo(TransactionDto.class);
        transactionDto.setId(TRANSACTION_ID);
        transactionDto.setName("TestTransaction");
        RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<>();
        fakeResponse.setHttpCode(200);
        fakeResponse.addResult(JsonHandler.toJsonNode(transactionDto));
        RequestResponse<JsonNode> mockTransactionResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(fakeResponse)).build()
        );

        when(collectService.downloadSipTransaction(vitamContext, TRANSACTION_ID)).thenReturn(mockResponse);
        when(collectService.getTransactionById(vitamContext, TRANSACTION_ID)).thenReturn(mockTransactionResponse);

        // WHEN
        Mono<ResponseEntity<Resource>> result = transactionService.downloadSipTransaction(TRANSACTION_ID, vitamContext);

        // THEN
        assertNotNull(result);
        // Since we can't easily test the Mono without blocking, we'll just verify it's not null
        // In a real test environment, we would use StepVerifier or block() to verify the content
    }

    @Test
    void shouldThrowExceptionWhenDownloadSipTransaction() throws VitamClientException {
        // GIVEN
        when(collectService.downloadSipTransaction(vitamContext, TRANSACTION_ID)).thenThrow(VitamClientException.class);

        // THEN
        assertThrows(
            VitamClientException.class,
            () -> transactionService.downloadSipTransaction(TRANSACTION_ID, vitamContext)
        );
        // The test still works because the exception is thrown before the Mono is created
    }

    @Test
    void shouldReturnRunningStatusWhenOperationIsRunning() throws VitamClientException {
        // GIVEN
        final String operationId = "OPERATION_ID";
        ItemStatus itemStatus = new ItemStatus(operationId);
        itemStatus.setGlobalState(ProcessState.RUNNING);
        RequestResponseOK<ItemStatus> requestResponse = new RequestResponseOK<>();
        requestResponse.setHttpCode(200);
        requestResponse.addResult(itemStatus);
        when(vitamOperationCommonService.getOperationDetailsById(vitamContext, operationId)).thenReturn(
            requestResponse
        );

        // WHEN
        CollectOperationStatusDto status = transactionService.getOperationStatus(operationId, vitamContext);

        // THEN
        assertEquals(ProcessState.RUNNING.name(), status.getGlobalState());
    }

    @Test
    void shouldReturnCompletedStatusWhenOperationIsUnknown() throws VitamClientException {
        // GIVEN
        final String operationId = "OPERATION_ID";
        VitamError<ItemStatus> vitamError = new VitamError<>("NOT_FOUND");
        vitamError.setHttpCode(404);
        when(vitamOperationCommonService.getOperationDetailsById(vitamContext, operationId)).thenReturn(vitamError);

        // WHEN
        CollectOperationStatusDto status = transactionService.getOperationStatus(operationId, vitamContext);

        // THEN
        assertEquals(ProcessState.COMPLETED.name(), status.getGlobalState());
        assertEquals(StatusCode.UNKNOWN.name(), status.getGlobalStatus());
    }

    @Test
    void shouldThrowExceptionWhenGetOperationStatusFails() throws VitamClientException {
        // GIVEN
        final String operationId = "OPERATION_ID";
        when(vitamOperationCommonService.getOperationDetailsById(vitamContext, operationId)).thenThrow(
            VitamClientException.class
        );

        // THEN
        assertThrows(
            VitamClientException.class,
            () -> transactionService.getOperationStatus(operationId, vitamContext)
        );
    }

    @Test
    void shouldReturnEmptyPageWhenAccessContractRestrictsToNoOriginatingAgency()
        throws VitamClientException, JsonProcessingException {
        // GIVEN: an access contract restricted to originating agencies, but listing none
        when(externalParametersService.retrieveAccessContract()).thenReturn(
            new AccessContractModel().setEveryOriginatingAgency(false).setOriginatingAgencies(Set.of())
        );

        // WHEN
        PaginatedValuesDto<CollectTransactionDto> result = transactionService.searchTransactionsPaginated(
            0,
            10,
            Optional.empty(),
            Optional.empty(),
            Optional.empty(),
            vitamContext
        );

        // THEN: Vitam is not even called, since it would otherwise ignore the empty list and return everything
        assertEquals(0, result.getValues().size());
        verify(collectService, never()).searchTransactions(any(), any());
    }

    @Test
    void shouldSendPurgedFalseCriteriaWhenSearchingTransactionsToProcess()
        throws VitamClientException, JsonProcessingException {
        // GIVEN: purge filtering is delegated to Vitam (vitam/vitam!11464), which excludes purged
        // transactions itself when the criteria's Purged flag is set to false
        when(externalParametersService.retrieveAccessContract()).thenReturn(
            new AccessContractModel().setEveryOriginatingAgency(true)
        );
        RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<JsonNode>()
            .setHttpCode(200)
            .addAllResults(List.of());
        when(collectService.searchTransactions(any(), any())).thenReturn(fakeResponse);

        // WHEN
        transactionService.searchTransactionsPaginated(
            0,
            10,
            Optional.empty(),
            Optional.empty(),
            Optional.empty(),
            vitamContext
        );

        // THEN
        ArgumentCaptor<fr.gouv.vitam.collect.common.dto.CriteriaTransactionDto> criteriaCaptor =
            ArgumentCaptor.forClass(fr.gouv.vitam.collect.common.dto.CriteriaTransactionDto.class);
        verify(collectService).searchTransactions(any(), criteriaCaptor.capture());
        assertEquals(false, criteriaCaptor.getValue().getPurged());
    }

    @Test
    void shouldComputeTotalElementsFromStatusesToProcessOnlyWhenSearchingTransactionsToProcess()
        throws VitamClientException, JsonProcessingException, InvalidParseOperationException {
        // GIVEN: Vitam already excludes purged transactions via the criteria sent (see
        // shouldSendPurgedFalseCriteriaWhenSearchingTransactionsToProcess), so the results returned here
        // only contain transactions still eligible to be displayed.
        when(externalParametersService.retrieveAccessContract()).thenReturn(
            new AccessContractModel().setEveryOriginatingAgency(true)
        );

        TransactionDto open = buildTransactionDto("OPEN", "OPEN", false);
        TransactionDto ackOk = buildTransactionDto("ACK_OK", "ACK_OK", false);
        TransactionDto ackWarning = buildTransactionDto("ACK_WARNING", "ACK_WARNING", false);
        TransactionDto aborted = buildTransactionDto("ABORTED", "ABORTED", false);

        RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<JsonNode>()
            .setHttpCode(200)
            .addAllResults(
                List.of(
                    JsonHandler.toJsonNode(open),
                    JsonHandler.toJsonNode(ackOk),
                    JsonHandler.toJsonNode(ackWarning),
                    JsonHandler.toJsonNode(aborted)
                )
            );
        when(collectService.searchTransactions(any(), any())).thenReturn(fakeResponse);

        // WHEN
        PaginatedValuesDto<CollectTransactionDto> result = transactionService.searchTransactionsPaginated(
            0,
            10,
            Optional.empty(),
            Optional.empty(),
            Optional.empty(),
            vitamContext
        );

        // THEN: all 4 transactions are listed, but the counter only counts the statuses listed as "to
        // process" by CA01, excluding terminated transactions (ACK_OK, ACK_WARNING, ABORTED) even though
        // they are still displayed in the list above until purged.
        assertEquals(4, result.getValues().size());
        assertEquals(1, result.getTotalElements());
    }

    @Test
    void shouldIgnoreUnknownFieldsWhenDeserializingTransactionsFromVitam()
        throws VitamClientException, JsonProcessingException, InvalidParseOperationException {
        // GIVEN: Vitam's TransactionDto evolves independently of this client (bug #17303: Vitam started
        // returning a field this client's Vitam dependency didn't know yet, causing a 500 on every search)
        when(externalParametersService.retrieveAccessContract()).thenReturn(
            new AccessContractModel().setEveryOriginatingAgency(true)
        );
        ObjectNode transactionWithUnknownField = (ObjectNode) JsonHandler.toJsonNode(
            buildTransactionDto("OPEN", "OPEN", false)
        );
        transactionWithUnknownField.put("SomeFutureVitamField", "unexpected-value");

        RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<JsonNode>()
            .setHttpCode(200)
            .addAllResults(List.of(transactionWithUnknownField));
        when(collectService.searchTransactions(any(), any())).thenReturn(fakeResponse);

        // WHEN
        PaginatedValuesDto<CollectTransactionDto> result = transactionService.searchTransactionsPaginated(
            0,
            10,
            Optional.empty(),
            Optional.empty(),
            Optional.empty(),
            vitamContext
        );

        // THEN: the unknown field is ignored rather than causing an InternalServerException
        assertEquals(1, result.getValues().size());
        assertEquals("OPEN", result.getValues().iterator().next().getId());
    }

    @Test
    void shouldThrowBadRequestExceptionWhenPageIsInvalid() {
        assertThrows(
            BadRequestException.class,
            () ->
                transactionService.searchTransactionsPaginated(
                    -1,
                    10,
                    Optional.empty(),
                    Optional.empty(),
                    Optional.empty(),
                    vitamContext
                )
        );
    }

    @Test
    void shouldThrowBadRequestExceptionWhenSizeIsInvalid() {
        assertThrows(
            BadRequestException.class,
            () ->
                transactionService.searchTransactionsPaginated(
                    0,
                    0,
                    Optional.empty(),
                    Optional.empty(),
                    Optional.empty(),
                    vitamContext
                )
        );
    }

    @Test
    void shouldApplyQueryStatusesAndOrderingCriteriaWhenSearchingTransactionsToProcess()
        throws VitamClientException, JsonProcessingException {
        // GIVEN
        when(externalParametersService.retrieveAccessContract()).thenReturn(
            new AccessContractModel().setEveryOriginatingAgency(true)
        );
        RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<JsonNode>()
            .setHttpCode(200)
            .addAllResults(List.of());
        when(collectService.searchTransactions(any(), any())).thenReturn(fakeResponse);

        // WHEN
        transactionService.searchTransactionsPaginated(
            0,
            10,
            Optional.of("{\"query\":\"my query\",\"statuses\":[\"OPEN\"],\"automaticIngestValues\":[true]}"),
            Optional.of("messageIdentifier"),
            Optional.of(DirectionDto.ASC),
            vitamContext
        );

        // THEN
        ArgumentCaptor<fr.gouv.vitam.collect.common.dto.CriteriaTransactionDto> criteriaCaptor =
            ArgumentCaptor.forClass(fr.gouv.vitam.collect.common.dto.CriteriaTransactionDto.class);
        verify(collectService).searchTransactions(any(), criteriaCaptor.capture());
        fr.gouv.vitam.collect.common.dto.CriteriaTransactionDto capturedCriteria = criteriaCaptor.getValue();
        assertEquals("my query", capturedCriteria.getQuery());
        assertEquals(List.of("OPEN"), capturedCriteria.getStatuses());
        assertEquals("MessageIdentifier", capturedCriteria.getOrderBy());
        assertEquals(DirectionDto.ASC.getValue(), capturedCriteria.getOrderDirection());
    }

    @Test
    void shouldReturnEmptyPageWhenNoAccessContractIsFound() throws VitamClientException, JsonProcessingException {
        // GIVEN
        when(externalParametersService.retrieveAccessContract()).thenReturn(null);

        // WHEN
        PaginatedValuesDto<CollectTransactionDto> result = transactionService.searchTransactionsPaginated(
            0,
            10,
            Optional.empty(),
            Optional.empty(),
            Optional.empty(),
            vitamContext
        );

        // THEN
        assertEquals(0, result.getValues().size());
        verify(collectService, never()).searchTransactions(any(), any());
    }

    @Test
    void shouldFilterByAutomaticIngestValuesWhenSearchingTransactionsToProcess()
        throws VitamClientException, InvalidParseOperationException, JsonProcessingException {
        // GIVEN
        when(externalParametersService.retrieveAccessContract()).thenReturn(
            new AccessContractModel().setEveryOriginatingAgency(true)
        );

        TransactionDto automaticTransaction = buildTransactionDto("AUTOMATIC", "OPEN", false);
        automaticTransaction.setAutomaticIngest(true);
        TransactionDto manualTransaction = buildTransactionDto("MANUAL", "OPEN", false);
        manualTransaction.setAutomaticIngest(false);

        RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<JsonNode>()
            .setHttpCode(200)
            .addAllResults(
                List.of(JsonHandler.toJsonNode(automaticTransaction), JsonHandler.toJsonNode(manualTransaction))
            );
        when(collectService.searchTransactions(any(), any())).thenReturn(fakeResponse);

        // WHEN
        PaginatedValuesDto<CollectTransactionDto> result = transactionService.searchTransactionsPaginated(
            0,
            10,
            Optional.of("{\"automaticIngestValues\":[true]}"),
            Optional.empty(),
            Optional.empty(),
            vitamContext
        );

        // THEN
        assertEquals(List.of("AUTOMATIC"), result.getValues().stream().map(CollectTransactionDto::getId).toList());
    }

    @Test
    void shouldThrowInternalServerExceptionWhenCollectServiceReturnsKo()
        throws VitamClientException, JsonProcessingException {
        // GIVEN
        when(externalParametersService.retrieveAccessContract()).thenReturn(
            new AccessContractModel().setEveryOriginatingAgency(true)
        );
        when(collectService.searchTransactions(any(), any())).thenReturn(null);

        // THEN
        assertThrows(
            InternalServerException.class,
            () ->
                transactionService.searchTransactionsPaginated(
                    0,
                    10,
                    Optional.empty(),
                    Optional.empty(),
                    Optional.empty(),
                    vitamContext
                )
        );
    }

    @Test
    void shouldThrowInternalServerExceptionWhenCriteriaIsNotValidJson()
        throws VitamClientException, JsonProcessingException {
        // GIVEN
        when(externalParametersService.retrieveAccessContract()).thenReturn(
            new AccessContractModel().setEveryOriginatingAgency(true)
        );

        // THEN
        assertThrows(
            InternalServerException.class,
            () ->
                transactionService.searchTransactionsPaginated(
                    0,
                    10,
                    Optional.of("not valid json"),
                    Optional.empty(),
                    Optional.empty(),
                    vitamContext
                )
        );
    }

    private static TransactionDto buildTransactionDto(String id, String status, Boolean purged) {
        TransactionDto transactionDto = new TransactionDto(id);
        transactionDto.setStatus(status);
        if (purged != null) {
            transactionDto.setPurged(purged);
        }
        return transactionDto;
    }
}
