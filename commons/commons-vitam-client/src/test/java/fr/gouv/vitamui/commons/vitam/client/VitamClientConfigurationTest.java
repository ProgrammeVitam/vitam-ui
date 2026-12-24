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

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import java.io.IOException;
import java.net.URL;
import java.net.URLClassLoader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.jar.JarEntry;
import java.util.jar.JarOutputStream;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class VitamClientConfigurationTest {

    @Test
    void shouldReadTheVitamClientConfigurationFile(@TempDir final Path folder) throws IOException {
        final Path file = folder.resolve("ingest-external-client.conf");
        Files.writeString(
            file,
            """
            serverHost: ingest-external.service.consul
            serverPort: 8443
            secure: true
            sslConfiguration :
             keystore :
              - keyPath: /vitamui/conf/keystore_ingest.p12
                keyPassword: changeit
             truststore :
              - keyPath: /vitamui/conf/truststore_ingest.jks
                keyPassword: changeit
            hostnameVerification: false
            maxTotal: 100
            """
        );

        final VitamClientConfiguration configuration = VitamClientConfiguration.load(file);

        assertThat(configuration.baseUrl()).isEqualTo("https://ingest-external.service.consul:8443");
        assertThat(configuration.isHostnameVerificationEnabled()).isFalse();
        assertThat(configuration.sslConfiguration().keystore()).containsExactly(
            new VitamClientConfiguration.KeyStoreFile("/vitamui/conf/keystore_ingest.p12", "changeit")
        );
        assertThat(configuration.sslConfiguration().truststore()).hasSize(1);
    }

    @Test
    void shouldNeverWriteTheKeystorePasswords() {
        final VitamClientConfiguration configuration = new VitamClientConfiguration(
            "localhost",
            8443,
            true,
            new VitamClientConfiguration.SslConfiguration(
                List.of(new VitamClientConfiguration.KeyStoreFile("/vitamui/conf/keystore.p12", "keystore-secret")),
                List.of(new VitamClientConfiguration.KeyStoreFile("/vitamui/conf/truststore.jks", "truststore-secret"))
            ),
            null
        );

        assertThat(configuration.toString())
            .contains("/vitamui/conf/keystore.p12", "/vitamui/conf/truststore.jks")
            .doesNotContain("keystore-secret", "truststore-secret");
    }

    @Test
    void shouldExplainThatAConfigurationInAJarCannotBeRead(@TempDir final Path folder) throws IOException {
        final Path jar = folder.resolve("conf.jar");
        try (JarOutputStream out = new JarOutputStream(Files.newOutputStream(jar))) {
            out.putNextEntry(new JarEntry("jar-client.conf"));
            out.write("serverHost: localhost".getBytes(StandardCharsets.UTF_8));
            out.closeEntry();
        }
        final Thread thread = Thread.currentThread();
        final ClassLoader previous = thread.getContextClassLoader();
        try (URLClassLoader classLoader = new URLClassLoader(new URL[] { jar.toUri().toURL() }, null)) {
            thread.setContextClassLoader(classLoader);

            assertThatThrownBy(() -> VitamClientConfiguration.find("jar-client.conf"))
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining("must be a file");
        } finally {
            thread.setContextClassLoader(previous);
        }
    }

    @Test
    void shouldFindTheConfigurationInTheConfigurationFolderFirst(@TempDir final Path folder) throws IOException {
        final Path file = Files.writeString(folder.resolve("folder-client.conf"), "serverHost: localhost");
        final String previous = System.getProperty(VitamClientConfiguration.CONFIG_FOLDER_PROPERTY);
        System.setProperty(VitamClientConfiguration.CONFIG_FOLDER_PROPERTY, folder.toString());
        try {
            assertThat(VitamClientConfiguration.find("folder-client.conf")).isEqualTo(file);
        } finally {
            restore(previous);
        }
    }

    @Test
    void shouldFindTheConfigurationInTheClasspathWhenNotInTheConfigurationFolder(@TempDir final Path folder)
        throws IOException {
        final Path classpath = Files.createDirectory(folder.resolve("classpath"));
        final Path file = Files.writeString(classpath.resolve("classpath-client.conf"), "serverHost: localhost");
        final String previous = System.getProperty(VitamClientConfiguration.CONFIG_FOLDER_PROPERTY);
        System.setProperty(VitamClientConfiguration.CONFIG_FOLDER_PROPERTY, folder.toString());
        final Thread thread = Thread.currentThread();
        final ClassLoader previousClassLoader = thread.getContextClassLoader();
        try (URLClassLoader classLoader = new URLClassLoader(new URL[] { classpath.toUri().toURL() }, null)) {
            thread.setContextClassLoader(classLoader);

            assertThat(VitamClientConfiguration.find("classpath-client.conf")).isEqualTo(file);
        } finally {
            thread.setContextClassLoader(previousClassLoader);
            restore(previous);
        }
    }

    @Test
    void shouldReportAConfigurationFoundNowhere() {
        assertThatThrownBy(() -> VitamClientConfiguration.find("missing-client.conf"))
            .isInstanceOf(IllegalStateException.class)
            .hasMessageContaining("missing-client.conf not found");
    }

    private static void restore(final String configFolder) {
        if (configFolder == null) {
            System.clearProperty(VitamClientConfiguration.CONFIG_FOLDER_PROPERTY);
        } else {
            System.setProperty(VitamClientConfiguration.CONFIG_FOLDER_PROPERTY, configFolder);
        }
    }

    @Test
    void shouldVerifyTheHostnameByDefault() {
        assertThat(
            new VitamClientConfiguration("localhost", 8443, true, null, null).isHostnameVerificationEnabled()
        ).isTrue();
    }
}
