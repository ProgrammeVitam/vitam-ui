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
import fr.gouv.vitamui.commons.vitam.access.openapiclient.ObjectsApi;
import fr.gouv.vitamui.commons.vitam.api.util.VitamAccessCalls;
import fr.gouv.vitamui.commons.vitam.api.util.VitamCallContexts;
import fr.gouv.vitamui.commons.vitam.api.util.VitamFile;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class ObjectService {

    @SuppressWarnings("unused")
    private static final Logger LOGGER = LoggerFactory.getLogger(ObjectService.class);

    private final VitamAccessClientFactory accessClientFactory;

    public ObjectService(final VitamAccessClientFactory accessClientFactory) {
        this.accessClientFactory = accessClientFactory;
    }

    private ObjectsApi objectsApi(final VitamContext vitamContext) {
        return accessClientFactory.objectsApi(
            VitamCallContexts.of(vitamContext),
            UnitCommonService.accessContract(vitamContext)
        );
    }

    public RequestResponse<JsonNode> searchObjects(final JsonNode dslQuery, final VitamContext vitamContext)
        throws VitamClientException {
        return VitamAccessCalls.call(
            "objects",
            () ->
                VitamAccessCalls.toRequestResponse(
                    "objects",
                    objectsApi(vitamContext).searchObjectGroupsWithResponseSpec(dslQuery),
                    JsonNode.class
                )
        );
    }

    /** Object group of an archive unit, with all its fields. */
    public RequestResponse<JsonNode> findObjectMetadataById(final String unitId, final VitamContext vitamContext)
        throws VitamClientException {
        return VitamAccessCalls.call(
            "objects",
            () ->
                VitamAccessCalls.toRequestResponse(
                    "objects",
                    objectsApi(vitamContext).getUnitObjectGroupWithResponseSpec(unitId),
                    JsonNode.class
                )
        );
    }

    /**
     * Downloads the binary object of an archive unit, as a file streamed from Vitam to be closed by the caller.
     */
    public VitamFile getObjectStreamByUnitId(
        final String unitId,
        final String usage,
        final int version,
        final VitamContext vitamContext
    ) throws VitamClientException {
        return VitamAccessCalls.call(
            "objects",
            () ->
                VitamAccessCalls.toFile(
                    objectsApi(vitamContext).downloadUnitObjectWithResponseSpec(unitId, usage, version)
                )
        );
    }
}
