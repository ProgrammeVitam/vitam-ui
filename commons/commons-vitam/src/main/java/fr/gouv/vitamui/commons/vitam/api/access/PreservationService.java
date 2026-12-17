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
import fr.gouv.vitam.common.model.PreservationRequest;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitamui.commons.vitam.access.client.VitamAccessClientFactory;
import fr.gouv.vitamui.commons.vitam.api.util.VitamAccessCalls;
import fr.gouv.vitamui.commons.vitam.api.util.VitamCallContexts;

/**
 * Service de lancement des workflows de préservation, avec le client généré depuis la spécification OpenAPI de
 * l'access external de Vitam.
 * Pour plus d'informations : <a href="https://www.programmevitam.fr/vitam-doc/fr/master_9.1.x/sections/preservation.html">documentation métier</a>
 */
public class PreservationService {

    private static final String SUBJECT = "preservation";

    private final VitamAccessClientFactory accessClientFactory;

    public PreservationService(final VitamAccessClientFactory accessClientFactory) {
        this.accessClientFactory = accessClientFactory;
    }

    /**
     * Starts the preservation workflow of the units by dsl query.
     * @param vitamContext The vitam context
     * @param preservationRequest The scenario parameters and the DSL query used to select the units to preserve
     * @return The response of Vitam (200), the operation identifier being its X-Request-Id header
     * @throws VitamClientException
     */
    public RequestResponse<JsonNode> launchPreservation(
        final VitamContext vitamContext,
        final PreservationRequest preservationRequest
    ) throws VitamClientException {
        final var request = VitamAccessCalls.convertRequest(
            SUBJECT,
            preservationRequest,
            fr.gouv.vitamui.commons.vitam.access.openapiclient.domain.PreservationRequest.class
        );
        return VitamAccessCalls.call(
            SUBJECT,
            () ->
                VitamAccessCalls.toRequestResponse(
                    SUBJECT,
                    accessClientFactory
                        .preservationsApi(
                            VitamCallContexts.of(vitamContext),
                            UnitCommonService.accessContract(vitamContext)
                        )
                        .createPreservationWithResponseSpec(request),
                    JsonNode.class
                )
        );
    }
}
