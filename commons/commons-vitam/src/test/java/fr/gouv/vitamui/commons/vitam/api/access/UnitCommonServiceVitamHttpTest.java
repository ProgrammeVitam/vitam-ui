package fr.gouv.vitamui.commons.vitam.api.access;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import fr.gouv.vitam.access.external.client.AccessExternalClient;
import fr.gouv.vitam.common.GlobalDataRest;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.error.VitamError;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitamui.commons.api.exception.BadRequestException;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import fr.gouv.vitamui.commons.api.exception.InvalidOperationException;
import fr.gouv.vitamui.commons.api.exception.NotFoundException;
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
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/** The archive unit calls of the Vitam access external API, over HTTP against a simulated Vitam. */
class UnitCommonServiceVitamHttpTest {

    private static final String BASE_PATH = "/access-external/v2";
    private static final String UNIT_ID = "aeaqaaaaaahemhquabfyqamdfcyptfaaaaaq";
    private static final String ARK = "ark:/225867/001a9d7db5eghxsm";
    private static final String UNIT_BODY =
        "{\"httpCode\":200,\"$hits\":{\"total\":1,\"size\":1,\"offset\":0,\"limit\":1}," +
        "\"$results\":[{\"#id\":\"" +
        UNIT_ID +
        "\",\"Title\":\"Unit\"}],\"$context\":{}}";
    private static final String EMPTY_BODY =
        "{\"httpCode\":200,\"$hits\":{\"total\":0,\"size\":0,\"offset\":0,\"limit\":1},\"$results\":[]}";

    private final VitamContext vitamContext = new VitamContext(1)
        .setApplicationSessionId("MyApplicationId")
        .setAccessContract("MyContract");
    private final Map<String, RecordedRequest> requests = new ConcurrentHashMap<>();
    private final ObjectMapper mapper = new ObjectMapper();

    private HttpServer server;
    private VitamAccessClientFactory factory;
    private UnitCommonService unitService;
    private PersistentIdentifierService persistentIdentifierService;

    private record RecordedRequest(Map<String, List<String>> headers, byte[] body, String rawQuery) {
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
        final AccessExternalClient javaClient = Mockito.mock(AccessExternalClient.class);
        unitService = new UnitCommonService(javaClient, factory);
        persistentIdentifierService = new PersistentIdentifierService(javaClient, factory);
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
            new RecordedRequest(
                Map.copyOf(exchange.getRequestHeaders()),
                exchange.getRequestBody().readAllBytes(),
                exchange.getRequestURI().getRawQuery()
            )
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

    private JsonNode dsl(final String projection) throws IOException {
        return mapper.readTree("{\"$roots\":[],\"$query\":[],\"$filter\":{},\"$projection\":" + projection + "}");
    }

    @Test
    void shouldSearchUnitsWithTheCallerContextAndTheAccessContract() throws Exception {
        answer("/units/search", 200, UNIT_BODY);
        final JsonNode query = dsl("{}");

        final RequestResponse<JsonNode> response = unitService.searchUnits(query, vitamContext);

        assertThat(response.getHttpCode()).isEqualTo(200);
        assertThat(response.toJsonNode().get("$results").get(0).get("Title").asText()).isEqualTo("Unit");
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/units/search");
        assertThat(mapper.readTree(request.body())).isEqualTo(query);
        assertThat(request.header("X-tenant-id")).isEqualTo("1");
        assertThat(request.header("X-application-id")).isEqualTo("MyApplicationId");
        assertThat(request.header("X-access-contract-id")).isEqualTo("MyContract");
    }

    @Test
    void shouldThrowTheExceptionOfTheStatusWhenSearchUnitsFails() {
        answer("/units/search", 412, error(412, "Contract refused"));

        assertThatThrownBy(() -> unitService.searchUnits(dsl("{}"), vitamContext)).isInstanceOf(
            InvalidOperationException.class
        );
    }

    @Test
    void shouldThrowInternalServerExceptionWhenVitamFails() {
        answer("/units/search", 500, error(500, "Boom"));

        assertThatThrownBy(() -> unitService.searchUnits(dsl("{}"), vitamContext)).isInstanceOf(
            InternalServerException.class
        );
    }

    @Test
    void shouldRefuseAMissingAccessContract() {
        assertThatThrownBy(() -> unitService.searchUnits(dsl("{}"), new VitamContext(1))).isInstanceOf(
            BadRequestException.class
        );
    }

    @Test
    void shouldReadAUnitByIdWithoutBody() throws Exception {
        answer("/units/" + UNIT_ID, 200, UNIT_BODY);

        final RequestResponse<JsonNode> response = unitService.findUnitById(UNIT_ID, vitamContext);

        assertThat(response.toJsonNode().get("$results").get(0).get("#id").asText()).isEqualTo(UNIT_ID);
        final RecordedRequest request = requests.get("GET " + BASE_PATH + "/units/" + UNIT_ID);
        assertThat(request.body()).isEmpty();
        assertThat(request.header("X-access-contract-id")).isEqualTo("MyContract");
    }

    @Test
    void shouldReadAUnitByIdWithTheReadByIdWhenTheDslHasNoProjection() throws Exception {
        answer("/units/" + UNIT_ID, 200, UNIT_BODY);

        final RequestResponse<JsonNode> response = unitService.searchUnitsWithErrors(
            Optional.of(UNIT_ID),
            dsl("{}"),
            vitamContext
        );

        assertThat(response.toJsonNode().get("$results")).hasSize(1);
        assertThat(requests).containsKey("GET " + BASE_PATH + "/units/" + UNIT_ID);
    }

    @Test
    void shouldReadAUnitByIdThroughTheSearchWhenTheDslHasAProjection() throws Exception {
        answer("/units/search", 200, UNIT_BODY);

        final RequestResponse<JsonNode> response = unitService.searchUnitsWithErrors(
            Optional.of(UNIT_ID),
            dsl("{\"$fields\":{\"Title\":1}}"),
            vitamContext
        );

        assertThat(response.toJsonNode().get("$results")).hasSize(1);
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/units/search");
        final JsonNode sent = mapper.readTree(request.body());
        assertThat(sent.get("$query").get(0).get("$eq").get("#id").asText()).isEqualTo(UNIT_ID);
        assertThat(sent.get("$projection").get("$fields").get("Title").asInt()).isEqualTo(1);
    }

    @Test
    void shouldThrowNotFoundWhenTheUnitIsUnknownWithAProjection() {
        answer("/units/search", 200, EMPTY_BODY);

        assertThatThrownBy(
            () ->
                unitService.searchUnitsWithErrors(
                    Optional.of(UNIT_ID),
                    dsl("{\"$fields\":{\"Title\":1}}"),
                    vitamContext
                )
        ).isInstanceOf(NotFoundException.class);
    }

    @Test
    void shouldThrowNotFoundWhenTheUnitIsUnknownWithoutProjection() {
        answer("/units/" + UNIT_ID, 404, error(404, "Not found"));

        assertThatThrownBy(
            () -> unitService.searchUnitsWithErrors(Optional.of(UNIT_ID), dsl("{}"), vitamContext)
        ).isInstanceOf(NotFoundException.class);
    }

    @Test
    void shouldReturnTheVitamErrorWhenSearchUnitsWithErrorsFailsWithoutId() throws Exception {
        answer("/units/search", 400, error(400, "Invalid DSL"));

        final RequestResponse<JsonNode> response = unitService.searchUnitsWithErrors(
            Optional.empty(),
            dsl("{}"),
            vitamContext
        );

        assertThat(response).isInstanceOf(VitamError.class);
        assertThat(response.getHttpCode()).isEqualTo(400);
        assertThat(response.toJsonNode().get("message").asText()).isEqualTo("Invalid DSL");
        assertThat(response.getHeaderString(GlobalDataRest.X_REQUEST_ID)).isEqualTo("aeeaaaaaagopid");
    }

    @Test
    void shouldUpdateAUnitAndKeepTheRequestId() throws Exception {
        answer("/units/" + UNIT_ID, 200, UNIT_BODY);
        final JsonNode update = mapper.readTree("{\"$action\":[{\"$set\":{\"Title\":\"New\"}}]}");

        final RequestResponse<JsonNode> response = unitService.updateUnitById(vitamContext, update, UNIT_ID);

        assertThat(response.getHeaderString(GlobalDataRest.X_REQUEST_ID)).isEqualTo("aeeaaaaaagopid");
        final RecordedRequest request = requests.get("PATCH " + BASE_PATH + "/units/" + UNIT_ID);
        assertThat(mapper.readTree(request.body())).isEqualTo(update);
        assertThat(request.header("X-access-contract-id")).isEqualTo("MyContract");
    }

    @Test
    void shouldLaunchTheMassUpdatesAndTheBulkUpdate() throws Exception {
        answer(
            "/units/mass-updates",
            200,
            "{\"httpCode\":200,\"$hits\":{\"total\":0,\"size\":0,\"offset\":0,\"limit\":0},\"$results\":[]}"
        );
        answer("/units/rules/mass-updates", 200, EMPTY_BODY);
        answer("/units/bulk-updates", 200, EMPTY_BODY);

        final JsonNode query = dsl("{}");
        assertThat(unitService.massUpdateUnits(vitamContext, query).getHeaderString("X-Request-Id")).isEqualTo(
            "aeeaaaaaagopid"
        );
        assertThat(unitService.massUpdateUnitsRules(vitamContext, query).getHttpCode()).isEqualTo(200);
        assertThat(unitService.bulkAtomicUpdateUnits(vitamContext, query).getHeaderString("X-Request-Id")).isEqualTo(
            "aeeaaaaaagopid"
        );
        assertThat(requests).containsKeys(
            "POST " + BASE_PATH + "/units/mass-updates",
            "POST " + BASE_PATH + "/units/rules/mass-updates",
            "POST " + BASE_PATH + "/units/bulk-updates"
        );
    }

    @Test
    void shouldSearchWithInheritedRulesComputeAndReassign() throws Exception {
        answer("/units/search/with-inherited-rules", 200, UNIT_BODY);
        answer("/units/computed-inherited-rules", 200, EMPTY_BODY);
        answer("/units/originating-agency-reassignments", 200, EMPTY_BODY);

        final JsonNode query = dsl("{}");
        assertThat(unitService.selectUnitsWithInheritedRules(vitamContext, query).toJsonNode().get("$results")).hasSize(
            1
        );
        assertThat(unitService.computedInheritedRules(vitamContext, query).getHttpCode()).isEqualTo(200);
        unitService.reassignment(vitamContext, query, "Source", "Target", true);

        final JsonNode sent = mapper.readTree(
            requests.get("POST " + BASE_PATH + "/units/originating-agency-reassignments").body()
        );
        assertThat(sent.get("sourceOriginatingAgency").asText()).isEqualTo("Source");
        assertThat(sent.get("targetOriginatingAgency").asText()).isEqualTo("Target");
        assertThat(sent.get("propagateToObjectGroups").asBoolean()).isTrue();
        assertThat(sent.get("dslRequest")).isEqualTo(query);
    }

    @Test
    void shouldReadAUnitByPersistentIdentifierWithTheArkAsEncodedQueryParameter() throws Exception {
        answer("/units/by-persistent-identifier", 200, UNIT_BODY);

        final RequestResponse<JsonNode> response = persistentIdentifierService.findUnitsByPersistentIdentifier(
            ARK,
            vitamContext
        );

        assertThat(response.toJsonNode().get("$results")).hasSize(1);
        final RecordedRequest request = requests.get("GET " + BASE_PATH + "/units/by-persistent-identifier");
        assertThat(java.net.URLDecoder.decode(request.rawQuery(), StandardCharsets.UTF_8)).isEqualTo(
            "persistentIdentifier=" + ARK
        );
        assertThat(request.rawQuery()).doesNotContain("ark:/");
        assertThat(request.header("X-access-contract-id")).isEqualTo("MyContract");
        assertThat(request.header("X-tenant-id")).isEqualTo("1");
    }

    @Test
    void shouldThrowNotFoundWhenThePersistentIdentifierIsUnknown() {
        answer("/units/by-persistent-identifier", 404, error(404, "Not found"));

        assertThatThrownBy(
            () -> persistentIdentifierService.findUnitsByPersistentIdentifier(ARK, vitamContext)
        ).isInstanceOf(NotFoundException.class);
    }
}
