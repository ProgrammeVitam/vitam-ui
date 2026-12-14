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
package fr.gouv.vitamui.commons.vitam.collect.client;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import fr.gouv.vitamui.commons.vitam.client.ApplicationSessionId;
import fr.gouv.vitamui.commons.vitam.client.PersonalCertificate;
import fr.gouv.vitamui.commons.vitam.client.Tenant;
import fr.gouv.vitamui.commons.vitam.client.VitamCallContext;
import fr.gouv.vitamui.commons.vitam.client.VitamClientConfiguration;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.TransactionsApi;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.ProjectDto;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.RequestResponseOKProjectDto;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.RequestResponseOKUploadSipResult;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.core.io.InputStreamResource;
import org.springframework.web.client.HttpClientErrorException;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class VitamCollectClientFactoryTest {

    private static final String PROJECT_ID = "aeeaaaaaachemhquabfyqamdfcypnoyaaaaq";
    private static final String TRANSACTION_ID = "aeeaaaaaachemhquabfyqamdfcyptfaaaaaq";
    private static final String BASE_PATH = "/collect-external/v2";

    private HttpServer server;
    private VitamCollectClientFactory factory;
    private final Map<String, RecordedRequest> requests = new ConcurrentHashMap<>();

    private record RecordedRequest(String method, Map<String, List<String>> headers, byte[] body) {
        String header(final String name) {
            final List<String> values = headers.get(name);
            return values == null ? null : values.getFirst();
        }
    }

    @BeforeEach
    void startServer() throws IOException {
        server = HttpServer.create(new InetSocketAddress("localhost", 0), 0);
        server.createContext(
            BASE_PATH + "/projects",
            exchange ->
                respond(
                    exchange,
                    200,
                    "application/json",
                    "{\"httpCode\":200,\"$hits\":{\"total\":1,\"size\":1,\"offset\":0,\"limit\":1}," +
                    "\"$results\":[{\"#id\":\"" +
                    PROJECT_ID +
                    "\",\"#tenant\":1,\"Name\":\"My project\",\"UnknownField\":\"ignored\"}]}"
                )
        );
        server.createContext(BASE_PATH + "/transactions/" + TRANSACTION_ID + "/sip", exchange -> {
            if ("GET".equals(exchange.getRequestMethod())) {
                respond(exchange, 200, "application/octet-stream", "sip content");
            } else {
                respond(
                    exchange,
                    200,
                    "application/json",
                    "{\"httpCode\":200,\"$hits\":{\"total\":1},\"$results\":[{\"requestId\":\"aeeaaaaaagopid\"}]}"
                );
            }
        });
        server.createContext(
            BASE_PATH + "/transactions/" + TRANSACTION_ID + "/close",
            exchange -> respond(exchange, 200, null, null)
        );
        server.createContext(
            BASE_PATH + "/transactions/unknown",
            exchange ->
                respond(
                    exchange,
                    404,
                    "application/json",
                    "{\"httpCode\":404,\"code\":\"404\",\"message\":\"Transaction not found\"}"
                )
        );
        server.start();
        factory = new VitamCollectClientFactory(
            new VitamClientConfiguration("localhost", server.getAddress().getPort(), false, null, null)
        );
    }

    @AfterEach
    void stopServer() throws IOException {
        factory.close();
        server.stop(0);
    }

    private void respond(final HttpExchange exchange, final int status, final String contentType, final String body)
        throws IOException {
        requests.put(
            exchange.getRequestMethod() + " " + exchange.getRequestURI().getPath(),
            new RecordedRequest(
                exchange.getRequestMethod(),
                Map.copyOf(exchange.getRequestHeaders()),
                exchange.getRequestBody().readAllBytes()
            )
        );
        if (contentType != null) {
            exchange.getResponseHeaders().add("Content-Type", contentType);
        }
        if (body == null) {
            exchange.sendResponseHeaders(status, -1);
            exchange.close();
            return;
        }
        final byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(status, bytes.length);
        try (OutputStream out = exchange.getResponseBody()) {
            out.write(bytes);
        }
    }

    @Test
    void shouldSendTheProjectAsJsonWithTheCallerContext() {
        final RequestResponseOKProjectDto response = factory
            .projectsApi(
                VitamCallContext.of(new Tenant(1)).withApplicationSessionId(new ApplicationSessionId("MyApplicationId"))
            )
            .createProject(new ProjectDto().name("My project").archivalAgreement("IC-000001"));

        assertThat(response.get$Results())
            .singleElement()
            .satisfies(project -> {
                assertThat(project.getHashId()).isEqualTo(PROJECT_ID);
                assertThat(project.getHashTenant()).isEqualTo(1);
                assertThat(project.getName()).isEqualTo("My project");
            });
        final RecordedRequest request = requests.get("POST " + BASE_PATH + "/projects");
        assertThat(request.header("Content-type")).startsWith("application/json");
        assertThat(new String(request.body(), StandardCharsets.UTF_8))
            .contains("\"Name\":\"My project\"")
            .contains("\"ArchivalAgreement\":\"IC-000001\"");
        assertThat(request.header("X-tenant-id")).isEqualTo("1");
        assertThat(request.header("X-application-id")).isEqualTo("MyApplicationId");
        assertThat(request.headers()).doesNotContainKey("X-personal-certificate");
    }

    @Test
    void shouldStreamTheSipToTheTransaction() {
        final byte[] sip = "sip content".getBytes(StandardCharsets.UTF_8);

        final RequestResponseOKUploadSipResult response = factory
            .transactionsApi(VitamCallContext.of(new Tenant(2)))
            .uploadSip(TRANSACTION_ID, new InputStreamResource(new ByteArrayInputStream(sip)), "aeaqaaaaaaunitup");

        assertThat(response.get$Results())
            .singleElement()
            .satisfies(result -> assertThat(result.getRequestId()).isEqualTo("aeeaaaaaagopid"));
        final RecordedRequest request = requests.get("PUT " + BASE_PATH + "/transactions/" + TRANSACTION_ID + "/sip");
        assertThat(request.body()).isEqualTo(sip);
        assertThat(request.header("Transfer-encoding")).isEqualTo("chunked");
        assertThat(request.header("Content-type")).isEqualTo("application/octet-stream");
        assertThat(request.header("X-attachement-id")).isEqualTo("aeaqaaaaaaunitup");
        assertThat(request.header("X-tenant-id")).isEqualTo("2");
    }

    @Test
    void shouldStreamTheSipOfTheTransaction() throws IOException {
        // Read as InputStream, the response is streamed and left open until the stream is closed
        try (
            InputStream stream = factory
                .transactionsApi(VitamCallContext.of(new Tenant(1)))
                .downloadSipWithResponseSpec(TRANSACTION_ID)
                .body(InputStream.class)
        ) {
            assertThat(new String(stream.readAllBytes(), StandardCharsets.UTF_8)).isEqualTo("sip content");
        }
    }

    @Test
    void shouldSendTheValidationModeAndThePersonalCertificate() {
        factory
            .transactionsApi(
                VitamCallContext.of(new Tenant(1)).withPersonalCertificate(new PersonalCertificate("Y2VydGlmaWNhdGU="))
            )
            .closeTransaction(TRANSACTION_ID, "VALIDATE_IGNORE");

        final RecordedRequest request = requests.get(
            "POST " + BASE_PATH + "/transactions/" + TRANSACTION_ID + "/close"
        );
        assertThat(request.header("X-validation-mode")).isEqualTo("VALIDATE_IGNORE");
        assertThat(request.header("X-personal-certificate")).isEqualTo("Y2VydGlmaWNhdGU=");
        assertThat(request.headers()).doesNotContainKey("X-application-id");
    }

    @Test
    void shouldExposeTheVitamErrorWhenTheCallFails() {
        final TransactionsApi transactionsApi = factory.transactionsApi(VitamCallContext.of(new Tenant(1)));

        assertThatThrownBy(() -> transactionsApi.getTransactionById("unknown")).isInstanceOfSatisfying(
            HttpClientErrorException.class,
            e -> {
                assertThat(e.getStatusCode().value()).isEqualTo(404);
                assertThat(e.getResponseBodyAsString()).contains("Transaction not found");
            }
        );
    }
}
