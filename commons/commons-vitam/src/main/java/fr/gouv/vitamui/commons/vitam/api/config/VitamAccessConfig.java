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
package fr.gouv.vitamui.commons.vitam.api.config;

import com.fasterxml.jackson.databind.JsonNode;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitam.common.model.logbook.LogbookOperation;
import fr.gouv.vitamui.commons.vitam.api.access.EliminationService;
import fr.gouv.vitamui.commons.vitam.api.access.ExportDipService;
import fr.gouv.vitamui.commons.vitam.api.access.ExportDipV2Service;
import fr.gouv.vitamui.commons.vitam.api.access.LogbookService;
import fr.gouv.vitamui.commons.vitam.api.access.ObjectService;
import fr.gouv.vitamui.commons.vitam.api.access.PersistentIdentifierService;
import fr.gouv.vitamui.commons.vitam.api.access.PreservationService;
import fr.gouv.vitamui.commons.vitam.api.access.UnitCommonService;
import fr.gouv.vitamui.commons.vitam.api.util.AccessExternalClientEmptyMock;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

@Configuration
public class VitamAccessConfig extends VitamClientConfig {

    @Bean
    public UnitCommonService getSearchUnitVitam() {
        return new UnitCommonService(accessExternalClient(), vitamAccessClientFactory());
    }

    @Bean
    public PersistentIdentifierService getPersistentIdentifierService() {
        return new PersistentIdentifierService(accessExternalClient(), vitamAccessClientFactory());
    }

    @Bean
    public ObjectService getObjectServiceVitam() {
        return new ObjectService(vitamAccessClientFactory());
    }

    @Bean
    @Profile("!vitam-mock")
    public LogbookService getLogbookService() {
        return new LogbookService(
            accessExternalClient(),
            vitamAccessClientFactory(),
            ingestExternalClient(),
            adminExternalClient()
        );
    }

    @Bean
    @Profile("vitam-mock")
    public LogbookService getLogbookServiceClientMock() {
        final AccessExternalClientEmptyMock accessClientMock = new AccessExternalClientEmptyMock();
        return new LogbookService(
            accessClientMock,
            vitamAccessClientFactory(),
            ingestExternalClient(),
            adminExternalClient()
        ) {
            // The mock Vitam has no logbook: no operation, as the empty mock of the Vitam Java client returned
            @Override
            public RequestResponse<LogbookOperation> selectOperations(
                final JsonNode select,
                final VitamContext vitamContext
            ) {
                return accessClientMock.selectOperations(vitamContext, select);
            }
        };
    }

    @Bean
    public ExportDipService getExportDipService() {
        return new ExportDipService(vitamAccessClientFactory());
    }

    @Bean
    public ExportDipV2Service getExportDipV2Service() {
        return new ExportDipV2Service(vitamAccessClientFactory());
    }

    @Bean
    public EliminationService getEliminationService() {
        return new EliminationService(vitamAccessClientFactory());
    }

    @Bean
    public PreservationService getPreservationService() {
        return new PreservationService(vitamAccessClientFactory());
    }
}
