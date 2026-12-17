package fr.gouv.vitamui.commons.vitam.api.util;

import ch.qos.logback.classic.Level;
import ch.qos.logback.classic.spi.ILoggingEvent;
import ch.qos.logback.core.read.ListAppender;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import fr.gouv.vitam.common.model.RequestResponseOK;
import fr.gouv.vitamui.commons.api.exception.BadRequestException;
import fr.gouv.vitamui.commons.api.exception.ForbiddenException;
import fr.gouv.vitamui.commons.api.exception.InternalServerException;
import fr.gouv.vitamui.commons.api.exception.InvalidOperationException;
import fr.gouv.vitamui.commons.api.exception.NotFoundException;
import fr.gouv.vitamui.commons.api.exception.UnexpectedDataException;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.Response.Status;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.test.context.junit.jupiter.SpringExtension;
import org.springframework.web.client.RestClientResponseException;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.spy;

@ExtendWith(SpringExtension.class)
public class VitamRestUtilsTest {

    private static final Logger LOGGER = LoggerFactory.getLogger(VitamRestUtilsTest.class);

    @Test
    void testCheckResponseOk() throws IOException {
        final JsonNode resposeContent = stringToJsonNode("{\"message\": \"an error occured\"}");
        final RequestResponseOK<JsonNode> vitamResponse = new RequestResponseOK<>(resposeContent);
        vitamResponse.setHttpCode(200);
        try {
            VitamRestUtils.checkResponse(vitamResponse);
            VitamRestUtils.checkResponse(vitamResponse, new Integer[] {});
            VitamRestUtils.checkResponse(vitamResponse, 200);
            VitamRestUtils.checkResponse(vitamResponse, 200, 201);
            vitamResponse.setHttpCode(202);
            VitamRestUtils.checkResponse(vitamResponse, 200, 201, 202);
        } catch (final InternalServerException e) {
            LOGGER.error("testCheckResponseOk failed", e);
            Assertions.fail("Response should be accepted");
        }
    }

    @Test
    void testCheckResponseNotAccepted() {
        assertThrows(InternalServerException.class, () -> {
            final JsonNode resposeContent = stringToJsonNode("{\"message\": \"an error occured\"}");
            final RequestResponseOK<JsonNode> vitamResponse = new RequestResponseOK<>(resposeContent);
            vitamResponse.setHttpCode(500);
            VitamRestUtils.checkResponse(vitamResponse);
        });
    }

    @Test
    void testCheckJavaxResponseAccepted() throws IOException {
        final Response vitamResponse = Response.ok().build();

        try {
            VitamRestUtils.checkResponse(vitamResponse);
            VitamRestUtils.checkResponse(vitamResponse, 200, 201);
        } catch (final InternalServerException e) {
            LOGGER.error("testCheckResponseOk failed", e);
            Assertions.fail("Response should be accepted");
        }
    }

    @Test
    void testCheckResponseNotFound() throws IOException {
        final String responseMessage = "An error occured.";
        final Response vitamResponse = Response.status(Status.NOT_FOUND).build();

        final Response mockResponse = spy(vitamResponse);
        doReturn("{\"message\": \"" + responseMessage + "\"}").when(mockResponse).readEntity(String.class);

        try {
            VitamRestUtils.checkResponse(mockResponse);
            VitamRestUtils.checkResponse(mockResponse, 200, 201);
        } catch (final NotFoundException e) {
            LOGGER.debug("checkReponse 404", e);
            assertThat(e.getMessage()).contains(responseMessage);
            return;
        }
        Assertions.fail("checkResponse should throw a NotFoundException");
    }

    protected JsonNode stringToJsonNode(final String str) throws IOException {
        return new ObjectMapper().readTree(str);
    }

    @Test
    void shouldConvertTheVitamErrorsOfTheGeneratedClients() {
        assertThat(VitamRestUtils.toVitamUIException(vitamError(HttpStatus.BAD_REQUEST, "Invalid SIP")))
            .isInstanceOf(BadRequestException.class)
            .hasMessageContaining("status: 400, message: Invalid SIP");
        assertThat(VitamRestUtils.toVitamUIException(vitamError(HttpStatus.UNAUTHORIZED, "No permission")))
            .isInstanceOf(ForbiddenException.class)
            .hasMessageContaining("No permission");
        assertThat(VitamRestUtils.toVitamUIException(vitamError(HttpStatus.FORBIDDEN, "Forbidden"))).isInstanceOf(
            ForbiddenException.class
        );
        assertThat(VitamRestUtils.toVitamUIException(vitamError(HttpStatus.NOT_FOUND, "Ingest not found")))
            .isInstanceOf(NotFoundException.class)
            .hasMessageContaining("Ingest not found");
        assertThat(VitamRestUtils.toVitamUIException(vitamError(HttpStatus.PRECONDITION_FAILED, "Not ready")))
            .isInstanceOf(InvalidOperationException.class)
            .hasMessageContaining("Not ready");
        assertThat(VitamRestUtils.toVitamUIException(vitamError(HttpStatus.SERVICE_UNAVAILABLE, "Unavailable")))
            .isInstanceOf(InternalServerException.class)
            .hasMessageContaining("status: 503, message: Unavailable");
    }

    @Test
    void shouldConvertAVitamErrorWhoseBodyIsNotAVitamError() {
        assertThat(VitamRestUtils.toVitamUIException(error(HttpStatus.NOT_FOUND, "<html>Not Found</html>")))
            .isInstanceOf(NotFoundException.class)
            .hasMessageContaining("status: 404, message: ");
        assertThat(VitamRestUtils.toVitamUIException(error(HttpStatus.BAD_GATEWAY, "{\"code\":\"502\"}")))
            .isInstanceOf(InternalServerException.class)
            .hasMessageContaining("status: 502, message: ");
        assertThat(VitamRestUtils.toVitamUIException(error(HttpStatus.INTERNAL_SERVER_ERROR, "")))
            .isInstanceOf(InternalServerException.class)
            .hasMessageContaining("status: 500, message: ");
    }

    @Test
    void shouldNeverLogTheBodyOfAVitamErrorAsAnError() {
        final ch.qos.logback.classic.Logger logger = (ch.qos.logback.classic.Logger) LoggerFactory.getLogger(
            VitamRestUtils.class
        );
        final ListAppender<ILoggingEvent> appender = new ListAppender<>();
        appender.start();
        logger.addAppender(appender);
        try {
            VitamRestUtils.toVitamUIException(
                error(HttpStatus.SERVICE_UNAVAILABLE, "<ArchiveTransferReply><Comment>Secret</Comment>")
            );
        } finally {
            logger.detachAppender(appender);
        }

        assertThat(appender.list)
            .filteredOn(event -> event.getLevel().isGreaterOrEqual(Level.INFO))
            .singleElement()
            .satisfies(
                event -> assertThat(event.getFormattedMessage()).isEqualTo("Vitam error: status: 503, message: ")
            );
    }

    @Test
    void shouldWriteTheFileStreamedFromVitamWithItsHeaders() throws IOException {
        final MockHttpServletResponse response = new MockHttpServletResponse();

        VitamRestUtils.writeFileResponse(
            VitamFile.of(
                ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_TYPE, "application/xml")
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=ATR.xml")
                    .body(new ByteArrayInputStream("<ATR/>".getBytes(StandardCharsets.UTF_8)))
            ),
            response
        );

        assertThat(response.getContentAsString()).isEqualTo("<ATR/>");
        assertThat(response.getContentType()).isEqualTo("application/xml");
        assertThat(response.getHeader(HttpHeaders.CONTENT_DISPOSITION)).isEqualTo("attachment; filename=ATR.xml");
    }

    @Test
    void shouldKeepTheContentDispositionAlreadySetOnTheResponse() throws IOException {
        final MockHttpServletResponse response = new MockHttpServletResponse();
        response.setHeader(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=report.xml");

        VitamRestUtils.writeFileResponse(
            VitamFile.of(
                ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=ATR.xml")
                    .body(InputStream.nullInputStream())
            ),
            response
        );

        assertThat(response.getHeader(HttpHeaders.CONTENT_DISPOSITION)).isEqualTo("attachment; filename=report.xml");
        assertThat(response.getContentType()).isNull();
    }

    @Test
    void shouldReportAFileWithoutContent() {
        final MockHttpServletResponse response = new MockHttpServletResponse();

        assertThatThrownBy(() -> VitamRestUtils.writeFileResponse((VitamFile) null, response)).isInstanceOf(
            UnexpectedDataException.class
        );
        assertThatThrownBy(
            () -> VitamRestUtils.writeFileResponse(VitamFile.of(ResponseEntity.ok().build()), response)
        ).isInstanceOf(UnexpectedDataException.class);
    }

    @Test
    void shouldReportAFileWhoseCopyFails() {
        final InputStream failing = new InputStream() {
            @Override
            public int read() throws IOException {
                throw new IOException("Connection reset");
            }
        };

        assertThatThrownBy(
            () ->
                VitamRestUtils.writeFileResponse(
                    VitamFile.of(ResponseEntity.ok().body(failing)),
                    new MockHttpServletResponse()
                )
        )
            .isInstanceOf(InternalServerException.class)
            .hasMessageContaining("Connection reset");
    }

    private static RestClientResponseException vitamError(final HttpStatus status, final String message) {
        return error(status, "{\"httpCode\":" + status.value() + ",\"message\":\"" + message + "\"}");
    }

    private static RestClientResponseException error(final HttpStatus status, final String body) {
        return new RestClientResponseException(
            status.getReasonPhrase(),
            status,
            status.getReasonPhrase(),
            HttpHeaders.EMPTY,
            body.getBytes(StandardCharsets.UTF_8),
            StandardCharsets.UTF_8
        );
    }
}
