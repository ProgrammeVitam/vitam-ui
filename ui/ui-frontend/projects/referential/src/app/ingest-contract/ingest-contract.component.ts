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
import { ChangeDetectorRef, Component, DestroyRef, inject, OnInit, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import {
  ApplicationService,
  DownloadSnackBarService,
  DownloadUtils,
  FileTypes,
  IngestContract,
  Role,
  SecurityService,
  SidenavPage,
  SnackBarService,
  VitamuiBannerComponent,
  VitamuiMenuButtonComponent,
  VitamuiTitleBreadcrumbComponent,
} from 'vitamui-library';
import { firstValueFrom, Observable, Subscription } from 'rxjs';
import { mergeMap, shareReplay } from 'rxjs/operators';
import { IngestContractCreateComponent } from './ingest-contract-create/ingest-contract-create.component';
import { IngestContractListComponent } from './ingest-contract-list/ingest-contract-list.component';
import { ImportDialogParam, ReferentialTypes } from '../shared/import-dialog/import-dialog-param.interface';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ImportDialogComponent } from '../shared/import-dialog/import-dialog.component';
import { IngestContractService } from './ingest-contract.service';
import { HttpResponse } from '@angular/common/http';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { IngestContractPreviewComponent } from './ingest-contract-preview/ingest-contract-preview.component';
import { MatMenuItem } from '@angular/material/menu';
import { AsyncPipe } from '@angular/common';

const IMPORT_FILE_MODEL_NAME = 'Import_ingest_contract_template.csv';

@Component({
  selector: 'app-ingest-contract',
  templateUrl: './ingest-contract.component.html',
  styleUrls: ['./ingest-contract.component.scss'],
  imports: [
    MatSidenavContainer,
    MatSidenav,
    IngestContractPreviewComponent,
    MatSidenavContent,
    VitamuiTitleBreadcrumbComponent,
    VitamuiBannerComponent,
    VitamuiMenuButtonComponent,
    MatMenuItem,
    IngestContractListComponent,
    AsyncPipe,
    TranslatePipe,
  ],
})
export class IngestContractComponent extends SidenavPage<IngestContract> implements OnInit {
  dialog = inject(MatDialog);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly route = inject(ActivatedRoute);
  private readonly applicationService = inject(ApplicationService);
  private readonly securityService = inject(SecurityService);
  private readonly translateService = inject(TranslateService);
  private readonly downloadSnackBarService = inject(DownloadSnackBarService);
  private readonly ingestContractService = inject(IngestContractService);
  private readonly snackBarService = inject(SnackBarService);

  readonly ingestContractListComponent = viewChild(IngestContractListComponent);

  search = '';
  tenantId: number;

  tenantIdentifier: number;
  appName = 'INGEST_APP';
  hasUpdateIngestRole$: Observable<boolean>;

  readonly #isSlaveMode$ = this.applicationService.isApplicationExternalIdentifierEnabled('INGEST_CONTRACT').pipe(shareReplay(1));

  constructor() {
    super();

    this.globalEventService.tenantEvent.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.refreshList();
    });

    this.route.params.subscribe((params) => {
      if (params['tenantIdentifier']) {
        this.tenantId = +params['tenantIdentifier'];
        this.cdr.markForCheck();
      }
    });
  }

  ngOnInit() {
    this.hasUpdateIngestRole$ = this.route.params.pipe(
      mergeMap((params) => {
        this.tenantIdentifier = +params['tenantIdentifier'];
        return this.securityService.hasRole$(this.appName, Role.ROLE_UPDATE_INGEST_CONTRACTS, this.tenantIdentifier);
      }),
    );
  }

  async openCreateIngestContractDialog() {
    const isSlaveMode = await firstValueFrom(this.#isSlaveMode$);
    this.dialog.closeAll(); // Prevent opening multiple dialogs
    const dialogRef = this.dialog.open<IngestContractCreateComponent, IngestContractCreateComponent['data']>(
      IngestContractCreateComponent,
      {
        data: {
          tenantIdentifier: this.tenantId,
          isSlaveMode: isSlaveMode,
        },
        disableClose: true,
      },
    );
    dialogRef.afterClosed().subscribe((result) => {
      if (result !== undefined) {
        this.refreshList();
      }
    });
  }

  private refreshList() {
    const ingestContractListComponent = this.ingestContractListComponent();
    if (!ingestContractListComponent) {
      return;
    }
    ingestContractListComponent.searchIngestContractOrdered();
  }

  onSearchSubmit(search: string) {
    this.search = search || '';
  }

  showIngestContract(item: IngestContract) {
    this.openPanel(item);
  }

  public openImport(): void {
    const params: ImportDialogParam = {
      title: this.translateService.instant('IMPORT_DIALOG.TITLE'),
      subtitle: this.translateService.instant('IMPORT_DIALOG.INGEST_CONTRACT_SUBTITLE'),
      fileFormatDetailInfo: this.translateService.instant('IMPORT_DIALOG.SCHEMA_FORMAT_CSV_SEMICOLON'),
      allowedFiles: [FileTypes.CSV, FileTypes.VND],
      referential: ReferentialTypes.INGEST_CONTRACT,
      successMessage: 'SNACKBAR.INGEST_CONTRACT_IMPORTED',
      errorMessage: 'SNACKBAR.IMPORT_REFERENTIAL_FAILED',
      iconMessage: 'vitamui-icon-user',
    };

    this.dialog
      .open(ImportDialogComponent, { disableClose: true, data: params })
      .afterClosed()
      .subscribe((result) => {
        if (result?.successfulImport) {
          this.refreshList();
        }
      });
  }

  public downloadModel(): void {
    this.ingestContractService.downloadImportFileModel().subscribe((response: HttpResponse<Blob>) => {
      DownloadUtils.loadFromBlob(response, response.body.type, IMPORT_FILE_MODEL_NAME);
      this.snackBarService.notifyDownloadStarted();
    });
  }

  public export(): void {
    this.downloadSnackBarService.openDownloadBar();
    const request: Subscription = this.ingestContractService.prepareSignedExportIngestContracts().subscribe(
      (url) => {
        this.snackBarService.startDownload(url);
        this.downloadSnackBarService.close();
      },
      () => this.downloadSnackBarService.close(),
    );

    this.downloadSnackBarService.cancelDownload.subscribe(() => request.unsubscribe());
  }
}
