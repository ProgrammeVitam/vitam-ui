/*
 * Copyright French Prime minister Office/SGMAP/DINSIC/Vitam Program (2019-2022)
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
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpStatusCode } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BASE_URL, VitamuiHttpHeaders } from 'vitamui-library';
import {
  ReferentialImportInvalidFileError,
  ReferentialImportRejectedByVitamError,
  ReferentialTypes,
} from './import-dialog-param.interface';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class ReferentialImportService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(BASE_URL);

  importReferential(referential: ReferentialTypes, file: File) {
    const headers = new HttpHeaders().append(VitamuiHttpHeaders.X_BY_PASSED_ERROR, '400');
    const formData = new FormData();
    formData.append('file', file);

    return this.http
      .post(this.baseUrl + '/' + referential + '/import', formData, { headers, responseType: 'text' })
      .pipe(
        catchError((error: unknown) =>
          throwError(() =>
            error instanceof HttpErrorResponse && error.status === HttpStatusCode.BadRequest ? toBadRequestError(error) : error,
          ),
        ),
      );
  }

  getCSVCheckResults(referential: ReferentialTypes, file: File): Observable<void> {
    const headers = new HttpHeaders().append(VitamuiHttpHeaders.X_BY_PASSED_ERROR, '400');
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<void>(this.baseUrl + '/' + referential + '/import/check', formData, { headers });
  }
}

const REJECTED_BY_VITAM_ERROR_CODE = 'REJECT_BY_VITAM_CHECK_LOGBOOK_OPERATION_APP';

function toBadRequestError(error: HttpErrorResponse): ReferentialImportInvalidFileError {
  return isRejectedByVitam(error)
    ? new ReferentialImportRejectedByVitamError(extractErrorMessage(error))
    : new ReferentialImportInvalidFileError(extractErrorMessage(error));
}

/**
 * Tells whether the 400 body carries the code of a file rejected by VITAM after logging an operation.
 * The body is JSON text, and each element of its `args` is itself a JSON string such as `{"error":"..."}`.
 */
function isRejectedByVitam(error: HttpErrorResponse): boolean {
  try {
    const body: unknown = typeof error.error === 'string' ? JSON.parse(error.error) : error.error;
    const args: unknown = (body as { args?: unknown })?.args;
    return Array.isArray(args) && args.some((arg) => typeof arg === 'string' && JSON.parse(arg)?.error === REJECTED_BY_VITAM_ERROR_CODE);
  } catch {
    return false;
  }
}

/** The import request uses responseType 'text', so the VitamUIError body has to be parsed manually. */
function extractErrorMessage(error: HttpErrorResponse): string {
  const body: unknown = error.error;
  if (typeof body !== 'string') {
    return (body as { message?: string })?.message ?? '';
  }
  try {
    return JSON.parse(body)?.message ?? '';
  } catch {
    return body;
  }
}
