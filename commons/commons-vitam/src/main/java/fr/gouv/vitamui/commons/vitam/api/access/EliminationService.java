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
import fr.gouv.vitam.common.model.elimination.EliminationRequestBody;
import fr.gouv.vitamui.commons.vitam.access.client.VitamAccessClientFactory;
import fr.gouv.vitamui.commons.vitam.access.openapiclient.EliminationApi;
import fr.gouv.vitamui.commons.vitam.api.util.VitamAccessCalls;
import fr.gouv.vitamui.commons.vitam.api.util.VitamCallContexts;
import org.springframework.web.client.RestClient.ResponseSpec;

import java.util.function.BiFunction;

/**
 * Service de lancement des workflows d'élimination d'analyse et d'action, avec le client généré depuis la
 * spécification OpenAPI de l'access external de Vitam.
 * Pour plus d'informations : <a href="http://www.programmevitam.fr/ressources/DocCourante/autres/fonctionnel/VITAM_Eliminations.pdf">documentation métier</a>
 */
public class EliminationService {

    private static final String SUBJECT = "elimination";

    private final VitamAccessClientFactory accessClientFactory;

    public EliminationService(final VitamAccessClientFactory accessClientFactory) {
        this.accessClientFactory = accessClientFactory;
    }

    /**
     * Starts the elimination analysis of the units by dsl query.
     * @param vitamContext The vitam context
     * @param eliminationRequestBody The DSL query used to select units to which elimination analysis would be launched
     * @return The response of Vitam, the operation identifier being its X-Request-Id header
     * @throws VitamClientException
     */
    public RequestResponse<JsonNode> startEliminationAnalysis(
        final VitamContext vitamContext,
        final EliminationRequestBody eliminationRequestBody
    ) throws VitamClientException {
        return start(
            accessClientFactory,
            vitamContext,
            eliminationRequestBody,
            EliminationApi::createEliminationAnalysisWithResponseSpec
        );
    }

    /**
     * Starts the elimination action of the units by dsl query.
     * @param vitamContext The vitam context
     * @param eliminationRequestBody The DSL query used to select units to which elimination action would be launched
     * @return The response of Vitam, the operation identifier being its X-Request-Id header
     * @throws VitamClientException
     */
    public RequestResponse<JsonNode> startEliminationAction(
        final VitamContext vitamContext,
        final EliminationRequestBody eliminationRequestBody
    ) throws VitamClientException {
        return start(
            accessClientFactory,
            vitamContext,
            eliminationRequestBody,
            EliminationApi::createEliminationActionWithResponseSpec
        );
    }

    /** Starts an elimination workflow; shared with the services that start it by the archive units. */
    static RequestResponse<JsonNode> start(
        final VitamAccessClientFactory accessClientFactory,
        final VitamContext vitamContext,
        final EliminationRequestBody eliminationRequestBody,
        final BiFunction<
            EliminationApi,
            fr.gouv.vitamui.commons.vitam.access.openapiclient.domain.EliminationRequestBody,
            ResponseSpec
        > call
    ) {
        final fr.gouv.vitamui.commons.vitam.access.openapiclient.domain.EliminationRequestBody request =
            VitamAccessCalls.convertRequest(
                SUBJECT,
                eliminationRequestBody,
                fr.gouv.vitamui.commons.vitam.access.openapiclient.domain.EliminationRequestBody.class
            );
        return VitamAccessCalls.call(
            SUBJECT,
            () ->
                VitamAccessCalls.toRequestResponse(
                    SUBJECT,
                    call.apply(
                        accessClientFactory.eliminationApi(
                            VitamCallContexts.of(vitamContext),
                            UnitCommonService.accessContract(vitamContext)
                        ),
                        request
                    ),
                    JsonNode.class
                )
        );
    }
}
