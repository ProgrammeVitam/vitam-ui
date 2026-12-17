/*
 * Copyright French Prime minister Office/SGMAP/DINSIC/Vitam Program (2015-2022)
 *
 * contact.vitam@culture.gouv.fr
 *
 * This software is a computer program whose purpose is to implement a digital archiving back-office system managing
 * high volumetry securely and efficiently.
 *
 * This software is governed by the CeCILL 2.1 license under French law and abiding by the rules of distribution of free
 * software. You can use, modify and/ or redistribute the software under the terms of the CeCILL 2.1 license as
 * circulated by CEA, CNRS and INRIA at the following URL "https://cecill.info".
 *
 * As a counterpart to the access to the source code and rights to copy, modify and redistribute granted by the license,
 * users are provided only with a limited warranty and the software's author, the holder of the economic rights, and the
 * successive licensors have only limited liability.
 *
 * In this respect, the user's attention is drawn to the risks associated with loading, using, modifying and/or
 * developing or reproducing the software by the user in light of its specific status of free software, that may mean
 * that it is complicated to manipulate, and that also therefore means that it is reserved for developers and
 * experienced professionals having in-depth computer knowledge. Users are therefore encouraged to load and test the
 * software's suitability as regards their requirements in conditions enabling the security of their systems and/or data
 * to be ensured and, more generally, to use and operate it in the same conditions as regards security.
 *
 * The fact that you are presently reading this means that you have had knowledge of the CeCILL 2.1 license and that you
 * accept its terms.
 *
 *
 */

package fr.gouv.vitamui.collect.server.service;

import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitamui.commons.api.converter.JsonPatchDtoToUpdateMultiQueryConverter;
import fr.gouv.vitamui.commons.api.converter.UpdateMultiQueriesToBulkCommandDto;
import fr.gouv.vitamui.commons.api.dtos.BulkCommandDto;
import fr.gouv.vitamui.commons.api.dtos.MultiJsonPatchDto;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import fr.gouv.vitamui.commons.api.exception.InvalidOperationException;
import fr.gouv.vitamui.commons.api.exception.NotFoundException;
import fr.gouv.vitamui.commons.api.exception.VitamUIException;
import fr.gouv.vitamui.commons.vitam.api.collect.CollectService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ArchiveUnitServiceImplTest {

    private static final String TRANSACTION_ID = "transactionId";

    @InjectMocks
    private ArchiveUnitServiceImpl archiveUnitService;

    @Mock
    private CollectService collectService;

    @Mock
    private ExternalParametersService externalParametersService;

    @Mock
    private UpdateMultiQueriesToBulkCommandDto updateMultiQueriesToBulkCommandDto;

    @Mock
    private JsonPatchDtoToUpdateMultiQueryConverter jsonPatchDtoToUpdateMultiQueryConverter;

    @BeforeEach
    void setUp() {
        when(externalParametersService.buildVitamContextFromExternalParam()).thenReturn(new VitamContext(1));
        when(updateMultiQueriesToBulkCommandDto.convert(any())).thenReturn(new BulkCommandDto(java.util.List.of()));
    }

    @Test
    void shouldConvertTheVitamErrorOfAnUnknownTransactionOfABulkUpdate() {
        assertTheVitamErrorIsThrown(new NotFoundException("Vitam not found error: status: 404"));
    }

    @Test
    void shouldConvertTheVitamErrorOfARefusedBulkUpdate() {
        assertTheVitamErrorIsThrown(new InvalidOperationException("Vitam Precondion failed: status: 412"));
    }

    @Test
    void shouldConvertTheVitamErrorOfAFailedBulkUpdate() {
        assertTheVitamErrorIsThrown(new InternalServerException("Vitam error:status: 500, message: boom"));
    }

    private void assertTheVitamErrorIsThrown(final VitamUIException vitamError) {
        when(collectService.bulkUpdateUnits(any(VitamContext.class), eq(TRANSACTION_ID), any())).thenThrow(vitamError);

        assertThatThrownBy(() -> archiveUnitService.update(TRANSACTION_ID, new MultiJsonPatchDto())).isSameAs(
            vitamError
        );
    }
}
