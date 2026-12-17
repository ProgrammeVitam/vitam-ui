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

package fr.gouv.vitamui.commons.vitam.api.collect;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitam.common.model.RequestResponseOK;
import fr.gouv.vitamui.commons.api.exception.BadRequestException;
import fr.gouv.vitamui.commons.api.exception.InsufficientStorageException;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import fr.gouv.vitamui.commons.api.exception.InvalidOperationException;
import fr.gouv.vitamui.commons.api.exception.NotFoundException;
import fr.gouv.vitamui.commons.api.exception.UnexpectedSettingsException;
import fr.gouv.vitamui.commons.vitam.api.util.VitamFile;
import fr.gouv.vitamui.commons.vitam.client.VitamClientConfiguration;
import fr.gouv.vitamui.commons.vitam.collect.client.VitamCollectClientFactory;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.CriteriaTransactionDto;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.ProjectDto;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.MethodSource;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.function.BiConsumer;
import java.util.stream.Stream;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class CollectServiceTest {

    private static final String BASE_PATH = "/collect-external/v2";
    private static final String PROJECT_ID = "aeeaaaaaachemhquabfyqamdfcypnoyaaaaq";
    private static final String TRANSACTION_ID = "aeeaaaaaachemhquabfyqamdfcyptfaaaaaq";
    private static final String OPERATION_ID = "aeeaaaaaagopid";
    private static final String OK_BODY =
        "{\"httpCode\":200,\"$hits\":{\"total\":1,\"size\":1,\"offset\":0,\"limit\":10}," +
        "\"$results\":[{\"#id\":\"" +
        TRANSACTION_ID +
        "\",\"Status\":\"OPEN\"}],\"$facetResults\":[],\"$context\":{}}";

    private final VitamContext vitamContext = new VitamContext(1).setApplicationSessionId("MyApplicationId");
    private final Map<String, RecordedRequest> requests = new ConcurrentHashMap<>();
    private final ObjectMapper mapper = new ObjectMapper();

    private HttpServer server;
    private VitamCollectClientFactory factory;
    private CollectService collectService;

    private record RecordedRequest(Map<String, List<String>> headers, byte[] body) {
        String header(final String name) {
            final List<String> values = headers.get(name);
            return values == null ? null : values.getFirst();
        }

        String bodyAsString() {
            return new String(body, StandardCharsets.UTF_8);
        }
    }

    private record Answer(int status, String contentType, String body) {}

    @BeforeEach
    void startServer() throws IOException {
        server = HttpServer.create(new InetSocketAddress("localhost", 0), 0);
        server.start();
        factory = new VitamCollectClientFactory(
            new VitamClientConfiguration("localhost", server.getAddress().getPort(), false, null, null)
        );
        collectService = new CollectService(factory);
    }

    @AfterEach
    void stopServer() throws IOException {
        factory.close();
        server.stop(0);
    }

    private void answer(final String path, final Answer answer) {
        server.createContext(BASE_PATH + path, exchange -> respond(exchange, answer));
    }

    private void respond(final HttpExchange exchange, final Answer answer) throws IOException {
        requests.put(
            exchange.getRequestMethod() + " " + exchange.getRequestURI().getPath(),
            new RecordedRequest(Map.copyOf(exchange.getRequestHeaders()), exchange.getRequestBody().readAllBytes())
        );
        exchange.getResponseHeaders().add("X-Request-Id", OPERATION_ID);
        if (answer.contentType() != null) {
            exchange.getResponseHeaders().add("Content-Type", answer.contentType());
        }
        if (answer.body() == null) {
            exchange.sendResponseHeaders(answer.status(), -1);
            exchange.close();
            return;
        }
        final byte[] bytes = answer.body().getBytes(StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(answer.status(), bytes.length);
        try (OutputStream out = exchange.getResponseBody()) {
            out.write(bytes);
        }
    }

    private static Answer json(final int status, final String body) {
        return new Answer(status, "application/json", body);
    }

    private static String error(final int status, final String message) {
        return "{\"httpCode\":" + status + ",\"code\":\"" + status + "\",\"message\":\"" + message + "\"}";
    }

    @Test
    void shouldReturnTheResponseOfVitamWhenSearchTransactionsSucceeds() {
        answer("/transactions/search", json(200, OK_BODY));
        final CriteriaTransactionDto criteria = new CriteriaTransactionDto().$query("my transaction").limit(10);
        criteria.setOriginatingAgencies(null);

        final RequestResponse<JsonNode> result = collectService.searchTransactions(vitamContext, criteria);

        assertThat(result.isOk()).isTrue();
        assertThat(result.getHttpCode()).isEqualTo(200);
        assertThat(result.getHeaderString("X-Request-Id")).isEqualTo(OPERATION_ID);
        assertThat(((RequestResponseOK<JsonNode>) result).getHits().getTotal()).isEqualTo(1);
        assertThat(((RequestResponseOK<JsonNode>) result).getFirstResult().get("#id").asText()).isEqualTo(
            TRANSACTION_ID
        );
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/transactions/search");
        assertThat(request.header("X-tenant-id")).isEqualTo("1");
        assertThat(request.header("X-application-id")).isEqualTo("MyApplicationId");
        assertThat(request.bodyAsString())
            .contains("\"$query\":\"my transaction\"")
            .contains("\"limit\":10")
            // No restriction on the originating agencies: an empty list would select no transaction
            .contains("\"originatingAgencies\":null");
    }

    @Test
    void shouldThrowInternalServerExceptionWhenSearchTransactionsFails() {
        answer("/transactions/search", json(500, error(500, "Internal error")));

        assertThatThrownBy(() -> collectService.searchTransactions(vitamContext, new CriteriaTransactionDto()))
            .isInstanceOf(InternalServerException.class)
            .hasMessageContaining("Internal error");
    }

    @Test
    void shouldThrowNotFoundExceptionWhenTheTransactionDoesNotExist() {
        answer("/transactions/unknown", json(404, error(404, "Transaction not found")));

        assertThatThrownBy(() -> collectService.getTransactionById(vitamContext, "unknown"))
            .isInstanceOf(NotFoundException.class)
            .hasMessageContaining("Transaction not found");
    }

    @Test
    void shouldSendTheIdOfTheUpdatedProjectInThePath() {
        answer("/projects/" + PROJECT_ID, json(200, OK_BODY));

        collectService.updateProject(vitamContext, new ProjectDto().hashId(PROJECT_ID).name("My project"));

        final RecordedRequest request = requests.get("PUT " + BASE_PATH + "/projects/" + PROJECT_ID);
        assertThat(request.bodyAsString())
            .contains("\"#id\":\"" + PROJECT_ID + "\"")
            .contains("\"Name\":\"My project\"");
    }

    @Test
    void shouldStreamTheZipToTheTransaction() {
        answer("/transactions/" + TRANSACTION_ID + "/archive", new Answer(200, null, null));
        final byte[] zip = "zip content".getBytes(StandardCharsets.UTF_8);

        final RequestResponse<JsonNode> result = collectService.uploadProjectZip(
            vitamContext,
            TRANSACTION_ID,
            "aeaqaaaaaaunitup",
            new ByteArrayInputStream(zip)
        );

        assertThat(result.getHttpCode()).isEqualTo(200);
        assertThat(result.toJsonNode().get("httpCode").asInt()).isEqualTo(200);
        final RecordedRequest request = requests.get(
            "POST " + BASE_PATH + "/transactions/" + TRANSACTION_ID + "/archive"
        );
        assertThat(request.body()).isEqualTo(zip);
        assertThat(request.header("Transfer-encoding")).isEqualTo("chunked");
        assertThat(request.header("Content-type")).isEqualTo("application/zip");
        assertThat(request.header("X-encoding")).isEqualTo("UTF-8");
        assertThat(request.header("X-attachement-id")).isEqualTo("aeaqaaaaaaunitup");
    }

    @Test
    void shouldReturnTheRefusalOfTheZipWithTheDetailsOfItsErrors() {
        answer(
            "/transactions/" + TRANSACTION_ID + "/archive",
            json(
                400,
                "{\"httpCode\":400,\"code\":\"400\",\"message\":\"Invalid archive\"," +
                "\"errorsDetails\":[{\"key\":\"FILE_NAME_TOO_LONG\",\"args\":{\"file\":\"a.txt\"}}]}"
            )
        );

        final RequestResponse<JsonNode> result = collectService.uploadProjectZip(
            vitamContext,
            TRANSACTION_ID,
            null,
            new ByteArrayInputStream(new byte[0])
        );

        final JsonNode refusal = result.toJsonNode();
        assertThat(refusal.get("httpCode").asInt()).isEqualTo(400);
        assertThat(refusal.get("errorsDetails").get(0).get("key").asText()).isEqualTo("FILE_NAME_TOO_LONG");
    }

    @Test
    void shouldThrowBadRequestExceptionWhenTheZipIsRefusedWithoutDetails() {
        answer("/transactions/" + TRANSACTION_ID + "/archive", json(400, error(400, "Unsupported charset")));
        final ByteArrayInputStream zip = new ByteArrayInputStream(new byte[0]);

        assertThatThrownBy(() -> collectService.uploadProjectZip(vitamContext, TRANSACTION_ID, null, zip))
            .isInstanceOf(BadRequestException.class)
            .hasMessageContaining("Unsupported charset");
    }

    @Test
    void shouldThrowInsufficientStorageExceptionWhenTheCollectStorageIsFull() {
        answer("/transactions/" + TRANSACTION_ID + "/sip", json(507, error(507, "Insufficient storage")));
        final ByteArrayInputStream sip = new ByteArrayInputStream(new byte[0]);

        assertThatThrownBy(() -> collectService.uploadSipToTransaction(vitamContext, TRANSACTION_ID, null, sip))
            .isInstanceOf(InsufficientStorageException.class)
            .hasMessageContaining("Insufficient storage");
    }

    @Test
    void shouldStreamTheSipOfTheTransaction() throws IOException {
        answer("/transactions/" + TRANSACTION_ID + "/sip", new Answer(200, "application/octet-stream", "sip content"));

        try (VitamFile sip = collectService.downloadSipTransaction(vitamContext, TRANSACTION_ID)) {
            assertThat(sip.getContentType()).isEqualTo("application/octet-stream");
            assertThat(new String(sip.getContent().readAllBytes(), StandardCharsets.UTF_8)).isEqualTo("sip content");
        }
    }

    @Test
    void shouldSendTheValidationModeWhenTheTransactionIsClosed() {
        answer("/transactions/" + TRANSACTION_ID + "/close", new Answer(200, null, null));

        collectService.validateTransaction(vitamContext, TRANSACTION_ID, TransactionValidationMode.VALIDATE_IGNORE);

        assertThat(
            requests.get("POST " + BASE_PATH + "/transactions/" + TRANSACTION_ID + "/close").header("X-validation-mode")
        ).isEqualTo("VALIDATE_IGNORE");
    }

    @Test
    void shouldReturnTheOperationIdOfTheBulkUpdate() throws IOException {
        answer(
            "/transactions/" + TRANSACTION_ID + "/units/bulk-updates",
            json(202, "{\"httpCode\":202,\"$hits\":{\"total\":0},\"$results\":[]}")
        );
        final JsonNode queries = mapper.readTree("{\"queries\":[]}");

        final RequestResponse<JsonNode> result = collectService.bulkUpdateUnits(vitamContext, TRANSACTION_ID, queries);

        assertThat(result.getHttpCode()).isEqualTo(202);
        assertThat(result.getHeaderString("X-Request-Id")).isEqualTo(OPERATION_ID);
        assertThat(
            requests.get("POST " + BASE_PATH + "/transactions/" + TRANSACTION_ID + "/units/bulk-updates").bodyAsString()
        ).isEqualTo("{\"queries\":[]}");
    }

    @Test
    void shouldThrowUnexpectedSettingsExceptionWhenTrackingTheTotalHitsIsForbidden() throws IOException {
        answer(
            "/transactions/" + TRANSACTION_ID + "/units/search",
            json(
                401,
                "{\"httpCode\":401,\"code\":\"401\",\"message\":\"Unauthorized\"," +
                "\"description\":\"track_total_hits is not authorized\"}"
            )
        );
        final JsonNode query = mapper.readTree("{\"$query\":[],\"$filter\":{\"$track_total_hits\":true}}");

        assertThatThrownBy(
            () -> collectService.searchUnitsByTransactionId(TRANSACTION_ID, query, vitamContext)
        ).isInstanceOf(UnexpectedSettingsException.class);
    }

    @Test
    void shouldReturnTheRefusalOfTheCsvWithTheDetailsOfItsErrors() {
        answer(
            "/transactions/" + TRANSACTION_ID + "/units/metadata/csv",
            json(
                400,
                "{\"httpCode\":400,\"code\":\"400\",\"context\":\"Collect\",\"message\":\"Invalid CSV\"," +
                "\"errorsDetails\":[{\"key\":\"CSV_LINE_INVALID\",\"args\":{\"line\":\"3\"}}]}"
            )
        );

        final RequestResponse<JsonNode> result = collectService.updateCollectArchiveUnitsWithCsv(
            vitamContext,
            TRANSACTION_ID,
            new ByteArrayInputStream("a;b".getBytes(StandardCharsets.UTF_8))
        );

        // The controller answers with this body and this status: the UI shows the details
        assertThat(result.getHttpCode()).isEqualTo(400);
        final JsonNode refusal = result.toJsonNode();
        assertThat(refusal.get("httpCode").asInt()).isEqualTo(400);
        assertThat(refusal.get("context").asText()).isEqualTo("Collect");
        assertThat(refusal.get("errorsDetails").get(0).get("key").asText()).isEqualTo("CSV_LINE_INVALID");
        assertThat(refusal.get("errorsDetails").get(0).get("args").get("line").asText()).isEqualTo("3");
        assertThat(
            requests.get("POST " + BASE_PATH + "/transactions/" + TRANSACTION_ID + "/units/metadata/csv").bodyAsString()
        ).isEqualTo("a;b");
    }

    @Test
    void shouldThrowBadRequestExceptionWhenTheCsvIsRefusedWithoutDetails() {
        answer("/transactions/" + TRANSACTION_ID + "/units/metadata/csv", json(400, error(400, "Empty CSV")));
        final ByteArrayInputStream csv = new ByteArrayInputStream(new byte[0]);

        assertThatThrownBy(() -> collectService.updateCollectArchiveUnitsWithCsv(vitamContext, TRANSACTION_ID, csv))
            .isInstanceOf(BadRequestException.class)
            .hasMessageContaining("Empty CSV");
    }

    @Test
    void shouldThrowTheExceptionOfTheStatusWhenTheCsvFailsOtherwise() {
        answer(
            "/transactions/" + TRANSACTION_ID + "/units/metadata/csv",
            json(404, error(404, "Transaction not found"))
        );
        final ByteArrayInputStream csv = new ByteArrayInputStream(new byte[0]);

        assertThatThrownBy(() -> collectService.updateCollectArchiveUnitsWithCsv(vitamContext, TRANSACTION_ID, csv))
            .isInstanceOf(NotFoundException.class)
            .hasMessageContaining("Transaction not found");
    }

    /** A call of the service that returns nothing: its outcome is only an exception when Vitam refuses it. */
    private record CallWithoutResponse(
        String name,
        String method,
        String path,
        BiConsumer<CollectService, VitamContext> call
    ) {
        @Override
        public String toString() {
            return name;
        }
    }

    private static Stream<CallWithoutResponse> callsWithoutResponse() {
        final String transaction = "/transactions/" + TRANSACTION_ID;
        return Stream.of(
            new CallWithoutResponse(
                "deleteProjectById",
                "DELETE",
                "/projects/" + PROJECT_ID,
                (service, context) -> service.deleteProjectById(context, PROJECT_ID)
            ),
            new CallWithoutResponse(
                "validateTransaction",
                "POST",
                transaction + "/close",
                (service, context) -> service.validateTransaction(context, TRANSACTION_ID, null)
            ),
            new CallWithoutResponse(
                "sendTransaction",
                "POST",
                transaction + "/send",
                (service, context) -> service.sendTransaction(context, TRANSACTION_ID)
            ),
            new CallWithoutResponse(
                "reopenTransaction",
                "POST",
                transaction + "/reopen",
                (service, context) -> service.reopenTransaction(context, TRANSACTION_ID)
            ),
            new CallWithoutResponse(
                "abortTransaction",
                "POST",
                transaction + "/abort",
                (service, context) -> service.abortTransaction(context, TRANSACTION_ID)
            )
        );
    }

    @ParameterizedTest
    @MethodSource("callsWithoutResponse")
    void shouldThrowNotFoundExceptionWhenACallWithoutResponseIsRefusedWith404(final CallWithoutResponse call) {
        answer(call.path(), json(404, error(404, "Unknown")));

        assertThatThrownBy(() -> call.call().accept(collectService, vitamContext))
            .isInstanceOf(NotFoundException.class)
            .hasMessageContaining("status: 404")
            .hasMessageContaining("Unknown");
    }

    @ParameterizedTest
    @MethodSource("callsWithoutResponse")
    void shouldThrowInvalidOperationExceptionWhenACallWithoutResponseIsRefusedWith412(final CallWithoutResponse call) {
        answer(call.path(), json(412, error(412, "Wrong status")));

        assertThatThrownBy(() -> call.call().accept(collectService, vitamContext))
            .isInstanceOf(InvalidOperationException.class)
            .hasMessageContaining("status: 412")
            .hasMessageContaining("Wrong status");
    }

    @ParameterizedTest
    @MethodSource("callsWithoutResponse")
    void shouldThrowInternalServerExceptionWhenACallWithoutResponseFailsWith500(final CallWithoutResponse call) {
        answer(call.path(), json(500, error(500, "Boom")));

        assertThatThrownBy(() -> call.call().accept(collectService, vitamContext))
            .isInstanceOf(InternalServerException.class)
            .hasMessageContaining("status: 500")
            .hasMessageContaining("Boom");
    }

    @ParameterizedTest
    @MethodSource("callsWithoutResponse")
    void shouldSendTheApplicationIdAndTheTenantWithACallWithoutResponse(final CallWithoutResponse call) {
        answer(call.path(), new Answer(200, null, null));

        call.call().accept(collectService, vitamContext);

        final RecordedRequest request = requests.get(call.method() + " " + BASE_PATH + call.path());
        assertThat(request.header("X-application-id")).isEqualTo("MyApplicationId");
        assertThat(request.header("X-tenant-id")).isEqualTo("1");
    }

    @ParameterizedTest
    @MethodSource("callsWithoutResponse")
    void shouldNotSendAnApplicationIdWhenTheContextHasNone(final CallWithoutResponse call) {
        answer(call.path(), new Answer(200, null, null));

        call.call().accept(collectService, new VitamContext(1));

        final RecordedRequest request = requests.get(call.method() + " " + BASE_PATH + call.path());
        assertThat(request.header("X-application-id")).isNull();
    }
}
