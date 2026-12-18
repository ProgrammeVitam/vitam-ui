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

import java.util.Base64;

/**
 * Personal certificate of the user, sent as {@code X-Personal-Certificate} in base64 (decoded by Vitam with the
 * standard base64 alphabet).
 * <p>
 * Personal data: never written by {@link #toString()}, so that it does not end up in the logs.
 *
 * @param base64 the certificate, encoded in base64
 */
public record PersonalCertificate(String base64) {
    static final int MAX_LENGTH = 16 * 1024;

    public PersonalCertificate {
        if (base64 == null || base64.isBlank()) {
            throw new IllegalArgumentException("The personal certificate must not be blank");
        }
        if (base64.length() > MAX_LENGTH) {
            throw new IllegalArgumentException("The personal certificate exceeds " + MAX_LENGTH + " characters");
        }
        try {
            Base64.getDecoder().decode(base64);
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("The personal certificate is not encoded in base64", e);
        }
    }

    public static PersonalCertificate of(final byte[] certificate) {
        return new PersonalCertificate(Base64.getEncoder().encodeToString(certificate));
    }

    @Override
    public String toString() {
        return "PersonalCertificate[***]";
    }
}
