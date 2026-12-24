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
import { DatePipe } from '@angular/common';
import { Component, inject, OnDestroy, signal } from '@angular/core';
import { form, FormField, FormRoot, maxLength, required } from '@angular/forms/signals';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { ChipComponent } from '../../../../app/modules/components/chip/chip.component';
import { ConfirmDialogService } from '../../../../app/modules/components/common-confirm-dialog/confirm-dialog.service';
import { CriteriaSearchCriteria, SearchCriteriaTypeEnum } from '../../../../app/modules/models/criteria/search-criteria.interface';
import { Direction } from '../../../../app/modules/vitamui-table/direction.enum';
import { ElementsComponent } from '../../../../app/modules/components/elements/elements.component';
import { InputComponent } from '../../input/input.component';
import { ORIGIN_WAITING_RECALCULATE, WAITING_RECALCULATE } from '../../../../app/modules/models/criteria/search-criteria-configs';
import { PipesModule } from '../../../../app/modules/pipes/pipes.module';
import { SearchCriteriaHistory } from '../../../../app/modules/models/criteria/search-criteria-history.interface';
import { SnackBarService } from '../../../../app/modules/components/snack-bar/snack-bar.service';
import { TooltipDirective } from '../../../../app/modules/components/common-tooltip/tooltip.directive';
import { ArchiveSharedDataService } from '../services/archive-shared-data.service';
import { SearchCriteriaSaverService } from '../services/search-criteria-saver.service';

@Component({
  selector: 'vitamui-search-criteria-saver',
  templateUrl: './search-criteria-saver.component.html',
  styleUrls: ['./search-criteria-saver.component.css'],
  providers: [TranslatePipe],
  imports: [ChipComponent, TooltipDirective, FormRoot, FormField, InputComponent, ElementsComponent, PipesModule, TranslatePipe],
})
export class SearchCriteriaSaverComponent implements OnDestroy {
  data = inject(MAT_DIALOG_DATA);
  dialogRef = inject<MatDialogRef<SearchCriteriaSaverComponent>>(MatDialogRef);
  private readonly searchCriteriaSaverService = inject(SearchCriteriaSaverService);
  private readonly archiveExchangeDataService = inject(ArchiveSharedDataService);
  private readonly confirmDialogService = inject(ConfirmDialogService);
  private readonly datePipe = inject(DatePipe);
  private readonly translatePipe = inject(TranslatePipe);
  private readonly snackBarService = inject(SnackBarService);

  readonly searchCriteriaForm = form(
    signal({ name: '' }),
    (path) => {
      required(path.name);
      maxLength(path.name, 150);
    },
    {
      submission: {
        action: async () => {
          this.onSubmit();
        },
        ignoreValidators: 'all',
      },
    },
  );
  criteria: string;
  searchCriteriaHistory: SearchCriteriaHistory;
  searchCriterias: Map<string, CriteriaSearchCriteria>;
  nbCriterias = 0;
  ToUpdate = true;
  updateConfirm = false;
  subscriptionAllSearchCriteriaHistory: Subscription;
  searchCriteriaHistories: SearchCriteriaHistory[];
  events: any[] = [];
  criteriaId = '';
  criteriaToUpdate: SearchCriteriaHistory;
  saveSearchCriteriaHistorySubscription: Subscription;
  updateSearchCriteriaHistorySubscription: Subscription;
  displaySearchCriterias: DisplaySearchCriteria[] = [];

  constructor() {
    const data = this.data;

    this.criteria = data.criteria;
    this.searchCriteriaHistory = data.searchCriteriaHistory;
    this.nbCriterias = data.nbCriterias;
    this.searchCriterias = data.originalSearchCriteria;
    this.displaySearchCriterias = this.computeSearchCriterias(this.searchCriterias);

    this.subscriptionAllSearchCriteriaHistory = this.archiveExchangeDataService.getAllSearchCriteriaHistoryShared().subscribe((results) => {
      if (results) {
        this.searchCriteriaHistories = results;
        this.archiveExchangeDataService.sort(Direction.ASCENDANT, this.searchCriteriaHistories);
      }
    });
  }
  ngOnDestroy(): void {
    this.updateSearchCriteriaHistorySubscription?.unsubscribe();
    this.saveSearchCriteriaHistorySubscription?.unsubscribe();
  }

  onCancel() {
    this.searchCriteriaForm().dirty() ? this.confirmDialogService.confirmBeforeClosing(this.dialogRef) : this.dialogRef.close();
  }

  onSubmit() {
    this.searchCriteriaHistory.name = this.searchCriteriaForm.name().value();
    this.modifyCriteriaForWaitingRecalculate(this.searchCriteriaHistory);
    this.saveSearchCriteriaHistorySubscription = this.searchCriteriaSaverService
      .saveSearchCriteriaHistory(this.searchCriteriaHistory)
      .subscribe(
        (response) => {
          this.searchCriteriaHistory.id = response.id;
          this.archiveExchangeDataService.emitSearchCriteriaHistory(this.searchCriteriaHistory);
          this.dialogRef.close(true);
          this.snackBarService.open({
            message: 'ARCHIVE_SEARCH.SEARCH_CRITERIA_SAVER.SAVED_WITH_SUCCESS',
            translateParams: { name: response.name },
            duration: 10_000,
          });
        },
        (error) => {
          this.dialogRef.close(false);
          this.snackBarService.open({
            message: error.error.message,
            translate: false,
            duration: 10_000,
          });
        },
      );
  }

  preUpdate(criteria: SearchCriteriaHistory, event: any) {
    const className = 'dynamic-color';
    if (this.events.length > 0) {
      if (this.criteriaId === criteria.id) {
        event.target.classList.remove(className);
        this.events.pop();
        this.criteriaId = '';
        this.criteriaToUpdate = null;
      } else {
        this.events[0].target.classList.remove(className);
        this.events.pop();
        if (event.target.classList.contains(className)) {
          event.target.classList.remove(className);
        } else {
          event.target.classList.add(className);
        }
        this.criteriaId = criteria.id;
        this.criteriaToUpdate = criteria;
      }
    } else {
      this.criteriaToUpdate = criteria;
    }

    this.events.push(event);

    if (this.criteriaToUpdate) {
      this.ToUpdate = null;
      this.updateConfirm = true;
      this.criteriaId = '';
    }
  }

  modifyCriteriaForWaitingRecalculate(searchCriteria: SearchCriteriaHistory) {
    searchCriteria.searchCriteriaList.forEach((searchCriteria) => {
      if (searchCriteria.criteria === WAITING_RECALCULATE) {
        searchCriteria.criteria = ORIGIN_WAITING_RECALCULATE;
        searchCriteria.values.forEach((value) => {
          value.id = ORIGIN_WAITING_RECALCULATE;
        });
      }
    });
  }

  createNewCriteria() {
    this.ToUpdate = false;
  }

  cancel() {
    this.updateConfirm = false;
    this.criteriaToUpdate = null;
    this.ToUpdate = true;
  }

  update() {
    this.criteriaToUpdate.searchCriteriaList = this.searchCriteriaHistory.searchCriteriaList;
    this.criteriaToUpdate.savingDate = new Date().toISOString();
    this.modifyCriteriaForWaitingRecalculate(this.criteriaToUpdate);
    this.updateSearchCriteriaHistorySubscription = this.searchCriteriaSaverService
      .updateSearchCriteriaHistory(this.criteriaToUpdate)
      .subscribe(
        () => {
          this.dialogRef.close(true);
          this.snackBarService.open({
            message: 'ARCHIVE_SEARCH.SEARCH_CRITERIA_SAVER.SAVED_WITH_SUCCESS',
            translateParams: { name: this.criteriaToUpdate.name },
            duration: 10_000,
          });
        },
        (error) => {
          this.snackBarService.open({
            message: error.error.message,
            translate: false,
            duration: 10_000,
          });
        },
      );
  }

  getNbFilters(criteria: SearchCriteriaHistory): number {
    return this.archiveExchangeDataService.nbFilters(criteria);
  }

  closeSaveCriteriaForm() {
    this.dialogRef.close(true);
  }

  getCategoryName(categoryEnum: SearchCriteriaTypeEnum): string {
    return SearchCriteriaTypeEnum[categoryEnum];
  }

  /**
   * Computes the display list of search criteria values according an initial search criteria map.
   *
   * @param searchCriteriaMap The search criteria map.
   * @returns A list search criteria values of display.
   */
  private computeSearchCriterias(searchCriteriaMap: Map<string, CriteriaSearchCriteria>): DisplaySearchCriteria[] {
    if (!searchCriteriaMap) {
      return [];
    }
    return [...searchCriteriaMap.values()]
      .map((searchCriteria) => {
        const { dataType, category, keyTranslated, key, keyLabel, values } = searchCriteria;
        const categoryName = this.getCategoryName(category);
        const label =
          keyLabel ?? (keyTranslated ? this.translatePipe.transform(`ARCHIVE_SEARCH.SEARCH_CRITERIA_FILTER.${categoryName}.${key}`) : key);
        const tooltip = label;

        return values.map((searchCriteriaValue) => {
          let value = null;

          switch (dataType) {
            case 'STRING':
              const translationKeys = [
                `ARCHIVE_SEARCH.SEARCH_CRITERIA_FILTER.${categoryName}.${searchCriteriaValue.label}`,
                `ARCHIVE_SEARCH.SEARCH_CRITERIA_FILTER.${categoryName}.${searchCriteriaValue.value.value}`,
                `ARCHIVE_SEARCH.SEARCH_CRITERIA_FILTER.${categoryName}.${category}`,
              ];
              const translation = this.getFirstTranslated(translationKeys);
              const hasLabel = !!searchCriteriaValue.label;

              if (translation) {
                value = translation;
              } else if (hasLabel) {
                value = searchCriteriaValue.label;
              } else {
                value = this.translatePipe.transform('ARCHIVE_SEARCH.SEARCH_CRITERIA_SAVER.NO_VALUE_FOUND_TO_DISPLAY');
              }

              break;
            case 'DATE':
              value = this.datePipe.transform(searchCriteriaValue.value.value, 'dd/MM/yyyy');
              break;
            case 'INTERVAL':
              const beginDate = this.datePipe.transform(searchCriteriaValue.value.beginInterval, 'dd/MM/yyyy');
              const endDate = this.datePipe.transform(searchCriteriaValue.value.endInterval, 'dd/MM/yyyy');
              const between = this.translatePipe.transform('ARCHIVE_SEARCH.SEARCH_CRITERIA_BETWEEN');
              const and = this.translatePipe.transform('ARCHIVE_SEARCH.SEARCH_CRITERIA_AND');
              const greaterThanOrEqual = this.translatePipe.transform('ARCHIVE_SEARCH.SEARCH_CRITERIA_GTE');
              const lesserThanOrEqual = this.translatePipe.transform('ARCHIVE_SEARCH.SEARCH_CRITERIA_LTE');

              if (beginDate && endDate) value = `${between} ${beginDate} ${and} ${endDate}`;
              else if (beginDate && !endDate) value = `${greaterThanOrEqual} ${beginDate}`;
              else if (!beginDate && endDate) value = `${lesserThanOrEqual} ${endDate}`;
              else throw new Error('Interval without beginDate and endDate');

              break;
            default:
              throw new Error('Data type not supported');
          }

          return {
            category: categoryName,
            label,
            tooltip,
            type: dataType,
            value,
            searchCriteria,
          };
        });
      })
      .reduce((acc, cur: any | any[]) => {
        if (Array.isArray(cur)) {
          const array: any[] = cur as any[];

          return [...acc, ...array];
        }

        return [...acc, cur];
      }, []);
  }

  /**
   * Try to translate a list of translation key.
   *
   * @param translationKeys A list of translation key.
   * @returns The first successfully translated key.
   */
  private getFirstTranslated(translationKeys: string[]): string | null {
    for (const translationKey of translationKeys) {
      const translation = this.translatePipe.transform(translationKey);
      const isTranslated = translation !== translationKey;

      if (isTranslated) return translation;
    }

    return null;
  }
}

interface DisplaySearchCriteria {
  category: string;
  label: string;
  tooltip: string;
  type: string;
  value: string;
}
