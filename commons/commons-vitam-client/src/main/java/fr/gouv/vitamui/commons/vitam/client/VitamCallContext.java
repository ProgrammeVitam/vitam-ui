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
package fr.gouv.vitamui.commons.vitam.client;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;

/**
 * Caller context sent with each call to a Vitam external API. Every value is typed, so that they cannot be mixed up,
 * and checked when it is built:
 *
 * <pre>{@code
 * VitamCallContext.of(Tenant.of(1)).withApplicationSessionId(new ApplicationSessionId(applicationId))
 * }</pre>
 *
 * @param tenant Vitam tenant, mandatory
 * @param applicationSessionId application session, optional ({@code null})
 * @param personalCertificate personal certificate, optional ({@code null}); masked by {@link #toString()}
 */
public record VitamCallContext(
    Tenant tenant,
    ApplicationSessionId applicationSessionId,
    PersonalCertificate personalCertificate
) {
    public static final String X_TENANT_ID = "X-Tenant-Id";
    public static final String X_APPLICATION_ID = "X-Application-Id";
    public static final String X_PERSONAL_CERTIFICATE = "X-Personal-Certificate";

    public VitamCallContext {
        if (tenant == null) {
            throw new IllegalArgumentException("The Vitam tenant is mandatory");
        }
    }

    public static VitamCallContext of(final Tenant tenant) {
        return new VitamCallContext(tenant, null, null);
    }

    public VitamCallContext withApplicationSessionId(final ApplicationSessionId newApplicationSessionId) {
        return new VitamCallContext(tenant, newApplicationSessionId, personalCertificate);
    }

    public VitamCallContext withPersonalCertificate(final PersonalCertificate newPersonalCertificate) {
        return new VitamCallContext(tenant, applicationSessionId, newPersonalCertificate);
    }

    /** The HTTP headers of this context, to send with each call. */
    public Map<String, String> headers() {
        final Map<String, String> headers = new LinkedHashMap<>();
        headers.put(X_TENANT_ID, String.valueOf(tenant.value()));
        Optional.ofNullable(applicationSessionId).ifPresent(id -> headers.put(X_APPLICATION_ID, id.value()));
        Optional.ofNullable(personalCertificate).ifPresent(cert -> headers.put(X_PERSONAL_CERTIFICATE, cert.base64()));
        return headers;
    }
}
