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
package fr.gouv.vitamui.commons.vitam.ingest.client;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import fr.gouv.vitamui.commons.vitam.client.ApplicationSessionId;
import fr.gouv.vitamui.commons.vitam.client.PersonalCertificate;
import fr.gouv.vitamui.commons.vitam.client.Tenant;
import fr.gouv.vitamui.commons.vitam.client.VitamCallContext;
import fr.gouv.vitamui.commons.vitam.client.VitamClientConfiguration;
import fr.gouv.vitamui.commons.vitam.ingest.openapiclient.IngestApi;
import fr.gouv.vitamui.commons.vitam.ingest.openapiclient.domain.LocalFile;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.ResponseEntity;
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

class VitamIngestClientFactoryTest {

    private static final String OPERATION_ID = "aeeaaaaaacgw45nxaaqgcambtlxaaiaaaaaq";

    private HttpServer server;
    private VitamIngestClientFactory factory;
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
        server.createContext("/ingest-external/v2/ingests", exchange -> {
            record(exchange);
            exchange.getResponseHeaders().add("X-Request-Id", OPERATION_ID);
            exchange.sendResponseHeaders(202, -1);
            exchange.close();
        });
        server.createContext("/ingest-external/v2/ingests/" + OPERATION_ID + "/archive-transfer-reply", exchange -> {
            record(exchange);
            final byte[] atr = "<ArchiveTransferReply/>".getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().add("Content-Type", "application/xml");
            exchange.sendResponseHeaders(200, atr.length);
            try (OutputStream body = exchange.getResponseBody()) {
                body.write(atr);
            }
        });
        server.createContext("/ingest-external/v2/ingests/unknown/manifest", exchange -> {
            record(exchange);
            final byte[] error =
                "{\"httpCode\":404,\"code\":\"404\",\"message\":\"Not Found\"}".getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().add("Content-Type", "application/json");
            exchange.sendResponseHeaders(404, error.length);
            try (OutputStream body = exchange.getResponseBody()) {
                body.write(error);
            }
        });
        server.start();
        factory = new VitamIngestClientFactory(
            new VitamClientConfiguration("localhost", server.getAddress().getPort(), false, null, null)
        );
    }

    @AfterEach
    void stopServer() throws IOException {
        factory.close();
        server.stop(0);
    }

    private void record(final HttpExchange exchange) throws IOException {
        requests.put(
            exchange.getRequestURI().getPath(),
            new RecordedRequest(
                exchange.getRequestMethod(),
                Map.copyOf(exchange.getRequestHeaders()),
                exchange.getRequestBody().readAllBytes()
            )
        );
    }

    @Test
    void shouldStreamTheSipAndReturnTheOperationId() {
        final byte[] sip = "sip content".getBytes(StandardCharsets.UTF_8);
        final IngestApi ingestApi = factory.ingestApi(
            VitamCallContext.of(new Tenant(1)).withApplicationSessionId(new ApplicationSessionId("MyApplicationId"))
        );

        final ResponseEntity<Void> response = ingestApi.uploadSipWithHttpInfo(
            "DEFAULT_WORKFLOW",
            "RESUME",
            new InputStreamResource(new ByteArrayInputStream(sip)),
            null,
            null
        );

        assertThat(response.getStatusCode().value()).isEqualTo(202);
        assertThat(response.getHeaders().getFirst("X-Request-Id")).isEqualTo(OPERATION_ID);
        final RecordedRequest request = requests.get("/ingest-external/v2/ingests");
        assertThat(request.method()).isEqualTo("POST");
        assertThat(request.body()).isEqualTo(sip);
        assertThat(request.header("Transfer-encoding")).isEqualTo("chunked");
        assertThat(request.header("Content-type")).isEqualTo("application/octet-stream");
        assertThat(request.header("X-tenant-id")).isEqualTo("1");
        assertThat(request.header("X-application-id")).isEqualTo("MyApplicationId");
        assertThat(request.header("X-context-id")).isEqualTo("DEFAULT_WORKFLOW");
        assertThat(request.header("X-action")).isEqualTo("RESUME");
        assertThat(request.headers()).doesNotContainKey("X-personal-certificate");
    }

    @Test
    void shouldSendTheLocalFileAsJson() {
        factory
            .ingestApi(
                VitamCallContext.of(new Tenant(2)).withPersonalCertificate(new PersonalCertificate("Y2VydGlmaWNhdGU="))
            )
            .uploadLocalSip("DEFAULT_WORKFLOW", "RESUME", new LocalFile().path("sip.zip"), null, null);

        final RecordedRequest request = requests.get("/ingest-external/v2/ingests/local");
        assertThat(request.header("Content-type")).startsWith("application/json");
        assertThat(new String(request.body(), StandardCharsets.UTF_8)).contains("\"path\":\"sip.zip\"");
        assertThat(request.header("X-tenant-id")).isEqualTo("2");
        assertThat(request.header("X-personal-certificate")).isEqualTo("Y2VydGlmaWNhdGU=");
        assertThat(request.headers()).doesNotContainKey("X-application-id");
    }

    @Test
    void shouldStreamTheArchiveTransferReply() throws IOException {
        // Read as InputStream, the response is streamed and left open until the stream is closed
        try (
            InputStream stream = factory
                .ingestApi(VitamCallContext.of(new Tenant(1)))
                .downloadArchiveTransferReplyWithResponseSpec(OPERATION_ID)
                .body(InputStream.class)
        ) {
            assertThat(new String(stream.readAllBytes(), StandardCharsets.UTF_8)).isEqualTo("<ArchiveTransferReply/>");
        }
    }

    @Test
    void shouldExposeTheVitamErrorWhenTheCallFails() {
        final IngestApi ingestApi = factory.ingestApi(VitamCallContext.of(new Tenant(1)));

        assertThatThrownBy(() -> ingestApi.downloadManifest("unknown")).isInstanceOfSatisfying(
            HttpClientErrorException.class,
            e -> {
                assertThat(e.getStatusCode().value()).isEqualTo(404);
                assertThat(e.getResponseBodyAsString()).contains("\"httpCode\":404");
            }
        );
    }
}
