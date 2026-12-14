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

import fr.gouv.vitamui.commons.vitam.client.VitamCallContext;
import fr.gouv.vitamui.commons.vitam.client.VitamClientConfiguration;
import fr.gouv.vitamui.commons.vitam.client.VitamHttpClient;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.MetadataApi;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.ProjectsApi;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.TransactionsApi;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.invoker.ApiClient;
import org.springframework.web.client.RestClient;

import java.io.IOException;

/**
 * Builds the Vitam collect external API clients, generated from the OpenAPI specification published by Vitam.
 * <p>
 * The HTTP layer is shared; an API client is cheap and holds the caller context: create one per call with
 * {@link #projectsApi(VitamCallContext)}, {@link #transactionsApi(VitamCallContext)} or
 * {@link #metadataApi(VitamCallContext)}.
 */
public class VitamCollectClientFactory implements AutoCloseable {

    /** Configuration file of the Vitam collect external client, in the Vitam configuration folder. */
    public static final String CONFIGURATION_FILE = "collect-external-client.conf";

    private final VitamHttpClient httpClient;
    private final RestClient restClient;

    public VitamCollectClientFactory(final VitamClientConfiguration configuration) {
        this.httpClient = new VitamHttpClient(configuration);
        this.restClient = ApiClient.buildRestClientBuilder(ApiClient.createDefaultMapper(null))
            .requestFactory(httpClient.requestFactory())
            .build();
    }

    /** Projects: projects of transfer, their transactions, and the upload of a ZIP archive to a project. */
    public ProjectsApi projectsApi(final VitamCallContext context) {
        return new ProjectsApi(apiClient(context));
    }

    /** Transactions: their life cycle, their archive units, and the upload and download of their SIP. */
    public TransactionsApi transactionsApi(final VitamCallContext context) {
        return new TransactionsApi(apiClient(context));
    }

    /** Metadata: archive units, object groups and the binaries of their objects. */
    public MetadataApi metadataApi(final VitamCallContext context) {
        return new MetadataApi(apiClient(context));
    }

    private ApiClient apiClient(final VitamCallContext context) {
        final ApiClient apiClient = new ApiClient(restClient);
        apiClient.setBasePath(httpClient.baseUrl());
        context.headers().forEach(apiClient::addDefaultHeader);
        return apiClient;
    }

    @Override
    public void close() throws IOException {
        httpClient.close();
    }
}
