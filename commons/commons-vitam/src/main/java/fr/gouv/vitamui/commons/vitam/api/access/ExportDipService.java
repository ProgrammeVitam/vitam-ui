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

package fr.gouv.vitamui.commons.vitam.api.access;

import com.fasterxml.jackson.databind.JsonNode;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.exception.VitamClientException;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitamui.commons.vitam.access.client.VitamAccessClientFactory;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.DipExportsApi;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.domain.DataObjectVersions;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.domain.DipRequest;
import fr.gouv.vitamui.commons.vitam.api.util.VitamAccessCalls;
import fr.gouv.vitamui.commons.vitam.api.util.VitamCallContexts;
import fr.gouv.vitamui.commons.vitam.api.util.VitamFile;

/**
 * Export of archive units as a DIP with the DSL query of the v1 API of Vitam, and download of the DIP: the calls are
 * made with the client generated from the access external OpenAPI specification.
 */
public class ExportDipService {

    private static final String SUBJECT = "DIP export";

    /** SEDA version and objects exported by default by the v1 export of Vitam. */
    private static final String DEFAULT_SEDA_VERSION = "2.2";

    private final VitamAccessClientFactory accessClientFactory;

    public ExportDipService(final VitamAccessClientFactory accessClientFactory) {
        this.accessClientFactory = accessClientFactory;
    }

    private DipExportsApi dipExportsApi(final VitamContext vitamContext) {
        return accessClientFactory.dipExportsApi(
            VitamCallContexts.of(vitamContext),
            UnitCommonService.accessContract(vitamContext)
        );
    }

    /**
     * Starts the export of the files of the selected unit archives, with the defaults of the v1 export of Vitam (SEDA
     * 2.2, all the objects versions).
     * @param selectQuery The DSL query used to select units to export as DIP
     * @param vitamContext The vitam context
     * @return The response of Vitam, the operation identifier being its X-Request-Id header
     * @throws VitamClientException
     */
    public RequestResponse<JsonNode> exportDip(final JsonNode selectQuery, final VitamContext vitamContext)
        throws VitamClientException {
        final DipRequest request = new DipRequest()
            .dslRequest(selectQuery)
            .sedaVersion(DEFAULT_SEDA_VERSION)
            .dataObjectVersionToExport(new DataObjectVersions());
        return VitamAccessCalls.call(
            SUBJECT,
            () ->
                VitamAccessCalls.toRequestResponse(
                    SUBJECT,
                    dipExportsApi(vitamContext).createDipExportWithResponseSpec(request),
                    JsonNode.class
                )
        );
    }

    /**
     * Get the DIP zip file by operation id, streamed from Vitam: to be closed by the caller.
     * @param operationId The identifier of the export operation
     * @param vitamContext The vitam context
     * @return
     * @throws VitamClientException
     */
    public VitamFile getDipById(final String operationId, final VitamContext vitamContext) throws VitamClientException {
        return VitamAccessCalls.call(
            SUBJECT,
            () -> VitamAccessCalls.toFile(dipExportsApi(vitamContext).downloadDipWithResponseSpec(operationId))
        );
    }
}
