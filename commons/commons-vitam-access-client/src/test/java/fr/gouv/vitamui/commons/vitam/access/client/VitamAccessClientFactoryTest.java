/**
 * Copyright French Prime minister Office/SGMAP/DINSIC/Vitam Program (2019-2020)
 * and the signatories of the "VITAM - Accord du Contributeur" agreement.
 *
 * contact@programmevitam.fr
 *
 * This software is a computer program whose purpose is to implement
 * implement a digital archiving front-office system for the secure and
 * efficient high volumetry VITAM solution.
 *
 * This software is governed by the CeCILL-C license under French law and
 * abiding by the rules of distribution of free software.  You can  use,
 * modify and/ or redistribute the software under the terms of the CeCILL-C
 * license as circulated by CEA, CNRS and INRIA at the following URL
 * "http://www.cecill.info".
 *
 * As a counterpart to the access to the source code and  rights to copy,
 * modify and redistribute granted by the license, users are provided only
 * with a limited warranty  and the software's author,  the holder of the
 * economic rights,  and the successive licensors  have only  limited
 * liability.
 *
 * In this respect, the user's attention is drawn to the risks associated
 * with loading,  using,  modifying and/or developing or reproducing the
 * software by the user in light of its specific status of free software,
 * that may mean  that it is complicated to manipulate,  and  that  also
 * therefore means  that it is reserved for developers  and  experienced
 * professionals having in-depth computer knowledge. Users are therefore
 * encouraged to load and test the software's suitability as regards their
 * requirements in conditions enabling the security of their systems and/or
 * data to be ensured and,  more generally, to use and operate it in the
 * same conditions as regards security.
 *
 * The fact that you are presently reading this means that you have had
 * knowledge of the CeCILL-C license and that you accept its terms.
 */
package fr.gouv.vitamui.commons.vitam.access.client;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.LogbookApi;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.domain.AccessRequestReference;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.domain.DipRequest;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.domain.EliminationRequestBody;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.domain.PreservationRequest;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.domain.RequestResponseOKLogbookLifecycle;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.domain.RequestResponseOKLogbookOperation;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.domain.TransferRequest;
import fr.gouv.vitamui.commons.vitam.client.ApplicationSessionId;
import fr.gouv.vitamui.commons.vitam.client.PersonalCertificate;
import fr.gouv.vitamui.commons.vitam.client.Tenant;
import fr.gouv.vitamui.commons.vitam.client.VitamCallContext;
import fr.gouv.vitamui.commons.vitam.client.VitamClientConfiguration;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.web.client.HttpClientErrorException;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class VitamAccessClientFactoryTest {

    private static final String BASE_PATH = "/access-external/v2";
    private static final String OPERATION_ID = "aeeaaaaaachemhquabfyqamdfcypnoyaaaaq";
    private static final String UNIT_ID = "aeaqaaaaaahemhquabfyqamdfcyptfaaaaaq";

    private HttpServer server;
    private VitamAccessClientFactory factory;
    private final Map<String, RecordedRequest> requests = new ConcurrentHashMap<>();

    private record RecordedRequest(Map<String, List<String>> headers, byte[] body) {
        String header(final String name) {
            final List<String> values = headers.get(name);
            return values == null ? null : values.getFirst();
        }
    }

    @BeforeEach
    void startServer() throws IOException {
        server = HttpServer.create(new InetSocketAddress("localhost", 0), 0);
        server.createContext(
            BASE_PATH + "/logbook-operations/search",
            exchange ->
                respond(
                    exchange,
                    200,
                    "{\"httpCode\":200,\"$hits\":{\"total\":1,\"size\":1,\"offset\":0,\"limit\":1}," +
                    "\"$results\":[{\"evId\":\"" +
                    OPERATION_ID +
                    "\",\"#tenant\":1,\"evType\":\"PROCESS_SIP_UNITARY\",\"UnknownField\":\"ignored\"," +
                    "\"events\":[{\"evType\":\"STP_INGEST_CONTROL_SIP\",\"outcome\":\"OK\"}]}]}"
                )
        );
        server.createContext(
            BASE_PATH + "/units/" + UNIT_ID + "/lifecycle",
            exchange ->
                respond(
                    exchange,
                    200,
                    "{\"httpCode\":200,\"$results\":[{\"_id\":\"" +
                    UNIT_ID +
                    "\",\"_tenant\":1,\"events\":[{\"evType\":\"LFC.CHECK_MANIFEST\"}]}]}"
                )
        );
        server.createContext(
            BASE_PATH + "/units/search",
            exchange ->
                respond(
                    exchange,
                    200,
                    "{\"httpCode\":200,\"$hits\":{\"total\":1,\"size\":1,\"offset\":0,\"limit\":1}," +
                    "\"$results\":[{\"#id\":\"" +
                    UNIT_ID +
                    "\",\"Title\":\"Unit\"}]}"
                )
        );
        server.createContext(BASE_PATH + "/units/" + UNIT_ID, exchange -> {
            exchange.getResponseHeaders().add("X-Request-Id", "aeeaaaaaachemhquabfyqamdfcypnoyaaaaq");
            respond(exchange, 200, "{\"httpCode\":200,\"$results\":[{\"#id\":\"" + UNIT_ID + "\"}]}");
        });
        server.createContext(
            BASE_PATH + "/units/" + UNIT_ID + "/object-group",
            exchange ->
                respond(
                    exchange,
                    200,
                    "{\"httpCode\":200,\"$results\":[{\"_id\":\"aebaaaaaaahemhquabfyqamdfcyptgqaaaaq\"}]}"
                )
        );
        server.createContext(
            BASE_PATH + "/units/" + UNIT_ID + "/object-group/access-requests",
            exchange ->
                respond(
                    exchange,
                    200,
                    "{\"httpCode\":200,\"$results\":[{\"accessRequestId\":\"aeaaaaaaaahemhquabfyqamdfcyptgqaaaaq\"," +
                    "\"storageStrategyId\":\"default\"}]}"
                )
        );
        server.createContext(
            BASE_PATH + "/access-requests/statuses",
            exchange ->
                respond(
                    exchange,
                    200,
                    "{\"httpCode\":200,\"$results\":[{\"accessRequestStatus\":\"READY\"," +
                    "\"objectAccessRequest\":{\"accessRequestId\":\"aeaaaaaaaahemhquabfyqamdfcyptgqaaaaq\"," +
                    "\"storageStrategyId\":\"default\"}}]}"
                )
        );
        server.createContext(
            BASE_PATH + "/access-requests/deletions",
            exchange -> respond(exchange, 200, "{\"httpCode\":200,\"$results\":[]}")
        );
        for (final String path : List.of(
            "/dip-exports",
            "/transfers",
            "/elimination/analyses",
            "/elimination/actions",
            "/preservations",
            "/reclassifications"
        )) {
            server.createContext(BASE_PATH + path, exchange -> {
                exchange.getResponseHeaders().add("X-Request-Id", OPERATION_ID);
                respond(exchange, 202, "{\"httpCode\":202,\"$results\":[]}");
            });
        }
        server.createContext(
            BASE_PATH + "/logbook-operations/unknown",
            exchange -> respond(exchange, 404, "{\"httpCode\":404,\"code\":\"404\",\"message\":\"Not found\"}")
        );
        server.start();
        factory = new VitamAccessClientFactory(
            new VitamClientConfiguration("localhost", server.getAddress().getPort(), false, null, null)
        );
    }

    @AfterEach
    void stopServer() throws IOException {
        factory.close();
        server.stop(0);
    }

    private void respond(final HttpExchange exchange, final int status, final String body) throws IOException {
        requests.put(
            exchange.getRequestMethod() + " " + exchange.getRequestURI().getPath(),
            new RecordedRequest(Map.copyOf(exchange.getRequestHeaders()), exchange.getRequestBody().readAllBytes())
        );
        exchange.getResponseHeaders().add("Content-Type", "application/json");
        final byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(status, bytes.length);
        try (OutputStream out = exchange.getResponseBody()) {
            out.write(bytes);
        }
    }

    @Test
    void shouldSendTheDslAsJsonWithTheCallerContextAndReadTheOperations() {
        final LogbookApi logbookApi = factory.logbookApi(
            VitamCallContext.of(new Tenant(1))
                .withApplicationSessionId(new ApplicationSessionId("MyApplicationId"))
                .withPersonalCertificate(new PersonalCertificate("Y2VydGlmaWNhdGU="))
        );

        final RequestResponseOKLogbookOperation response = logbookApi.searchLogbookOperations(
            new ObjectMapper().createObjectNode().put("dsl", "query")
        );

        assertThat(response.get$Results())
            .singleElement()
            .satisfies(operation -> {
                assertThat(operation.getEvId()).isEqualTo(OPERATION_ID);
                assertThat(operation.getHashTenant()).isEqualTo(1);
                assertThat(operation.getEvType()).isEqualTo("PROCESS_SIP_UNITARY");
                assertThat(operation.getEvents())
                    .singleElement()
                    .satisfies(e -> {
                        assertThat(e.getEvType()).isEqualTo("STP_INGEST_CONTROL_SIP");
                        assertThat(e.getOutcome()).isEqualTo("OK");
                    });
            });
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/logbook-operations/search");
        assertThat(request.header("Content-type")).startsWith("application/json");
        assertThat(new String(request.body(), StandardCharsets.UTF_8)).isEqualTo("{\"dsl\":\"query\"}");
        assertThat(request.header("X-tenant-id")).isEqualTo("1");
        assertThat(request.header("X-application-id")).isEqualTo("MyApplicationId");
        assertThat(request.header("X-personal-certificate")).isEqualTo("Y2VydGlmaWNhdGU=");
        assertThat(request.headers()).doesNotContainKey("X-access-contract-id");
    }

    @Test
    void shouldSendTheAccessContractToReadALifecycle() {
        final RequestResponseOKLogbookLifecycle response = factory
            .logbookApi(VitamCallContext.of(new Tenant(2)), new AccessContractId("ContratTNR"))
            .getUnitLifecycle(UNIT_ID);

        assertThat(response.get$Results())
            .singleElement()
            .satisfies(lifecycle -> {
                assertThat(lifecycle.getId()).isEqualTo(UNIT_ID);
                assertThat(lifecycle.getEvents()).singleElement();
            });
        final RecordedRequest request = requests.get("GET " + BASE_PATH + "/units/" + UNIT_ID + "/lifecycle");
        assertThat(request.header("X-access-contract-id")).isEqualTo("ContratTNR");
        assertThat(request.header("X-tenant-id")).isEqualTo("2");
        assertThat(request.headers()).doesNotContainKey("X-application-id");
    }

    @Test
    void shouldExposeTheVitamErrorWhenTheCallFails() {
        final LogbookApi logbookApi = factory.logbookApi(VitamCallContext.of(new Tenant(1)));

        assertThatThrownBy(() -> logbookApi.getLogbookOperation("unknown")).isInstanceOfSatisfying(
            HttpClientErrorException.class,
            e -> {
                assertThat(e.getStatusCode().value()).isEqualTo(404);
                assertThat(e.getResponseBodyAsString()).contains("Not found");
            }
        );
    }

    @Test
    void shouldRefuseAnEmptyAccessContract() {
        assertThatThrownBy(() -> new AccessContractId(" ")).isInstanceOf(IllegalArgumentException.class);
        assertThatThrownBy(() -> new AccessContractId(null)).isInstanceOf(IllegalArgumentException.class);
    }

    @Test
    void shouldSendTheAccessContractToSearchUnits() {
        final var response = factory
            .unitsApi(VitamCallContext.of(new Tenant(3)), new AccessContractId("ContratTNR"))
            .searchUnits(new ObjectMapper().createObjectNode().put("dsl", "query"));

        assertThat(response.get$Results()).singleElement();
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/units/search");
        assertThat(request.header("X-access-contract-id")).isEqualTo("ContratTNR");
        assertThat(request.header("X-tenant-id")).isEqualTo("3");
        assertThat(new String(request.body(), StandardCharsets.UTF_8)).isEqualTo("{\"dsl\":\"query\"}");
    }

    @Test
    void shouldExposeTheRequestIdOfAnUnitUpdate() {
        final var response = factory
            .unitsApi(VitamCallContext.of(new Tenant(3)), new AccessContractId("ContratTNR"))
            .updateUnitWithHttpInfo(UNIT_ID, new ObjectMapper().createObjectNode().put("dsl", "update"));

        assertThat(response.getStatusCode().value()).isEqualTo(200);
        assertThat(response.getHeaders().getFirst("X-Request-Id")).isEqualTo("aeeaaaaaachemhquabfyqamdfcypnoyaaaaq");
        final RecordedRequest request = requests.get("PATCH " + BASE_PATH + "/units/" + UNIT_ID);
        assertThat(request.header("X-access-contract-id")).isEqualTo("ContratTNR");
    }

    @Test
    void shouldSendTheAccessContractToReadAnObjectGroup() {
        final var response = factory
            .objectsApi(VitamCallContext.of(new Tenant(2)), new AccessContractId("ContratTNR"))
            .getUnitObjectGroup(UNIT_ID);

        assertThat(response.get$Results()).singleElement();
        final RecordedRequest request = requests.get("GET " + BASE_PATH + "/units/" + UNIT_ID + "/object-group");
        assertThat(request.header("X-tenant-id")).isEqualTo("2");
        assertThat(request.header("X-access-contract-id")).isEqualTo("ContratTNR");
    }

    @Test
    void shouldSendTheAccessContractToRemoveAnAccessRequest() {
        final var reference = new AccessRequestReference();
        reference.setAccessRequestId("aeaaaaaaaahemhquabfyqamdfcyptgqaaaaq");
        reference.setStorageStrategyId("default");

        factory
            .accessRequestsApi(VitamCallContext.of(new Tenant(2)), new AccessContractId("ContratTNR"))
            .removeAccessRequest(reference);

        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/access-requests/deletions");
        assertThat(request.header("X-tenant-id")).isEqualTo("2");
        assertThat(request.header("X-access-contract-id")).isEqualTo("ContratTNR");
        assertThat(new String(request.body(), StandardCharsets.UTF_8)).contains("aeaaaaaaaahemhquabfyqamdfcyptgqaaaaq");
    }

    @Test
    void shouldCreateAnAccessRequestOfAnObjectWithItsUsageAndVersion() {
        final var response = factory
            .accessRequestsApi(VitamCallContext.of(new Tenant(2)), new AccessContractId("ContratTNR"))
            .createObjectAccessRequest(UNIT_ID, "BinaryMaster", 1);

        assertThat(response.get$Results())
            .singleElement()
            .satisfies(reference -> {
                assertThat(reference.getAccessRequestId()).isEqualTo("aeaaaaaaaahemhquabfyqamdfcyptgqaaaaq");
                assertThat(reference.getStorageStrategyId()).isEqualTo("default");
            });
        final String path = "POST " + BASE_PATH + "/units/" + UNIT_ID + "/object-group/access-requests";
        assertThat(requests.get(path).header("X-access-contract-id")).isEqualTo("ContratTNR");
    }

    @Test
    void shouldCheckTheStatusesOfTheAccessRequests() {
        final var reference = new AccessRequestReference();
        reference.setAccessRequestId("aeaaaaaaaahemhquabfyqamdfcyptgqaaaaq");
        reference.setStorageStrategyId("default");

        final var response = factory
            .accessRequestsApi(VitamCallContext.of(new Tenant(2)), new AccessContractId("ContratTNR"))
            .checkAccessRequestStatuses(List.of(reference));

        assertThat(response.get$Results())
            .singleElement()
            .satisfies(status -> {
                assertThat(status.getAccessRequestStatus().getValue()).isEqualTo("READY");
                assertThat(status.getObjectAccessRequest().getAccessRequestId()).isEqualTo(
                    "aeaaaaaaaahemhquabfyqamdfcyptgqaaaaq"
                );
            });
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/access-requests/statuses");
        assertThat(new String(request.body(), StandardCharsets.UTF_8)).startsWith("[{");
    }

    @Test
    void shouldSendTheAccessContractToStartTheWorkflowsOnArchiveUnits() {
        final VitamCallContext context = VitamCallContext.of(new Tenant(4));
        final AccessContractId contract = new AccessContractId("ContratTNR");
        final var dsl = new ObjectMapper().createObjectNode().put("dsl", "query");

        factory.dipExportsApi(context, contract).createDipExport(new DipRequest().dslRequest(dsl));
        factory.transfersApi(context, contract).createTransfer(new TransferRequest().dslRequest(dsl));
        factory
            .eliminationApi(context, contract)
            .createEliminationAnalysis(new EliminationRequestBody().dslRequest(dsl));
        factory.eliminationApi(context, contract).createEliminationAction(new EliminationRequestBody().dslRequest(dsl));
        factory.preservationsApi(context, contract).createPreservation(new PreservationRequest().scenarioId("PSC-1"));
        factory.reclassificationsApi(context, contract).createReclassification(List.of(dsl));

        for (final String path : List.of(
            "/dip-exports",
            "/transfers",
            "/elimination/analyses",
            "/elimination/actions",
            "/preservations",
            "/reclassifications"
        )) {
            final RecordedRequest request = requests.get("POST " + BASE_PATH + path);
            assertThat(request).as(path).isNotNull();
            assertThat(request.header("X-tenant-id")).as(path).isEqualTo("4");
            assertThat(request.header("X-access-contract-id")).as(path).isEqualTo("ContratTNR");
            assertThat(request.header("Content-type")).as(path).startsWith("application/json");
        }
        assertThat(
            new String(requests.get("POST " + BASE_PATH + "/reclassifications").body(), StandardCharsets.UTF_8)
        ).isEqualTo("[{\"dsl\":\"query\"}]");
    }
}
