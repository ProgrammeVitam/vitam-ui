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
package fr.gouv.vitamui.referential.server.service.probativevalue;

import com.fasterxml.jackson.core.JsonParseException;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonMappingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.common.io.ByteStreams;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.exception.InvalidParseOperationException;
import fr.gouv.vitam.common.exception.VitamClientException;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitam.common.model.RequestResponseOK;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import fr.gouv.vitamui.commons.vitam.api.access.UnitCommonService;
import fr.gouv.vitamui.commons.vitam.api.dto.VitamUISearchResponseDto;
import fr.gouv.vitamui.referential.common.service.VitamBatchReportCommonService;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.cos.COSName;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.font.PDFont;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.pdfbox.text.TextPosition;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.FileSystem;
import java.nio.file.FileSystems;
import java.nio.file.Files;
import java.nio.file.Path;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;

class ProbativeValueServiceTest {

    private AutoCloseable mocks;

    @InjectMocks
    private ProbativeValueService probativeValueService;

    @Mock
    private VitamBatchReportCommonService vitamProbativeValueService;

    @Mock
    private UnitCommonService unitCommonService;

    @TempDir
    public File folder;

    @BeforeEach
    public void setup() {
        mocks = MockitoAnnotations.openMocks(this);
        probativeValueService = new ProbativeValueService(vitamProbativeValueService, unitCommonService);
    }

    @Test
    void shouldPreserveVitamDownloadFailure() throws VitamClientException {
        VitamClientException cause = new VitamClientException("Vitam report unavailable");
        when(vitamProbativeValueService.downloadBatchReport(any(), any())).thenThrow(cause);

        InternalServerException exception = assertThrows(
            InternalServerException.class,
            () ->
                probativeValueService.exportReport(
                    new VitamContext(0),
                    "Test",
                    folder.getAbsolutePath(),
                    new ByteArrayOutputStream()
                )
        );

        assertSame(cause, exception.getCause());
    }

    @Test
    void shouldPreserveReportReadFailure() throws VitamClientException {
        IOException cause = new IOException("Report stream interrupted");
        InputStream reportStream = new InputStream() {
            @Override
            public int read() throws IOException {
                throw cause;
            }
        };
        when(vitamProbativeValueService.downloadBatchReport(any(), any())).thenReturn(reportStream);

        InternalServerException exception = assertThrows(
            InternalServerException.class,
            () ->
                probativeValueService.exportReport(
                    new VitamContext(0),
                    "Test",
                    folder.getAbsolutePath(),
                    new ByteArrayOutputStream()
                )
        );

        assertSame(cause, exception.getCause());
    }

    @Test
    void shoudl_generate_report_on_probativereport()
        throws JsonParseException, JsonMappingException, VitamClientException, IOException, InvalidParseOperationException {
        File workspace = newFolder(this.folder, "junit");
        when(vitamProbativeValueService.downloadBatchReport(any(), any())).thenReturn(
            buildVitamProbativeReport("data/provative_report_WARNING.json")
        );
        when(unitCommonService.getByIdIn(any(), any())).thenReturn(
            buildVitamUISearchResponseDto("data/vitam_units_response.json")
        );
        when(unitCommonService.findObjectMetadataById(any(), any())).thenReturn(
            buildGotMetadataResponse("data/vitam_got_metadatas_response.json")
        );
        VitamContext vitamContext = new VitamContext(0);
        String operationId = "Test";

        File zip = new File(workspace.getAbsolutePath(), operationId + ".zip");
        FileOutputStream zipOutputStream = new FileOutputStream(zip);
        probativeValueService.exportReport(vitamContext, operationId, workspace.getAbsolutePath(), zipOutputStream);
        zipOutputStream.close();

        assertTrue(zip.exists());
        FileSystem zipFs = FileSystems.newFileSystem(zip.toPath(), (ClassLoader) null);
        Path zipJsonFile = zipFs.getPath(operationId + ".json");
        assertTrue(Files.exists(zipJsonFile));
        Path zipPdfFile = zipFs.getPath(operationId + ".pdf");
        assertTrue(Files.exists(zipPdfFile));

        File json = new File(workspace.getAbsolutePath(), operationId + ".json");
        assertTrue(json.exists());
        File pdf = new File(workspace.getAbsolutePath(), operationId + ".pdf");
        assertTrue(pdf.exists());
        assertPdfContent(
            pdf,
            "WARNING",
            "Pereire.txt",
            "Αρχείο Архив Łódź",
            "Détail du rapport numéro 1",
            "Source comparable"
        );
    }

    @Test
    void shoudl_generate_report_on_probativereport_multiple_entries()
        throws JsonParseException, JsonMappingException, VitamClientException, IOException, InvalidParseOperationException {
        File workspace = newFolder(this.folder, "junit");
        when(vitamProbativeValueService.downloadBatchReport(any(), any())).thenReturn(
            buildVitamProbativeReport("data/provative_report_WARNING_multiple_entries.json")
        );
        when(unitCommonService.getByIdIn(any(), any())).thenReturn(
            buildVitamUISearchResponseDto("data/vitam_units_response_multiple_entries.json")
        );
        when(unitCommonService.findObjectMetadataById(eq("aeaqaaaaaahc23qyabnlmalrcf6o2pyaaaaq"), any())).thenReturn(
            buildGotMetadataResponse("data/vitam_got_metadatas_response_multiple_entries_1.json")
        );
        when(unitCommonService.findObjectMetadataById(eq("aeaqaaaaaahc23qyabnlmalrcf6o2tyaaaba"), any())).thenReturn(
            buildGotMetadataResponse("data/vitam_got_metadatas_response_multiple_entries_2.json")
        );
        when(unitCommonService.findObjectMetadataById(eq("aeaqaaaaaahmnykxabnagalrcg7u3kiaaaba"), any())).thenReturn(
            buildGotMetadataResponse("data/vitam_got_metadatas_response_multiple_entries_3.json")
        );
        when(unitCommonService.findObjectMetadataById(eq("aeaqaaaaaahmnykxabnagalrcg7u3laaaaba"), any())).thenReturn(
            buildGotMetadataResponse("data/vitam_got_metadatas_response_multiple_entries_4.json")
        );
        VitamContext vitamContext = new VitamContext(0);
        String operationId = "Test_LONG";

        File zip = new File(workspace.getAbsolutePath(), operationId + ".zip");
        FileOutputStream zipOutputStream = new FileOutputStream(zip);
        probativeValueService.exportReport(vitamContext, operationId, workspace.getAbsolutePath(), zipOutputStream);
        zipOutputStream.close();

        assertTrue(zip.exists());
        FileSystem zipFs = FileSystems.newFileSystem(zip.toPath(), (ClassLoader) null);
        Path zipJsonFile = zipFs.getPath(operationId + ".json");
        assertTrue(Files.exists(zipJsonFile));
        Path zipPdfFile = zipFs.getPath(operationId + ".pdf");
        assertTrue(Files.exists(zipPdfFile));

        File json = new File(workspace.getAbsolutePath(), operationId + ".json");
        assertTrue(json.exists());
        File pdf = new File(workspace.getAbsolutePath(), operationId + ".pdf");
        assertTrue(pdf.exists());
        assertPdfContent(pdf, "WARNING", "Détail du rapport numéro 4", "Source comparable");
    }

    @Test
    void shoudl_generate_report_on_probativereport_ko()
        throws JsonParseException, JsonMappingException, VitamClientException, IOException, InvalidParseOperationException {
        File workspace = newFolder(this.folder, "junit");
        when(vitamProbativeValueService.downloadBatchReport(any(), any())).thenReturn(
            buildVitamProbativeReport("data/provative_report_KO.json")
        );
        when(unitCommonService.getByIdIn(any(), any())).thenReturn(
            buildVitamUISearchResponseDto("data/vitam_units_response_ko.json")
        );
        when(unitCommonService.findObjectMetadataById(any(), any())).thenReturn(
            buildGotMetadataResponse("data/vitam_got_metadatas_response_ko.json")
        );
        VitamContext vitamContext = new VitamContext(0);
        String operationId = "Test_KO";

        File zip = new File(workspace.getAbsolutePath(), operationId + ".zip");
        FileOutputStream zipOutputStream = new FileOutputStream(zip);
        probativeValueService.exportReport(vitamContext, operationId, workspace.getAbsolutePath(), zipOutputStream);
        zipOutputStream.close();

        assertTrue(zip.exists());
        FileSystem zipFs = FileSystems.newFileSystem(zip.toPath(), (ClassLoader) null);
        Path zipJsonFile = zipFs.getPath(operationId + ".json");
        assertTrue(Files.exists(zipJsonFile));
        Path zipPdfFile = zipFs.getPath(operationId + ".pdf");
        assertTrue(Files.exists(zipPdfFile));

        File json = new File(workspace.getAbsolutePath(), operationId + ".json");
        assertTrue(json.exists());
        File pdf = new File(workspace.getAbsolutePath(), operationId + ".pdf");
        assertTrue(pdf.exists());
        assertPdfContent(pdf, "KO", "Détail du rapport numéro 1");
    }

    /** Checks the rendered report content and catches text overflowing the printable page width. */
    private void assertPdfContent(File pdf, String... expectedValues) throws IOException {
        try (PDDocument document = Loader.loadPDF(pdf)) {
            assertTrue(document.getNumberOfPages() > 0);
            assertEquals("openhtmltopdf.com", document.getDocumentInformation().getProducer());
            PDFTextStripper stripper = new PDFTextStripper() {
                @Override
                protected void processTextPosition(TextPosition position) {
                    float rightMargin = document.getPage(getCurrentPageNo() - 1).getMediaBox().getWidth() - 30;
                    assertTrue(position.getXDirAdj() >= 30, "Text crosses the left page margin");
                    assertTrue(
                        position.getXDirAdj() + position.getWidthDirAdj() <= rightMargin,
                        "Text crosses the right page margin"
                    );
                    super.processTextPosition(position);
                }
            };
            String text = stripper.getText(document);
            assertTrue(text.contains("Relevé de valeur probante"));
            assertTrue(text.contains("Résumé de l'opération"));
            assertTrue(text.contains("Requête effectuée"));
            for (String expected : expectedValues) {
                assertTrue(text.contains(expected), "Missing PDF content: " + expected);
            }
            for (PDPage page : document.getPages()) {
                for (COSName fontName : page.getResources().getFontNames()) {
                    PDFont font = page.getResources().getFont(fontName);
                    assertTrue(font.isEmbedded(), "Font not embedded: " + font.getName());
                }
            }
            int pageCount = document.getNumberOfPages();
            for (int pageNumber = 1; pageNumber <= pageCount; pageNumber++) {
                stripper.setStartPage(pageNumber);
                stripper.setEndPage(pageNumber);
                String pageText = stripper.getText(document);
                assertTrue(pageText.contains("Relevé de valeur probante"), "Missing header on page " + pageNumber);
                assertTrue(
                    pageText.contains(pageNumber + "/" + pageCount),
                    "Missing page number " + pageNumber + "/" + pageCount
                );
            }
        }
    }

    private InputStream buildVitamProbativeReport(String filename)
        throws JsonParseException, JsonMappingException, IOException {
        ObjectMapper objectMapper = new ObjectMapper();
        objectMapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        InputStream inputStream = ProbativeValueServiceTest.class.getClassLoader().getResourceAsStream(filename);
        return inputStream;
    }

    private VitamUISearchResponseDto buildVitamUISearchResponseDto(String filename)
        throws JsonParseException, JsonMappingException, IOException {
        ObjectMapper objectMapper = new ObjectMapper();
        objectMapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        InputStream inputStream = ProbativeValueServiceTest.class.getClassLoader().getResourceAsStream(filename);
        return objectMapper.readValue(ByteStreams.toByteArray(inputStream), VitamUISearchResponseDto.class);
    }

    private RequestResponse<JsonNode> buildGotMetadataResponse(String filename)
        throws JsonParseException, JsonMappingException, IOException, InvalidParseOperationException {
        ObjectMapper objectMapper = new ObjectMapper();
        objectMapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        InputStream inputStream = ProbativeValueServiceTest.class.getClassLoader().getResourceAsStream(filename);
        return RequestResponseOK.getFromJsonNode(
            objectMapper.readValue(ByteStreams.toByteArray(inputStream), JsonNode.class)
        );
    }

    private static File newFolder(File root, String... subDirs) throws IOException {
        String subFolder = String.join("/", subDirs);
        File result = new File(root, subFolder);
        if (!result.mkdirs()) {
            throw new IOException("Couldn't create folders " + root);
        }
        return result;
    }

    @AfterEach
    void tearDown() throws Exception {
        mocks.close();
    }
}
