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
 */

package fr.gouv.vitamui.referential.server.service.schema;

import fr.gouv.vitam.access.external.client.AdminExternalClient;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.error.VitamError;
import fr.gouv.vitam.common.model.RequestResponseOK;
import fr.gouv.vitamui.commons.api.enums.ErrorImportFileMessage;
import fr.gouv.vitamui.commons.api.exception.BadRequestException;
import fr.gouv.vitamui.commons.rest.client.HttpContext;
import fr.gouv.vitamui.iam.openapiclient.ApplicationsApi;
import fr.gouv.vitamui.iam.security.service.SecurityService;
import fr.gouv.vitamui.referential.common.service.ImportSchemaCommonService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockMultipartFile;

import java.io.IOException;
import java.io.InputStream;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class SchemaServiceTest {

    @Mock
    private AdminExternalClient adminExternalClient;

    @Mock
    private SecurityService securityService;

    @Mock
    private ImportSchemaCommonService importSchemaCommonService;

    @Mock
    private ApplicationsApi applicationsApi;

    private SchemaService schemaService;

    @BeforeEach
    void setUp() {
        schemaService = new SchemaService(
            adminExternalClient,
            securityService,
            importSchemaCommonService,
            new ImportSchemaConverter(),
            applicationsApi
        );
        when(applicationsApi.isApplicationExternalIdentifierEnabled("IMPORT_UNIT_SCHEMA")).thenReturn(false);
        when(securityService.getVitamContext()).thenReturn(new VitamContext(1));
        when(securityService.getHttpContext()).thenReturn(
            new HttpContext(1, "userToken", false, "applicationid", "id", null, null, null)
        );
    }

    @Test
    void importObjectGroupSchema_should_return_created_when_vitam_accepts_the_paths() throws Exception {
        when(importSchemaCommonService.importObjectGroupSchema(any(), anyList())).thenReturn(
            new RequestResponseOK<Void>().setHttpCode(HttpStatus.OK.value())
        );

        final ResponseEntity<Void> response = schemaService.importObjectGroupSchema(validCsvFile());

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.CREATED);
        verify(importSchemaCommonService, never()).importUnitSchema(any(), anyList());
    }

    @Test
    void importObjectGroupSchema_should_throw_a_bad_request_with_the_logbook_code_when_vitam_rejects_the_paths()
        throws Exception {
        when(importSchemaCommonService.importObjectGroupSchema(any(), anyList())).thenReturn(
            new VitamError<Void>("400").setHttpCode(HttpStatus.BAD_REQUEST.value())
        );

        assertThatThrownBy(() -> schemaService.importObjectGroupSchema(validCsvFile())).isInstanceOfSatisfying(
            BadRequestException.class,
            exception ->
                assertThat(exception.getArgs())
                    .singleElement()
                    .asString()
                    .contains(ErrorImportFileMessage.REJECT_BY_VITAM_CHECK_LOGBOOK_OPERATION_APP.name())
        );
    }

    private MockMultipartFile validCsvFile() throws IOException {
        try (
            InputStream inputStream = getClass().getClassLoader().getResourceAsStream("data/import_schema_valid.csv")
        ) {
            return new MockMultipartFile("file", "import_schema_valid.csv", "text/csv", inputStream.readAllBytes());
        }
    }
}
