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

package fr.gouv.vitamui.referential.server.rest;

import fr.gouv.vitamui.referential.server.service.schema.SchemaService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockMultipartFile;

import java.nio.charset.StandardCharsets;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class SchemaObjectGroupControllerTest {

    private static final MockMultipartFile CSV_FILE = new MockMultipartFile(
        "file",
        "import_schema_valid.csv",
        "text/csv",
        "Path;Cardinality;IsObject;ShortName;Description\nMyKeyword;ONE;false;Mot-clé;Description".getBytes(
                StandardCharsets.UTF_8
            )
    );

    @InjectMocks
    private SchemaObjectGroupController schemaObjectGroupController;

    @Mock
    private SchemaService schemaService;

    @Test
    void importObjectGroupSchemas_should_delegate_to_the_service() {
        when(schemaService.importObjectGroupSchema(any())).thenReturn(new ResponseEntity<>(HttpStatus.CREATED));

        final ResponseEntity<Void> response = schemaObjectGroupController.importObjectGroupSchemas(CSV_FILE);

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.CREATED);
        verify(schemaService).importObjectGroupSchema(CSV_FILE);
    }

    @Test
    void getCSVCheckResults_should_check_the_file_and_return_ok() {
        final ResponseEntity<Void> response = schemaObjectGroupController.getCSVCheckResults(CSV_FILE);

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
        verify(schemaService).checkCSV(CSV_FILE);
    }

    @Test
    void importObjectGroupSchemas_should_reject_an_empty_file() {
        final MockMultipartFile emptyFile = new MockMultipartFile("file", "empty.csv", "text/csv", new byte[0]);

        assertThatThrownBy(() -> schemaObjectGroupController.importObjectGroupSchemas(emptyFile)).isInstanceOf(
            IllegalArgumentException.class
        );
        verifyNoInteractions(schemaService);
    }

    @Test
    void importObjectGroupSchemas_should_reject_a_null_file() {
        assertThatThrownBy(() -> schemaObjectGroupController.importObjectGroupSchemas(null)).isInstanceOf(
            IllegalArgumentException.class
        );
        verifyNoInteractions(schemaService);
    }

    @Test
    void getCSVCheckResults_should_reject_an_empty_file() {
        final MockMultipartFile emptyFile = new MockMultipartFile("file", "empty.csv", "text/csv", new byte[0]);

        assertThatThrownBy(() -> schemaObjectGroupController.getCSVCheckResults(emptyFile)).isInstanceOf(
            IllegalArgumentException.class
        );
        verifyNoInteractions(schemaService);
    }
}
