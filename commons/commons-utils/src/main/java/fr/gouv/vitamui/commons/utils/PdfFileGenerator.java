/**
 * Copyright French Prime minister Office/SGMAP/DINSIC/Vitam Program (2019-2020)
 * and the signatories of the "VITAM - Accord du Contributeur" agreement.
 *
 * contact@programmevitam.fr
 *
 * This software is a computer program whose purpose is to implement
 * a digital archiving front-office system for the secure and efficient high
 * volumetry VITAM solution.
 *
 * This software is governed by the CeCILL-C license under French law and
 * abiding by the rules of distribution of free software. You can use,
 * modify and/or redistribute the software under the terms of the CeCILL-C
 * license as circulated by CEA, CNRS and INRIA at the following URL
 * "http://www.cecill.info".
 *
 * As a counterpart to the access to the source code and rights to copy,
 * modify and redistribute granted by the license, users are provided only
 * with a limited warranty and the software's author, the holder of the
 * economic rights, and the successive licensors have only limited
 * liability.
 *
 * In this respect, the user's attention is drawn to the risks associated
 * with loading, using, modifying and/or developing or reproducing the
 * software by the user in light of its specific status of free software,
 * that may mean that it is complicated to manipulate, and that also
 * therefore means that it is reserved for developers and experienced
 * professionals having in-depth computer knowledge. Users are therefore
 * encouraged to load and test the software's suitability as regards their
 * requirements in conditions enabling the security of their systems and/or
 * data to be ensured and, more generally, to use and operate it in the
 * same conditions as regards security.
 *
 * The fact that you are presently reading this means that you have had
 * knowledge of the CeCILL-C license and that you accept its terms.
 */
package fr.gouv.vitamui.commons.utils;

import com.openhtmltopdf.extend.FSSupplier;
import com.openhtmltopdf.outputdevice.helper.BaseRendererBuilder.FSFontUseCase;
import com.openhtmltopdf.outputdevice.helper.BaseRendererBuilder.FontStyle;
import com.openhtmltopdf.pdfboxout.PdfRendererBuilder;
import freemarker.core.HTMLOutputFormat;
import freemarker.template.Configuration;
import freemarker.template.Template;
import freemarker.template.TemplateExceptionHandler;
import org.apache.commons.io.input.CloseShieldInputStream;

import java.io.FileNotFoundException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.io.StringWriter;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;
import java.util.EnumSet;
import java.util.Map;

/** Converts UTF-8 FreeMarker HTML templates to self-contained PDF documents. */
public class PdfFileGenerator {

    /** Proportional Unicode font family embedded in generated PDFs. */
    public static final String SANS_FONT_FAMILY = "DejaVu Sans";

    /** Monospaced Unicode font family embedded in generated PDFs. */
    public static final String MONO_FONT_FAMILY = "DejaVu Sans Mono";

    private static final String FONTS_DIRECTORY = "fonts/";

    private static final Configuration FREEMARKER_CONFIGURATION = createFreemarkerConfiguration();

    /** Prevents instantiation of this stateless utility. */
    private PdfFileGenerator() {}

    /**
     * Renders a UTF-8 HTML/FreeMarker template to PDF using square-bracket directives.
     * Template values are HTML-escaped. External resources, including images and stylesheets,
     * are not resolved, so templates must contain their own styles.
     * The bundled {@value #SANS_FONT_FAMILY} and {@value #MONO_FONT_FAMILY} fonts are embedded so that
     * non-Latin text is preserved; {@value #SANS_FONT_FAMILY} is also the last-resort fallback for
     * characters missing from the fonts selected by the template.
     *
     * @param htmlTemplateInputStream the template to render; the caller is responsible for closing the stream
     * @param pdfOutputStream the generated PDF; the caller is responsible for closing the stream
     * @param dataMap the data to add to the template
     * @throws Exception if template processing or PDF generation fails
     */
    public static void createPdf(
        final InputStream htmlTemplateInputStream,
        final OutputStream pdfOutputStream,
        final Map<String, Object> dataMap
    ) throws Exception {
        final Template template = new Template(
            "template.ftlh",
            new InputStreamReader(CloseShieldInputStream.wrap(htmlTemplateInputStream), StandardCharsets.UTF_8),
            FREEMARKER_CONFIGURATION
        );

        final StringWriter htmlWriter = new StringWriter();
        template.process(dataMap, htmlWriter);

        final PdfRendererBuilder builder = new PdfRendererBuilder();
        registerFonts(builder);
        builder
            .useUriResolver((baseUri, uri) -> null)
            .withHtmlContent(htmlWriter.toString(), null)
            .toStream(pdfOutputStream)
            .run();
    }

    /**
     * Registers the bundled Unicode fonts, embedding only the glyphs used by the document.
     * Document and fallback registrations are kept separate: combining both use cases in a single
     * registration makes openhtmltopdf ignore the font for regular text.
     */
    private static void registerFonts(final PdfRendererBuilder builder) {
        registerFont(builder, "DejaVuSans.ttf", SANS_FONT_FAMILY, 400);
        registerFont(builder, "DejaVuSans-Bold.ttf", SANS_FONT_FAMILY, 700);
        registerFont(builder, "DejaVuSansMono.ttf", MONO_FONT_FAMILY, 400);
        builder.useFont(
            fontSupplier("DejaVuSans.ttf"),
            SANS_FONT_FAMILY,
            400,
            FontStyle.NORMAL,
            true,
            EnumSet.of(FSFontUseCase.FALLBACK_FINAL)
        );
    }

    /** Makes a bundled font available to templates through its CSS family name. */
    private static void registerFont(
        final PdfRendererBuilder builder,
        final String fileName,
        final String family,
        final int weight
    ) {
        builder.useFont(fontSupplier(fileName), family, weight, FontStyle.NORMAL, true);
    }

    /** Opens a bundled font each time the renderer needs it. */
    private static FSSupplier<InputStream> fontSupplier(final String fileName) {
        return () -> {
            final InputStream font = PdfFileGenerator.class.getResourceAsStream(FONTS_DIRECTORY + fileName);
            if (font == null) {
                throw new UncheckedIOException(new FileNotFoundException("Missing bundled font " + fileName));
            }
            return font;
        };
    }

    /** Creates the shared configuration with HTML escaping and explicit template error propagation. */
    private static Configuration createFreemarkerConfiguration() {
        final Configuration configuration = new Configuration(Configuration.VERSION_2_3_35);
        configuration.setDefaultEncoding(StandardCharsets.UTF_8.name());
        configuration.setOutputFormat(HTMLOutputFormat.INSTANCE);
        configuration.setTagSyntax(Configuration.SQUARE_BRACKET_TAG_SYNTAX);
        configuration.setAutoEscapingPolicy(Configuration.ENABLE_IF_DEFAULT_AUTO_ESCAPING_POLICY);
        configuration.setTemplateExceptionHandler(TemplateExceptionHandler.RETHROW_HANDLER);
        configuration.setLogTemplateExceptions(false);
        return configuration;
    }
}
