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
import { AfterViewChecked, ChangeDetectorRef, Component, inject, OnInit, signal, TemplateRef, viewChild } from '@angular/core';
import { disabled, form, FormField, required } from '@angular/forms/signals';
import { MAT_DIALOG_DATA, MatDialog, MatDialogActions, MatDialogContent, MatDialogRef } from '@angular/material/dialog';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize, forkJoin, Observable, of } from 'rxjs';
import { last, map, switchMap, tap } from 'rxjs/operators';
import { HttpErrorResponse, HttpEventType, HttpStatusCode } from '@angular/common/http';
import { AsyncPipe, CommonModule } from '@angular/common';
import { CdkStep } from '@angular/cdk/stepper';
import {
  AccordionComponent,
  CommonProgressBarComponent,
  DialogContentWithStateComponent,
  DialogHeaderComponent,
  ExternalReferentialService,
  fetchTitle,
  FileSelectorComponent,
  FilingPlanService,
  InputComponent,
  Logger,
  MessageIdentifierRule,
  NextStepComponent,
  Option,
  PipesModule,
  PreviousStepComponent,
  Project,
  requiredValue,
  SelectComponent,
  SnackBarService,
  StepperComponent,
  Transaction,
  TransactionStatus,
  Unit,
  VitamError,
  VitamErrorDetails,
  VitamUICommonModule,
  ZipFile,
  ZipFileStatus,
} from 'vitamui-library';
import { ProjectsService } from '../projects.service';
import { TransactionsService } from '../transactions.service';
import { ArchiveCollectService } from '../../archive-search-collect/archive-collect.service';
import { SipImportTrackingService } from '../../shared/sip-import-tracking.service';
import { ImportType } from '../create-project/create-project.component';

const HTTP_STATUS_INSUFFICIENT_STORAGE = 507;

// Fields that the transaction inherits (read-only) when the project already carries a value,
// and that otherwise stay editable and required on the transaction.
type InheritableField =
  | 'originatingAgencyIdentifier'
  | 'submissionAgencyIdentifier'
  | 'archivalAgencyIdentifier'
  | 'transferringAgencyIdentifier'
  | 'archivalAgreement'
  | 'archiveProfile'
  | 'acquisitionInformation'
  | 'legalStatus';

interface CreateTransactionForm {
  comment: string | null;
  originatingAgencyIdentifier: string | null;
  submissionAgencyIdentifier: string | null;
  archivalAgencyIdentifier: string | null;
  transferringAgencyIdentifier: string | null;
  archivalAgreement: string | null;
  archiveProfile: string | null;
  acquisitionInformation: string | null;
  legalStatus: string | null;
  importType: string | null;
}

interface CreateTransactionDialogData {
  project: Project;
}

@Component({
  selector: 'app-create-transaction',
  templateUrl: './create-transaction.component.html',
  styleUrls: ['./create-transaction.component.scss'],
  imports: [
    AccordionComponent,
    AsyncPipe,
    CdkStep,
    CommonModule,
    CommonProgressBarComponent,
    DialogContentWithStateComponent,
    DialogHeaderComponent,
    FileSelectorComponent,
    FormField,
    InputComponent,
    MatDialogActions,
    MatDialogContent,
    NextStepComponent,
    PipesModule,
    PreviousStepComponent,
    SelectComponent,
    StepperComponent,
    TranslatePipe,
    VitamUICommonModule,
  ],
})
export class CreateTransactionComponent implements OnInit, AfterViewChecked {
  private readonly dialogRef = inject<MatDialogRef<CreateTransactionComponent>>(MatDialogRef);
  private csvErrorsDialogRef: MatDialogRef<unknown>;
  private readonly data = inject<CreateTransactionDialogData>(MAT_DIALOG_DATA);
  private readonly projectsService = inject(ProjectsService);
  private readonly transactionsService = inject(TransactionsService);
  private readonly externalReferentialService = inject(ExternalReferentialService);
  private readonly archiveCollectService = inject(ArchiveCollectService);
  private readonly sipImportTrackingService = inject(SipImportTrackingService);
  private readonly logger = inject(Logger);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly snackBarService = inject(SnackBarService);
  private readonly translationService = inject(TranslateService);
  dialog = inject(MatDialog);

  protected readonly uploadMaxSizeInBytes = Math.pow(1024, 3); // 1 Gb
  protected readonly ImportType = ImportType;
  protected readonly project: Project = this.data.project;

  isLoading: boolean;
  stepIndex = 0;

  private readonly model = signal<CreateTransactionForm>({
    comment: this.project.comment ?? null,
    originatingAgencyIdentifier: this.project.originatingAgencyIdentifier ?? null,
    submissionAgencyIdentifier: this.project.submissionAgencyIdentifier ?? null,
    archivalAgencyIdentifier: this.project.archivalAgencyIdentifier ?? null,
    transferringAgencyIdentifier: this.project.transferringAgencyIdentifier ?? null,
    archivalAgreement: this.project.archivalAgreement ?? null,
    archiveProfile: this.project.archiveProfile ?? null,
    acquisitionInformation: this.project.acquisitionInformation ?? null,
    legalStatus: this.project.legalStatus ?? null,
    importType: null,
  });

  readonly transactionForm = form(this.model, (path) => {
    required(path.originatingAgencyIdentifier, { when: () => !this.isInherited('originatingAgencyIdentifier') });
    required(path.submissionAgencyIdentifier, { when: () => !this.isInherited('submissionAgencyIdentifier') });
    required(path.archivalAgencyIdentifier, { when: () => !this.isInherited('archivalAgencyIdentifier') });
    required(path.transferringAgencyIdentifier, { when: () => !this.isInherited('transferringAgencyIdentifier') });
    required(path.archivalAgreement, { when: () => !this.isInherited('archivalAgreement') });
    required(path.importType);
    disabled(path.originatingAgencyIdentifier, () => this.isInherited('originatingAgencyIdentifier'));
    disabled(path.submissionAgencyIdentifier, () => this.isInherited('submissionAgencyIdentifier'));
    disabled(path.archivalAgencyIdentifier, () => this.isInherited('archivalAgencyIdentifier'));
    disabled(path.transferringAgencyIdentifier, () => this.isInherited('transferringAgencyIdentifier'));
    disabled(path.archivalAgreement, () => this.isInherited('archivalAgreement'));
    disabled(path.archiveProfile, () => this.isInherited('archiveProfile'));
    disabled(path.acquisitionInformation, () => this.isInherited('acquisitionInformation'));
    disabled(path.legalStatus, () => this.isInherited('legalStatus'));
  });

  // Always inherited verbatim from the project; see the note in formToTransaction() about US #16976.
  readonly messageIdentifierField = form(signal(this.project.messageIdentifier ?? null), (path) => disabled(path));

  readonly filesToUploadForm = form(signal<File[]>([]), (path) => requiredValue(path));

  zipFileStatus$: Observable<ZipFileStatus>;
  errorsDetails: VitamErrorDetails[];
  translationPrefix = 'COLLECT.UPDATE_UNITS_METADATA.ERRORS.';

  acquisitionInformationsList = this.projectsService.getAcquisitionInformationsList();
  legalStatusList: Option[] = this.projectsService.getLegalStatusList();
  archivalAgreementOptions = signal<Option[]>([]);
  archiveProfileOptions = signal<Option[]>([]);
  agenciesOptions = signal<Option[]>([]);
  units = signal<Unit[]>(undefined);

  readonly displayCsvErrorsDialog = viewChild<TemplateRef<CreateTransactionComponent>>('displayCsvErrorsDialog');

  constructor() {
    const filingPlanService = inject(FilingPlanService);

    filingPlanService.loadFilingPlan().subscribe({
      next: (units) => this.units.set(units),
      error: () => this.snackBarService.open({ message: 'COLLECT.CREATE_TRANSACTION.FILING_PLAN_LOAD_ERROR', duration: 10_000 }),
    });
  }

  ngOnInit(): void {
    if (this.project.connectedToArchivingSystem && this.project.archivingSystemId) {
      forkJoin({
        archivalAgreements: this.externalReferentialService.archivalIngestContracts(
          this.project.archivingSystemId,
          this.project.archivingSystemTenant,
        ),
        archiveProfiles: this.externalReferentialService.archiveProfiles(
          this.project.archivingSystemId,
          this.project.archivingSystemTenant,
        ),
        agencies: this.externalReferentialService.getAgencies(this.project.archivingSystemId, this.project.archivingSystemTenant),
      })
        .pipe(
          map(({ archivalAgreements, archiveProfiles, agencies }) => ({
            archivalAgreementOptions: this.mapToOptions(archivalAgreements),
            archiveProfileOptions: this.mapToOptions(archiveProfiles),
            agenciesOptions: this.mapToOptions(agencies),
          })),
        )
        .subscribe({
          next: ({ archivalAgreementOptions, archiveProfileOptions, agenciesOptions }) => {
            this.archivalAgreementOptions.set(archivalAgreementOptions);
            this.archiveProfileOptions.set(archiveProfileOptions);
            this.agenciesOptions.set(agenciesOptions);
          },
          error: () => this.snackBarService.open({ message: 'COLLECT.CREATE_TRANSACTION.REFERENTIAL_LOAD_ERROR', duration: 10_000 }),
        });
    }
  }

  ngAfterViewChecked(): void {
    this.cdr.detectChanges();
  }

  /** A field is inherited (and therefore read-only on the transaction) once the project already carries a value for it. */
  isInherited(field: InheritableField): boolean {
    return !!this.project[field];
  }

  get connectedToArchivingSystem(): boolean {
    return this.project.connectedToArchivingSystem === true;
  }

  get importType(): string {
    return this.transactionForm.importType().value();
  }

  get hasAttachment(): boolean {
    return !!this.project.unitUp || !!this.project.unitUps?.length;
  }

  /**
   * Key for the info text under the message identifier: whether the project appends an auto-incrementing serial
   * number to each transaction's message identifier, or reuses the exact same one. Defaults to "identical" since
   * `messageIdentifierRule` isn't persisted by the backend yet (US #16976).
   */
  get messageIdentifierInfoKey(): string {
    return this.project.messageIdentifierRule === MessageIdentifierRule.SERIAL_NUMBER
      ? 'COLLECT.CREATE_TRANSACTION.MESSAGE_IDENTIFIER_INFO_SERIAL_NUMBER'
      : 'COLLECT.CREATE_TRANSACTION.MESSAGE_IDENTIFIER_INFO_IDENTICAL';
  }

  moveToNextStep() {
    this.stepIndex = this.stepIndex + 1;
  }

  backToPreviousStep() {
    this.stepIndex = this.stepIndex - 1;
  }

  importTypeIsInvalid() {
    return this.transactionForm.importType().invalid();
  }

  stepContextIsInvalid() {
    return (
      this.transactionForm.originatingAgencyIdentifier().invalid() ||
      this.transactionForm.submissionAgencyIdentifier().invalid() ||
      this.transactionForm.archivalAgencyIdentifier().invalid() ||
      this.transactionForm.transferringAgencyIdentifier().invalid() ||
      this.transactionForm.archivalAgreement().invalid()
    );
  }

  resetFilesToImportList() {
    this.filesToUploadForm().reset([]);
  }

  getUnitName(unitId: string): string {
    const foundNode = this.units()?.find((unit) => unit['#id'] === unitId);
    return foundNode ? fetchTitle(foundNode.Title, foundNode.Title_) : '';
  }

  onClose() {
    this.dialogRef.close(false);
  }

  close() {
    this.dialogRef.close(true);
  }

  closeCsvErrorsDialog() {
    this.csvErrorsDialogRef.close();
  }

  translateErrorKeys(errorDetails: VitamErrorDetails) {
    return this.translationService.instant(this.translationPrefix + errorDetails.key, errorDetails.args);
  }

  private mapToOptions<T extends { identifier: string; name: string }>(items: T[]): Option[] {
    return items.map((item) => ({
      label: `${item.identifier} - ${item.name}`,
      key: item.identifier,
    }));
  }

  /** Builds the transaction, inheriting from the project whatever it already defines. */
  private formToTransaction(): Transaction {
    const formValue = this.model();
    const pick = (field: InheritableField) => (this.isInherited(field) ? this.project[field] : formValue[field]);

    return {
      projectId: this.project.id,
      status: TransactionStatus.OPEN,
      // Always inherited verbatim from the project. The "_n" serial-number suffix is not yet
      // implemented (depends on the MessageIdentifierRule introduced by US #16976).
      messageIdentifier: this.project.messageIdentifier,
      comment: formValue.comment,
      originatingAgencyIdentifier: pick('originatingAgencyIdentifier'),
      submissionAgencyIdentifier: pick('submissionAgencyIdentifier'),
      archivalAgencyIdentifier: pick('archivalAgencyIdentifier'),
      transferringAgencyIdentifier: pick('transferringAgencyIdentifier'),
      archivalAgreement: pick('archivalAgreement'),
      archiveProfile: pick('archiveProfile'),
      acquisitionInformation: pick('acquisitionInformation'),
      legalStatus: pick('legalStatus'),
    } as Transaction;
  }

  createTransactionAndUpload() {
    // Guards against a second submission (e.g. a stray click) while a creation is already pending.
    if (this.isLoading) return;
    this.isLoading = true;
    const transaction = this.formToTransaction();
    // Captured now: the form stays editable while the transaction is being created, and must not
    // affect a pipeline that already started (see the "Undo"/isLoading guard above for the UI side).
    const importType = this.importType as ImportType;
    const files = this.filesToUploadForm().value();
    const zipFile = new ZipFile();
    this.zipFileStatus$ = zipFile.zipFileStatus$;
    let compressedZip: Blob;
    if ([ImportType.COMPRESSED, ImportType.SIP].includes(importType)) {
      compressedZip = new Blob(files, { type: 'application/zip' });
    }
    let transactionId: string;
    this.transactionsService
      .create(transaction)
      .pipe(
        tap((createdTransactionResponse) => {
          transactionId = createdTransactionResponse.id;
          // Only move past the upload step once the transaction actually exists.
          this.moveToNextStep();
          if (importType === ImportType.SIP) {
            zipFile.setZipName(files[0].name + '.zip');
          } else {
            zipFile.setZipName(transactionId + '.zip');
          }
          if ([ImportType.COMPRESSED, ImportType.SIP].includes(importType)) {
            zipFile.zipFileStatus.size = compressedZip.size;
            zipFile.zipFileStatus.currentFileUploadedSize = 100;
          }
        }),
        switchMap(() =>
          importType === ImportType.DIRECTORIES_FILES ? zipFile.addFiles(files).generateZip() : of(compressedZip).toPromise(),
        ),
        switchMap((content) =>
          importType === ImportType.SIP
            ? this.archiveCollectService.uploadSip(content, transactionId)
            : this.archiveCollectService.uploadZip(content, transactionId),
        ),
        tap((httpEvent) => zipFile.updateUploadingZipFileStatus(httpEvent)),
        last((httpEvent) => httpEvent.type === HttpEventType.Response),
        finalize(() => {
          this.isLoading = false;
          this.cdr.markForCheck();
        }),
      )
      .subscribe({
        next: (_result) => {
          if (importType === ImportType.SIP) {
            // The response body of a SIP upload is the id of the import workflow operation:
            // track it to prevent validating the transaction before the workflow is over
            this.sipImportTrackingService.trackSipImport(transactionId, _result.body);
            this.snackBarService.open({
              message: 'COLLECT.UPLOAD.TERMINATED',
              duration: 10_000,
            });
            return;
          }
          const vitamError: VitamError = JSON.parse(_result.body);
          if (vitamError.httpCode === HttpStatusCode.Ok) {
            this.snackBarService.open({
              message: 'COLLECT.UPLOAD.TERMINATED',
              duration: 10_000,
            });
          } else {
            this.errorsDetails = vitamError.errorsDetails;
            const dialogToOpen = this.displayCsvErrorsDialog();
            this.csvErrorsDialogRef = this.dialog.open(dialogToOpen);
          }
        },
        error: (error: HttpErrorResponse) => {
          this.logger.error(error);
          this.snackBarService.open({
            // transactionId is only set once the transaction has actually been created (see the tap() above),
            // so every branch below means the transaction exists, empty, despite the upload failure.
            message: !transactionId
              ? 'COLLECT.CREATE_TRANSACTION.CREATE_ERROR'
              : error.status === HTTP_STATUS_INSUFFICIENT_STORAGE
                ? 'COLLECT.CREATE_TRANSACTION.UPLOAD_QUOTA_EXCEEDED_ERROR_TRANSACTION_CREATED'
                : importType === ImportType.SIP
                  ? 'COLLECT.CREATE_TRANSACTION.UPLOAD_SIP_ERROR_TRANSACTION_CREATED'
                  : 'COLLECT.CREATE_TRANSACTION.UPLOAD_ERROR_TRANSACTION_CREATED',
            duration: 10_000,
          });
        },
      });
  }
}
