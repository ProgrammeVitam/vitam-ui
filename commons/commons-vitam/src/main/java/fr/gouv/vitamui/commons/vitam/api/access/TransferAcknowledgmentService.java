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
import fr.gouv.vitamui.commons.vitam.api.util.VitamAccessCalls;
import fr.gouv.vitamui.commons.vitam.api.util.VitamCallContexts;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.io.InputStreamResource;

import java.io.InputStream;

/**
 * Transfer replies (ATR): the call is made with the client generated from the access external OpenAPI specification,
 * the ATR being streamed to Vitam as application/xml.
 */
public class TransferAcknowledgmentService {

    private static final Logger LOGGER = LoggerFactory.getLogger(TransferAcknowledgmentService.class);

    private static final String SUBJECT = "transfer reply";

    private final VitamAccessClientFactory accessClientFactory;

    public TransferAcknowledgmentService(final VitamAccessClientFactory accessClientFactory) {
        this.accessClientFactory = accessClientFactory;
    }

    /**
     * Transfer Acknowledgment
     *
     * @param vitamContext
     * @param atrFile The ATR (XML), streamed to Vitam and not loaded in memory
     * @return The response of Vitam (202, or 200 if the transfer is already done), the operation identifier being its
     * X-Request-Id header
     * @throws VitamClientException
     */
    public RequestResponse<JsonNode> transferAcknowledgment(final VitamContext vitamContext, final InputStream atrFile)
        throws VitamClientException {
        LOGGER.debug("Call Vitam Transfer Acknowledgment Operation");
        return VitamAccessCalls.call(
            SUBJECT,
            () ->
                VitamAccessCalls.toRequestResponse(
                    SUBJECT,
                    accessClientFactory
                        .transfersApi(
                            VitamCallContexts.of(vitamContext),
                            UnitCommonService.accessContract(vitamContext)
                        )
                        .createTransferReplyWithResponseSpec(new InputStreamResource(atrFile)),
                    JsonNode.class
                )
        );
    }
}
