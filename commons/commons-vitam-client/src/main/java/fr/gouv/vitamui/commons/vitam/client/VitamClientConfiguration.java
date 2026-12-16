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

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.dataformat.yaml.YAMLFactory;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.net.URISyntaxException;
import java.net.URL;
import java.nio.file.FileSystemNotFoundException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

/**
 * Connection settings of a Vitam external API, read from the client configuration file deployed for Vitam clients
 * (e.g. {@code ingest-external-client.conf}): the deployment stays unchanged.
 *
 * @param serverHost Vitam host
 * @param serverPort Vitam port
 * @param secure whether the connection uses TLS (mutual TLS with the keystore)
 * @param sslConfiguration keystore (client certificate) and truststore
 * @param hostnameVerification whether the server hostname is checked against its certificate (default true)
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public record VitamClientConfiguration(
    String serverHost,
    int serverPort,
    boolean secure,
    SslConfiguration sslConfiguration,
    Boolean hostnameVerification
) {
    /** System property of the folder of the Vitam clients configuration files, as for the Vitam Java clients. */
    public static final String CONFIG_FOLDER_PROPERTY = "vitam.config.folder";

    private static final ObjectMapper YAML_MAPPER = new ObjectMapper(new YAMLFactory());

    /**
     * Finds a Vitam client configuration file as the Vitam Java clients do: in the {@value #CONFIG_FOLDER_PROPERTY}
     * folder, else in the classpath, as a file (not in a jar).
     */
    public static Path find(final String fileName) {
        final String configFolder = System.getProperty(CONFIG_FOLDER_PROPERTY);
        if (configFolder != null && Files.isRegularFile(Path.of(configFolder, fileName))) {
            return Path.of(configFolder, fileName);
        }
        final URL resource = Thread.currentThread().getContextClassLoader().getResource(fileName);
        if (resource == null) {
            throw new IllegalStateException(
                "Vitam client configuration " + fileName + " not found in " + configFolder + " nor in the classpath"
            );
        }
        try {
            return Path.of(resource.toURI());
        } catch (URISyntaxException | IllegalArgumentException | FileSystemNotFoundException e) {
            throw new IllegalStateException(
                "The Vitam client configuration " + resource + " must be a file, in " + CONFIG_FOLDER_PROPERTY,
                e
            );
        }
    }

    public static VitamClientConfiguration load(final Path file) {
        try {
            return YAML_MAPPER.readValue(file.toFile(), VitamClientConfiguration.class);
        } catch (IOException e) {
            throw new UncheckedIOException("Unable to read the Vitam client configuration " + file, e);
        }
    }

    public boolean isHostnameVerificationEnabled() {
        return hostnameVerification == null || hostnameVerification;
    }

    public String baseUrl() {
        return (secure ? "https" : "http") + "://" + serverHost + ":" + serverPort;
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record SslConfiguration(List<KeyStoreFile> keystore, List<KeyStoreFile> truststore) {}

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record KeyStoreFile(String keyPath, String keyPassword) {
        /** Without the password, a secret. */
        @Override
        public String toString() {
            return "KeyStoreFile[keyPath=" + keyPath + ", keyPassword=***]";
        }
    }
}
