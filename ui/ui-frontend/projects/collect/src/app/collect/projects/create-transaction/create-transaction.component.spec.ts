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
import { NO_ERRORS_SCHEMA, Pipe, PipeTransform } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpErrorResponse, HttpEventType } from '@angular/common/http';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { of, Subject, throwError } from 'rxjs';
import {
  ExternalReferentialService,
  FilingPlanService,
  Project,
  ProjectStatus,
  SnackBarService,
  Transaction,
  TransactionStatus,
} from 'vitamui-library';
import { ProjectsService } from '../projects.service';
import { TransactionsService } from '../transactions.service';
import { ArchiveCollectService } from '../../archive-search-collect/archive-collect.service';
import { SipImportTrackingService } from '../../shared/sip-import-tracking.service';
import { CreateTransactionComponent } from './create-transaction.component';
import { ImportType } from '../create-project/create-project.component';

@Pipe({ name: 'fileSize' })
class MockFileSizePipe implements PipeTransform {
  transform(value: string = ''): any {
    return value;
  }
}

// jsdom does not implement scrollIntoView, used by the stepper when the selected step changes.
Element.prototype.scrollIntoView = vi.fn();

describe('CreateTransactionComponent', () => {
  let component: CreateTransactionComponent;
  let fixture: ComponentFixture<CreateTransactionComponent>;

  const buildProject = (overrides: Partial<Project> = {}): Project => ({
    id: 'projectId',
    name: 'project name',
    archivalAgreement: '',
    messageIdentifier: 'messageIdentifier',
    archivalAgencyIdentifier: '',
    transferringAgencyIdentifier: '',
    originatingAgencyIdentifier: '',
    submissionAgencyIdentifier: '',
    archivalProfile: '',
    archiveProfile: '',
    acquisitionInformation: '',
    legalStatus: '',
    unitUp: '',
    unitUps: [],
    comment: '',
    status: ProjectStatus.OPEN,
    ...overrides,
  });

  const dialogData: { project: Project } = { project: buildProject() };

  const matDialogRefMock = { close: vi.fn().mockName('MatDialogRef.close') };
  const csvErrorsDialogRefMock = { close: vi.fn().mockName('csvErrorsDialogRef.close') };

  const transactionsServiceMock = {
    create: vi.fn().mockName('TransactionsService.create'),
  };

  const archiveCollectServiceMock = {
    uploadZip: vi.fn().mockName('ArchiveCollectService.uploadZip'),
    uploadSip: vi.fn().mockName('ArchiveCollectService.uploadSip'),
  };

  const sipImportTrackingServiceMock = {
    trackSipImport: vi.fn().mockName('SipImportTrackingService.trackSipImport'),
  };

  const externalReferentialServiceMock = {
    archivalIngestContracts: vi.fn().mockName('ExternalReferentialService.archivalIngestContracts').mockReturnValue(of([])),
    archiveProfiles: vi.fn().mockName('ExternalReferentialService.archiveProfiles').mockReturnValue(of([])),
    getAgencies: vi.fn().mockName('ExternalReferentialService.getAgencies').mockReturnValue(of([])),
  };

  const filingPlanServiceMock = {
    loadFilingPlan: vi.fn().mockName('FilingPlanService.loadFilingPlan').mockReturnValue(of([])),
  };

  const projectsServiceMock = {
    getAcquisitionInformationsList: vi.fn().mockName('ProjectsService.getAcquisitionInformationsList').mockReturnValue([]),
    getLegalStatusList: vi.fn().mockName('ProjectsService.getLegalStatusList').mockReturnValue([]),
  };

  const snackBarServiceMock = {
    open: vi.fn().mockName('SnackBarService.open').mockResolvedValue(undefined),
  };

  const defaultTransaction: Transaction = {
    id: 'transactionId',
    status: TransactionStatus.OPEN,
    projectId: 'projectId',
    archivalAgreement: '',
    messageIdentifier: 'messageIdentifier',
    archivalAgencyIdentifier: '',
    transferringAgencyIdentifier: '',
    originatingAgencyIdentifier: '',
    submissionAgencyIdentifier: '',
    archiveProfile: '',
    legalStatus: '',
    comment: '',
    acquisitionInformation: '',
  };

  const createComponent = (project: Project) => {
    dialogData.project = project;
    fixture = TestBed.createComponent(CreateTransactionComponent);
    component = fixture.componentInstance;
    // The DI override of MatDialog is not honored within this standalone component's own
    // environment injector: stub the method on the real instance it resolves instead.
    vi.spyOn(component.dialog, 'open').mockReturnValue(csvErrorsDialogRefMock as never);
    fixture.detectChanges();
  };

  const selectFiles = (files: File[]) => {
    component.filesToUploadForm().value.set(files);
  };

  const setImportType = (importType: ImportType) => {
    component.transactionForm().value.update((value) => ({ ...value, importType }));
    fixture.detectChanges();
  };

  beforeEach(async () => {
    transactionsServiceMock.create.mockReset().mockReturnValue(of(defaultTransaction));
    archiveCollectServiceMock.uploadZip
      .mockReset()
      .mockReturnValue(of({ type: HttpEventType.Response, body: JSON.stringify({ httpCode: 200 }) }));
    archiveCollectServiceMock.uploadSip.mockReset().mockReturnValue(of({ type: HttpEventType.Response, body: 'operationId' }));
    sipImportTrackingServiceMock.trackSipImport.mockClear();
    snackBarServiceMock.open.mockClear();
    matDialogRefMock.close.mockClear();
    csvErrorsDialogRefMock.close.mockClear();

    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [CreateTransactionComponent, MockFileSizePipe],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: dialogData },
        { provide: MatDialogRef, useValue: matDialogRefMock },
        { provide: ProjectsService, useValue: projectsServiceMock },
        { provide: TransactionsService, useValue: transactionsServiceMock },
        { provide: ExternalReferentialService, useValue: externalReferentialServiceMock },
        { provide: ArchiveCollectService, useValue: archiveCollectServiceMock },
        { provide: SipImportTrackingService, useValue: sipImportTrackingServiceMock },
        { provide: FilingPlanService, useValue: filingPlanServiceMock },
        { provide: SnackBarService, useValue: snackBarServiceMock },
      ],
    }).compileComponents();
  });

  it('should create', () => {
    createComponent(buildProject());
    expect(component).toBeTruthy();
  });

  describe('field inheritance', () => {
    it('should disable and pre-fill a field already defined on the project', () => {
      createComponent(buildProject({ originatingAgencyIdentifier: 'AG-1' }));

      expect(component.isInherited('originatingAgencyIdentifier')).toBe(true);
      expect(component.transactionForm.originatingAgencyIdentifier().value()).toBe('AG-1');
      expect(component.transactionForm.originatingAgencyIdentifier().disabled()).toBe(true);
    });

    it('should leave a field editable and empty when the project does not define it', () => {
      createComponent(buildProject({ originatingAgencyIdentifier: '' }));

      expect(component.isInherited('originatingAgencyIdentifier')).toBe(false);
      expect(component.transactionForm.originatingAgencyIdentifier().value()).toBeFalsy();
      expect(component.transactionForm.originatingAgencyIdentifier().disabled()).toBe(false);
    });
  });

  describe('createTransactionAndUpload', () => {
    it('should create the transaction with the project values for inherited fields and the form values for the others', () => {
      createComponent(
        buildProject({
          originatingAgencyIdentifier: 'AG-1',
          submissionAgencyIdentifier: '',
        }),
      );
      setImportType(ImportType.DIRECTORIES_FILES);
      component.transactionForm().value.update((value) => ({ ...value, submissionAgencyIdentifier: 'AG-2' }));
      selectFiles([new File(['content'], 'file.txt')]);

      component.createTransactionAndUpload();

      const arg = vi.mocked(transactionsServiceMock.create).mock.lastCall[0] as Transaction;
      expect(arg.originatingAgencyIdentifier).toBe('AG-1');
      expect(arg.submissionAgencyIdentifier).toBe('AG-2');
      expect(arg.projectId).toBe('projectId');
      expect(arg.status).toBe(TransactionStatus.OPEN);
    });

    it('should not move to the upload step until the transaction has been created', () => {
      transactionsServiceMock.create.mockReturnValue(throwError(() => new HttpErrorResponse({ status: 500 })));
      createComponent(buildProject());
      setImportType(ImportType.DIRECTORIES_FILES);
      selectFiles([new File(['content'], 'file.txt')]);
      component.stepIndex = 3;

      component.createTransactionAndUpload();

      expect(component.stepIndex).toBe(3);
      expect(snackBarServiceMock.open).toHaveBeenCalledWith(
        expect.objectContaining({ message: 'COLLECT.CREATE_TRANSACTION.CREATE_ERROR' }),
      );
    });

    it('should keep Undo and Submit disabled while the creation is pending, to avoid closing the dialog on an active creation', () => {
      transactionsServiceMock.create.mockReturnValue(new Subject());
      createComponent(buildProject());
      setImportType(ImportType.DIRECTORIES_FILES);
      selectFiles([new File(['content'], 'file.txt')]);

      component.createTransactionAndUpload();

      expect(component.isLoading).toBe(true);
    });

    it('should ignore a second submission while a creation is already pending', () => {
      transactionsServiceMock.create.mockReturnValue(new Subject());
      createComponent(buildProject());
      setImportType(ImportType.DIRECTORIES_FILES);
      selectFiles([new File(['content'], 'file.txt')]);

      component.createTransactionAndUpload();
      component.createTransactionAndUpload();

      expect(transactionsServiceMock.create).toHaveBeenCalledTimes(1);
    });

    it('should allow a new attempt after a failed creation', () => {
      transactionsServiceMock.create.mockReturnValueOnce(throwError(() => new HttpErrorResponse({ status: 500 })));
      createComponent(buildProject());
      setImportType(ImportType.DIRECTORIES_FILES);
      selectFiles([new File(['content'], 'file.txt')]);
      component.createTransactionAndUpload();
      expect(component.isLoading).toBe(false);

      transactionsServiceMock.create.mockReturnValue(of(defaultTransaction));
      component.createTransactionAndUpload();

      expect(transactionsServiceMock.create).toHaveBeenCalledTimes(2);
    });

    it('should not be affected by editing the import type or the selected files while the creation is pending', async () => {
      transactionsServiceMock.create.mockReturnValue(of(defaultTransaction));
      createComponent(buildProject());
      setImportType(ImportType.COMPRESSED);
      const sip = new File(['content'], 'archive.zip');
      selectFiles([sip]);

      component.createTransactionAndUpload();
      // Simulate the user switching to SIP and clearing the files while the pipeline was already running.
      setImportType(ImportType.SIP);
      selectFiles([]);

      await vi.waitFor(() => expect(archiveCollectServiceMock.uploadZip).toHaveBeenCalled());
      expect(archiveCollectServiceMock.uploadSip).not.toHaveBeenCalled();
    });

    it('should move to the upload step once the transaction is created', () => {
      createComponent(buildProject());
      setImportType(ImportType.DIRECTORIES_FILES);
      selectFiles([new File(['content'], 'file.txt')]);
      component.stepIndex = 3;

      component.createTransactionAndUpload();

      expect(component.stepIndex).toBe(4);
    });

    it('should upload a SIP and track the import workflow', async () => {
      createComponent(buildProject());
      setImportType(ImportType.SIP);
      const sip = new File(['content'], 'archive.zip');
      selectFiles([sip]);

      component.createTransactionAndUpload();
      await vi.waitFor(() => expect(archiveCollectServiceMock.uploadSip).toHaveBeenCalled());

      expect(archiveCollectServiceMock.uploadSip).toHaveBeenCalledWith(expect.any(Blob), 'transactionId');
      expect(sipImportTrackingServiceMock.trackSipImport).toHaveBeenCalledWith('transactionId', 'operationId');
      expect(snackBarServiceMock.open).toHaveBeenCalledWith(expect.objectContaining({ message: 'COLLECT.UPLOAD.TERMINATED' }));
    });

    it('should upload a zip for the COMPRESSED import type and report success', async () => {
      createComponent(buildProject());
      setImportType(ImportType.COMPRESSED);
      selectFiles([new File(['content'], 'archive.zip')]);

      component.createTransactionAndUpload();
      await vi.waitFor(() => expect(archiveCollectServiceMock.uploadZip).toHaveBeenCalled());

      expect(snackBarServiceMock.open).toHaveBeenCalledWith(expect.objectContaining({ message: 'COLLECT.UPLOAD.TERMINATED' }));
    });

    it('should upload a generated zip for the DIRECTORIES_FILES import type', async () => {
      createComponent(buildProject());
      setImportType(ImportType.DIRECTORIES_FILES);
      selectFiles([new File(['content'], 'file.txt')]);

      component.createTransactionAndUpload();

      await vi.waitFor(() => expect(archiveCollectServiceMock.uploadZip).toHaveBeenCalled(), { timeout: 2000 });
    });

    it('should open the CSV errors dialog when the upload response reports validation errors', async () => {
      archiveCollectServiceMock.uploadZip.mockReturnValue(
        of({ type: HttpEventType.Response, body: JSON.stringify({ httpCode: 500, errorsDetails: [{ key: 'err', args: {} }] }) }),
      );
      createComponent(buildProject());
      setImportType(ImportType.COMPRESSED);
      selectFiles([new File(['content'], 'archive.zip')]);

      component.createTransactionAndUpload();

      await vi.waitFor(() => expect(component.dialog.open).toHaveBeenCalled());
    });

    it('should close only the CSV errors dialog, not the main dialog', async () => {
      archiveCollectServiceMock.uploadZip.mockReturnValue(
        of({ type: HttpEventType.Response, body: JSON.stringify({ httpCode: 500, errorsDetails: [] }) }),
      );
      createComponent(buildProject());
      setImportType(ImportType.COMPRESSED);
      selectFiles([new File(['content'], 'archive.zip')]);
      component.createTransactionAndUpload();
      await vi.waitFor(() => expect(component.dialog.open).toHaveBeenCalled());

      component.closeCsvErrorsDialog();

      expect(csvErrorsDialogRefMock.close).toHaveBeenCalled();
      expect(matDialogRefMock.close).not.toHaveBeenCalled();
    });

    it('should report the storage quota error when the upload fails with a 507', async () => {
      archiveCollectServiceMock.uploadZip.mockReturnValue(throwError(() => new HttpErrorResponse({ status: 507 })));
      createComponent(buildProject());
      setImportType(ImportType.COMPRESSED);
      selectFiles([new File(['content'], 'archive.zip')]);

      component.createTransactionAndUpload();

      await vi.waitFor(() =>
        expect(snackBarServiceMock.open).toHaveBeenCalledWith(
          expect.objectContaining({ message: 'COLLECT.CREATE_TRANSACTION.UPLOAD_QUOTA_EXCEEDED_ERROR_TRANSACTION_CREATED' }),
        ),
      );
    });

    it('should report a SIP-specific upload error for a failed SIP import', async () => {
      archiveCollectServiceMock.uploadSip.mockReturnValue(throwError(() => new HttpErrorResponse({ status: 500 })));
      createComponent(buildProject());
      setImportType(ImportType.SIP);
      selectFiles([new File(['content'], 'archive.zip')]);

      component.createTransactionAndUpload();

      await vi.waitFor(() =>
        expect(snackBarServiceMock.open).toHaveBeenCalledWith(
          expect.objectContaining({ message: 'COLLECT.CREATE_TRANSACTION.UPLOAD_SIP_ERROR_TRANSACTION_CREATED' }),
        ),
      );
    });

    it('should report a generic upload error for a failed non-SIP import', async () => {
      archiveCollectServiceMock.uploadZip.mockReturnValue(throwError(() => new HttpErrorResponse({ status: 500 })));
      createComponent(buildProject());
      setImportType(ImportType.COMPRESSED);
      selectFiles([new File(['content'], 'archive.zip')]);

      component.createTransactionAndUpload();

      await vi.waitFor(() =>
        expect(snackBarServiceMock.open).toHaveBeenCalledWith(
          expect.objectContaining({ message: 'COLLECT.CREATE_TRANSACTION.UPLOAD_ERROR_TRANSACTION_CREATED' }),
        ),
      );
    });
  });

  describe('file selection requirement', () => {
    it('should be invalid without any selected file', () => {
      createComponent(buildProject());
      setImportType(ImportType.COMPRESSED);

      expect(component.filesToUploadForm().invalid()).toBe(true);
    });

    it('should become valid once a file is selected', () => {
      createComponent(buildProject());
      setImportType(ImportType.COMPRESSED);
      selectFiles([new File(['content'], 'archive.zip')]);

      expect(component.filesToUploadForm().invalid()).toBe(false);
    });
  });

  describe('referential loading errors', () => {
    it('should notify when the filing plan fails to load', () => {
      filingPlanServiceMock.loadFilingPlan.mockReturnValue(throwError(() => new HttpErrorResponse({ status: 500 })));

      createComponent(buildProject());

      expect(snackBarServiceMock.open).toHaveBeenCalledWith(
        expect.objectContaining({ message: 'COLLECT.CREATE_TRANSACTION.FILING_PLAN_LOAD_ERROR' }),
      );
    });

    it('should notify when the connected-archiving-system referentials fail to load', () => {
      externalReferentialServiceMock.archivalIngestContracts.mockReturnValue(throwError(() => new HttpErrorResponse({ status: 500 })));

      createComponent(buildProject({ connectedToArchivingSystem: true, archivingSystemId: 'eas-1', archivingSystemTenant: 1 }));

      expect(snackBarServiceMock.open).toHaveBeenCalledWith(
        expect.objectContaining({ message: 'COLLECT.CREATE_TRANSACTION.REFERENTIAL_LOAD_ERROR' }),
      );
    });
  });

  describe('dialog close', () => {
    it('should close the main dialog with true on close()', () => {
      createComponent(buildProject());

      component.close();

      expect(matDialogRefMock.close).toHaveBeenCalledWith(true);
    });

    it('should close the main dialog with false on onClose() (cancel)', () => {
      createComponent(buildProject());

      component.onClose();

      expect(matDialogRefMock.close).toHaveBeenCalledWith(false);
    });
  });
});
