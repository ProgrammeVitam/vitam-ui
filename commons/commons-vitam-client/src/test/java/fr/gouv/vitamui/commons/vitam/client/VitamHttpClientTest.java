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
package fr.gouv.vitamui.commons.vitam.client;

import com.sun.net.httpserver.HttpsConfigurator;
import com.sun.net.httpserver.HttpsParameters;
import com.sun.net.httpserver.HttpsServer;
import org.apache.hc.core5.ssl.SSLContextBuilder;
import org.apache.hc.core5.util.Timeout;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.client.ClientHttpResponse;

import javax.net.ssl.SSLContext;
import javax.net.ssl.SSLException;
import javax.net.ssl.SSLParameters;
import java.io.File;
import java.io.IOException;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.URI;
import java.net.URISyntaxException;
import java.nio.file.Path;
import java.security.KeyStore;
import java.time.Duration;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class VitamHttpClientTest {

    private static final String PASSWORD = "changeit";

    private static HttpsServer server;

    @BeforeAll
    static void startTheMutualTlsServer() throws Exception {
        final SSLContext sslContext = SSLContextBuilder.create()
            .loadKeyMaterial(keystore("server.p12"), PASSWORD.toCharArray())
            .loadTrustMaterial(keystore("truststore.jks"), null)
            .build();
        server = HttpsServer.create(new InetSocketAddress(InetAddress.getLoopbackAddress(), 0), 0);
        server.setHttpsConfigurator(
            new HttpsConfigurator(sslContext) {
                @Override
                public void configure(final HttpsParameters parameters) {
                    final SSLParameters sslParameters = sslContext.getDefaultSSLParameters();
                    sslParameters.setNeedClientAuth(true);
                    parameters.setSSLParameters(sslParameters);
                }
            }
        );
        server.createContext("/status", exchange -> {
            exchange.sendResponseHeaders(HttpStatus.NO_CONTENT.value(), -1);
            exchange.close();
        });
        server.start();
    }

    @AfterAll
    static void stopTheMutualTlsServer() {
        server.stop(0);
    }

    @Test
    void shouldCallVitamWithTheP12ClientCertificateAndTheJksTruststore() throws IOException {
        try (VitamHttpClient client = new VitamHttpClient(secureConfiguration("localhost", "client.p12", null))) {
            assertThat(status(client)).isEqualTo(HttpStatus.NO_CONTENT.value());
        }
    }

    @Test
    void shouldRefuseAServerWhoseCertificateIsNotForTheCalledHost() throws IOException {
        try (VitamHttpClient client = new VitamHttpClient(secureConfiguration("127.0.0.1", "client.p12", null))) {
            assertThatThrownBy(() -> status(client)).isInstanceOf(SSLException.class);
        }
    }

    @Test
    void shouldCallAServerWhoseCertificateIsNotForTheCalledHostWithoutHostnameVerification() throws IOException {
        try (VitamHttpClient client = new VitamHttpClient(secureConfiguration("127.0.0.1", "client.p12", false))) {
            assertThat(status(client)).isEqualTo(HttpStatus.NO_CONTENT.value());
        }
    }

    @Test
    void shouldBeRefusedByVitamWithoutClientCertificate() throws IOException {
        try (VitamHttpClient client = new VitamHttpClient(secureConfiguration("localhost", null, null))) {
            assertThatThrownBy(() -> status(client)).isInstanceOf(IOException.class);
        }
    }

    @Test
    void shouldRequireTheSslConfigurationOfASecureClient() {
        final VitamClientConfiguration configuration = new VitamClientConfiguration(
            "localhost",
            8443,
            true,
            null,
            null
        );

        assertThatThrownBy(() -> new VitamHttpClient(configuration))
            .isInstanceOf(IllegalStateException.class)
            .hasMessageContaining("sslConfiguration");
    }

    @Test
    void shouldReportAKeystoreThatCannotBeRead() {
        final VitamClientConfiguration configuration = new VitamClientConfiguration(
            "localhost",
            8443,
            true,
            new VitamClientConfiguration.SslConfiguration(
                List.of(new VitamClientConfiguration.KeyStoreFile(path("client.p12"), "wrong-password")),
                null
            ),
            null
        );

        assertThatThrownBy(() -> new VitamHttpClient(configuration))
            .isInstanceOf(IllegalStateException.class)
            .hasMessageContaining("TLS context");
    }

    private static VitamClientConfiguration secureConfiguration(
        final String host,
        final String clientKeystore,
        final Boolean hostnameVerification
    ) {
        return new VitamClientConfiguration(
            host,
            server.getAddress().getPort(),
            true,
            new VitamClientConfiguration.SslConfiguration(
                clientKeystore == null
                    ? null
                    : List.of(new VitamClientConfiguration.KeyStoreFile(path(clientKeystore), PASSWORD)),
                List.of(new VitamClientConfiguration.KeyStoreFile(path("truststore.jks"), PASSWORD))
            ),
            hostnameVerification
        );
    }

    private static int status(final VitamHttpClient client) throws IOException {
        try (
            ClientHttpResponse response = client
                .requestFactory()
                .createRequest(URI.create(client.baseUrl() + "/status"), HttpMethod.GET)
                .execute()
        ) {
            return response.getStatusCode().value();
        }
    }

    private static KeyStore keystore(final String name) throws Exception {
        return KeyStore.getInstance(new File(path(name)), PASSWORD.toCharArray());
    }

    private static String path(final String name) {
        try {
            return Path.of(VitamHttpClientTest.class.getResource("/tls/" + name).toURI()).toString();
        } catch (URISyntaxException e) {
            throw new IllegalStateException(e);
        }
    }

    @Test
    void shouldWaitForAResponseAsLongAsTheVitamJavaClients() {
        assertThat(VitamHttpClient.RESPONSE_TIMEOUT.toDuration()).isEqualTo(Duration.ofHours(24));
        assertThat(VitamHttpClient.CONNECTION_REQUEST_TIMEOUT.toDuration()).isEqualTo(Duration.ofSeconds(60));
    }

    @Test
    void shouldGiveUpOnAServerThatNeverAnswers() throws IOException {
        try (
            ServerSocket silentServer = new ServerSocket(0, 1, InetAddress.getLoopbackAddress());
            VitamHttpClient client = new VitamHttpClient(
                new VitamClientConfiguration("127.0.0.1", silentServer.getLocalPort(), false, null, null),
                Timeout.ofMilliseconds(500),
                Timeout.ofSeconds(1)
            )
        ) {
            Thread acceptor = Thread.ofVirtual().start(() -> acceptAndStaySilent(silentServer));
            long start = System.nanoTime();

            assertThatThrownBy(
                () ->
                    client
                        .requestFactory()
                        .createRequest(URI.create(client.baseUrl() + "/status"), HttpMethod.GET)
                        .execute()
            ).isInstanceOf(IOException.class);

            assertThat(Duration.ofNanos(System.nanoTime() - start)).isLessThan(Duration.ofSeconds(10));
            acceptor.interrupt();
        }
    }

    private static void acceptAndStaySilent(ServerSocket server) {
        try (Socket ignored = server.accept()) {
            Thread.sleep(Duration.ofSeconds(30));
        } catch (IOException | InterruptedException e) {
            // test finished
        }
    }
}
