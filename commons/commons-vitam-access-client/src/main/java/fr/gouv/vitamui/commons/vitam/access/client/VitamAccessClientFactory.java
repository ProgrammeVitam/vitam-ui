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

import fr.gouv.vitamui.commons.vitam.access.openapiclient.AccessRequestsApi;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.DipExportsApi;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.EliminationApi;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.LogbookApi;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.ObjectsApi;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.PreservationsApi;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.ReclassificationsApi;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.TransfersApi;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.UnitsApi;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.invoker.ApiClient;
import fr.gouv.vitamui.commons.vitam.client.VitamCallContext;
import fr.gouv.vitamui.commons.vitam.client.VitamClientConfiguration;
import fr.gouv.vitamui.commons.vitam.client.VitamHttpClient;
import org.springframework.http.converter.ResourceHttpMessageConverter;
import org.springframework.web.client.RestClient;

import java.io.IOException;

/**
 * Builds the Vitam access external API clients, generated from the OpenAPI specification published by Vitam.
 * <p>
 * The HTTP layer is shared; an API client is cheap and holds the caller context: create one per call with
 * {@link #logbookApi(VitamCallContext)} (operations) or {@link #logbookApi(VitamCallContext, AccessContractId)}
 * (life cycles, which need an access contract), or {@link #unitsApi(VitamCallContext, AccessContractId)} (archive units),
 * {@link #objectsApi(VitamCallContext, AccessContractId)} (object groups and binary objects) or
 * {@link #accessRequestsApi(VitamCallContext, AccessContractId)} (access requests to the objects on asynchronous offers),
 * or the workflows started on archive units: {@link #dipExportsApi(VitamCallContext, AccessContractId)},
 * {@link #transfersApi(VitamCallContext, AccessContractId)}, {@link #eliminationApi(VitamCallContext, AccessContractId)},
 * {@link #preservationsApi(VitamCallContext, AccessContractId)} and
 * {@link #reclassificationsApi(VitamCallContext, AccessContractId)}.
 */
public class VitamAccessClientFactory implements AutoCloseable {

    /** Configuration file of the Vitam access external client, in the Vitam configuration folder. */
    public static final String CONFIGURATION_FILE = "access-external-client.conf";

    /** Header of the access contract. */
    public static final String X_ACCESS_CONTRACT_ID = "X-Access-Contract-Id";

    private final VitamHttpClient httpClient;
    private final RestClient restClient;

    public VitamAccessClientFactory(final VitamClientConfiguration configuration) {
        this.httpClient = new VitamHttpClient(configuration);
        this.restClient = ApiClient.buildRestClientBuilder(ApiClient.createDefaultMapper(null))
            .requestFactory(httpClient.requestFactory())
            // a binary object is streamed (InputStreamResource) instead of being loaded in memory
            .messageConverters(converters -> converters.addFirst(new ResourceHttpMessageConverter(true)))
            .build();
    }

    /** Logbook of the operations of the tenant: only the tenant of the context is checked by Vitam. */
    public LogbookApi logbookApi(final VitamCallContext context) {
        return new LogbookApi(apiClient(context));
    }

    /** Logbook of the life cycles of the archive units and object groups, read through an access contract. */
    public LogbookApi logbookApi(final VitamCallContext context, final AccessContractId accessContract) {
        final ApiClient apiClient = apiClient(context);
        apiClient.addDefaultHeader(X_ACCESS_CONTRACT_ID, accessContract.value());
        return new LogbookApi(apiClient);
    }

    /** Archive units, always read or updated through an access contract. */
    public UnitsApi unitsApi(final VitamCallContext context, final AccessContractId accessContract) {
        final ApiClient apiClient = apiClient(context);
        apiClient.addDefaultHeader(X_ACCESS_CONTRACT_ID, accessContract.value());
        return new UnitsApi(apiClient);
    }

    /** Object groups and binary objects, always read through an access contract. */
    public ObjectsApi objectsApi(final VitamCallContext context, final AccessContractId accessContract) {
        final ApiClient apiClient = apiClient(context);
        apiClient.addDefaultHeader(X_ACCESS_CONTRACT_ID, accessContract.value());
        return new ObjectsApi(apiClient);
    }

    /** Access requests to the objects stored on asynchronous offers, always made through an access contract. */
    public AccessRequestsApi accessRequestsApi(final VitamCallContext context, final AccessContractId accessContract) {
        final ApiClient apiClient = apiClient(context);
        apiClient.addDefaultHeader(X_ACCESS_CONTRACT_ID, accessContract.value());
        return new AccessRequestsApi(apiClient);
    }

    /** Export of archive units as a DIP, and download of the DIP, always made through an access contract. */
    public DipExportsApi dipExportsApi(final VitamCallContext context, final AccessContractId accessContract) {
        return new DipExportsApi(apiClient(context, accessContract));
    }

    /** Transfer of archive units, download of the transfer SIP and transfer replies (ATR), always made through an access contract. */
    public TransfersApi transfersApi(final VitamCallContext context, final AccessContractId accessContract) {
        return new TransfersApi(apiClient(context, accessContract));
    }

    /** Elimination analyses and actions of archive units, always made through an access contract. */
    public EliminationApi eliminationApi(final VitamCallContext context, final AccessContractId accessContract) {
        return new EliminationApi(apiClient(context, accessContract));
    }

    /** Preservation workflows of archive units, always made through an access contract. */
    public PreservationsApi preservationsApi(final VitamCallContext context, final AccessContractId accessContract) {
        return new PreservationsApi(apiClient(context, accessContract));
    }

    /** Reclassification of archive units, always made through an access contract. */
    public ReclassificationsApi reclassificationsApi(
        final VitamCallContext context,
        final AccessContractId accessContract
    ) {
        return new ReclassificationsApi(apiClient(context, accessContract));
    }

    private ApiClient apiClient(final VitamCallContext context, final AccessContractId accessContract) {
        final ApiClient apiClient = apiClient(context);
        apiClient.addDefaultHeader(X_ACCESS_CONTRACT_ID, accessContract.value());
        return apiClient;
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
