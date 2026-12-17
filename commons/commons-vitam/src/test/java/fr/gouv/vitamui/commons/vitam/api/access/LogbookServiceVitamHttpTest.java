package fr.gouv.vitamui.commons.vitam.api.access;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import fr.gouv.vitam.access.external.client.AccessExternalClient;
import fr.gouv.vitam.access.external.client.AdminExternalClient;
import fr.gouv.vitam.common.GlobalDataRest;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitam.common.model.logbook.LogbookLifecycle;
import fr.gouv.vitam.common.model.logbook.LogbookOperation;
import fr.gouv.vitam.ingest.external.client.IngestExternalClient;
import fr.gouv.vitamui.commons.api.exception.BadRequestException;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import fr.gouv.vitamui.commons.api.exception.InvalidOperationException;
import fr.gouv.vitamui.commons.api.exception.NotFoundException;
import fr.gouv.vitamui.commons.api.exception.UnexpectedSettingsException;
import fr.gouv.vitamui.commons.vitam.access.client.VitamAccessClientFactory;
import fr.gouv.vitamui.commons.vitam.client.VitamClientConfiguration;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/** The logbook calls of {@link LogbookService}, against a Vitam simulated over HTTP. */
class LogbookServiceVitamHttpTest {

    private static final String BASE_PATH = "/access-external/v2";
    private static final String OPERATION_ID = "aeeaaaaaachemhquabfyqamdfcypnoyaaaaq";
    private static final String UNIT_ID = "aeaqaaaaaahemhquabfyqamdfcyptfaaaaaq";
    private static final String OBJECT_GROUP_ID = "aebaaaaaaahemhquabfyqamdfcyptgaaaaaq";
    private static final String OPERATION_BODY =
        "{\"httpCode\":200,\"$hits\":{\"total\":1,\"size\":1,\"offset\":0,\"limit\":10}," +
        "\"$results\":[{\"evId\":\"" +
        OPERATION_ID +
        "\",\"evType\":\"PROCESS_SIP_UNITARY\",\"evTypeProc\":\"INGEST\",\"events\":[{\"evType\":\"STP_SANITY_CHECK_SIP\"," +
        "\"outcome\":\"OK\"}]}],\"$context\":{\"$query\":[]}}";
    private static final String LIFECYCLE_BODY =
        "{\"httpCode\":200,\"$hits\":{\"total\":1,\"size\":1,\"offset\":0,\"limit\":1}," +
        "\"$results\":[{\"evType\":\"LFC.CHECK_MANIFEST\",\"outcome\":\"OK\",\"events\":[{\"evType\":\"LFC.CHECK_MANIFEST\"}]}]}";

    private final VitamContext vitamContext = new VitamContext(1)
        .setApplicationSessionId("MyApplicationId")
        .setAccessContract("MyContract");
    private final Map<String, RecordedRequest> requests = new ConcurrentHashMap<>();
    private final ObjectMapper mapper = new ObjectMapper();

    private HttpServer server;
    private VitamAccessClientFactory factory;
    private LogbookService logbookService;

    private record RecordedRequest(Map<String, List<String>> headers, byte[] body) {
        String header(final String name) {
            final List<String> values = headers.get(name);
            return values == null ? null : values.getFirst();
        }
    }

    @BeforeEach
    void startServer() throws IOException {
        server = HttpServer.create(new InetSocketAddress("localhost", 0), 0);
        server.start();
        factory = new VitamAccessClientFactory(
            new VitamClientConfiguration("localhost", server.getAddress().getPort(), false, null, null)
        );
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

    private void answer(final String path, final int status, final String body) {
        server.createContext(BASE_PATH + path, exchange -> respond(exchange, status, body));
    }

    private void respond(final HttpExchange exchange, final int status, final String body) throws IOException {
        requests.put(
            exchange.getRequestMethod() + " " + exchange.getRequestURI().getPath(),
            new RecordedRequest(Map.copyOf(exchange.getRequestHeaders()), exchange.getRequestBody().readAllBytes())
        );
        exchange.getResponseHeaders().add("X-Request-Id", "aeeaaaaaagopid");
        exchange.getResponseHeaders().add("Content-Type", "application/json");
        final byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(status, bytes.length);
        try (OutputStream out = exchange.getResponseBody()) {
            out.write(bytes);
        }
    }

    private static String error(final int status, final String message) {
        return "{\"httpCode\":" + status + ",\"code\":\"" + status + "\",\"message\":\"" + message + "\"}";
    }

    @Test
    void shouldSelectOperationsWithTheDslAndTheCallerContext() throws Exception {
        answer("/logbook-operations/search", 200, OPERATION_BODY);
        final JsonNode select = mapper.readTree("{\"$query\":{\"$eq\":{\"evType\":\"PROCESS_SIP_UNITARY\"}}}");

        final RequestResponse<LogbookOperation> response = logbookService.selectOperations(select, vitamContext);

        assertThat(response.getHttpCode()).isEqualTo(200);
        assertThat(response.getHeaderString(GlobalDataRest.X_REQUEST_ID)).isEqualTo("aeeaaaaaagopid");
        final JsonNode json = response.toJsonNode();
        assertThat(json.get("$results")).hasSize(1);
        assertThat(json.get("$results").get(0).get("evId").asText()).isEqualTo(OPERATION_ID);
        assertThat(json.get("$results").get(0).get("events").get(0).get("evType").asText()).isEqualTo(
            "STP_SANITY_CHECK_SIP"
        );
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/logbook-operations/search");
        assertThat(mapper.readTree(request.body())).isEqualTo(select);
        assertThat(request.header("X-tenant-id")).isEqualTo("1");
        assertThat(request.header("X-application-id")).isEqualTo("MyApplicationId");
        assertThat(request.headers()).doesNotContainKey("X-access-contract-id");
    }

    @Test
    void shouldSelectAnOperationByIdWithoutBody() throws Exception {
        answer("/logbook-operations/" + OPERATION_ID, 200, OPERATION_BODY);

        final RequestResponse<LogbookOperation> response = logbookService.selectOperationbyId(
            OPERATION_ID,
            vitamContext
        );

        assertThat(response.toJsonNode().get("$results").get(0).get("evTypeProc").asText()).isEqualTo("INGEST");
        final RecordedRequest request = requests.get("GET " + BASE_PATH + "/logbook-operations/" + OPERATION_ID);
        assertThat(request.body()).isEmpty();
        assertThat(request.header("X-tenant-id")).isEqualTo("1");
        assertThat(request.header("X-application-id")).isEqualTo("MyApplicationId");
    }

    @Test
    void shouldFindTheLifecycleOfAnArchiveUnitWithTheAccessContract() throws Exception {
        answer("/units/" + UNIT_ID + "/lifecycle", 200, LIFECYCLE_BODY);

        final RequestResponse<LogbookLifecycle> response = logbookService.findUnitLifeCyclesByUnitId(
            UNIT_ID,
            vitamContext
        );

        assertThat(response.toJsonNode().get("$results").get(0).get("evType").asText()).isEqualTo("LFC.CHECK_MANIFEST");
        final RecordedRequest request = requests.get("GET " + BASE_PATH + "/units/" + UNIT_ID + "/lifecycle");
        assertThat(request.header("X-access-contract-id")).isEqualTo("MyContract");
        assertThat(request.header("X-tenant-id")).isEqualTo("1");
        assertThat(request.header("X-application-id")).isEqualTo("MyApplicationId");
    }

    @Test
    void shouldFindTheLifecycleOfAnObjectGroupWithTheAccessContract() throws Exception {
        answer("/object-groups/" + OBJECT_GROUP_ID + "/lifecycle", 200, LIFECYCLE_BODY);

        final RequestResponse<LogbookLifecycle> response = logbookService.findObjectGroupLifeCyclesByUnitId(
            OBJECT_GROUP_ID,
            vitamContext
        );

        assertThat(response.toJsonNode().get("$results")).hasSize(1);
        final RecordedRequest request = requests.get(
            "GET " + BASE_PATH + "/object-groups/" + OBJECT_GROUP_ID + "/lifecycle"
        );
        assertThat(request.header("X-access-contract-id")).isEqualTo("MyContract");
    }

    @Test
    void shouldRefuseToReadALifecycleWithoutAccessContract() throws Exception {
        final VitamContext withoutContract = new VitamContext(1);

        assertThatThrownBy(() -> logbookService.findUnitLifeCyclesByUnitId(UNIT_ID, withoutContract)).isInstanceOf(
            BadRequestException.class
        );
        assertThat(requests).isEmpty();
    }

    @Test
    void shouldConvertTheVitamNotFoundErrorOfAnOperation() throws Exception {
        answer("/logbook-operations/unknown", 404, error(404, "Operation not found"));

        assertThatThrownBy(() -> logbookService.selectOperationbyId("unknown", vitamContext))
            .isInstanceOf(NotFoundException.class)
            .hasMessageContaining("Operation not found");
    }

    @Test
    void shouldConvertTheVitamPreconditionFailedErrorOfASearch() throws Exception {
        answer("/logbook-operations/search", 412, error(412, "Precondition failed"));

        assertThatThrownBy(() -> logbookService.selectOperations(mapper.createObjectNode(), vitamContext))
            .isInstanceOf(InvalidOperationException.class)
            .hasMessageContaining("Precondition failed");
    }

    @Test
    void shouldKeepTheMessageOfTheVitamServerErrorOfALifecycle() throws Exception {
        answer("/units/" + UNIT_ID + "/lifecycle", 500, error(500, "Database unavailable"));

        assertThatThrownBy(() -> logbookService.findUnitLifeCyclesByUnitId(UNIT_ID, vitamContext))
            .isInstanceOf(InternalServerException.class)
            .hasMessageContaining("status: 500")
            .hasMessageContaining("Database unavailable");
    }

    @Test
    void shouldConvertTheForbiddenTotalHitsOptionOfASearch() throws Exception {
        answer(
            "/logbook-operations/search",
            400,
            "{\"httpCode\":400,\"message\":\"Bad request\",\"description\":\"track_total_hits is not authorized\"}"
        );

        assertThatThrownBy(() -> logbookService.selectOperations(mapper.createObjectNode(), vitamContext)).isInstanceOf(
            UnexpectedSettingsException.class
        );
    }

    @Test
    void shouldConvertTheFailureToReachVitamIntoAnInternalServerError() throws Exception {
        server.stop(0);

        assertThatThrownBy(() -> logbookService.selectOperationbyId(OPERATION_ID, vitamContext)).isInstanceOf(
            InternalServerException.class
        );
    }
}
