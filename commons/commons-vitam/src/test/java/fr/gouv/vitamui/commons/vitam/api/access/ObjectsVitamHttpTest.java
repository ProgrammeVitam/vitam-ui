package fr.gouv.vitamui.commons.vitam.api.access;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import fr.gouv.vitam.access.external.client.AccessExternalClient;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.model.RequestResponse;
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

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/**
 * The calls of the object groups and binary objects, made over HTTP with the client generated from the OpenAPI
 * specification of Vitam: the requests received and the answers given by a simulated Vitam.
 */
class ObjectsVitamHttpTest {

    private static final String BASE_PATH = "/access-external/v2";
    private static final String UNIT_ID = "aeaqaaaaaahemhquabfyqamdfcyptfaaaaaq";
    private static final String ARK = "ark:/225867/001a9d7db5eghxsm";
    private static final String GOT_BODY =
        "{\"httpCode\":200,\"$hits\":{\"total\":1,\"size\":1,\"offset\":0,\"limit\":1}," +
        "\"$results\":[{\"#id\":\"aebaaaaaaahemhquabfyqamdfcyptgqaaaaq\",\"#qualifiers\":[{\"qualifier\":\"BinaryMaster\"}]}]}";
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
    private ObjectService objectService;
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
        objectService = new ObjectService(factory);
        persistentIdentifierService = new PersistentIdentifierService(javaClient, factory);
    }

    @AfterEach
    void stopServer() throws IOException {
        factory.close();
        server.stop(0);
    }

    private void record(final HttpExchange exchange) throws IOException {
        requests.put(
            exchange.getRequestMethod() + " " + exchange.getRequestURI().getPath(),
            new RecordedRequest(
                Map.copyOf(exchange.getRequestHeaders()),
                exchange.getRequestBody().readAllBytes(),
                exchange.getRequestURI().getRawQuery()
            )
        );
    }

    private void answer(final String path, final int status, final String body) {
        server.createContext(BASE_PATH + path, exchange -> {
            record(exchange);
            exchange.getResponseHeaders().add("X-Request-Id", "aeeaaaaaagopid");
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
            exchange.getResponseHeaders().add("Content-Type", "application/pdf");
            exchange.getResponseHeaders().add("Content-Disposition", "attachment; filename=\"doc.pdf\"");
            exchange.getResponseHeaders().add("X-Qualifier", "BinaryMaster");
            exchange.getResponseHeaders().add("X-Version", "1");
            exchange.sendResponseHeaders(200, content.length);
            try (OutputStream out = exchange.getResponseBody()) {
                out.write(content);
            }
        });
    }

    private static String error(final int status, final String message) {
        return "{\"httpCode\":" + status + ",\"code\":\"" + status + "\",\"message\":\"" + message + "\"}";
    }

    private JsonNode dsl(final String projection) throws IOException {
        return mapper.readTree("{\"$roots\":[],\"$query\":[],\"$filter\":{},\"$projection\":" + projection + "}");
    }

    @Test
    void shouldReadTheObjectGroupOfAUnitWithTheCallerContextAndTheAccessContract() throws Exception {
        answer("/units/" + UNIT_ID + "/object-group", 200, GOT_BODY);

        final RequestResponse<JsonNode> response = unitService.findObjectMetadataById(UNIT_ID, vitamContext);

        assertThat(response.getHttpCode()).isEqualTo(200);
        assertThat(
            response.toJsonNode().get("$results").get(0).get("#qualifiers").get(0).get("qualifier").asText()
        ).isEqualTo("BinaryMaster");
        final RecordedRequest request = requests.get("GET " + BASE_PATH + "/units/" + UNIT_ID + "/object-group");
        assertThat(request.header("X-tenant-id")).isEqualTo("1");
        assertThat(request.header("X-application-id")).isEqualTo("MyApplicationId");
        assertThat(request.header("X-access-contract-id")).isEqualTo("MyContract");
        assertThat(request.body()).isEmpty();
    }

    @Test
    void shouldReadTheObjectGroupWithoutBodyWhenTheProjectionIsEmpty() throws Exception {
        answer("/units/" + UNIT_ID + "/object-group", 200, GOT_BODY);

        unitService.findObjectMetadataById(UNIT_ID, dsl("{}"), vitamContext);

        assertThat(requests).containsOnlyKeys("GET " + BASE_PATH + "/units/" + UNIT_ID + "/object-group");
    }

    @Test
    void shouldReadTheObjectGroupWithoutBodyWhenThereIsNoProjection() throws Exception {
        answer("/units/" + UNIT_ID + "/object-group", 200, GOT_BODY);

        unitService.findObjectMetadataById(UNIT_ID, mapper.readTree("{\"$query\":[]}"), vitamContext);

        assertThat(requests).containsOnlyKeys("GET " + BASE_PATH + "/units/" + UNIT_ID + "/object-group");
    }

    @Test
    void shouldSearchTheObjectGroupOfTheUnitWithTheProjectionOfTheDsl() throws Exception {
        answer("/objects/search", 200, GOT_BODY);

        final RequestResponse<JsonNode> response = unitService.findObjectMetadataById(
            UNIT_ID,
            dsl("{\"$fields\":{\"#id\":1}}"),
            vitamContext
        );

        assertThat(response.toJsonNode().get("$results")).hasSize(1);
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/objects/search");
        assertThat(mapper.readTree(request.body())).isEqualTo(
            mapper.readTree(
                "{\"$query\":[{\"$eq\":{\"#unitups\":\"" + UNIT_ID + "\"}}],\"$projection\":{\"$fields\":{\"#id\":1}}}"
            )
        );
        assertThat(request.header("X-tenant-id")).isEqualTo("1");
        assertThat(request.header("X-access-contract-id")).isEqualTo("MyContract");
    }

    @Test
    void shouldThrowNotFoundWhenTheSearchWithAProjectionFindsNoObjectGroup() {
        answer("/objects/search", 200, EMPTY_BODY);

        assertThatThrownBy(
            () -> unitService.findObjectMetadataById(UNIT_ID, dsl("{\"$fields\":{\"#id\":1}}"), vitamContext)
        ).isInstanceOf(NotFoundException.class);
    }

    @Test
    void shouldThrowNotFoundWhenTheUnitHasNoObjectGroup() {
        answer("/units/" + UNIT_ID + "/object-group", 404, error(404, "Not found"));

        assertThatThrownBy(() -> unitService.findObjectMetadataById(UNIT_ID, vitamContext)).isInstanceOf(
            NotFoundException.class
        );
    }

    @Test
    void shouldThrowTheExceptionOfTheStatusWhenReadingTheObjectGroupFails() {
        answer("/units/" + UNIT_ID + "/object-group", 412, error(412, "Contract refused"));

        assertThatThrownBy(() -> unitService.findObjectMetadataById(UNIT_ID, vitamContext)).isInstanceOf(
            InvalidOperationException.class
        );
    }

    @Test
    void shouldThrowAnInternalServerErrorWhenVitamFailsOnTheSearchWithAProjection() {
        answer("/objects/search", 500, error(500, "Boom"));

        assertThatThrownBy(
            () -> unitService.findObjectMetadataById(UNIT_ID, dsl("{\"$fields\":{\"#id\":1}}"), vitamContext)
        )
            .isInstanceOf(InternalServerException.class)
            .hasMessageContaining("Boom");
    }

    @Test
    void shouldRequireTheAccessContractToReadTheObjects() {
        assertThatThrownBy(() -> unitService.findObjectMetadataById(UNIT_ID, new VitamContext(1))).isInstanceOf(
            BadRequestException.class
        );
    }

    @Test
    void shouldSearchTheObjectGroupsWithTheDslAsBody() throws Exception {
        answer("/objects/search", 200, GOT_BODY);
        final JsonNode query = dsl("{}");

        final RequestResponse<JsonNode> response = objectService.searchObjects(query, vitamContext);

        assertThat(response.getHttpCode()).isEqualTo(200);
        assertThat(response.toJsonNode().get("$hits").get("total").asInt()).isEqualTo(1);
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/objects/search");
        assertThat(mapper.readTree(request.body())).isEqualTo(query);
        assertThat(request.header("X-application-id")).isEqualTo("MyApplicationId");
    }

    @Test
    void shouldReadTheObjectGroupOfAUnitWithTheObjectService() throws Exception {
        answer("/units/" + UNIT_ID + "/object-group", 200, GOT_BODY);

        assertThat(objectService.findObjectMetadataById(UNIT_ID, vitamContext).toJsonNode().get("$results")).hasSize(1);
    }

    @Test
    void shouldThrowTheExceptionOfTheStatusWhenSearchingTheObjectGroupsFails() {
        answer("/objects/search", 412, error(412, "Bad query"));

        assertThatThrownBy(() -> objectService.searchObjects(dsl("{}"), vitamContext)).isInstanceOf(
            InvalidOperationException.class
        );
    }

    @Test
    void shouldReadTheObjectGroupByPersistentIdentifierWithTheArkAsEncodedQueryParameter() throws Exception {
        answer("/objects/by-persistent-identifier", 200, GOT_BODY);

        final RequestResponse<JsonNode> response = persistentIdentifierService.findObjectsByPersistentIdentifier(
            ARK,
            vitamContext
        );

        assertThat(response.toJsonNode().get("$results")).hasSize(1);
        final RecordedRequest request = requests.get("GET " + BASE_PATH + "/objects/by-persistent-identifier");
        assertThat(URLDecoder.decode(request.rawQuery(), StandardCharsets.UTF_8)).isEqualTo(
            "persistentIdentifier=" + ARK
        );
        assertThat(request.rawQuery()).doesNotContain("ark:/");
        assertThat(request.header("X-access-contract-id")).isEqualTo("MyContract");
        assertThat(request.header("X-tenant-id")).isEqualTo("1");
        assertThat(request.header("X-application-id")).isEqualTo("MyApplicationId");
    }

    @Test
    void shouldReturnNoResultWhenNoObjectGroupHasThePersistentIdentifier() throws Exception {
        answer("/objects/by-persistent-identifier", 200, EMPTY_BODY);

        final RequestResponse<JsonNode> response = persistentIdentifierService.findObjectsByPersistentIdentifier(
            ARK,
            vitamContext
        );

        assertThat(response.isOk()).isTrue();
        assertThat(response.toJsonNode().get("$results")).isEmpty();
    }

    @Test
    void shouldThrowNotFoundWhenThePersistentIdentifierOfTheObjectIsUnknown() {
        answer("/objects/by-persistent-identifier", 404, error(404, "Not found"));

        assertThatThrownBy(
            () -> persistentIdentifierService.findObjectsByPersistentIdentifier(ARK, vitamContext)
        ).isInstanceOf(NotFoundException.class);
    }

    @Test
    void shouldDownloadTheObjectOfAUnitWithItsHeadersAndContent() throws Exception {
        final byte[] content = "%PDF-1.4 content".getBytes(StandardCharsets.UTF_8);
        answerFile("/units/" + UNIT_ID + "/object-group/binary", content);

        try (VitamFile file = unitService.getObjectStreamByUnitId(UNIT_ID, "BinaryMaster", 1, vitamContext)) {
            assertThat(file.getContentType()).isEqualTo("application/pdf");
            assertThat(file.getContentDisposition()).isEqualTo("attachment; filename=\"doc.pdf\"");
            assertThat(file.getContent().readAllBytes()).isEqualTo(content);
        }
        final RecordedRequest request = requests.get("GET " + BASE_PATH + "/units/" + UNIT_ID + "/object-group/binary");
        assertThat(request.rawQuery()).contains("qualifier=BinaryMaster").contains("version=1");
        assertThat(request.header("X-tenant-id")).isEqualTo("1");
        assertThat(request.header("X-application-id")).isEqualTo("MyApplicationId");
        assertThat(request.header("X-access-contract-id")).isEqualTo("MyContract");
    }

    @Test
    void shouldDownloadTheObjectWithTheObjectService() throws Exception {
        answerFile("/units/" + UNIT_ID + "/object-group/binary", new byte[] { 1, 2, 3 });

        try (VitamFile file = objectService.getObjectStreamByUnitId(UNIT_ID, "BinaryMaster", 1, vitamContext)) {
            assertThat(file.getContent().readAllBytes()).containsExactly(1, 2, 3);
        }
    }

    @Test
    void shouldStreamTheObjectWithoutLoadingItWholeInMemory() throws Exception {
        final CountDownLatch firstChunkRead = new CountDownLatch(1);
        server.createContext(BASE_PATH + "/units/" + UNIT_ID + "/object-group/binary", exchange -> {
            record(exchange);
            exchange.getResponseHeaders().add("Content-Type", "application/octet-stream");
            exchange.sendResponseHeaders(200, 0);
            try (OutputStream out = exchange.getResponseBody()) {
                out.write("first".getBytes(StandardCharsets.UTF_8));
                out.flush();
                // the rest is sent once the client has read the beginning: the client does not wait for the end
                firstChunkRead.await(10, TimeUnit.SECONDS);
                out.write("second".getBytes(StandardCharsets.UTF_8));
            } catch (final InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });

        try (VitamFile file = unitService.getObjectStreamByUnitId(UNIT_ID, "BinaryMaster", 1, vitamContext)) {
            final byte[] first = file.getContent().readNBytes(5);
            assertThat(new String(first, StandardCharsets.UTF_8)).isEqualTo("first");
            firstChunkRead.countDown();
            assertThat(new String(file.getContent().readAllBytes(), StandardCharsets.UTF_8)).isEqualTo("second");
        }
    }

    @Test
    void shouldReleaseTheConnectionWhenTheFileIsClosedBeforeTheEnd() throws Exception {
        final CountDownLatch serverDone = new CountDownLatch(1);
        server.createContext(BASE_PATH + "/units/" + UNIT_ID + "/object-group/binary", exchange -> {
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

        final VitamFile file = unitService.getObjectStreamByUnitId(UNIT_ID, "BinaryMaster", 1, vitamContext);
        assertThat(file.getContent().read()).isNotEqualTo(-1);
        file.close();

        // the response is consumed and released by the close: the connection is back in the pool
        assertThat(serverDone.await(10, TimeUnit.SECONDS)).isTrue();
        answer("/units/" + UNIT_ID + "/object-group", 200, GOT_BODY);
        assertThat(unitService.findObjectMetadataById(UNIT_ID, vitamContext).getHttpCode()).isEqualTo(200);
    }

    @Test
    void shouldThrowNotFoundWhenTheObjectToDownloadIsUnknown() {
        answer("/units/" + UNIT_ID + "/object-group/binary", 404, error(404, "Object not found"));

        assertThatThrownBy(() -> unitService.getObjectStreamByUnitId(UNIT_ID, "BinaryMaster", 1, vitamContext))
            .isInstanceOf(NotFoundException.class)
            .hasMessageContaining("Object not found");
    }

    @Test
    void shouldThrowTheExceptionOfTheStatusWhenTheUsageIsRefusedByVitam() {
        answer("/units/" + UNIT_ID + "/object-group/binary", 412, error(412, "Bad usage"));

        assertThatThrownBy(() -> unitService.getObjectStreamByUnitId(UNIT_ID, "Unknown", 1, vitamContext)).isInstanceOf(
            InvalidOperationException.class
        );
    }

    @Test
    void shouldKeepTheStatusOfTheObjectOnAnAsynchronousOfferInTheException() {
        answer("/units/" + UNIT_ID + "/object-group/binary", 460, error(460, "Object on a tape"));

        assertThatThrownBy(() -> unitService.getObjectStreamByUnitId(UNIT_ID, "BinaryMaster", 1, vitamContext))
            .isInstanceOf(InternalServerException.class)
            .hasMessageContaining("status: 460")
            .hasMessageContaining("Object on a tape");
    }

    @Test
    void shouldThrowAnInternalServerErrorWhenVitamFailsOnTheDownload() {
        answer("/units/" + UNIT_ID + "/object-group/binary", 500, error(500, "Boom"));

        assertThatThrownBy(() -> unitService.getObjectStreamByUnitId(UNIT_ID, "BinaryMaster", 1, vitamContext))
            .isInstanceOf(InternalServerException.class)
            .hasMessageContaining("Boom");
    }

    @Test
    void shouldThrowAnInternalServerErrorWhenVitamIsUnreachable() throws IOException {
        server.stop(0);

        assertThatThrownBy(
            () -> unitService.getObjectStreamByUnitId(UNIT_ID, "BinaryMaster", 1, vitamContext)
        ).isInstanceOf(InternalServerException.class);
        assertThatThrownBy(() -> unitService.findObjectMetadataById(UNIT_ID, vitamContext)).isInstanceOf(
            InternalServerException.class
        );
    }

    @Test
    void shouldReadTheContentOfAnEmptyFile() throws Exception {
        answerFile("/units/" + UNIT_ID + "/object-group/binary", new byte[0]);

        try (VitamFile file = unitService.getObjectStreamByUnitId(UNIT_ID, "BinaryMaster", 1, vitamContext)) {
            try (InputStream content = file.getContent()) {
                assertThat(content.readAllBytes()).isEmpty();
            }
        }
    }
}
