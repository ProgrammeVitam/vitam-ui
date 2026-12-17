package fr.gouv.vitamui.commons.vitam.api.access;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import fr.gouv.vitam.access.external.client.AccessExternalClient;
import fr.gouv.vitam.access.external.client.AdminExternalClient;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.model.PreservationRequest;
import fr.gouv.vitam.common.model.PreservationVersion;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitam.common.model.dip.DataObjectVersions;
import fr.gouv.vitam.common.model.elimination.EliminationRequestBody;
import fr.gouv.vitam.common.model.export.dip.DipExportType;
import fr.gouv.vitam.common.model.export.dip.DipRequest;
import fr.gouv.vitam.common.model.export.dip.DipRequestParameters;
import fr.gouv.vitam.common.model.export.transfer.TransferRequest;
import fr.gouv.vitam.common.model.export.transfer.TransferRequestParameters;
import fr.gouv.vitam.ingest.external.client.IngestExternalClient;
import fr.gouv.vitamui.commons.api.exception.BadRequestException;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import fr.gouv.vitamui.commons.api.exception.InvalidOperationException;
import fr.gouv.vitamui.commons.api.exception.NotFoundException;
import fr.gouv.vitamui.commons.vitam.access.client.VitamAccessClientFactory;
import fr.gouv.vitamui.commons.vitam.api.util.VitamFile;
import fr.gouv.vitamui.commons.vitam.client.VitamClientConfiguration;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/**
 * The workflows started on archive units (DIP export, transfer, elimination, preservation, reclassification) and the
 * download of their results, made over HTTP with the client generated from the OpenAPI specification of Vitam: the
 * requests received and the answers given by a simulated Vitam.
 */
class WorkflowsVitamHttpTest {

    private static final String BASE_PATH = "/access-external/v2";
    private static final String OPERATION_ID = "aeeaaaaaagopid";
    private static final String ACCEPTED_BODY =
        "{\"httpCode\":202,\"$hits\":{\"total\":1,\"size\":1,\"offset\":0,\"limit\":1}," +
        "\"$results\":[{\"itemId\":\"" +
        OPERATION_ID +
        "\",\"message\":\"Started\",\"globalStatus\":\"STARTED\"}]}";

    private final VitamContext vitamContext = new VitamContext(1)
        .setApplicationSessionId("MyApplicationId")
        .setAccessContract("MyContract");
    private final Map<String, RecordedRequest> requests = new ConcurrentHashMap<>();
    private final ObjectMapper mapper = new ObjectMapper();

    private HttpServer server;
    private VitamAccessClientFactory factory;
    private ExportDipService exportDipService;
    private ExportDipV2Service exportDipV2Service;
    private TransferRequestService transferRequestService;
    private TransferAcknowledgmentService transferAcknowledgmentService;
    private EliminationService eliminationService;
    private PreservationService preservationService;
    private UnitCommonService unitService;
    private LogbookService logbookService;

    private record RecordedRequest(Map<String, List<String>> headers, byte[] body) {
        String header(final String name) {
            final List<String> values = headers.get(name);
            return values == null ? null : values.getFirst();
        }

        String bodyAsString() {
            return new String(body, StandardCharsets.UTF_8);
        }
    }

    @BeforeEach
    void startServer() throws IOException {
        server = HttpServer.create(new InetSocketAddress("localhost", 0), 0);
        server.start();
        factory = new VitamAccessClientFactory(
            new VitamClientConfiguration("localhost", server.getAddress().getPort(), false, null, null)
        );
        exportDipService = new ExportDipService(factory);
        exportDipV2Service = new ExportDipV2Service(factory);
        transferRequestService = new TransferRequestService(factory);
        transferAcknowledgmentService = new TransferAcknowledgmentService(factory);
        eliminationService = new EliminationService(factory);
        preservationService = new PreservationService(factory);
        unitService = new UnitCommonService(Mockito.mock(AccessExternalClient.class), factory);
        logbookService = new LogbookService(
            Mockito.mock(AccessExternalClient.class),
            factory,
            Mockito.mock(IngestExternalClient.class),
            Mockito.mock(AdminExternalClient.class)
        );
    }

    @AfterEach
    void stopServer() throws IOException {
        factory.close();
        server.stop(0);
    }

    private void record(final HttpExchange exchange) throws IOException {
        requests.put(
            exchange.getRequestMethod() + " " + exchange.getRequestURI().getPath(),
            new RecordedRequest(Map.copyOf(exchange.getRequestHeaders()), exchange.getRequestBody().readAllBytes())
        );
    }

    private void answer(final String path, final int status, final String body) {
        server.createContext(BASE_PATH + path, exchange -> {
            record(exchange);
            exchange.getResponseHeaders().add("X-Request-Id", OPERATION_ID);
            exchange.getResponseHeaders().add("Content-Type", "application/json");
            final byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
            exchange.sendResponseHeaders(status, bytes.length);
            try (OutputStream out = exchange.getResponseBody()) {
                out.write(bytes);
            }
        });
    }

    private void answerFile(final String path, final byte[] content) {
        server.createContext(BASE_PATH + path, exchange -> {
            record(exchange);
            exchange.getResponseHeaders().add("Content-Type", "application/zip");
            exchange
                .getResponseHeaders()
                .add("Content-Disposition", "attachment; filename=\"" + OPERATION_ID + ".zip\"");
            exchange.sendResponseHeaders(200, content.length);
            try (OutputStream out = exchange.getResponseBody()) {
                out.write(content);
            }
        });
    }

    private static String error(final int status, final String message) {
        return "{\"httpCode\":" + status + ",\"code\":\"" + status + "\",\"message\":\"" + message + "\"}";
    }

    private JsonNode dsl() throws IOException {
        return mapper.readTree("{\"$roots\":[],\"$query\":[{\"$eq\":{\"Title\":\"Unit\"}}],\"$filter\":{}}");
    }

    private void assertCallerContext(final RecordedRequest request) {
        assertThat(request.header("X-tenant-id")).isEqualTo("1");
        assertThat(request.header("X-application-id")).isEqualTo("MyApplicationId");
        assertThat(request.header("X-access-contract-id")).isEqualTo("MyContract");
    }

    private void assertOperationId(final RequestResponse<JsonNode> response, final int status) {
        assertThat(response.getHttpCode()).isEqualTo(status);
        assertThat(response.getVitamHeaders()).containsEntry("X-Request-Id", OPERATION_ID);
        assertThat(response.toJsonNode().findValue("itemId").textValue()).isEqualTo(OPERATION_ID);
    }

    @Test
    void shouldExportTheDipWithTheV2OptionsAndReturnTheOperationId() throws Exception {
        answer("/dip-exports", 202, ACCEPTED_BODY);
        final DipRequest dipRequest = new DipRequest();
        dipRequest.setDslRequest(dsl());
        dipRequest.setDipExportType(DipExportType.FULL);
        dipRequest.setSedaVersion("2.1");
        dipRequest.setExportWithLogBookLFC(true);
        dipRequest.setExportWithoutObjects(false);
        dipRequest.setUseOriginalFilenames(true);
        final DipRequestParameters parameters = new DipRequestParameters();
        parameters.setComment("A comment");
        parameters.setArchivalAgreement("Agreement");
        dipRequest.setDipRequestParameters(parameters);
        final DataObjectVersions versions = new DataObjectVersions();
        versions.setDataObjectVersions(Set.of("BinaryMaster_1"));
        dipRequest.setDataObjectVersionToExport(versions);

        final RequestResponse<JsonNode> response = exportDipV2Service.exportDip(vitamContext, dipRequest);

        assertOperationId(response, 202);
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/dip-exports");
        assertCallerContext(request);
        assertThat(request.header("Content-type")).startsWith("application/json");
        final JsonNode body = mapper.readTree(request.body());
        assertThat(body.get("dslRequest")).isEqualTo(dsl());
        assertThat(body.get("dipExportType").asText()).isEqualTo("FULL");
        assertThat(body.get("sedaVersion").asText()).isEqualTo("2.1");
        assertThat(body.get("exportWithLogBookLFC").asBoolean()).isTrue();
        assertThat(body.get("exportWithoutObjects").asBoolean()).isFalse();
        assertThat(body.get("useOriginalFilenames").asBoolean()).isTrue();
        assertThat(body.get("dipRequestParameters").get("comment").asText()).isEqualTo("A comment");
        assertThat(body.get("dipRequestParameters").get("archivalAgreement").asText()).isEqualTo("Agreement");
        assertThat(body.get("dataObjectVersionToExport").get("dataObjectVersions").get(0).asText()).isEqualTo(
            "BinaryMaster_1"
        );
    }

    @Test
    void shouldExportTheDipWithTheDefaultsOfTheV1Export() throws Exception {
        answer("/dip-exports", 202, ACCEPTED_BODY);

        final RequestResponse<JsonNode> response = exportDipService.exportDip(dsl(), vitamContext);

        assertOperationId(response, 202);
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/dip-exports");
        assertCallerContext(request);
        final JsonNode body = mapper.readTree(request.body());
        assertThat(body.get("dslRequest")).isEqualTo(dsl());
        assertThat(body.get("sedaVersion").asText()).isEqualTo("2.2");
        assertThat(body.get("dataObjectVersionToExport").get("dataObjectVersions")).isEmpty();
    }

    @Test
    void shouldThrowTheExceptionOfTheStatusWhenTheDipExportIsRefused() throws Exception {
        answer("/dip-exports", 412, error(412, "The Seda version is invalid!"));

        assertThatThrownBy(() -> exportDipV2Service.exportDip(vitamContext, new DipRequest())).isInstanceOf(
            InvalidOperationException.class
        );
        assertThatThrownBy(() -> exportDipService.exportDip(dsl(), vitamContext)).isInstanceOf(
            InvalidOperationException.class
        );
    }

    @Test
    void shouldThrowAnInternalServerErrorWhenVitamFailsOnTheDipExport() {
        answer("/dip-exports", 500, error(500, "Invalid DSL"));

        assertThatThrownBy(() -> exportDipV2Service.exportDip(vitamContext, new DipRequest()))
            .isInstanceOf(InternalServerException.class)
            .hasMessageContaining("Invalid DSL");
    }

    @Test
    void shouldThrowBadRequestWhenTheDipExportIsMalformed() {
        answer("/dip-exports", 400, error(400, "Bad request"));

        assertThatThrownBy(() -> exportDipV2Service.exportDip(vitamContext, new DipRequest())).isInstanceOf(
            BadRequestException.class
        );
    }

    @Test
    void shouldRequireTheAccessContractToExportTheDip() {
        assertThatThrownBy(() -> exportDipV2Service.exportDip(new VitamContext(1), new DipRequest())).isInstanceOf(
            BadRequestException.class
        );
        assertThat(requests).isEmpty();
    }

    @Test
    void shouldDownloadTheDipWithItsHeadersAndContent() throws Exception {
        final byte[] content = "zip-content".getBytes(StandardCharsets.UTF_8);
        answerFile("/dip-exports/" + OPERATION_ID + "/dip", content);

        try (VitamFile file = exportDipService.getDipById(OPERATION_ID, vitamContext)) {
            assertThat(file.getContentType()).isEqualTo("application/zip");
            assertThat(file.getContentDisposition()).contains(OPERATION_ID + ".zip");
            assertThat(file.getContent().readAllBytes()).isEqualTo(content);
        }
        assertCallerContext(requests.get("GET " + BASE_PATH + "/dip-exports/" + OPERATION_ID + "/dip"));
    }

    @Test
    void shouldDownloadTheDipAndTheTransferSipOfAnOperationAsAReport() throws Exception {
        answerFile("/dip-exports/" + OPERATION_ID + "/dip", "dip".getBytes(StandardCharsets.UTF_8));
        answerFile("/transfers/" + OPERATION_ID + "/sip", "sip".getBytes(StandardCharsets.UTF_8));

        try (VitamFile dip = logbookService.downloadReport(OPERATION_ID, "dip", vitamContext)) {
            assertThat(new String(dip.getContent().readAllBytes(), StandardCharsets.UTF_8)).isEqualTo("dip");
            assertThat(dip.getContentDisposition()).contains(".zip");
        }
        try (VitamFile sip = logbookService.downloadReport(OPERATION_ID, "transfersip", vitamContext)) {
            assertThat(new String(sip.getContent().readAllBytes(), StandardCharsets.UTF_8)).isEqualTo("sip");
            assertThat(sip.getContentType()).isEqualTo("application/zip");
        }
        assertCallerContext(requests.get("GET " + BASE_PATH + "/dip-exports/" + OPERATION_ID + "/dip"));
        assertCallerContext(requests.get("GET " + BASE_PATH + "/transfers/" + OPERATION_ID + "/sip"));
    }

    @Test
    void shouldThrowNotFoundWhenTheReportDoesNotExist() {
        answer("/dip-exports/" + OPERATION_ID + "/dip", 404, error(404, "DIP not found"));
        answer("/transfers/" + OPERATION_ID + "/sip", 404, error(404, "SIP not found"));

        assertThatThrownBy(() -> logbookService.downloadReport(OPERATION_ID, "dip", vitamContext))
            .isInstanceOf(NotFoundException.class)
            .hasMessageContaining("DIP not found");
        assertThatThrownBy(() -> logbookService.downloadReport(OPERATION_ID, "transfersip", vitamContext))
            .isInstanceOf(NotFoundException.class)
            .hasMessageContaining("SIP not found");
    }

    @Test
    void shouldThrowAnInternalServerErrorWhenVitamFailsOnTheDownloadOfTheDip() {
        answer("/dip-exports/" + OPERATION_ID + "/dip", 500, error(500, "Boom"));

        assertThatThrownBy(() -> exportDipService.getDipById(OPERATION_ID, vitamContext))
            .isInstanceOf(InternalServerException.class)
            .hasMessageContaining("Boom");
    }

    @Test
    void shouldRequireTheAccessContractToDownloadTheReports() {
        assertThatThrownBy(() -> logbookService.downloadReport(OPERATION_ID, "dip", new VitamContext(1))).isInstanceOf(
            BadRequestException.class
        );
    }

    @Test
    void shouldReleaseTheConnectionWhenTheDipIsClosedBeforeTheEnd() throws Exception {
        final CountDownLatch serverDone = new CountDownLatch(1);
        server.createContext(BASE_PATH + "/dip-exports/" + OPERATION_ID + "/dip", exchange -> {
            record(exchange);
            exchange.sendResponseHeaders(200, 0);
            final byte[] chunk = new byte[1024];
            try (OutputStream out = exchange.getResponseBody()) {
                for (int i = 0; i < 100; i++) {
                    out.write(chunk);
                    out.flush();
                    Thread.sleep(5);
                }
            } catch (final InterruptedException e) {
                Thread.currentThread().interrupt();
            } finally {
                serverDone.countDown();
            }
        });

        final VitamFile file = exportDipService.getDipById(OPERATION_ID, vitamContext);
        assertThat(file.getContent().read()).isNotEqualTo(-1);
        file.close();

        assertThat(serverDone.await(10, TimeUnit.SECONDS)).isTrue();
        answer("/dip-exports", 202, ACCEPTED_BODY);
        assertThat(exportDipService.exportDip(dsl(), vitamContext).getHttpCode()).isEqualTo(202);
    }

    @Test
    void shouldRequestATransferWithItsParameters() throws Exception {
        answer("/transfers", 202, ACCEPTED_BODY);
        final TransferRequest transferRequest = new TransferRequest();
        transferRequest.setDslRequest(dsl());
        transferRequest.setSedaVersion("2.2");
        transferRequest.setTransferWithLogBookLFC(true);
        transferRequest.setTransferWithoutObjects(false);
        final TransferRequestParameters parameters = new TransferRequestParameters();
        parameters.setComment("A comment");
        parameters.setArchivalAgreement("Agreement");
        transferRequest.setTransferRequestParameters(parameters);

        final RequestResponse<JsonNode> response = transferRequestService.transferRequest(
            vitamContext,
            transferRequest
        );

        assertOperationId(response, 202);
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/transfers");
        assertCallerContext(request);
        final JsonNode body = mapper.readTree(request.body());
        assertThat(body.get("dslRequest")).isEqualTo(dsl());
        assertThat(body.get("sedaVersion").asText()).isEqualTo("2.2");
        assertThat(body.get("transferWithLogBookLFC").asBoolean()).isTrue();
        assertThat(body.get("transferRequestParameters").get("comment").asText()).isEqualTo("A comment");
    }

    @Test
    void shouldThrowTheExceptionOfTheStatusWhenTheTransferFails() {
        answer("/transfers", 412, error(412, "Refused"));

        assertThatThrownBy(
            () -> transferRequestService.transferRequest(vitamContext, new TransferRequest())
        ).isInstanceOf(InvalidOperationException.class);
    }

    @Test
    void shouldThrowAnInternalServerErrorWhenVitamFailsOnTheTransfer() {
        answer("/transfers", 500, error(500, "Boom"));

        assertThatThrownBy(() -> transferRequestService.transferRequest(vitamContext, new TransferRequest()))
            .isInstanceOf(InternalServerException.class)
            .hasMessageContaining("Boom");
    }

    @Test
    void shouldSendTheAtrAsXmlStreamAndReturnTheOperationId() throws Exception {
        answer("/transfers/replies", 202, ACCEPTED_BODY);
        final String atr =
            "<?xml version=\"1.0\" encoding=\"UTF-8\"?><ArchiveTransferReply><Date>2026</Date></ArchiveTransferReply>";

        final RequestResponse<JsonNode> response = transferAcknowledgmentService.transferAcknowledgment(
            vitamContext,
            new ByteArrayInputStream(atr.getBytes(StandardCharsets.UTF_8))
        );

        assertOperationId(response, 202);
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/transfers/replies");
        assertThat(request.header("Content-type")).startsWith("application/xml");
        assertThat(request.bodyAsString()).isEqualTo(atr);
        assertCallerContext(request);
    }

    @Test
    void shouldAcceptTheOkStatusOfAnAlreadyDoneTransferReply() throws Exception {
        answer("/transfers/replies", 200, ACCEPTED_BODY);

        final RequestResponse<JsonNode> response = transferAcknowledgmentService.transferAcknowledgment(
            vitamContext,
            InputStream.nullInputStream()
        );

        assertOperationId(response, 200);
    }

    @Test
    void shouldThrowTheExceptionOfTheStatusWhenTheTransferReplyIsRefused() {
        answer("/transfers/replies", 400, error(400, "Invalid ATR"));

        assertThatThrownBy(
            () -> transferAcknowledgmentService.transferAcknowledgment(vitamContext, InputStream.nullInputStream())
        )
            .isInstanceOf(BadRequestException.class)
            .hasMessageContaining("Invalid ATR");
    }

    @Test
    void shouldStartTheEliminationAnalysisAndActionWithTheDateAndTheDsl() throws Exception {
        answer("/elimination/analyses", 202, ACCEPTED_BODY);
        answer("/elimination/actions", 202, ACCEPTED_BODY);
        final EliminationRequestBody body = new EliminationRequestBody();
        body.setDate("2026-12-17");
        body.setDslRequest(dsl());

        assertOperationId(eliminationService.startEliminationAnalysis(vitamContext, body), 202);
        assertOperationId(eliminationService.startEliminationAction(vitamContext, body), 202);
        assertOperationId(unitService.startEliminationAction(body, vitamContext), 202);

        for (final String path : List.of("/elimination/analyses", "/elimination/actions")) {
            final RecordedRequest request = requests.get("POST " + BASE_PATH + path);
            assertCallerContext(request);
            final JsonNode json = mapper.readTree(request.body());
            assertThat(json.get("date").asText()).isEqualTo("2026-12-17");
            assertThat(json.get("dslRequest")).isEqualTo(dsl());
        }
    }

    @Test
    void shouldThrowTheExceptionOfTheStatusWhenTheEliminationFails() {
        answer("/elimination/analyses", 412, error(412, "Refused"));
        answer("/elimination/actions", 500, error(500, "Boom"));

        assertThatThrownBy(
            () -> eliminationService.startEliminationAnalysis(vitamContext, new EliminationRequestBody())
        ).isInstanceOf(InvalidOperationException.class);
        assertThatThrownBy(
            () -> eliminationService.startEliminationAction(vitamContext, new EliminationRequestBody())
        ).isInstanceOf(InternalServerException.class);
        assertThatThrownBy(() -> unitService.startEliminationAction(new EliminationRequestBody(), vitamContext))
            .isInstanceOf(InternalServerException.class)
            .hasMessageContaining("Boom");
    }

    @Test
    void shouldLaunchThePreservationAndAcceptTheOkStatus() throws Exception {
        answer("/preservations", 200, ACCEPTED_BODY);

        final RequestResponse<JsonNode> response = preservationService.launchPreservation(
            vitamContext,
            new PreservationRequest(dsl(), "PSC-000001", "BinaryMaster", PreservationVersion.LAST, "BinaryMaster")
        );

        assertOperationId(response, 200);
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/preservations");
        assertCallerContext(request);
        final JsonNode body = mapper.readTree(request.body());
        assertThat(body.get("dslQuery")).isEqualTo(dsl());
        assertThat(body.get("scenarioId").asText()).isEqualTo("PSC-000001");
        assertThat(body.get("targetUsage").asText()).isEqualTo("BinaryMaster");
        assertThat(body.get("sourceUsage").asText()).isEqualTo("BinaryMaster");
        assertThat(body.get("version").asText()).isEqualTo("LAST");
    }

    @Test
    void shouldThrowTheExceptionOfTheStatusWhenThePreservationFails() {
        answer("/preservations", 404, error(404, "Scenario not found"));

        assertThatThrownBy(() -> preservationService.launchPreservation(vitamContext, new PreservationRequest()))
            .isInstanceOf(NotFoundException.class)
            .hasMessageContaining("Scenario not found");
    }

    @Test
    void shouldSendTheReclassificationQueriesAsAnArray() throws Exception {
        answer("/reclassifications", 202, ACCEPTED_BODY);
        final JsonNode queries = mapper.createArrayNode().add(dsl()).add(dsl());

        final RequestResponse<JsonNode> response = unitService.reclassification(vitamContext, queries);

        assertOperationId(response, 202);
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/reclassifications");
        assertCallerContext(request);
        assertThat(mapper.readTree(request.body())).isEqualTo(queries);
    }

    @Test
    void shouldRefuseAReclassificationWhichIsNotAnArray() throws Exception {
        assertThatThrownBy(() -> unitService.reclassification(vitamContext, dsl())).isInstanceOf(
            BadRequestException.class
        );
        assertThat(requests).isEmpty();
    }

    @Test
    void shouldThrowTheExceptionOfTheStatusWhenTheReclassificationFails() {
        answer("/reclassifications", 412, error(412, "Refused"));

        assertThatThrownBy(() -> unitService.reclassification(vitamContext, mapper.createArrayNode())).isInstanceOf(
            InvalidOperationException.class
        );
    }

    @Test
    void shouldThrowAnInternalServerErrorWhenVitamIsUnreachable() throws IOException {
        server.stop(0);

        assertThatThrownBy(
            () -> preservationService.launchPreservation(vitamContext, new PreservationRequest())
        ).isInstanceOf(InternalServerException.class);
    }
}
