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
import { Component, inject, input, OnDestroy, OnInit, output, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Subject, Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { Direction } from '../../../../app/modules/vitamui-table/direction.enum';
import { PipesModule } from '../../../../app/modules/pipes/pipes.module';
import { SearchCriteriaHistory } from '../../../../app/modules/models/criteria/search-criteria-history.interface';
import { SnackBarService } from '../../../../app/modules/components/snack-bar/snack-bar.service';
import { TooltipDirective } from '../../../../app/modules/components/common-tooltip/tooltip.directive';
import { ArchiveSharedDataService } from '../services/archive-shared-data.service';
import { SearchCriteriaSaverService } from '../services/search-criteria-saver.service';
import { ConfirmSearchCriteriaDeletionComponent } from './confirm-search-criteria-deletion/confirm-search-criteria-deletion.component';
import { MatMenuItem } from '@angular/material/menu';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
  selector: 'vitamui-search-criteria-list',
  templateUrl: './search-criteria-list.component.html',
  styleUrls: ['./search-criteria-list.component.css'],
  imports: [MatMenuItem, TooltipDirective, MatProgressSpinner, PipesModule, TranslatePipe],
})
export class SearchCriteriaListComponent implements OnInit, OnDestroy {
  private readonly searchCriteriaSaverService = inject(SearchCriteriaSaverService);
  private readonly archiveSharedDataService = inject(ArchiveSharedDataService);
  dialog = inject(MatDialog);
  private readonly translateService = inject(TranslateService);
  private readonly snackBarService = inject(SnackBarService);

  /** Panel class of the deletion confirmation dialog. */
  readonly deletionDialogPanelClass = input<string>(undefined);

  readonly storedSearchCriteriaHistory = output<any>();

  searchCriteriaHistory = signal<SearchCriteriaHistory[]>([]);
  private readonly orderChange = new Subject<void>();
  direction: Direction = Direction.ASCENDANT;

  subscriptionSearchCriteriaHistoryShared: Subscription;
  subscriptionSearchCriteriaHistory: Subscription;
  keyPressSubscription: Subscription;

  pending = signal(false);

  ngOnInit() {
    this.subscriptionSearchCriteriaHistoryShared = this.archiveSharedDataService
      .getSearchCriteriaHistoryShared()
      .subscribe((searchCriteriaHistoryResults) => {
        if (searchCriteriaHistoryResults) {
          const next = [...this.searchCriteriaHistory(), searchCriteriaHistoryResults];
          this.archiveSharedDataService.sort(Direction.ASCENDANT, next);
          this.searchCriteriaHistory.set(next);
        }
      });
    this.getSearchCriteriaHistory();
    this.direction = Direction.ASCENDANT;
  }

  ngOnDestroy(): void {
    this.subscriptionSearchCriteriaHistoryShared?.unsubscribe();
    this.subscriptionSearchCriteriaHistory?.unsubscribe();
  }

  emitOrderChange() {
    this.orderChange.next();
  }

  getSearchCriteriaHistory() {
    this.pending.set(true);
    this.subscriptionSearchCriteriaHistory = this.searchCriteriaSaverService.getSearchCriteriaHistory().subscribe((data) => {
      this.archiveSharedDataService.sort(Direction.ASCENDANT, data);
      this.searchCriteriaHistory.set(data);
      this.archiveSharedDataService.emitAllSearchCriteriaHistory(data);
      this.pending.set(false);
    });
  }

  deleteSearchCriteriaHistory(searchCriteriaHistory: SearchCriteriaHistory) {
    const panelClass = this.deletionDialogPanelClass();
    const dialog = this.dialog.open(ConfirmSearchCriteriaDeletionComponent, panelClass ? { panelClass } : undefined);
    dialog.componentRef.setInput('objectType', this.translateService.instant('ARCHIVE_SEARCH.SEARCH_CRITERIA_SAVER.OBJECT_TYPE'));
    dialog.componentRef.setInput('objectName', searchCriteriaHistory.name);
    dialog.componentRef.setInput('objectDate', searchCriteriaHistory.savingDate);

    dialog
      .afterClosed()
      .pipe(filter((result) => !!result))
      .subscribe(() => {
        this.searchCriteriaSaverService.deleteSearchCriteriaHistory(searchCriteriaHistory.id).subscribe(() => {
          this.clearElement(searchCriteriaHistory.id);
          this.snackBarService.open({
            message: 'ARCHIVE_SEARCH.SEARCH_CRITERIA_SAVER.DELETED_WITH_SUCCESS',
            translateParams: { name: searchCriteriaHistory.name },
            duration: 10_000,
          });
        });
      });
  }

  clearElement(id: string) {
    this.searchCriteriaHistory.set(this.searchCriteriaHistory().filter((criteria) => criteria.id !== id));
  }
}
