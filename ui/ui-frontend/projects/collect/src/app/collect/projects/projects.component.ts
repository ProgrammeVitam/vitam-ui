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
import { Component, inject, OnDestroy, viewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import {
  DEFAULT_PAGE_SIZE,
  Direction,
  PageRequest,
  SidenavPage,
  VitamuiBannerComponent,
  VitamuiTitleBreadcrumbComponent,
} from 'vitamui-library';
import { CreateProjectComponent } from './create-project/create-project.component';
import { ProjectListComponent } from './project-list/project-list.component';
import { ProjectsService } from './projects.service';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { MatTab, MatTabGroup } from '@angular/material/tabs';
import { I18nPluralPipe, NgClass } from '@angular/common';
import { ProjectPreviewComponent } from './project-preview/project-preview.component';
import { TransactionsToProcessListComponent } from '../transactions/transactions-to-process-list/transactions-to-process-list.component';
import { TransactionPreviewComponent } from '../transactions/transaction-preview/transaction-preview.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  imports: [
    MatSidenavContainer,
    MatSidenav,
    NgClass,
    ProjectPreviewComponent,
    TransactionPreviewComponent,
    MatSidenavContent,
    VitamuiTitleBreadcrumbComponent,
    VitamuiBannerComponent,
    ProjectListComponent,
    TransactionsToProcessListComponent,
    MatTabGroup,
    MatTab,
    TranslatePipe,
    I18nPluralPipe,
  ],
})
export class ProjectsComponent extends SidenavPage<any> implements OnDestroy {
  private readonly dialog = inject(MatDialog);

  tenantIdentifier: string;
  projectId: string;
  transactionId: string;
  isLPExtended = false;
  createDialogSub: Subscription;
  selectedTabIndex = 1;

  readonly transactionsToProcessTabLabelMap: { [k: string]: string } = {
    '=0': 'COLLECT.TRANSACTIONS_TO_PROCESS.NO_TRANSACTION',
    '=1': 'COLLECT.TRANSACTIONS_TO_PROCESS.SINGLE_TRANSACTION',
    other: 'COLLECT.TRANSACTIONS_TO_PROCESS.TAB_LABEL',
  };

  readonly projectsTabLabelMap: { [k: string]: string } = {
    '=0': 'COLLECT.NO_PROJECT_TAB_LABEL',
    '=1': 'COLLECT.SINGLE_PROJECT_TAB_LABEL',
    other: 'COLLECT.PROJECTS_TAB_LABEL',
  };

  readonly projectListComponent = viewChild(ProjectListComponent);
  readonly transactionsToProcessListComponent = viewChild(TransactionsToProcessListComponent);
  readonly projectPreview = viewChild(ProjectPreviewComponent);
  readonly transactionPreview = viewChild(TransactionPreviewComponent);

  constructor() {
    const projectsService = inject(ProjectsService);
    const route = inject(ActivatedRoute);

    super(projectsService);

    route.params.subscribe((params) => {
      this.tenantIdentifier = params['tenantIdentifier'];
    });
  }

  override ngOnDestroy() {
    super.ngOnDestroy();
    this.createDialogSub?.unsubscribe();
  }

  openCreateProjectDialog() {
    const dialogRef = this.dialog.open(CreateProjectComponent, {
      disableClose: true,
      data: {
        tenantIdentifier: this.tenantIdentifier,
      },
    });

    this.createDialogSub = dialogRef.afterClosed().subscribe(() => {
      this.projectListComponent().search(new PageRequest(0, DEFAULT_PAGE_SIZE, 'archivalAgreement', Direction.ASCENDANT));
      this.transactionsToProcessListComponent()?.searchTransactions();
    });
  }

  openProjectDetailsPanel(selectedProjectId: string) {
    this.transactionId = null;
    this.projectId = selectedProjectId;
    this.openPanel(selectedProjectId);
  }

  openTransactionDetailsPanel(selectedTransactionId: string) {
    this.projectId = null;
    this.transactionId = selectedTransactionId;
    this.openPanel(selectedTransactionId);
  }

  /** Clears the opened project/transaction so that reopening the same one later triggers a fresh load. */
  closePreviewPanel() {
    this.projectId = null;
    this.transactionId = null;
    this.closePanel();
  }

  showExtendedLateralPanel() {
    this.isLPExtended = true;
  }

  backToNormalLateralPanel() {
    this.isLPExtended = false;
  }

  onTabChange() {
    this.projectPreview()?.emitClose();
    this.transactionPreview()?.emitClose();
  }

  onSearch(event: string) {
    const criteria: string = event
      ? JSON.stringify({
          query: event,
        })
      : null;

    const pageRequest = new PageRequest(0, DEFAULT_PAGE_SIZE, 'archivalAgreement', Direction.ASCENDANT, criteria);
    this.projectListComponent().search(pageRequest);
    this.transactionsToProcessListComponent()?.searchByQuery(event);
  }
}
