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
import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ENVIRONMENT, InjectorModule, LoggerModule } from 'vitamui-library';
import { environment } from '../../../environments/environment';
import { ReferentialImportService } from './referential-import.service';
import {
  ReferentialImportInvalidFileError,
  ReferentialImportRejectedByVitamError,
  ReferentialTypes,
} from './import-dialog-param.interface';
import { firstValueFrom } from 'rxjs';

describe('ReferentialImportService', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [InjectorModule, LoggerModule.forRoot()],
      providers: [{ provide: ENVIRONMENT, useValue: environment }],
    }),
  );

  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it('should be created', () => {
    const service: ReferentialImportService = TestBed.inject(ReferentialImportService);
    expect(service).toBeTruthy();
  });

  describe('importReferential', () => {
    const file = new File(['<xml/>'], 'formats.xml');

    it('should map an HTTP 400 to a ReferentialImportInvalidFileError carrying the backend message', async () => {
      const service = TestBed.inject(ReferentialImportService);
      const detail = "Invalid xml file format: Attribute 'PUID' must appear on element 'FileFormat'.";

      const result = firstValueFrom(service.importReferential(ReferentialTypes.FILE_FORMAT, file));
      TestBed.inject(HttpTestingController)
        .expectOne('/fake-api/fileformat/import')
        .flush(JSON.stringify({ status: 400, message: detail }), { status: 400, statusText: 'Bad Request' });

      await expect(result).rejects.toEqual(new ReferentialImportInvalidFileError(detail));
    });

    describe('rejection by VITAM', () => {
      const schemaFile = new File(['Path;Cardinality'], 'schema.csv');
      const badRequest = (body: string) =>
        TestBed.inject(HttpTestingController)
          .expectOne('/fake-api/schemas-object-group/import')
          .flush(body, { status: 400, statusText: 'Bad Request' });

      it('should map a 400 carrying the VITAM rejection code to a ReferentialImportRejectedByVitamError', async () => {
        const service = TestBed.inject(ReferentialImportService);

        const result = firstValueFrom(service.importReferential(ReferentialTypes.SCHEMA_OBJECT_GROUP, schemaFile));
        badRequest(
          JSON.stringify({
            status: 400,
            message: 'The CSV file has been rejected by vitam',
            args: [JSON.stringify({ error: 'REJECT_BY_VITAM_CHECK_LOGBOOK_OPERATION_APP' })],
          }),
        );

        const error = await result.catch((e: unknown) => e);
        expect(error).toBeInstanceOf(ReferentialImportRejectedByVitamError);
        expect(error).toBeInstanceOf(ReferentialImportInvalidFileError);
        expect((error as ReferentialImportRejectedByVitamError).detail).toBe('The CSV file has been rejected by vitam');
      });

      it.each([
        ['other args', JSON.stringify({ status: 400, message: 'Bad CSV', args: [JSON.stringify({ error: 'FILE_IS_EMPTY' })] })],
        ['no args', JSON.stringify({ status: 400, message: 'Bad CSV' })],
        ['unreadable args', JSON.stringify({ status: 400, message: 'Bad CSV', args: ['not json'] })],
        ['an unreadable body', 'Bad CSV'],
      ])('should keep the current ReferentialImportInvalidFileError for a 400 with %s', async (_label, body) => {
        const service = TestBed.inject(ReferentialImportService);

        const result = firstValueFrom(service.importReferential(ReferentialTypes.SCHEMA_OBJECT_GROUP, schemaFile));
        badRequest(body);

        const error = await result.catch((e: unknown) => e);
        expect(error).toBeInstanceOf(ReferentialImportInvalidFileError);
        expect(error).not.toBeInstanceOf(ReferentialImportRejectedByVitamError);
        expect((error as ReferentialImportInvalidFileError).detail).toBe('Bad CSV');
      });
    });

    it.each([ReferentialTypes.ONTOLOGY, ReferentialTypes.SCHEMA_UNIT])(
      'should give the %s import the same error message as before for a 400, with or without the VITAM rejection code',
      async (referential) => {
        const service = TestBed.inject(ReferentialImportService);
        const detail = 'Vitam Bad request error';

        const result = firstValueFrom(service.importReferential(referential, file));
        TestBed.inject(HttpTestingController)
          .expectOne(`/fake-api/${referential}/import`)
          .flush(
            JSON.stringify({
              status: 400,
              message: detail,
              args: [JSON.stringify({ error: 'REJECT_BY_VITAM_CHECK_LOGBOOK_OPERATION_APP' })],
            }),
            { status: 400, statusText: 'Bad Request' },
          );

        const error = await result.catch((e: unknown) => e);
        expect(error).toBeInstanceOf(ReferentialImportInvalidFileError);
        expect((error as ReferentialImportInvalidFileError).detail).toBe(detail);
      },
    );

    it('should propagate other HTTP errors unchanged', async () => {
      const service = TestBed.inject(ReferentialImportService);

      const result = firstValueFrom(service.importReferential(ReferentialTypes.FILE_FORMAT, file));
      TestBed.inject(HttpTestingController)
        .expectOne('/fake-api/fileformat/import')
        .flush('failure', { status: 500, statusText: 'Internal Server Error' });

      await expect(result).rejects.toMatchObject({ status: 500 });
    });
  });
});
