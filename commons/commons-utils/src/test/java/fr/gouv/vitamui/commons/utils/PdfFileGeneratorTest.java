package fr.gouv.vitamui.commons.utils;

import freemarker.core.InvalidReferenceException;
import freemarker.core.ParseException;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.cos.COSName;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDResources;
import org.apache.pdfbox.pdmodel.font.PDFont;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.pdfbox.text.TextPosition;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class PdfFileGeneratorTest {

    @Test
    void shouldRenderUtf8ValuesListsAndEscapeHtml() throws Exception {
        String template =
            """
            <html><body><h1>${title}</h1>
            [#list values as value]<p>${value}</p>[/#list]
            <p>${optional!"Absent"}</p></body></html>
            """;
        byte[] pdf = render(
            template,
            Map.of("title", "Relevé de valeur probante", "values", List.of("été & archives", "<b>texte</b>"))
        );

        try (PDDocument document = Loader.loadPDF(pdf)) {
            String text = new PDFTextStripper().getText(document);
            assertEquals(1, document.getNumberOfPages());
            assertTrue(text.contains("Relevé de valeur probante"));
            assertTrue(text.contains("été & archives"));
            assertTrue(text.contains("<b>texte</b>"));
            assertTrue(text.contains("Absent"));
            assertEquals("openhtmltopdf.com", document.getDocumentInformation().getProducer());
        }
    }

    @Test
    void shouldEmbedUnicodeFontsForNonLatinText() throws Exception {
        String template =
            """
            <html><body style="font-family: 'DejaVu Sans'">
            <p>${label}</p>
            <p><b>${label}</b></p>
            <pre style="font-family: 'DejaVu Sans Mono'">${label}</pre>
            </body></html>
            """;
        String label = "Αρχείο Архив Łódź";

        try (PDDocument document = Loader.loadPDF(render(template, Map.of("label", label)))) {
            String text = new PDFTextStripper().getText(document);
            assertEquals(3, text.split(label, -1).length - 1);
            assertFalse(text.contains("#"));

            PDResources resources = document.getPage(0).getResources();
            List<String> fontNames = new ArrayList<>();
            for (COSName name : resources.getFontNames()) {
                PDFont font = resources.getFont(name);
                assertTrue(font.isEmbedded(), "Font not embedded: " + font.getName());
                fontNames.add(font.getName());
            }
            assertTrue(fontNames.stream().anyMatch(name -> name.endsWith("+DejaVuSans")));
            assertTrue(fontNames.stream().anyMatch(name -> name.endsWith("+DejaVuSans-Bold")));
            assertTrue(fontNames.stream().anyMatch(name -> name.endsWith("+DejaVuSansMono")));
        }
    }

    @Test
    void shouldNotReplaceCharacterSequencesWithLigatures() throws Exception {
        String template =
            """
            <html><body style="font-family: 'DejaVu Sans'">
            <p>${value}</p>
            <p><b>${value}</b></p>
            <pre style="font-family: 'DejaVu Sans Mono'">${value}</pre>
            </body></html>
            """;
        String value = "aecaaaaaachb7msbaaff6al fichier flux efficace";
        List<String> characters = new ArrayList<>();

        try (PDDocument document = Loader.loadPDF(render(template, Map.of("value", value)))) {
            new PDFTextStripper() {
                @Override
                protected void processTextPosition(TextPosition position) {
                    characters.add(position.getUnicode());
                    super.processTextPosition(position);
                }
            }
                .getText(document);
        }

        assertFalse(characters.isEmpty());
        assertTrue(
            characters
                .stream()
                .noneMatch(
                    character ->
                        character.length() != 1 || (character.charAt(0) >= '\uFB00' && character.charAt(0) <= '\uFB06')
                )
        );
    }

    @Test
    void shouldPaginateWithoutLosingContent() throws Exception {
        String template =
            """
            <html><body>[#list 1..100 as index]
            <p>Vérification ${index}</p>[/#list]</body></html>
            """;
        try (PDDocument document = Loader.loadPDF(render(template, Map.of()))) {
            assertTrue(document.getNumberOfPages() > 1);
            String text = new PDFTextStripper().getText(document);
            for (int index = 1; index <= 100; index++) {
                assertTrue(text.contains("Vérification " + index + "\n"));
            }
        }
    }

    @Test
    void shouldRejectMissingRequiredValue() {
        assertThrows(InvalidReferenceException.class, () -> render("<html><body>${required}</body></html>", Map.of()));
    }

    @Test
    void shouldRejectInvalidTemplate() {
        assertThrows(ParseException.class, () -> render("<html><body>[#list values as value]</body></html>", Map.of()));
    }

    @Test
    void shouldNotResolveExternalResources(@TempDir Path directory) throws Exception {
        Path image = directory.resolve("image.png");
        Files.write(
            image,
            Base64.getDecoder()
                .decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=")
        );
        String template =
            """
            <html><head><link rel="stylesheet" href="https://example.invalid/style.css" /></head>
            <body><p>Rapport autonome</p><img src="%s" /></body></html>
            """.formatted(image.toUri());
        try (PDDocument document = Loader.loadPDF(render(template, Map.of()))) {
            assertTrue(new PDFTextStripper().getText(document).contains("Rapport autonome"));
            assertFalse(document.getPage(0).getResources().getXObjectNames().iterator().hasNext());
        }
    }

    @Test
    void shouldLeaveCallerStreamsOpen() throws Exception {
        boolean[] closed = { false, false };
        var input = new ByteArrayInputStream("<html><body>Rapport</body></html>".getBytes(StandardCharsets.UTF_8)) {
            @Override
            public void close() {
                closed[0] = true;
            }
        };
        var output = new ByteArrayOutputStream() {
            @Override
            public void close() {
                closed[1] = true;
            }
        };

        PdfFileGenerator.createPdf(input, output, Map.of());

        assertFalse(closed[0]);
        assertFalse(closed[1]);
        assertTrue(output.size() > 0);
    }

    private byte[] render(String template, Map<String, Object> data) throws Exception {
        try (
            var input = new ByteArrayInputStream(template.getBytes(StandardCharsets.UTF_8));
            var output = new ByteArrayOutputStream()
        ) {
            PdfFileGenerator.createPdf(input, output, data);
            return output.toByteArray();
        }
    }
}
