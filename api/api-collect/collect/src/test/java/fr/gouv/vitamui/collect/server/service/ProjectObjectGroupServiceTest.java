/*
 *
 *  * Copyright French Prime minister Office/SGMAP/DINSIC/Vitam Program (2015-2022)
 *  *
 *  * contact.vitam@culture.gouv.fr
 *  *
 *  * This software is a computer program whose purpose is to implement a digital archiving back-office system managing
 *  * high volumetry securely and efficiently.
 *  *
 *  * This software is governed by the CeCILL 2.1 license under French law and abiding by the rules of distribution of free
 *  * software. You can use, modify and/ or redistribute the software under the terms of the CeCILL 2.1 license as
 *  * circulated by CEA, CNRS and INRIA at the following URL "https://cecill.info".
 *  *
 *  * As a counterpart to the access to the source code and rights to copy, modify and redistribute granted by the license,
 *  * users are provided only with a limited warranty and the software's author, the holder of the economic rights, and the
 *  * successive licensors have only limited liability.
 *  *
 *  * In this respect, the user's attention is drawn to the risks associated with loading, using, modifying and/or
 *  * developing or reproducing the software by the user in light of its specific status of free software, that may mean
 *  * that it is complicated to manipulate, and that also therefore means that it is reserved for developers and
 *  * experienced professionals having in-depth computer knowledge. Users are therefore encouraged to load and test the
 *  * software's suitability as regards their requirements in conditions enabling the security of their systems and/or data
 *  * to be ensured and, more generally, to use and operate it in the same conditions as regards security.
 *  *
 *  * The fact that you are presently reading this means that you have had knowledge of the CeCILL 2.1 license and that you
 *  * accept its terms.
 *
 */

package fr.gouv.vitamui.collect.server.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.exception.VitamClientException;
import fr.gouv.vitam.common.model.RequestResponse;
import fr.gouv.vitamui.commons.vitam.api.collect.CollectService;
import fr.gouv.vitamui.commons.vitam.api.dto.ResultsDto;
import fr.gouv.vitamui.commons.vitam.api.util.VitamFile;
import jakarta.ws.rs.core.Response;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import reactor.core.Disposable;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;

@ExtendWith(MockitoExtension.class)
class ProjectObjectGroupServiceTest {

    ObjectMapper objectMapper = new ObjectMapper();

    @Mock
    CollectService collectService;

    ProjectObjectGroupService projectObjectGroupService;

    @BeforeEach
    public void beforeEach() {
        objectMapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        projectObjectGroupService = new ProjectObjectGroupService(collectService, objectMapper);
    }

    @Test
    void findObjectById() throws VitamClientException, JsonProcessingException {
        String resultStringValue =
            """
            {
              "httpCode": 200,
              "$hits": {
                "total": 1,
                "offset": 0,
                "limit": 0,
                "size": 1
              },
              "$results": [
                {
                  "_id": "aebaaaaaaehjuynkaa3goamemgtl6wiaaaba",
                  "_tenant": 1,
                  "FileInfo": {
                    "Filename": "file1.pem"
                  },
                  "_nbc": 1,
                  "_opi": "aeeaaaaaaghjuynkaa3goamemgtj73yaaaaq",
                  "_qualifiers": [
                    {
                      "qualifier": "BinaryMaster",
                      "_nbc": 1,
                      "versions": [
                        {
                          "_id": "aebqaaaaaghjuynkaa3goamemgtl6wiaaaaq",
                          "DataObjectVersion": "BinaryMaster_1",
                          "FormatIdentification": {
                            "FormatLitteral": "Plain Text File",
                            "MimeType": "text/plain",
                            "FormatId": "x-fmt/111"
                          },
                          "FileInfo": {
                            "Filename": "file1.pem"
                          },
                          "Size": 2313,
                          "Uri": "Content/aebqaaaaaghjuynkaa3goamemgtl6wiaaaaq.pem",
                          "MessageDigest": "5391974484dbd1a3a9c4d3892f4bfc19c4b79fd4b27e8059ce92ca742e7f627b9f6dfa7a9c27484254214615210e796eeb29440da97251388a942a3d581c594e",
                          "Algorithm": "SHA-512",
                          "_opi": "aeeaaaaaaghjuynkaa3goamemgtj73yaaaaq"
                        }
                      ]
                    }
                  ],
                  "_acd": "2022-11-10T13:07:08.784",
                  "_aud": "2022-11-10T13:07:09.039",
                  "_v": 1,
                  "_av": 1
                }
              ],
              "$facetResults": [],
              "$context": {}
            }\
            """;
        RequestResponse<JsonNode> mockResponse = RequestResponse.parseFromResponse(
            Response.ok(resultStringValue).build()
        );
        Mockito.when(collectService.getObjectById(any(), eq("aebaaaaaaehjuynkaa3goamemgtl6wiaaaba"))).thenReturn(
            mockResponse
        );

        ResultsDto resultsDto = projectObjectGroupService.findObjectById("aebaaaaaaehjuynkaa3goamemgtl6wiaaaba", null);

        Assertions.assertEquals(resultsDto.getId(), "aebaaaaaaehjuynkaa3goamemgtl6wiaaaba");
        Assertions.assertEquals(resultsDto.getOpi(), "aeeaaaaaaghjuynkaa3goamemgtj73yaaaaq");
        Assertions.assertEquals(resultsDto.getQualifiers().size(), 1);
        Assertions.assertEquals(resultsDto.getQualifiers().get(0).getQualifier(), "BinaryMaster");
        Assertions.assertEquals(resultsDto.getQualifiers().get(0).getVersions().size(), 1);
        Assertions.assertEquals(
            resultsDto.getQualifiers().get(0).getVersions().get(0).getFileInfoModel().getFilename(),
            "file1.pem"
        );
        Assertions.assertEquals(
            resultsDto.getQualifiers().get(0).getVersions().get(0).getFormatIdentification().getMimeType(),
            "text/plain"
        );
        Assertions.assertEquals(
            resultsDto.getQualifiers().get(0).getVersions().get(0).getDataObjectVersion(),
            "BinaryMaster_1"
        );
    }

    @Test
    void shouldCloseTheBinaryWhenTheDownloadIsCancelledWhileItIsOpened() throws Exception {
        final CloseTrackingStream binary = new CloseTrackingStream();
        final CountDownLatch opening = new CountDownLatch(1);
        final CountDownLatch opened = new CountDownLatch(1);
        final CountDownLatch release = new CountDownLatch(1);
        givenAnObjectGroupWithABinary();
        Mockito.when(collectService.getObjectStreamByUnitId(eq("unitId"), eq("BinaryMaster"), eq(1), any())).thenAnswer(
            invocation -> {
                opening.countDown();
                try {
                    release.await(5, TimeUnit.SECONDS);
                } catch (final InterruptedException e) {}
                opened.countDown();
                return VitamFile.of(ResponseEntity.ok(binary));
            }
        );

        final Disposable download = projectObjectGroupService
            .downloadObjectFromUnit("unitId", "objectId", "BinaryMaster", 1, new VitamContext(1))
            .subscribe();
        Assertions.assertTrue(opening.await(5, TimeUnit.SECONDS));
        download.dispose();
        release.countDown();
        Assertions.assertTrue(opened.await(5, TimeUnit.SECONDS));

        Assertions.assertTrue(binary.closed.await(5, TimeUnit.SECONDS), "The binary must be closed");
    }

    @Test
    void shouldKeepTheBinaryOpenUntilItIsWrittenInTheResponse() throws Exception {
        final CloseTrackingStream binary = new CloseTrackingStream();
        givenAnObjectGroupWithABinary();
        Mockito.when(collectService.getObjectStreamByUnitId(eq("unitId"), eq("BinaryMaster"), eq(1), any())).thenReturn(
            VitamFile.of(ResponseEntity.ok(binary))
        );

        final ResponseEntity<Resource> response = projectObjectGroupService
            .downloadObjectFromUnit("unitId", "objectId", "BinaryMaster", 1, new VitamContext(1))
            .block();

        Assertions.assertNotNull(response);
        Assertions.assertSame(binary, response.getBody().getInputStream());
        Assertions.assertEquals(1, binary.closed.getCount(), "The binary is closed by the writing of the response");
    }

    private void givenAnObjectGroupWithABinary() throws Exception {
        final ResultsDto objectGroup = objectMapper.readValue(
            """
            {"_id":"objectId","_qualifiers":[{"qualifier":"BinaryMaster","versions":[
              {"DataObjectVersion":"BinaryMaster_1","FileInfo":{"Filename":"file1.pem"}}]}]}
            """,
            ResultsDto.class
        );
        projectObjectGroupService = Mockito.spy(projectObjectGroupService);
        Mockito.doReturn(objectGroup).when(projectObjectGroupService).findObjectById(eq("objectId"), any());
    }

    private static final class CloseTrackingStream extends ByteArrayInputStream {

        private final CountDownLatch closed = new CountDownLatch(1);

        private CloseTrackingStream() {
            super(new byte[0]);
        }

        @Override
        public void close() throws IOException {
            closed.countDown();
            super.close();
        }
    }
}
