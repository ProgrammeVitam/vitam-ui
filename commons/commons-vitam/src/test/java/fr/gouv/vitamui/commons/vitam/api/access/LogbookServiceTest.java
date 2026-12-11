package fr.gouv.vitamui.commons.vitam.api.access;

import fr.gouv.vitam.access.external.client.AccessExternalClient;
import fr.gouv.vitam.access.external.client.AdminExternalClient;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.exception.VitamClientException;
import fr.gouv.vitam.common.model.RequestResponseOK;
import fr.gouv.vitam.common.model.logbook.LogbookEventOperation;
import fr.gouv.vitam.common.model.logbook.LogbookOperation;
import fr.gouv.vitamui.commons.api.exception.ApplicationServerException;
import fr.gouv.vitamui.commons.api.exception.NotFoundException;
import fr.gouv.vitamui.commons.vitam.api.dto.HistoryEventDto;
import fr.gouv.vitamui.commons.vitam.api.util.VitamFile;
import fr.gouv.vitamui.commons.vitam.client.Tenant;
import fr.gouv.vitamui.commons.vitam.client.VitamCallContext;
import fr.gouv.vitamui.commons.vitam.ingest.client.VitamIngestClientFactory;
import fr.gouv.vitamui.commons.vitam.ingest.openapiclient.IngestApi;
import jakarta.ws.rs.core.Response;
import org.apache.commons.io.IOUtils;
import org.assertj.core.api.Assertions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentMatchers;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.function.Function;

import static org.assertj.core.api.Assertions.assertThatCode;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.spy;

@ExtendWith(MockitoExtension.class)
public class LogbookServiceTest {

    public static final String MASTER_DATA = "MASTERDATA";

    public static final String INGEST = "INGEST";

    public static final String DIP_EXPORT = "DIP_EXPORT";

    public static final String OTHER = "OTHER";

    private LogbookService logbookService;

    @Mock
    private AccessExternalClient accessExternalClient;

    @Mock
    private VitamIngestClientFactory vitamIngestClientFactory;

    @Mock
    private IngestApi ingestApi;

    @Mock
    private RestClient.ResponseSpec responseSpec;

    @Mock
    private AdminExternalClient adminExternalClient;

    @BeforeEach
    public void setup() {
        logbookService = new LogbookService(accessExternalClient, vitamIngestClientFactory, adminExternalClient);
    }

    @Test
    void testDownloadManifest_whenIngestOperation() throws Exception {
        logbookService = spy(logbookService);
        final LogbookOperation operation = new LogbookOperation();
        operation.setEvTypeProc(INGEST);
        final RequestResponseOK<LogbookOperation> operationResponse = new RequestResponseOK<>();
        operationResponse.addResult(operation);
        Mockito.doReturn(operationResponse)
            .when(logbookService)
            .selectOperationbyId(ArgumentMatchers.any(), ArgumentMatchers.any());

        mockVitamDownload(api -> api.downloadManifestWithResponseSpec("vitamId"));

        try (VitamFile file = logbookService.downloadManifest("vitamId", new VitamContext(10))) {
            assertDownloaded(file, "MANIFESTS_vitamId.xml");
        }
    }

    @Test
    void testDownloadAtr_whenIngestOperation() throws Exception {
        logbookService = spy(logbookService);
        final LogbookOperation operation = new LogbookOperation();
        operation.setEvTypeProc(INGEST);
        final RequestResponseOK<LogbookOperation> operationResponse = new RequestResponseOK<>();
        operationResponse.addResult(operation);
        Mockito.doReturn(operationResponse)
            .when(logbookService)
            .selectOperationbyId(ArgumentMatchers.any(), ArgumentMatchers.any());

        mockVitamDownload(api -> api.downloadArchiveTransferReplyWithResponseSpec("vitamId"));

        try (VitamFile file = logbookService.downloadAtr("vitamId", new VitamContext(10))) {
            assertDownloaded(file, "ARCHIVETRANSFERREPLY_vitamId.xml");
        }
    }

    @Test
    void testDownloadAtr_whenNotIngestOperation() {
        assertThrows(IllegalArgumentException.class, () -> {
            logbookService = spy(logbookService);
            final LogbookOperation operation = new LogbookOperation();
            operation.setEvTypeProc(OTHER);
            final RequestResponseOK<LogbookOperation> operationResponse = new RequestResponseOK<>();
            operationResponse.addResult(operation);
            Mockito.doReturn(operationResponse)
                .when(logbookService)
                .selectOperationbyId(ArgumentMatchers.any(), ArgumentMatchers.any());

            logbookService.downloadAtr("vitamId", new VitamContext(10));
        });
    }

    @Test
    void testDownloadAtr_whenNoOperation() {
        assertThrows(IllegalArgumentException.class, () -> {
            logbookService = spy(logbookService);
            final RequestResponseOK<LogbookOperation> operationResponse = new RequestResponseOK<>();
            Mockito.doReturn(operationResponse)
                .when(logbookService)
                .selectOperationbyId(ArgumentMatchers.any(), ArgumentMatchers.any());

            logbookService.downloadAtr("vitamId", new VitamContext(10));
        });
    }

    @Test
    void testDownloadAtr_whenVitamException() {
        assertThrows(ApplicationServerException.class, () -> {
            logbookService = spy(logbookService);
            Mockito.doThrow(new VitamClientException("error"))
                .when(logbookService)
                .selectOperationbyId(ArgumentMatchers.any(), ArgumentMatchers.any());

            logbookService.downloadAtr("vitamId", new VitamContext(10));
        });
    }

    @Test
    void testDownloadDip_whenExportIsSuccess() throws Exception {
        logbookService = spy(logbookService);
        final LogbookOperation operation = new LogbookOperation();
        operation.setEvTypeProc(DIP_EXPORT);

        final Response mockResponse = Mockito.mock(Response.class);
        Mockito.when(mockResponse.readEntity(InputStream.class)).thenReturn(
            new ByteArrayInputStream("test".getBytes(StandardCharsets.UTF_8))
        );
        Mockito.when(accessExternalClient.getDIPById(ArgumentMatchers.any(), ArgumentMatchers.any())).thenReturn(
            mockResponse
        );

        try (
            VitamFile file = logbookService.downloadReport(
                "aeeaaaaaaggtywctaanl4al3q2moiyyaaaaq",
                "dip",
                new VitamContext(10)
            )
        ) {
            Assertions.assertThat(IOUtils.toString(file.getContent(), StandardCharsets.UTF_8)).isEqualTo("test");
        }
        Mockito.verify(mockResponse).close();
    }

    @Test
    void testDownloadAtr_whenMasterDataOperation() throws Exception {
        logbookService = spy(logbookService);
        final LogbookOperation operation = new LogbookOperation();
        operation.setEvTypeProc(MASTER_DATA);
        final RequestResponseOK<LogbookOperation> operationResponse = new RequestResponseOK<>();
        operationResponse.addResult(operation);
        Mockito.doReturn(operationResponse)
            .when(logbookService)
            .selectOperationbyId(ArgumentMatchers.any(), ArgumentMatchers.any());

        mockVitamDownload(api -> api.downloadArchiveTransferReplyWithResponseSpec("vitamId"));

        try (VitamFile file = logbookService.downloadAtr("vitamId", new VitamContext(10))) {
            assertDownloaded(file, "ARCHIVETRANSFERREPLY_vitamId.xml");
        }
    }

    @Test
    void shouldConvertTheVitamErrorWhenTheAtrDoesNotExist() throws VitamClientException {
        logbookService = spy(logbookService);
        final LogbookOperation operation = new LogbookOperation();
        operation.setEvTypeProc(INGEST);
        Mockito.doReturn(new RequestResponseOK<LogbookOperation>().addResult(operation))
            .when(logbookService)
            .selectOperationbyId(ArgumentMatchers.any(), ArgumentMatchers.any());
        Mockito.when(vitamIngestClientFactory.ingestApi(VitamCallContext.of(new Tenant(10)))).thenReturn(ingestApi);
        Mockito.when(ingestApi.downloadArchiveTransferReplyWithResponseSpec("vitamId")).thenThrow(
            HttpClientErrorException.create(
                HttpStatus.NOT_FOUND,
                "Not Found",
                HttpHeaders.EMPTY,
                "{\"httpCode\":404,\"message\":\"ATR not found\"}".getBytes(StandardCharsets.UTF_8),
                StandardCharsets.UTF_8
            )
        );

        Assertions.assertThatThrownBy(() -> logbookService.downloadAtr("vitamId", new VitamContext(10)))
            .isInstanceOf(NotFoundException.class)
            .hasMessageContaining("ATR not found");
    }

    private void mockVitamDownload(final Function<IngestApi, RestClient.ResponseSpec> download) {
        Mockito.when(vitamIngestClientFactory.ingestApi(VitamCallContext.of(new Tenant(10)))).thenReturn(ingestApi);
        Mockito.when(download.apply(ingestApi)).thenReturn(responseSpec);
        Mockito.when(responseSpec.toEntity(InputStream.class)).thenReturn(
            ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_XML)
                .body(new ByteArrayInputStream("<xml/>".getBytes(StandardCharsets.UTF_8)))
        );
    }

    private static void assertDownloaded(final VitamFile file, final String fileName) throws IOException {
        Assertions.assertThat(file.getContentType()).isEqualTo(MediaType.APPLICATION_XML_VALUE);
        Assertions.assertThat(file.getContentDisposition()).isEqualTo("attachment; filename=\"" + fileName + "\"");
        Assertions.assertThat(IOUtils.toString(file.getContent(), StandardCharsets.UTF_8)).isEqualTo("<xml/>");
    }

    @Test
    void toHistoryEvents_should_return_ok_when_vitamclient_ok() {
        assertThatCode(
            () -> logbookService.toHistoryEvents(new RequestResponseOK<LogbookOperation>().setHttpCode(200), null)
        ).doesNotThrowAnyException();
    }

    @Test
    void toHistoryEvents_should_return_ok_when_vitamclient_400() {
        assertThatCode(
            () -> logbookService.toHistoryEvents(new RequestResponseOK<LogbookOperation>().setHttpCode(400), null)
        ).doesNotThrowAnyException();
    }

    @Test
    void findEventsByIdentifierAndCollectionNames_should_only_return_events_of_requested_identifier()
        throws VitamClientException {
        final LogbookOperation operation = new LogbookOperation();
        operation.setEvents(
            List.of(logbookEvent("user-1", "users"), logbookEvent("user-2", "users"), logbookEvent("user-1", "groups"))
        );
        final RequestResponseOK<LogbookOperation> operationResponse = new RequestResponseOK<>();
        operationResponse.addResult(operation);
        logbookService = spy(logbookService);
        doReturn(operationResponse)
            .when(logbookService)
            .selectOperations(ArgumentMatchers.any(), ArgumentMatchers.any());

        final List<HistoryEventDto> events = logbookService.findEventsByIdentifierAndCollectionNames(
            "user-1",
            "users",
            new VitamContext(10),
            null
        );

        Assertions.assertThat(events)
            .extracting(HistoryEventDto::getObId, HistoryEventDto::getObIdReq)
            .containsExactly(Assertions.tuple("user-1", "users"));
    }

    private static LogbookEventOperation logbookEvent(final String obId, final String obIdReq) {
        final LogbookEventOperation event = new LogbookEventOperation();
        event.setObId(obId);
        event.setObIdReq(obIdReq);
        return event;
    }
}
