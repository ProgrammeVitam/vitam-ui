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

package fr.gouv.vitamui.iam.server.rest;

import com.fasterxml.jackson.databind.JsonNode;
import fr.gouv.vitam.common.client.VitamContext;
import fr.gouv.vitam.common.exception.InvalidParseOperationException;
import fr.gouv.vitam.common.exception.VitamClientException;
import fr.gouv.vitamui.common.security.SanityChecker;
import fr.gouv.vitamui.commons.api.CommonConstants;
import fr.gouv.vitamui.commons.api.ParameterChecker;
import fr.gouv.vitamui.commons.api.domain.ServicesData;
import fr.gouv.vitamui.commons.api.domain.TenantDto;
import fr.gouv.vitamui.commons.api.download.DownloadClaims;
import fr.gouv.vitamui.commons.api.download.SignedDownloadTokenService;
import fr.gouv.vitamui.commons.api.exception.BadRequestException;
import fr.gouv.vitamui.commons.api.exception.ForbiddenException;
import fr.gouv.vitamui.commons.api.exception.PreconditionFailedException;
import fr.gouv.vitamui.commons.rest.util.RestUtils;
import fr.gouv.vitamui.commons.vitam.api.access.LogbookService;
import fr.gouv.vitamui.commons.vitam.api.dto.LogbookLifeCycleResponseDto;
import fr.gouv.vitamui.commons.vitam.api.dto.LogbookOperationsCommonResponseDto;
import fr.gouv.vitamui.commons.vitam.api.util.VitamFile;
import fr.gouv.vitamui.commons.vitam.api.util.VitamRestUtils;
import fr.gouv.vitamui.iam.security.service.SecurityService;
import fr.gouv.vitamui.iam.server.tenant.service.TenantService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.core.Response;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.access.annotation.Secured;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.util.UriComponentsBuilder;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import java.util.Objects;
import java.util.Set;

/**
 * UI logbook controller.
 */
@RequestMapping(CommonConstants.API_VERSION_1)
@RestController
@ResponseBody
@Tag(name = "Logbooks", description = "Logbooks Management")
public class LogbookController {

    private static final Logger LOGGER = LoggerFactory.getLogger(LogbookController.class);

    protected final SecurityService securityService;

    private final LogbookService logbookService;

    private final TenantService tenantService;

    private final SignedDownloadTokenService signedDownloadTokenService;

    private static final String MANDATORY_IDENTIFIER = "The Identifier is a mandatory parameter: ";
    private static final String DOWNLOAD_TYPE_DIP = "dip";
    private static final String DOWNLOAD_TYPE_TRANSFER_SIP = "transfersip";
    private static final String DOWNLOAD_TYPE_BATCH_REPORT = "batchreport";
    private static final String DOWNLOAD_TYPE_OBJECT = "object";
    private static final String DOWNLOAD_TYPE_REPORT = "report";
    private static final String LOGBOOK_REPORT_RESOURCE = "logbook-report";
    private static final String LOGBOOK_ATR_RESOURCE = "logbook-atr";
    private static final String LOGBOOK_MANIFEST_RESOURCE = "logbook-manifest";
    private static final String SIGNED_DOWNLOAD_REPORT_PATH =
        CommonConstants.LOGBOOK_OPERATIONS_PATH + "/{id}/signed-download/{downloadType}";
    private static final String SIGNED_DOWNLOAD_ATR_PATH =
        CommonConstants.LOGBOOK_OPERATIONS_PATH + "/{id}/signed-download/atr";
    private static final String SIGNED_DOWNLOAD_MANIFEST_PATH =
        CommonConstants.LOGBOOK_OPERATIONS_PATH + "/{id}/signed-download/manifest";
    private static final Set<String> ALLOWED_DOWNLOAD_TYPES = Set.of(
        DOWNLOAD_TYPE_DIP,
        DOWNLOAD_TYPE_TRANSFER_SIP,
        DOWNLOAD_TYPE_BATCH_REPORT,
        DOWNLOAD_TYPE_OBJECT,
        DOWNLOAD_TYPE_REPORT
    );
    private static final String TOKEN_QUERY_PARAM = "token";
    private static final String NO_REFERRER_POLICY_VALUE = "no-referrer";

    public LogbookController(
        final LogbookService logbookService,
        final SecurityService securityService,
        final TenantService tenantService,
        final SignedDownloadTokenService signedDownloadTokenService
    ) {
        this.logbookService = logbookService;
        this.securityService = securityService;
        this.tenantService = tenantService;
        this.signedDownloadTokenService = signedDownloadTokenService;
    }

    @Operation(operationId = "logbooks_findOperations", summary = "Get log book operation by json select")
    @Secured({ ServicesData.ROLE_LOGBOOKS })
    @PostMapping(value = CommonConstants.LOGBOOK_OPERATIONS_PATH)
    public LogbookOperationsCommonResponseDto findOperations(
        @RequestHeader(CommonConstants.X_TENANT_ID_HEADER) final Integer tenantId,
        @RequestBody final JsonNode select,
        @RequestParam(required = false) final Integer vitamTenantIdentifier
    ) throws VitamClientException, InvalidParseOperationException, PreconditionFailedException {
        SanityChecker.sanitizeJson(select);
        SanityChecker.sanitizeCriteria(select);
        final VitamContext vitamContext;
        if (Objects.nonNull(vitamTenantIdentifier)) {
            // Checked before the tenant lookup, so that the existence of a tenant is not revealed.
            if (!isTenantAllowed(tenantId, vitamTenantIdentifier)) {
                throw new ForbiddenException(
                    "Tenant '%d' is not available for the current user".formatted(vitamTenantIdentifier)
                );
            }
            TenantDto requestedTenant = tenantService.findByIdentifier(vitamTenantIdentifier);
            if (Objects.isNull(requestedTenant)) {
                throw new BadRequestException(
                    "Tenant not found with identifier : '%d'".formatted(vitamTenantIdentifier)
                );
            }
            vitamContext = securityService.buildVitamContext(vitamTenantIdentifier);
        } else {
            vitamContext = securityService.buildVitamContext(tenantId);
        }
        return VitamRestUtils.responseMapping(
            logbookService.selectOperations(select, vitamContext).toJsonNode(),
            LogbookOperationsCommonResponseDto.class
        );
    }

    @Operation(operationId = "logbooks_findOperationByUnitId", summary = "Get operation by id")
    @GetMapping(CommonConstants.LOGBOOK_OPERATION_BY_ID_PATH)
    @Secured({ ServicesData.ROLE_LOGBOOKS })
    @ResponseStatus(HttpStatus.OK)
    public LogbookOperationsCommonResponseDto findOperationByUnitId(
        @RequestHeader(CommonConstants.X_TENANT_ID_HEADER) final Integer tenantId,
        @RequestHeader(CommonConstants.X_ACCESS_CONTRACT_ID_HEADER) final String accessContractId,
        @PathVariable final String id
    ) throws VitamClientException, InvalidParseOperationException, PreconditionFailedException {
        ParameterChecker.checkParameter(MANDATORY_IDENTIFIER, id);
        SanityChecker.checkSecureParameter(id, accessContractId);
        LOGGER.debug("Get log book operation by id : {} ", id);
        final VitamContext vitamContext = securityService.buildVitamContext(tenantId, accessContractId);
        return VitamRestUtils.responseMapping(
            logbookService.selectOperationbyId(id, vitamContext).toJsonNode(),
            LogbookOperationsCommonResponseDto.class
        );
    }

    @Operation(operationId = "logbooks_findUnitLifeCyclesByUnitId", summary = "Get unit lifecycle by id")
    @Secured(ServicesData.ROLE_LOGBOOKS)
    @GetMapping(value = CommonConstants.LOGBOOK_UNIT_LYFECYCLES_PATH)
    public LogbookLifeCycleResponseDto findUnitLifeCyclesByUnitId(
        @RequestHeader(CommonConstants.X_TENANT_ID_HEADER) final Integer tenantId,
        @RequestHeader(CommonConstants.X_ACCESS_CONTRACT_ID_HEADER) final String accessContractId,
        @PathVariable final String id
    ) throws VitamClientException, InvalidParseOperationException, PreconditionFailedException {
        ParameterChecker.checkParameter(MANDATORY_IDENTIFIER, id);
        SanityChecker.checkSecureParameter(id, accessContractId);
        LOGGER.debug("Get unit lifecycle by id : {} ", id);
        final VitamContext vitamContext = securityService.buildVitamContext(tenantId, accessContractId);
        return VitamRestUtils.responseMapping(
            logbookService.findUnitLifeCyclesByUnitId(id, vitamContext).toJsonNode(),
            LogbookLifeCycleResponseDto.class
        );
    }

    @Operation(operationId = "logbooks_findObjectGroupLifeCyclesByUnitId", summary = "Get object lifecycle by id")
    @Secured(ServicesData.ROLE_LOGBOOKS)
    @GetMapping(value = CommonConstants.LOGBOOK_OBJECT_LYFECYCLES_PATH)
    public LogbookLifeCycleResponseDto findObjectGroupLifeCyclesByUnitId(
        @RequestHeader(required = true, value = CommonConstants.X_TENANT_ID_HEADER) final Integer tenantId,
        @RequestHeader(
            required = true,
            value = CommonConstants.X_ACCESS_CONTRACT_ID_HEADER
        ) final String accessContractId,
        @PathVariable final String id
    ) throws VitamClientException, InvalidParseOperationException, PreconditionFailedException {
        ParameterChecker.checkParameter(MANDATORY_IDENTIFIER, id);
        SanityChecker.checkSecureParameter(id, accessContractId);
        LOGGER.debug("Get object lifecycle by id : {} ", id);
        final VitamContext vitamContext = securityService.buildVitamContext(tenantId, accessContractId);
        return VitamRestUtils.responseMapping(
            logbookService.findObjectGroupLifeCyclesByUnitId(id, vitamContext).toJsonNode(),
            LogbookLifeCycleResponseDto.class
        );
    }

    @Operation(operationId = "logbooks_downloadManifest", summary = "Download the manifest for a given operation")
    @Secured(ServicesData.ROLE_LOGBOOKS)
    @GetMapping(value = CommonConstants.LOGBOOK_DOWNLOAD_MANIFEST_PATH)
    @ResponseStatus(HttpStatus.OK)
    public void downloadManifest(
        @RequestHeader(CommonConstants.X_TENANT_ID_HEADER) final Integer tenantIdentifier,
        @PathVariable final String id,
        final HttpServletResponse response
    ) throws IOException, InvalidParseOperationException, PreconditionFailedException {
        ParameterChecker.checkParameter(MANDATORY_IDENTIFIER, id);
        SanityChecker.checkSecureParameter(id);
        LOGGER.debug("Download the manifest for the following Vitam operation : {}", id);
        final VitamContext vitamContext = securityService.buildVitamContext(tenantIdentifier);
        try (final Response vitamResponse = logbookService.downloadManifest(id, vitamContext)) {
            VitamRestUtils.writeFileResponse(vitamResponse, response);
        }
    }

    @Operation(operationId = "logbooks_downloadAtr", summary = "Download the ATR file for a given operation")
    @Secured(ServicesData.ROLE_LOGBOOKS)
    @GetMapping(value = CommonConstants.LOGBOOK_DOWNLOAD_ATR_PATH)
    @ResponseStatus(HttpStatus.OK)
    public void downloadAtr(
        @RequestHeader(CommonConstants.X_TENANT_ID_HEADER) final Integer tenantIdentifier,
        @PathVariable final String id,
        final HttpServletResponse response
    ) throws IOException, InvalidParseOperationException, PreconditionFailedException {
        ParameterChecker.checkParameter(MANDATORY_IDENTIFIER, id);
        SanityChecker.checkSecureParameter(id);
        LOGGER.debug("Download the ATR file for the following Vitam operation : {}", id);
        final VitamContext vitamContext = securityService.buildVitamContext(tenantIdentifier);
        try (final Response vitamResponse = logbookService.downloadAtr(id, vitamContext)) {
            VitamRestUtils.writeFileResponse(vitamResponse, response);
        }
    }

    @Operation(operationId = "logbooks_downloadReport", summary = "Download the report file for a given operation")
    @GetMapping(
        value = CommonConstants.LOGBOOK_DOWNLOAD_REPORT_PATH,
        produces = MediaType.APPLICATION_OCTET_STREAM_VALUE
    )
    @Secured(ServicesData.ROLE_LOGBOOKS)
    @ResponseStatus(HttpStatus.OK)
    public void downloadReport(
        @RequestHeader(CommonConstants.X_TENANT_ID_HEADER) final Integer tenantId,
        @RequestHeader(CommonConstants.X_ACCESS_CONTRACT_ID_HEADER) final String accessContractId,
        @PathVariable final String id,
        @PathVariable final String downloadType,
        final HttpServletResponse response
    ) throws VitamClientException, IOException, PreconditionFailedException {
        ParameterChecker.checkParameter(
            "The identifier, the accessContract, and downloadType are mandatory parameters: ",
            id,
            accessContractId,
            downloadType
        );
        SanityChecker.checkSecureParameter(id, downloadType, accessContractId);
        checkDownloadType(downloadType);
        LOGGER.debug("Download the report file for the Vitam operation : {} with download type : {}", id, downloadType);
        LOGGER.debug("Access Contract {} ", accessContractId);
        final VitamContext vitamContext = securityService.buildVitamContext(tenantId, accessContractId);
        try (VitamFile vitamResponse = logbookService.downloadReport(id, downloadType, vitamContext)) {
            String fileName = getDownloadReportFileName(id, downloadType);
            response.setHeader(RestUtils.CONTENT_DISPOSITION, buildAttachmentContentDisposition(fileName));
            VitamRestUtils.writeFileResponse(vitamResponse, response);
        }
    }

    @Operation(operationId = "logbooks_prepareSignedDownloadReport", summary = "Prepare a signed report download URL")
    @PostMapping(
        value = CommonConstants.LOGBOOK_DOWNLOAD_REPORT_PATH + "/signed-url",
        produces = MediaType.TEXT_PLAIN_VALUE
    )
    @Secured(ServicesData.ROLE_LOGBOOKS)
    @ResponseStatus(HttpStatus.OK)
    public String prepareSignedDownloadReport(
        @RequestHeader(CommonConstants.X_TENANT_ID_HEADER) final Integer tenantId,
        @RequestHeader(CommonConstants.X_ACCESS_CONTRACT_ID_HEADER) final String accessContractId,
        @PathVariable final String id,
        @PathVariable final String downloadType
    ) throws PreconditionFailedException {
        ParameterChecker.checkParameter(
            "The identifier, the accessContract, and downloadType are mandatory parameters: ",
            id,
            accessContractId,
            downloadType
        );
        SanityChecker.checkSecureParameter(id, downloadType, accessContractId);
        checkDownloadType(downloadType);

        DownloadClaims claims = buildDownloadClaims(tenantId, LOGBOOK_REPORT_RESOURCE);
        claims.setAccessContractId(accessContractId);
        claims.setParameters(Map.of("id", id, "downloadType", downloadType));

        SignedDownloadTokenService.SignedDownloadToken signedToken = signedDownloadTokenService.generate(claims);
        String url = UriComponentsBuilder.fromPath(SIGNED_DOWNLOAD_REPORT_PATH)
            .queryParam(TOKEN_QUERY_PARAM, signedToken.value())
            .buildAndExpand(id, downloadType)
            .toUriString();

        return url;
    }

    @Operation(operationId = "logbooks_prepareSignedDownloadAtr", summary = "Prepare a signed ATR download URL")
    @PostMapping(
        value = CommonConstants.LOGBOOK_DOWNLOAD_ATR_PATH + "/signed-url",
        produces = MediaType.TEXT_PLAIN_VALUE
    )
    @Secured(ServicesData.ROLE_LOGBOOKS)
    @ResponseStatus(HttpStatus.OK)
    public String prepareSignedDownloadAtr(
        @RequestHeader(CommonConstants.X_TENANT_ID_HEADER) final Integer tenantId,
        @PathVariable final String id
    ) throws PreconditionFailedException {
        ParameterChecker.checkParameter(MANDATORY_IDENTIFIER, id);
        SanityChecker.checkSecureParameter(id);

        DownloadClaims claims = buildDownloadClaims(tenantId, LOGBOOK_ATR_RESOURCE);
        claims.setParameters(Map.of("id", id));

        SignedDownloadTokenService.SignedDownloadToken signedToken = signedDownloadTokenService.generate(claims);
        String url = UriComponentsBuilder.fromPath(SIGNED_DOWNLOAD_ATR_PATH)
            .queryParam(TOKEN_QUERY_PARAM, signedToken.value())
            .buildAndExpand(id)
            .toUriString();

        return url;
    }

    @Operation(
        operationId = "logbooks_prepareSignedDownloadManifest",
        summary = "Prepare a signed manifest download URL"
    )
    @PostMapping(
        value = CommonConstants.LOGBOOK_DOWNLOAD_MANIFEST_PATH + "/signed-url",
        produces = MediaType.TEXT_PLAIN_VALUE
    )
    @Secured(ServicesData.ROLE_LOGBOOKS)
    @ResponseStatus(HttpStatus.OK)
    public String prepareSignedDownloadManifest(
        @RequestHeader(CommonConstants.X_TENANT_ID_HEADER) final Integer tenantId,
        @PathVariable final String id
    ) throws PreconditionFailedException {
        ParameterChecker.checkParameter(MANDATORY_IDENTIFIER, id);
        SanityChecker.checkSecureParameter(id);

        DownloadClaims claims = buildDownloadClaims(tenantId, LOGBOOK_MANIFEST_RESOURCE);
        claims.setParameters(Map.of("id", id));

        SignedDownloadTokenService.SignedDownloadToken signedToken = signedDownloadTokenService.generate(claims);
        String url = UriComponentsBuilder.fromPath(SIGNED_DOWNLOAD_MANIFEST_PATH)
            .queryParam(TOKEN_QUERY_PARAM, signedToken.value())
            .buildAndExpand(id)
            .toUriString();

        return url;
    }

    @Operation(operationId = "logbooks_signedDownloadReport", summary = "Download the report file using a signed URL")
    @GetMapping(value = SIGNED_DOWNLOAD_REPORT_PATH, produces = MediaType.APPLICATION_OCTET_STREAM_VALUE)
    public void signedDownloadReport(
        @PathVariable final String id,
        @PathVariable final String downloadType,
        @RequestParam final String token,
        final HttpServletResponse response
    ) throws VitamClientException, IOException, PreconditionFailedException {
        ParameterChecker.checkParameter(MANDATORY_IDENTIFIER, id);
        SanityChecker.checkSecureParameter(id, downloadType);
        checkDownloadType(downloadType);
        DownloadClaims claims = signedDownloadTokenService.validate(token, LOGBOOK_REPORT_RESOURCE);
        if (
            !Objects.equals(id, claims.getParameters().get("id")) ||
            !Objects.equals(downloadType, claims.getParameters().get("downloadType"))
        ) {
            throw new BadRequestException("Invalid signed download URL");
        }

        final VitamContext vitamContext = new VitamContext(claims.getTenantId())
            .setAccessContract(claims.getAccessContractId())
            .setApplicationSessionId(claims.getApplicationSessionId());
        try (VitamFile vitamResponse = logbookService.downloadReport(id, downloadType, vitamContext)) {
            String fileName = getDownloadReportFileName(id, downloadType);
            response.setHeader(RestUtils.CONTENT_DISPOSITION, buildAttachmentContentDisposition(fileName));
            response.setHeader(RestUtils.REFERRER_POLICY, NO_REFERRER_POLICY_VALUE);
            VitamRestUtils.writeFileResponse(vitamResponse, response);
        }
    }

    @Operation(operationId = "logbooks_signedDownloadAtr", summary = "Download the ATR file using a signed URL")
    @GetMapping(value = SIGNED_DOWNLOAD_ATR_PATH, produces = MediaType.APPLICATION_OCTET_STREAM_VALUE)
    public void signedDownloadAtr(
        @PathVariable final String id,
        @RequestParam final String token,
        final HttpServletResponse response
    ) throws IOException, PreconditionFailedException {
        ParameterChecker.checkParameter(MANDATORY_IDENTIFIER, id);
        SanityChecker.checkSecureParameter(id);
        DownloadClaims claims = signedDownloadTokenService.validate(token, LOGBOOK_ATR_RESOURCE);
        if (!Objects.equals(id, claims.getParameters().get("id"))) {
            throw new BadRequestException("Invalid signed download URL");
        }

        final VitamContext vitamContext = new VitamContext(claims.getTenantId()).setApplicationSessionId(
            claims.getApplicationSessionId()
        );
        try (Response vitamResponse = logbookService.downloadAtr(id, vitamContext)) {
            response.setHeader(RestUtils.CONTENT_DISPOSITION, buildAttachmentContentDisposition(id + "-atr.xml"));
            response.setHeader(RestUtils.REFERRER_POLICY, NO_REFERRER_POLICY_VALUE);
            VitamRestUtils.writeFileResponse(vitamResponse, response);
        }
    }

    @Operation(
        operationId = "logbooks_signedDownloadManifest",
        summary = "Download the manifest file using a signed URL"
    )
    @GetMapping(value = SIGNED_DOWNLOAD_MANIFEST_PATH, produces = MediaType.APPLICATION_OCTET_STREAM_VALUE)
    public void signedDownloadManifest(
        @PathVariable final String id,
        @RequestParam final String token,
        final HttpServletResponse response
    ) throws IOException, InvalidParseOperationException, PreconditionFailedException {
        ParameterChecker.checkParameter(MANDATORY_IDENTIFIER, id);
        SanityChecker.checkSecureParameter(id);
        DownloadClaims claims = signedDownloadTokenService.validate(token, LOGBOOK_MANIFEST_RESOURCE);
        if (!Objects.equals(id, claims.getParameters().get("id"))) {
            throw new BadRequestException("Invalid signed download URL");
        }

        final VitamContext vitamContext = new VitamContext(claims.getTenantId()).setApplicationSessionId(
            claims.getApplicationSessionId()
        );
        try (Response vitamResponse = logbookService.downloadManifest(id, vitamContext)) {
            response.setHeader(RestUtils.CONTENT_DISPOSITION, buildAttachmentContentDisposition(id + "-manifest.xml"));
            response.setHeader(RestUtils.REFERRER_POLICY, NO_REFERRER_POLICY_VALUE);
            VitamRestUtils.writeFileResponse(vitamResponse, response);
        }
    }

    private static String getDownloadReportFileName(String id, String downloadType) {
        String fileName = id;
        switch (downloadType) {
            case DOWNLOAD_TYPE_OBJECT:
                fileName += ".xml";
                break;
            case DOWNLOAD_TYPE_BATCH_REPORT:
                fileName += ".jsonl";
                break;
            case DOWNLOAD_TYPE_DIP:
            case DOWNLOAD_TYPE_TRANSFER_SIP:
                fileName += ".zip";
                break;
            default:
                fileName += ".json";
                break;
        }
        return fileName;
    }

    private static void checkDownloadType(String downloadType) {
        if (!ALLOWED_DOWNLOAD_TYPES.contains(downloadType)) {
            throw new BadRequestException("Invalid download type");
        }
    }

    private static String buildAttachmentContentDisposition(String fileName) {
        return ContentDisposition.attachment().filename(fileName, StandardCharsets.UTF_8).build().toString();
    }

    private DownloadClaims buildDownloadClaims(Integer tenantId, String resource) {
        DownloadClaims claims = new DownloadClaims();
        claims.setResource(resource);
        claims.setTenantId(tenantId);
        return claims;
    }

    /**
     * The requested tenant must be the header tenant (ROLE_LOGBOOKS is already checked on it), or a tenant on which
     * the user holds ROLE_LOGBOOKS.
     */
    private boolean isTenantAllowed(final Integer headerTenantId, final Integer requestedTenantId) {
        if (requestedTenantId.equals(headerTenantId)) {
            return true;
        }
        return SecurityService.getRoles(securityService.getUser(), requestedTenantId)
            .stream()
            .anyMatch(role -> ServicesData.ROLE_LOGBOOKS.equals(role.getName()));
    }
}
