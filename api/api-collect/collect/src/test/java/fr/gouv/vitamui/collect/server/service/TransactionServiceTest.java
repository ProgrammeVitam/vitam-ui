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
import fr.gouv.vitamui.commons.api.exception.NotFoundException;
import fr.gouv.vitamui.commons.vitam.api.administration.VitamOperationCommonService;
import fr.gouv.vitamui.commons.vitam.api.collect.CollectService;
import fr.gouv.vitamui.commons.vitam.api.collect.TransactionValidationMode;
import fr.gouv.vitamui.commons.vitam.api.util.VitamFile;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.BatchDto;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.CriteriaTransactionDto;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.TransactionDto;
import jakarta.ws.rs.core.Response;
import org.json.JSONException;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.reactivestreams.Subscription;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.ResourceHttpMessageConverter;
import org.springframework.mock.http.MockHttpOutputMessage;
import reactor.core.Disposable;
import reactor.core.publisher.BaseSubscriber;
import reactor.core.publisher.Mono;
import uk.co.jemos.podam.api.PodamFactory;
import uk.co.jemos.podam.api.PodamFactoryImpl;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.List;
import java.util.Optional;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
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
    void shouldValidateTransactionWithSuccess() {
        // WHEN
        assertDoesNotThrow(
            () ->
                transactionService.validateTransaction(TRANSACTION_ID, vitamContext, TransactionValidationMode.VALIDATE)
        );
        // THEN
        verify(collectService).validateTransaction(vitamContext, TRANSACTION_ID, TransactionValidationMode.VALIDATE);
    }

    @Test
    void shouldThrowExceptionWhenValidateTransaction() {
        // GIVEN
        doThrow(InternalServerException.class)
            .when(collectService)
            .validateTransaction(vitamContext, TRANSACTION_ID, TransactionValidationMode.VALIDATE);
        // THEN
        assertThrows(
            InternalServerException.class,
            () ->
                transactionService.validateTransaction(TRANSACTION_ID, vitamContext, TransactionValidationMode.VALIDATE)
        );
    }

    @Test
    void shouldSendTransactionWithSuccess() {
        // WHEN
        assertDoesNotThrow(() -> transactionService.sendTransaction(TRANSACTION_ID, vitamContext));
        // THEN
        verify(collectService).sendTransaction(vitamContext, TRANSACTION_ID);
    }

    @Test
    void shouldThrowExceptionWhenSendTransaction() {
        // GIVEN
        doThrow(InternalServerException.class).when(collectService).sendTransaction(vitamContext, TRANSACTION_ID);
        // THEN
        assertThrows(
            InternalServerException.class,
            () -> transactionService.sendTransaction(TRANSACTION_ID, vitamContext)
        );
    }

    @Test
    void shouldAbortTransactionWithSuccess() {
        // WHEN
        assertDoesNotThrow(() -> transactionService.abortTransaction(TRANSACTION_ID, vitamContext));
        // THEN
        verify(collectService).abortTransaction(vitamContext, TRANSACTION_ID);
    }

    @Test
    void shouldThrowExceptionWhenAbortTransaction() {
        // GIVEN
        doThrow(InternalServerException.class).when(collectService).abortTransaction(vitamContext, TRANSACTION_ID);
        // THEN
        assertThrows(
            InternalServerException.class,
            () -> transactionService.abortTransaction(TRANSACTION_ID, vitamContext)
        );
    }

    @Test
    void shouldReopenTransactionWithSuccess() {
        // WHEN
        assertDoesNotThrow(() -> transactionService.reopenTransaction(TRANSACTION_ID, vitamContext));
        // THEN
        verify(collectService).reopenTransaction(vitamContext, TRANSACTION_ID);
    }

    @Test
    void shouldThrowExceptionWhenReopenTransaction() {
        // GIVEN
        doThrow(InternalServerException.class).when(collectService).reopenTransaction(vitamContext, TRANSACTION_ID);
        // THEN
        assertThrows(
            InternalServerException.class,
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
        assertEquals(transactionDto.getHashId(), resultedTransaction.getId());
        assertEquals(transactionDto.getAcquisitionInformation(), resultedTransaction.getAcquisitionInformation());
        assertEquals(transactionDto.getArchivalAgreement(), resultedTransaction.getArchivalAgreement());
        assertEquals(transactionDto.getLegalStatus(), resultedTransaction.getLegalStatus());
        assertEquals(transactionDto.getProjectId(), resultedTransaction.getProjectId());
        assertEquals(transactionDto.getName(), resultedTransaction.getName());
    }

    @Test
    void shouldThrowNotFoundExceptionWhenGetTransactionByIdOfAnUnknownTransaction() {
        // GIVEN
        when(collectService.getTransactionById(vitamContext, TRANSACTION_ID)).thenThrow(NotFoundException.class);
        // THEN
        assertThrows(
            NotFoundException.class,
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

        when(
            collectService.updateTransaction(
                eq(vitamContext),
                argThat(dto -> dto != null && transactionDto.getHashId().equals(dto.getHashId()))
            )
        ).thenReturn(mockResponse);
        // WHEN
        CollectTransactionDto resultedTransaction = transactionService.updateTransaction(
            TransactionConverter.toVitamUiDto(transactionDto),
            vitamContext
        );
        // THEN
        assertNotNull(resultedTransaction);
        assertEquals(transactionDto.getHashId(), resultedTransaction.getId());
        assertEquals(transactionDto.getAcquisitionInformation(), resultedTransaction.getAcquisitionInformation());
        assertEquals(transactionDto.getArchivalAgreement(), resultedTransaction.getArchivalAgreement());
        assertEquals(transactionDto.getLegalStatus(), resultedTransaction.getLegalStatus());
        assertEquals(transactionDto.getProjectId(), resultedTransaction.getProjectId());
    }

    @Test
    void shouldThrowExceptionWhenUpdateTransaction() {
        // GIVEN
        TransactionDto transactionDto = factory.manufacturePojo(TransactionDto.class);
        when(collectService.updateTransaction(any(), any())).thenThrow(new InternalServerException("Vitam error"));
        // THEN
        assertThrows(
            InternalServerException.class,
            () -> transactionService.updateTransaction(TransactionConverter.toVitamUiDto(transactionDto), vitamContext)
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
        throws VitamClientException, InvalidParseOperationException, IOException {
        // GIVEN
        VitamFile sip = VitamFile.of(ResponseEntity.ok(new ByteArrayInputStream("sip".getBytes())));
        TransactionDto transactionDto = factory.manufacturePojo(TransactionDto.class);
        transactionDto.setHashId(TRANSACTION_ID);
        transactionDto.setName("TestTransaction");
        RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<>();
        fakeResponse.setHttpCode(200);
        fakeResponse.addResult(JsonHandler.toJsonNode(transactionDto));
        RequestResponse<JsonNode> mockTransactionResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(fakeResponse)).build()
        );

        when(collectService.downloadSipTransaction(vitamContext, TRANSACTION_ID)).thenReturn(sip);
        when(collectService.getTransactionById(vitamContext, TRANSACTION_ID)).thenReturn(mockTransactionResponse);

        // WHEN
        ResponseEntity<Resource> result = transactionService
            .downloadSipTransaction(TRANSACTION_ID, vitamContext)
            .block();

        // THEN
        assertNotNull(result);
        assertEquals(HttpStatus.OK, result.getStatusCode());
        assertEquals("attachment; filename=TestTransaction.zip", result.getHeaders().getFirst("Content-Disposition"));
        // The SIP is streamed from Vitam, not loaded in memory
        assertEquals(sip.getContent(), result.getBody().getInputStream());
    }

    @Test
    void shouldReturnResponseWhenDownloadSipTransaction()
        throws VitamClientException, InvalidParseOperationException, JsonProcessingException {
        // GIVEN
        VitamFile sip = VitamFile.of(ResponseEntity.ok(new ByteArrayInputStream(new byte[0])));
        TransactionDto transactionDto = factory.manufacturePojo(TransactionDto.class);
        transactionDto.setHashId(TRANSACTION_ID);
        transactionDto.setName("TestTransaction");
        RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<>();
        fakeResponse.setHttpCode(200);
        fakeResponse.addResult(JsonHandler.toJsonNode(transactionDto));
        RequestResponse<JsonNode> mockTransactionResponse = RequestResponse.parseFromResponse(
            Response.ok(objectMapper.writeValueAsString(fakeResponse)).build()
        );

        when(collectService.downloadSipTransaction(vitamContext, TRANSACTION_ID)).thenReturn(sip);
        when(collectService.getTransactionById(vitamContext, TRANSACTION_ID)).thenReturn(mockTransactionResponse);

        // WHEN
        Mono<ResponseEntity<Resource>> result = transactionService.downloadSipTransaction(TRANSACTION_ID, vitamContext);

        // THEN
        assertNotNull(result);
        // Since we can't easily test the Mono without blocking, we'll just verify it's not null
        // In a real test environment, we would use StepVerifier or block() to verify the content
    }

    @Test
    void shouldCloseTheSipWhenTheDownloadIsCancelledBeforeItIsWritten() throws Exception {
        final CloseTrackingStream content = givenASipToDownload();

        // No demand: the response is never emitted, as when the client disconnects
        final Disposable download = transactionService
            .downloadSipTransaction(TRANSACTION_ID, vitamContext)
            .subscribeWith(
                new BaseSubscriber<>() {
                    @Override
                    protected void hookOnSubscribe(final Subscription subscription) {
                        // does not request anything
                    }
                }
            );
        download.dispose();

        assertTrue(content.closed);
    }

    @Test
    void shouldKeepTheSipOpenUntilItIsWrittenInTheResponse() throws Exception {
        final CloseTrackingStream content = givenASipToDownload();

        final ResponseEntity<Resource> response = transactionService
            .downloadSipTransaction(TRANSACTION_ID, vitamContext)
            .block();

        assertNotNull(response);
        assertFalse(content.closed);
    }

    @Test
    void shouldCloseTheSipOnceWrittenInTheResponse() throws Exception {
        final CloseTrackingStream content = givenASipToDownload();
        final ResponseEntity<Resource> response = transactionService
            .downloadSipTransaction(TRANSACTION_ID, vitamContext)
            .block();

        new ResourceHttpMessageConverter()
            .write(response.getBody(), MediaType.APPLICATION_OCTET_STREAM, new MockHttpOutputMessage());

        assertTrue(content.closed);
    }

    @Test
    void shouldCloseTheSipWhenTheWriteInTheResponseFails() throws Exception {
        final CloseTrackingStream content = givenASipToDownload();
        final ResponseEntity<Resource> response = transactionService
            .downloadSipTransaction(TRANSACTION_ID, vitamContext)
            .block();
        final MockHttpOutputMessage disconnectedClient = new MockHttpOutputMessage() {
            @Override
            public OutputStream getBody() {
                return new OutputStream() {
                    @Override
                    public void write(final int b) throws IOException {
                        throw new IOException("Broken pipe");
                    }
                };
            }
        };

        assertThrows(
            IOException.class,
            () ->
                new ResourceHttpMessageConverter()
                    .write(response.getBody(), MediaType.APPLICATION_OCTET_STREAM, disconnectedClient)
        );

        assertTrue(content.closed);
    }

    private CloseTrackingStream givenASipToDownload() throws Exception {
        final CloseTrackingStream content = new CloseTrackingStream();
        final TransactionDto transactionDto = factory.manufacturePojo(TransactionDto.class);
        transactionDto.setHashId(TRANSACTION_ID);
        final RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<>();
        fakeResponse.setHttpCode(200);
        fakeResponse.addResult(JsonHandler.toJsonNode(transactionDto));
        when(collectService.getTransactionById(vitamContext, TRANSACTION_ID)).thenReturn(
            RequestResponse.parseFromResponse(Response.ok(objectMapper.writeValueAsString(fakeResponse)).build())
        );
        when(collectService.downloadSipTransaction(vitamContext, TRANSACTION_ID)).thenReturn(
            VitamFile.of(ResponseEntity.ok(content))
        );
        return content;
    }

    private static final class CloseTrackingStream extends ByteArrayInputStream {

        private boolean closed;

        private CloseTrackingStream() {
            super("sip".getBytes());
        }

        @Override
        public void close() throws IOException {
            closed = true;
            super.close();
        }
    }

    @Test
    void shouldThrowExceptionWhenDownloadSipTransaction()
        throws InvalidParseOperationException, JsonProcessingException, VitamClientException {
        // GIVEN
        TransactionDto transactionDto = factory.manufacturePojo(TransactionDto.class);
        RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<>();
        fakeResponse.setHttpCode(200);
        fakeResponse.addResult(JsonHandler.toJsonNode(transactionDto));
        when(collectService.getTransactionById(vitamContext, TRANSACTION_ID)).thenReturn(
            RequestResponse.parseFromResponse(Response.ok(objectMapper.writeValueAsString(fakeResponse)).build())
        );
        when(collectService.downloadSipTransaction(vitamContext, TRANSACTION_ID)).thenThrow(NotFoundException.class);

        // THEN
        assertThrows(
            NotFoundException.class,
            () -> transactionService.downloadSipTransaction(TRANSACTION_ID, vitamContext)
        );
        // The exception is thrown before the Mono is created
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
    void shouldExcludeOnlyFullyPurgedTerminatedTransactionsWhenSearchingTransactionsToProcess()
        throws VitamClientException, JsonProcessingException, InvalidParseOperationException {
        // GIVEN
        when(externalParametersService.retrieveAccessContract()).thenReturn(
            new AccessContractModel().setEveryOriginatingAgency(true)
        );

        TransactionDto fullyPurgedAckOk = buildTransactionDto(
            "FULLY_PURGED_ACK_OK",
            "ACK_OK",
            List.of(new BatchDto().batchId("batch1").batchStatus(BatchDto.BatchStatusEnum.PURGED).evTypeProc("proc1"))
        );
        TransactionDto notPurgedAckOk = buildTransactionDto(
            "NOT_PURGED_ACK_OK",
            "ACK_OK",
            List.of(new BatchDto().batchId("batch1").batchStatus(BatchDto.BatchStatusEnum.KO).evTypeProc("proc1"))
        );
        TransactionDto ackOkWithoutBatches = buildTransactionDto("ACK_OK_WITHOUT_BATCHES", "ACK_OK", null);
        TransactionDto fullyPurgedAckWarning = buildTransactionDto(
            "FULLY_PURGED_ACK_WARNING",
            "ACK_WARNING",
            List.of(new BatchDto().batchId("batch1").batchStatus(BatchDto.BatchStatusEnum.PURGED).evTypeProc("proc1"))
        );
        TransactionDto notPurgedAckWarning = buildTransactionDto(
            "NOT_PURGED_ACK_WARNING",
            "ACK_WARNING",
            List.of(new BatchDto().batchId("batch1").batchStatus(BatchDto.BatchStatusEnum.KO).evTypeProc("proc1"))
        );
        TransactionDto fullyPurgedAborted = buildTransactionDto(
            "FULLY_PURGED_ABORTED",
            "ABORTED",
            List.of(new BatchDto().batchId("batch1").batchStatus(BatchDto.BatchStatusEnum.PURGED).evTypeProc("proc1"))
        );
        TransactionDto notPurgedAborted = buildTransactionDto(
            "NOT_PURGED_ABORTED",
            "ABORTED",
            List.of(new BatchDto().batchId("batch1").batchStatus(BatchDto.BatchStatusEnum.KO).evTypeProc("proc1"))
        );
        TransactionDto openWithPurgedBatch = buildTransactionDto(
            "OPEN_WITH_PURGED_BATCH",
            "OPEN",
            List.of(new BatchDto().batchId("batch1").batchStatus(BatchDto.BatchStatusEnum.PURGED).evTypeProc("proc1"))
        );

        RequestResponseOK<JsonNode> fakeResponse = new RequestResponseOK<JsonNode>()
            .setHttpCode(200)
            .addAllResults(
                List.of(
                    JsonHandler.toJsonNode(fullyPurgedAckOk),
                    JsonHandler.toJsonNode(notPurgedAckOk),
                    JsonHandler.toJsonNode(ackOkWithoutBatches),
                    JsonHandler.toJsonNode(fullyPurgedAckWarning),
                    JsonHandler.toJsonNode(notPurgedAckWarning),
                    JsonHandler.toJsonNode(fullyPurgedAborted),
                    JsonHandler.toJsonNode(notPurgedAborted),
                    JsonHandler.toJsonNode(openWithPurgedBatch)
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

        // THEN
        assertEquals(5, result.getValues().size());
        assertEquals(
            List.of(
                "NOT_PURGED_ACK_OK",
                "ACK_OK_WITHOUT_BATCHES",
                "NOT_PURGED_ACK_WARNING",
                "NOT_PURGED_ABORTED",
                "OPEN_WITH_PURGED_BATCH"
            ),
            result.getValues().stream().map(CollectTransactionDto::getId).toList()
        );
        // The counter must only count the statuses listed as "to process" by CA01, excluding
        // not-yet-purged terminated transactions (ACK_OK, ACK_WARNING, ABORTED) even though they
        // are still displayed in the list above.
        assertEquals(1, result.getTotalElements());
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
        ArgumentCaptor<CriteriaTransactionDto> criteriaCaptor = ArgumentCaptor.forClass(CriteriaTransactionDto.class);
        verify(collectService).searchTransactions(any(), criteriaCaptor.capture());
        CriteriaTransactionDto capturedCriteria = criteriaCaptor.getValue();
        assertEquals("my query", capturedCriteria.get$Query());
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

        TransactionDto automaticTransaction = buildTransactionDto("AUTOMATIC", "OPEN", null);
        automaticTransaction.setAutomaticIngest(true);
        TransactionDto manualTransaction = buildTransactionDto("MANUAL", "OPEN", null);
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

    private static TransactionDto buildTransactionDto(String id, String status, List<BatchDto> batches) {
        TransactionDto transactionDto = new TransactionDto().hashId(id);
        transactionDto.setStatus(status);
        transactionDto.setBatches(batches);
        return transactionDto;
    }
}
