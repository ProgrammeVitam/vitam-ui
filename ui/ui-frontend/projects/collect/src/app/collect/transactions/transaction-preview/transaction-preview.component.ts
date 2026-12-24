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
import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Component, DestroyRef, inject, input, OnChanges, OnInit, output, signal, SimpleChanges } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatTabsModule } from '@angular/material/tabs';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { BehaviorSubject, merge, Observable, of } from 'rxjs';
import { catchError, distinctUntilChanged, filter, map, shareReplay, skip, startWith, switchMap, takeUntil } from 'rxjs/operators';
import {
  ApplicationId,
  download,
  ExternalReferentialService,
  fetchTitle,
  FilingPlanService,
  getProjectWorkflow,
  getTransactionIcon,
  Option,
  Project,
  ProjectStatus,
  SecurityService,
  StartupService,
  TENANT_SEPARATOR,
  Transaction,
  TransactionStatus,
  transactionStatusVisualColor,
  Unit,
  VitamUICommonModule,
  Workflow,
} from 'vitamui-library';
import { LOCAL_ARCHIVING_SYSTEM_ID } from '../../projects/create-project/create-project.component';
import { ProjectsService } from '../../projects/projects.service';
import { TransactionsToProcessService } from '../transactions-to-process.service';
import { TransactionsService } from '../transactions.service';

const DOWNLOADABLE_STATUSES = [TransactionStatus.VALIDATED, TransactionStatus.SENDING, TransactionStatus.SENT, TransactionStatus.ACK_KO];

@Component({
  selector: 'app-transaction-preview',
  templateUrl: './transaction-preview.component.html',
  styleUrls: ['./transaction-preview.component.scss'],
  imports: [
    AsyncPipe,
    MatButtonModule,
    MatMenuModule,
    MatProgressSpinner,
    MatTabsModule,
    NgTemplateOutlet,
    TranslatePipe,
    VitamUICommonModule,
  ],
})
export class TransactionPreviewComponent implements OnChanges, OnInit {
  private readonly transactionsService = inject(TransactionsService);
  private readonly transactionsToProcessService = inject(TransactionsToProcessService);
  private readonly projectsService = inject(ProjectsService);
  private readonly securityService = inject(SecurityService);
  private readonly externalReferentialService = inject(ExternalReferentialService);
  private readonly filingPlanService = inject(FilingPlanService);
  private readonly startupService = inject(StartupService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly previewClose = output<void>();

  readonly transactionId = input<string>();
  private readonly transactionId$ = new BehaviorSubject<string>(null);

  transaction = signal<Transaction>(undefined);
  project = signal<Project>(undefined);
  units = signal<Unit[]>(undefined);

  tenantId: number;
  checkEditDescriptionRole = new Observable<boolean>();
  checkEditContextRole = new Observable<boolean>();
  hasDownloadTransactionRole = signal(false);

  archivalAgreementOptions$: Observable<Option[]>;
  archiveProfileOptions$: Observable<Option[]>;
  agenciesOptions$: Observable<Option[]>;

  getTransactionIcon = getTransactionIcon;
  transactionStatusVisualColor = transactionStatusVisualColor;
  getProjectWorkflow = getProjectWorkflow;

  protected readonly Workflow = Workflow;
  protected readonly LOCAL_ARCHIVING_SYSTEM_ID = LOCAL_ARCHIVING_SYSTEM_ID;
  protected readonly TENANT_SEPARATOR = TENANT_SEPARATOR;

  jsltFilename = 'TransformationRules.jslt';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['transactionId']) {
      // Clears the previous transaction/project right away, so switching to another one never shows stale data while loading.
      this.transaction.set(undefined);
      this.project.set(undefined);
      this.transactionId$.next(this.transactionId());
    }
  }

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      if (params['tenantIdentifier']) {
        this.tenantId = parseInt(params['tenantIdentifier'], 10);
      }
    });

    this.checkEditDescriptionRole = this.securityService.hasRole$(
      ApplicationId.COLLECT_APP,
      'ROLE_UPDATE_PROJECTS_DESCRIPTION',
      this.tenantId,
    );
    this.checkEditContextRole = this.securityService.hasRole$(ApplicationId.COLLECT_APP, 'ROLE_UPDATE_PROJECTS_CONTEXT', this.tenantId);
    this.securityService
      .hasRole$(ApplicationId.COLLECT_APP, 'ROLE_DOWNLOAD_SIP_TRANSACTIONS', this.tenantId)
      .subscribe((result) => this.hasDownloadTransactionRole.set(result));

    this.filingPlanService.loadFilingPlan().subscribe((units) => this.units.set(units));

    // Reloads the currently displayed transaction when an action from the list (validate/send/abort) may have changed it.
    const transactionUpdated$ = this.transactionsToProcessService.transactionUpdated$.pipe(
      filter((id) => id != null && id === this.transactionId$.value),
    );

    const transaction$ = merge(this.transactionId$.pipe(distinctUntilChanged()), transactionUpdated$).pipe(
      takeUntilDestroyed(this.destroyRef),
      // switchMap: drops a still-in-flight request for a previous id so its late response can't overwrite the one being shown.
      switchMap(() => this.transactionsService.getTransactionById(this.transactionId$.value).pipe(catchError(() => of(undefined)))),
      shareReplay(1),
    );

    transaction$.subscribe((transaction) => {
      this.transaction.set(transaction);
    });

    const project$ = transaction$.pipe(
      switchMap((transaction) =>
        transaction
          ? this.projectsService.getProjectById(transaction.projectId).pipe(
              takeUntil(this.transactionId$.pipe(skip(1))),
              catchError(() => of(undefined)),
            )
          : of(undefined),
      ),
      shareReplay(1),
    );

    project$.subscribe((project) => this.project.set(project));

    project$
      .pipe(
        map((project) => ({ archivingSystemId: project?.archivingSystemId, archivingSystemTenant: project?.archivingSystemTenant })),
        distinctUntilChanged((p, c) => p.archivingSystemTenant === c.archivingSystemTenant && p.archivingSystemId === c.archivingSystemId),
      )
      .subscribe(({ archivingSystemId, archivingSystemTenant }) => {
        const toOptions = (obs: Observable<any[]>) =>
          obs.pipe(
            map((items: { identifier: string; name: string }[]) =>
              (items || [])
                .map((item) => ({ key: item.identifier, label: `${item.identifier} - ${item.name}` }) as Option)
                .sort((a1, a2) => a1.label.localeCompare(a2.label)),
            ),
            catchError(() => of([])),
            shareReplay(1),
          );
        this.archivalAgreementOptions$ = toOptions(
          this.externalReferentialService.archivalIngestContracts(archivingSystemId, archivingSystemTenant),
        );
        this.archiveProfileOptions$ = toOptions(this.externalReferentialService.archiveProfiles(archivingSystemId, archivingSystemTenant));
        this.agenciesOptions$ = toOptions(this.externalReferentialService.getAgencies(archivingSystemId, archivingSystemTenant));
      });
  }

  emitClose() {
    this.previewClose.emit();
    this.transactionsToProcessService.selectedTransactionId$.next(null);
  }

  isDownloadable(transaction: Transaction): boolean {
    return DOWNLOADABLE_STATUSES.includes(transaction.status);
  }

  downloadSip() {
    this.transactionsService.downloadSipTransaction(this.transaction().id);
  }

  downloadJSLT() {
    const blob = new Blob([this.project().transformationRules], { type: 'octet/stream' });
    download(blob, this.jsltFilename);
  }

  secondaryActionsEnabled(): boolean {
    return !!this.project() && this.getProjectWorkflow(this.project()) === Workflow.MANUAL;
  }

  editActionsActive(): boolean {
    return this.project()?.status === ProjectStatus.OPEN;
  }

  getUnitName(unitId: string): string {
    const foundNode = this.units()?.find((unit) => unit['#id'] === unitId);
    return foundNode ? fetchTitle(foundNode.Title, foundNode.Title_) : '';
  }

  getExternalSystemName$(archivingSystemId: string): Observable<string> {
    return this.externalReferentialService
      .getElectronicArchivingSystemList$()
      .pipe(map((list) => (list || []).find((system) => system.archivingSystemId === archivingSystemId)?.name || archivingSystemId));
  }

  /** Resolves a referential-coded field of the transaction to its human-readable label, when the project is connected to a SAE. */
  getLabel$(attribute: keyof Transaction): Observable<string> {
    const key = this.transaction()[attribute] as string;
    if (this.project()?.connectedToArchivingSystem) {
      const options = [
        'originatingAgencyIdentifier',
        'submissionAgencyIdentifier',
        'archivalAgencyIdentifier',
        'transferringAgencyIdentifier',
      ].includes(attribute)
        ? this.agenciesOptions$
        : attribute === 'archivalAgreement'
          ? this.archivalAgreementOptions$
          : attribute === 'archiveProfile'
            ? this.archiveProfileOptions$
            : of([]);

      return options.pipe(
        map((items) => items.find((item) => item.key === key)?.label || key),
        startWith(key),
      );
    }
    return of(key ? String(key) : null);
  }

  /** The operation-monitoring (Ingest app) URL for the transaction's Vitam ingest operation, resolved the same way as the app's other inter-app links. */
  operationUrl(): string | null {
    const operationId = this.transaction()?.vitamOperationId;
    if (!operationId) return null;
    return `${this.startupService.getIngestUrl()}/tenant/${this.tenantId}?guid=${operationId}`;
  }

  /** Opens the operation link with the router when it is served by this (single) application, to avoid reloading the page. */
  openOperationLink(event: MouseEvent): void {
    const url = this.operationUrl();
    if (!url) return;
    const routerPath = this.startupService.getRouterPath(url);
    const opensInNewTab = event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
    if (routerPath !== undefined && !opensInNewTab) {
      event.preventDefault();
      this.router.navigateByUrl(routerPath);
    }
  }
}
