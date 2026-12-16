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

import org.apache.hc.client5.http.config.ConnectionConfig;
import org.apache.hc.client5.http.config.RequestConfig;
import org.apache.hc.client5.http.impl.classic.CloseableHttpClient;
import org.apache.hc.client5.http.impl.classic.HttpClients;
import org.apache.hc.client5.http.impl.io.PoolingHttpClientConnectionManagerBuilder;
import org.apache.hc.client5.http.ssl.DefaultClientTlsStrategy;
import org.apache.hc.client5.http.ssl.HostnameVerificationPolicy;
import org.apache.hc.client5.http.ssl.NoopHostnameVerifier;
import org.apache.hc.core5.ssl.SSLContextBuilder;
import org.apache.hc.core5.util.Timeout;
import org.springframework.http.client.ClientHttpRequestFactory;
import org.springframework.http.client.HttpComponentsClientHttpRequestFactory;

import javax.net.ssl.SSLContext;
import java.io.File;
import java.io.IOException;
import java.security.GeneralSecurityException;
import java.security.KeyStore;
import java.util.List;

/**
 * HTTP layer of a Vitam external API client: a connection pool, with mutual TLS when the configuration is secure.
 * Request bodies are streamed, never buffered, so that a SIP or a file is never loaded in memory.
 * <p>
 * To share by every call to the same Vitam API, and to close with the application.
 */
public class VitamHttpClient implements AutoCloseable {

    private static final int DEFAULT_MAX_CONNECTIONS = 200;
    private static final Timeout CONNECT_TIMEOUT = Timeout.ofSeconds(30);
    /** As the read timeout of the Vitam Java clients: an upload, or Vitam computing a response, can take long. */
    static final Timeout RESPONSE_TIMEOUT = Timeout.ofHours(24);
    /** As the Vitam Java clients: maximum wait for a free connection of the pool. */
    static final Timeout CONNECTION_REQUEST_TIMEOUT = Timeout.ofSeconds(60);

    private final String baseUrl;
    private final CloseableHttpClient httpClient;
    private final ClientHttpRequestFactory requestFactory;

    public VitamHttpClient(final VitamClientConfiguration configuration) {
        this(configuration, RESPONSE_TIMEOUT, CONNECTION_REQUEST_TIMEOUT);
    }

    VitamHttpClient(
        final VitamClientConfiguration configuration,
        final Timeout responseTimeout,
        final Timeout connectionRequestTimeout
    ) {
        this.baseUrl = configuration.baseUrl();
        this.httpClient = buildHttpClient(configuration, responseTimeout, connectionRequestTimeout);
        this.requestFactory = new HttpComponentsClientHttpRequestFactory(httpClient);
    }

    public String baseUrl() {
        return baseUrl;
    }

    /** Request factory to give to the RestClient of a generated client. */
    public ClientHttpRequestFactory requestFactory() {
        return requestFactory;
    }

    @Override
    public void close() throws IOException {
        httpClient.close();
    }

    private static CloseableHttpClient buildHttpClient(
        final VitamClientConfiguration configuration,
        final Timeout responseTimeout,
        final Timeout connectionRequestTimeout
    ) {
        final PoolingHttpClientConnectionManagerBuilder connectionManager =
            PoolingHttpClientConnectionManagerBuilder.create()
                .setMaxConnTotal(DEFAULT_MAX_CONNECTIONS)
                .setMaxConnPerRoute(DEFAULT_MAX_CONNECTIONS)
                .setDefaultConnectionConfig(
                    ConnectionConfig.custom()
                        .setConnectTimeout(CONNECT_TIMEOUT)
                        .setSocketTimeout(responseTimeout)
                        .build()
                );
        if (configuration.secure()) {
            final SSLContext sslContext = buildSslContext(configuration.sslConfiguration());
            connectionManager.setTlsSocketStrategy(
                configuration.isHostnameVerificationEnabled()
                    ? new DefaultClientTlsStrategy(sslContext)
                    // Only the client verifier, else the built-in verification of the JSSE still checks the hostname
                    : new DefaultClientTlsStrategy(
                        sslContext,
                        HostnameVerificationPolicy.CLIENT,
                        NoopHostnameVerifier.INSTANCE
                    )
            );
        }
        return HttpClients.custom()
            .setConnectionManager(connectionManager.build())
            .setDefaultRequestConfig(
                RequestConfig.custom()
                    .setConnectionRequestTimeout(connectionRequestTimeout)
                    .setResponseTimeout(responseTimeout)
                    .build()
            )
            .build();
    }

    private static SSLContext buildSslContext(final VitamClientConfiguration.SslConfiguration sslConfiguration) {
        if (sslConfiguration == null) {
            throw new IllegalStateException("A secure Vitam client needs a sslConfiguration (keystore, truststore)");
        }
        try {
            final SSLContextBuilder builder = SSLContextBuilder.create();
            for (final VitamClientConfiguration.KeyStoreFile keystore : nonNull(sslConfiguration.keystore())) {
                final char[] password = keystore.keyPassword().toCharArray();
                builder.loadKeyMaterial(KeyStore.getInstance(new File(keystore.keyPath()), password), password);
            }
            for (final VitamClientConfiguration.KeyStoreFile truststore : nonNull(sslConfiguration.truststore())) {
                final char[] password = truststore.keyPassword().toCharArray();
                builder.loadTrustMaterial(KeyStore.getInstance(new File(truststore.keyPath()), password), null);
            }
            return builder.build();
        } catch (GeneralSecurityException | IOException e) {
            throw new IllegalStateException("Unable to build the TLS context of the Vitam client", e);
        }
    }

    private static <T> List<T> nonNull(final List<T> list) {
        return list == null ? List.of() : list;
    }
}
