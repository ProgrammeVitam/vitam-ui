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
import { NO_ERRORS_SCHEMA } from '@angular/compiler';
import { Pipe, PipeTransform } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { of, Subject, throwError } from 'rxjs';
import { CriteriaDataType, CriteriaOperator } from '../../../../app/modules/models/criteria/criteria.enums';
import { InjectorModule } from '../../../../app/modules/helper/injector.module';
import { LoggerModule } from '../../../../app/modules/logger/logger.module';
import { SearchCriteriaEltements, SearchCriteriaHistory } from '../../../../app/modules/models/criteria/search-criteria-history.interface';
import {
  CriteriaSearchCriteria,
  SearchCriteriaStatusEnum,
  SearchCriteriaTypeEnum,
  SearchCriteriaValue,
} from '../../../../app/modules/models/criteria/search-criteria.interface';
import { ORIGIN_WAITING_RECALCULATE, WAITING_RECALCULATE } from '../../../../app/modules/models/criteria/search-criteria-configs';
import { ConfirmDialogService } from '../../../../app/modules/components/common-confirm-dialog/confirm-dialog.service';
import { SnackBarService } from '../../../../app/modules/components/snack-bar/snack-bar.service';
import { ArchiveSharedDataService } from '../services/archive-shared-data.service';
import { SearchCriteriaSaverComponent } from './search-criteria-saver.component';
import { SearchCriteriaSaverService } from '../services/search-criteria-saver.service';

@Pipe({ name: 'truncate' })
class MockTruncatePipe implements PipeTransform {
  transform(value: number): number {
    return value;
  }
}

describe('SearchCriteriaSaverComponent', () => {
  let component: SearchCriteriaSaverComponent;
  let fixture: ComponentFixture<SearchCriteriaSaverComponent>;

  const matDialogRefSpy = {
    open: vi.fn().mockName('MatDialogRef.open'),
  };
  matDialogRefSpy.open.mockReturnValue({ afterClosed: () => of(true) });

  const matDialogSpy = {
    open: vi.fn().mockName('MatDialog.open'),
  };
  matDialogSpy.open.mockReturnValue({ afterClosed: () => of(true) });

  const SearchCriteriaSaverServiceStub = {
    getSearchCriteriaHistory: () => of([]),
    deleteSearchCriteriaHistory: () => of(),
    updateSearchCriteriaHistory: () => of(),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InjectorModule, LoggerModule.forRoot(), SearchCriteriaSaverComponent, MockTruncatePipe],
      providers: [
        ArchiveSharedDataService,
        DatePipe,
        { provide: MatDialogRef, useValue: matDialogRefSpy },
        { provide: MatDialog, useValue: matDialogRefSpy },
        { provide: SearchCriteriaSaverService, useValue: SearchCriteriaSaverServiceStub },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({ tenantIdentifier: 1 }),
            data: of({ appId: 'ARCHIVE_SEARCH_MANAGEMENT_APP' }),
            snapshot: { data: { appId: 'ARCHIVE_SEARCH_MANAGEMENT_APP' } },
          },
        },
        { provide: SnackBarService, useValue: {} },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SearchCriteriaSaverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(component.searchCriteriaForm.name().value()).toEqual('');
  });

  it('should create new searchCriteria', () => {
    component.createNewCriteria();
    expect(component.ToUpdate).toBeFalsy();
  });

  it('savingDate of each criteria save should not be null', () => {
    // Given
    let searchCriteriaHistory: SearchCriteriaHistory;
    const criteriaList: SearchCriteriaEltements[] = [];
    searchCriteriaHistory = {
      id: 'id ',
      name: 'save name',
      savingDate: new Date().toISOString(),
      searchCriteriaList: criteriaList,
    };

    // When
    component.searchCriteriaHistory = searchCriteriaHistory;
    component.criteriaToUpdate = searchCriteriaHistory;

    component.update();

    // Then
    expect(component.criteriaToUpdate.savingDate).toBeDefined();
    expect(component.criteriaToUpdate.savingDate).not.toBeNull();
  });

  it('should call updateSearchCriteriaHistory', () => {
    // Gievn
    const criteriaToUpdate: SearchCriteriaHistory = {
      id: 'criteriaToUpdateId',
      name: 'criteriaToUpdateName',
      userId: 'userId',
      savingDate: 'criteriaToUpdateDate',
      searchCriteriaList: [],
    };
    const searchCriteriaHistory: SearchCriteriaHistory = {
      id: 'searchCriteriaSavedId',
      name: 'searchCriteriaSaveedName',
      userId: 'userId',
      savingDate: new Date().toISOString(),
      searchCriteriaList: [],
    };
    vi.spyOn(SearchCriteriaSaverServiceStub, 'updateSearchCriteriaHistory');

    // When
    component.criteriaToUpdate = criteriaToUpdate;
    component.searchCriteriaHistory = searchCriteriaHistory;
    component.update();

    // Then
    expect(SearchCriteriaSaverServiceStub.updateSearchCriteriaHistory).toHaveBeenCalled();
  });

  it('should initialize value parameters after cancel action', () => {
    component.cancel();

    expect(component.criteriaToUpdate).toBeNull();
    expect(component.updateConfirm).toBeFalsy();
    expect(component.ToUpdate).toBeTruthy();
  });

  it('should return APPRAISAL_RULE', () => {
    const APPRAISAL_RULE = 'APPRAISAL_RULE';
    const response = component.getCategoryName(SearchCriteriaTypeEnum.APPRAISAL_RULE);
    expect(response).not.toBeNull();
    expect(response).toEqual(APPRAISAL_RULE);
  });

  describe('DOM', () => {
    it('should have 3 rows ', () => {
      // When
      const nativeElement = fixture.nativeElement;
      const elementRow = nativeElement.querySelectorAll('.row');

      // Then
      expect(elementRow.length).toBe(3);
    });
  });

  describe('filters size', () => {
    let searchCriteriaHistory$: SearchCriteriaHistory[] = [];
    let criteriaList$: SearchCriteriaEltements[] = [];
    beforeEach(() => {
      // Given
      criteriaList$ = [
        {
          criteria: 'Title',
          values: [
            { value: 'vdsvdv', id: 'vdsvdv' },
            { value: 'dfbdfd', id: 'dfbdfd' },
          ],
          category: 'FIELDS',
          dataType: CriteriaDataType.STRING,
          operator: CriteriaOperator.EQ,
          keyTranslated: false,
          valueTranslated: false,
        },
        {
          criteria: 'Description',
          values: [{ value: 'dfddfgdfdgg', id: 'dfddfgdfdgg' }],
          category: 'FIELDS',
          dataType: CriteriaDataType.STRING,
          operator: CriteriaOperator.EQ,
          keyTranslated: false,
          valueTranslated: false,
        },
        {
          criteria: '#opi',
          values: [
            { value: 'dfgdfgdfgdfgdfgfdg', id: 'dfgdfgdfgdfgdfgfdg' },
            { value: 'gggggggggg', id: 'gggggggggg' },
          ],
          category: 'FIELDS',
          dataType: CriteriaDataType.STRING,
          operator: CriteriaOperator.EQ,
          keyTranslated: false,
          valueTranslated: false,
        },
        {
          criteria: 'NODE',
          values: [
            { value: 'node1', id: 'node1' },
            { value: 'node2', id: 'node2' },
            { value: 'node3', id: 'node3' },
          ],
          category: 'NODES',
          dataType: CriteriaDataType.STRING,
          operator: CriteriaOperator.EQ,
          keyTranslated: false,
          valueTranslated: false,
        },
      ];

      searchCriteriaHistory$ = [
        {
          id: 'id1',
          name: 'First Svae',
          savingDate: new Date().toISOString(),
          searchCriteriaList: criteriaList$,
        },
        {
          id: 'id2',
          name: 'Second Svae',
          savingDate: new Date().toISOString(),
          searchCriteriaList: criteriaList$,
        },
      ];
    });

    it('should get filters size searchCriteria', () => {
      const filterSize = component.getNbFilters(searchCriteriaHistory$[0]);
      expect(filterSize).toEqual(8);
    });
  });

  describe('keyLabel display', () => {
    let keyLabelFixture: ComponentFixture<SearchCriteriaSaverComponent>;
    let keyLabelComponent: SearchCriteriaSaverComponent;

    const buildOriginalSearchCriteria = (keyLabel?: string) =>
      new Map<string, CriteriaSearchCriteria>([
        [
          'Extended.Ext1',
          {
            key: 'Extended.Ext1',
            keyLabel,
            operator: CriteriaOperator.EQ,
            category: SearchCriteriaTypeEnum.FIELDS,
            keyTranslated: false,
            valueTranslated: false,
            dataType: CriteriaDataType.STRING,
            values: [
              {
                value: { id: 'foo', value: 'foo' },
                label: 'foo',
                status: SearchCriteriaStatusEnum.INCLUDED,
                keyTranslated: false,
                valueTranslated: false,
              },
            ],
          },
        ],
      ]);

    const configureWithOriginalSearchCriteria = async (originalSearchCriteria: Map<string, CriteriaSearchCriteria>) => {
      TestBed.resetTestingModule();
      await TestBed.configureTestingModule({
        imports: [InjectorModule, LoggerModule.forRoot(), SearchCriteriaSaverComponent, MockTruncatePipe],
        providers: [
          provideTranslateService(),
          ArchiveSharedDataService,
          DatePipe,
          { provide: MatDialogRef, useValue: matDialogRefSpy },
          { provide: MatDialog, useValue: matDialogRefSpy },
          { provide: SearchCriteriaSaverService, useValue: SearchCriteriaSaverServiceStub },
          { provide: MAT_DIALOG_DATA, useValue: { originalSearchCriteria } },
          {
            provide: ActivatedRoute,
            useValue: {
              params: of({ tenantIdentifier: 1 }),
              data: of({ appId: 'ARCHIVE_SEARCH_MANAGEMENT_APP' }),
              snapshot: { data: { appId: 'ARCHIVE_SEARCH_MANAGEMENT_APP' } },
            },
          },
          { provide: SnackBarService, useValue: {} },
        ],
        schemas: [NO_ERRORS_SCHEMA],
      }).compileComponents();
      keyLabelFixture = TestBed.createComponent(SearchCriteriaSaverComponent);
      keyLabelComponent = keyLabelFixture.componentInstance;
      keyLabelFixture.detectChanges();
    };

    it('should use the keyLabel as display label instead of the translated key when set', async () => {
      await configureWithOriginalSearchCriteria(buildOriginalSearchCriteria('My external field (Extension)'));

      expect(keyLabelComponent.displaySearchCriterias[0].label).toEqual('My external field (Extension)');
    });

    it('should fall back to the raw key when no keyLabel is set', async () => {
      await configureWithOriginalSearchCriteria(buildOriginalSearchCriteria(undefined));

      expect(keyLabelComponent.displaySearchCriterias[0].label).toEqual('Extended.Ext1');
    });
  });
});

describe('SearchCriteriaSaverComponent behaviour', () => {
  let component: SearchCriteriaSaverComponent;
  let fixture: ComponentFixture<SearchCriteriaSaverComponent>;
  let dialogRef: { close: ReturnType<typeof vi.fn> };
  let searchCriteriaSaverService: {
    saveSearchCriteriaHistory: ReturnType<typeof vi.fn>;
    updateSearchCriteriaHistory: ReturnType<typeof vi.fn>;
  };
  let snackBarService: { open: ReturnType<typeof vi.fn> };
  let confirmDialogService: { confirmBeforeClosing: ReturnType<typeof vi.fn> };
  let archiveSharedDataService: ArchiveSharedDataService;

  const waitingRecalculateCriteria = (): SearchCriteriaEltements => ({
    criteria: WAITING_RECALCULATE,
    values: [{ id: WAITING_RECALCULATE, value: 'true' }],
    category: 'FIELDS',
    dataType: CriteriaDataType.STRING,
    operator: CriteriaOperator.EQ,
    keyTranslated: false,
    valueTranslated: false,
  });

  const history = (id: string, savingDate: string, searchCriteriaList: SearchCriteriaEltements[] = []): SearchCriteriaHistory => ({
    id,
    name: `name ${id}`,
    savingDate,
    searchCriteriaList,
  });

  const searchCriteria = (
    key: string,
    dataType: string,
    values: Partial<SearchCriteriaValue>[],
    keyTranslated = false,
    category = SearchCriteriaTypeEnum.FIELDS,
  ): CriteriaSearchCriteria => ({
    key,
    operator: CriteriaOperator.EQ,
    category,
    values: values as SearchCriteriaValue[],
    keyTranslated,
    valueTranslated: false,
    dataType,
  });

  function createComponent(data: any = {}, histories: SearchCriteriaHistory[] = null) {
    dialogRef = { close: vi.fn() };
    searchCriteriaSaverService = { saveSearchCriteriaHistory: vi.fn(), updateSearchCriteriaHistory: vi.fn() };
    snackBarService = { open: vi.fn() };
    confirmDialogService = { confirmBeforeClosing: vi.fn() };
    TestBed.configureTestingModule({
      imports: [SearchCriteriaSaverComponent],
      providers: [
        ArchiveSharedDataService,
        DatePipe,
        { provide: MatDialogRef, useValue: dialogRef },
        { provide: SearchCriteriaSaverService, useValue: searchCriteriaSaverService },
        { provide: MAT_DIALOG_DATA, useValue: data },
        { provide: SnackBarService, useValue: snackBarService },
        { provide: ConfirmDialogService, useValue: confirmDialogService },
      ],
    });
    archiveSharedDataService = TestBed.inject(ArchiveSharedDataService);
    if (histories) {
      archiveSharedDataService.emitAllSearchCriteriaHistory(histories);
    }
    const translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('fr', {
      ARCHIVE_SEARCH: {
        SEARCH_CRITERIA_FILTER: { FIELDS: { TITLE: 'Intitulé', translatedLabel: 'Libellé traduit' } },
        SEARCH_CRITERIA_BETWEEN: 'entre',
        SEARCH_CRITERIA_AND: 'et',
        SEARCH_CRITERIA_GTE: 'après',
        SEARCH_CRITERIA_LTE: 'avant',
        SEARCH_CRITERIA_SAVER: { NO_VALUE_FOUND_TO_DISPLAY: 'Aucune valeur' },
      },
    });
    translateService.use('fr');
    fixture = TestBed.createComponent(SearchCriteriaSaverComponent);
    component = fixture.componentInstance;
  }

  it('should initialize from the dialog data and sort the saved search criteria', () => {
    const older = history('older', '2020-01-01T00:00:00Z');
    const newer = history('newer', '2024-01-01T00:00:00Z');
    const searchCriteriaHistory = history('current', '2024-06-01T00:00:00Z');

    createComponent({ criteria: 'criteria', searchCriteriaHistory, nbCriterias: 3 }, [older, newer]);

    expect(component.criteria).toEqual('criteria');
    expect(component.searchCriteriaHistory).toBe(searchCriteriaHistory);
    expect(component.nbCriterias).toEqual(3);
    expect(component.displaySearchCriterias).toEqual([]);
    expect(component.searchCriteriaHistories.map(({ id }) => id)).toEqual(['newer', 'older']);
  });

  describe('display of the search criteria', () => {
    function display(criteria: CriteriaSearchCriteria[]) {
      createComponent({ originalSearchCriteria: new Map(criteria.map((criterion) => [criterion.key, criterion])) });
      return component.displaySearchCriterias.map(({ label, value, category, type }: any) => ({ label, value, category, type }));
    }

    it('should display the string values with their translation, their label or a default text', () => {
      expect(
        display([
          searchCriteria('TITLE', 'STRING', [{ label: 'translatedLabel', value: { id: 'id1', value: 'v1' } }], true),
          searchCriteria('Description', 'STRING', [
            { label: 'raw label', value: { id: 'id2', value: 'v2' } },
            { value: { id: 'id3', value: 'v3' } },
          ]),
        ]),
      ).toEqual([
        { label: 'Intitulé', value: 'Libellé traduit', category: 'FIELDS', type: 'STRING' },
        { label: 'Description', value: 'raw label', category: 'FIELDS', type: 'STRING' },
        { label: 'Description', value: 'Aucune valeur', category: 'FIELDS', type: 'STRING' },
      ]);
    });

    it('should display the dates and the intervals', () => {
      expect(
        display([
          searchCriteria('StartDate', 'DATE', [{ value: { id: 'd', value: '2024-03-15' } }]),
          searchCriteria('EndDate', 'INTERVAL', [
            { value: { id: 'i1', beginInterval: '2024-01-01', endInterval: '2024-12-31' } },
            { value: { id: 'i2', beginInterval: '2024-01-01' } },
            { value: { id: 'i3', endInterval: '2024-12-31' } },
          ]),
        ]).map(({ value }) => value),
      ).toEqual(['15/03/2024', 'entre 01/01/2024 et 31/12/2024', 'après 01/01/2024', 'avant 31/12/2024']);
    });

    it('should reject an interval without dates', () => {
      expect(() => display([searchCriteria('EndDate', 'INTERVAL', [{ value: { id: 'i' } }])])).toThrowError(
        'Interval without beginDate and endDate',
      );
    });

    it('should reject an unsupported data type', () => {
      expect(() => display([searchCriteria('Other', 'BOOLEAN', [{ value: { id: 'b', value: 'true' } }])])).toThrowError(
        'Data type not supported',
      );
    });
  });

  describe('onSubmit', () => {
    it('should save the search criteria with the given name', () => {
      const searchCriteriaHistory = history(undefined, '2024-06-01T00:00:00Z', [waitingRecalculateCriteria()]);
      createComponent({ searchCriteriaHistory });
      searchCriteriaSaverService.saveSearchCriteriaHistory.mockReturnValue(of({ id: 'savedId', name: 'My search' }));
      const emitSearchCriteriaHistory = vi.spyOn(archiveSharedDataService, 'emitSearchCriteriaHistory');
      component.searchCriteriaForm.name().value.set('My search');

      component.onSubmit();

      expect(searchCriteriaSaverService.saveSearchCriteriaHistory).toHaveBeenCalledWith(searchCriteriaHistory);
      expect(searchCriteriaHistory.name).toEqual('My search');
      expect(searchCriteriaHistory.id).toEqual('savedId');
      expect(searchCriteriaHistory.searchCriteriaList[0].criteria).toEqual(ORIGIN_WAITING_RECALCULATE);
      expect(searchCriteriaHistory.searchCriteriaList[0].values[0].id).toEqual(ORIGIN_WAITING_RECALCULATE);
      expect(emitSearchCriteriaHistory).toHaveBeenCalledWith(searchCriteriaHistory);
      expect(dialogRef.close).toHaveBeenCalledWith(true);
      expect(snackBarService.open).toHaveBeenCalledWith({
        message: 'ARCHIVE_SEARCH.SEARCH_CRITERIA_SAVER.SAVED_WITH_SUCCESS',
        translateParams: { name: 'My search' },
        duration: 10_000,
      });
    });

    it('should display the error when the search criteria cannot be saved', () => {
      createComponent({ searchCriteriaHistory: history(undefined, '2024-06-01T00:00:00Z') });
      searchCriteriaSaverService.saveSearchCriteriaHistory.mockReturnValue(throwError(() => ({ error: { message: 'Save failed' } })));

      component.onSubmit();

      expect(dialogRef.close).toHaveBeenCalledWith(false);
      expect(snackBarService.open).toHaveBeenCalledWith({ message: 'Save failed', translate: false, duration: 10_000 });
    });
  });

  describe('update', () => {
    it('should replace the criteria of the selected saved search', () => {
      const searchCriteriaHistory = history('current', '2024-06-01T00:00:00Z', [waitingRecalculateCriteria()]);
      createComponent({ searchCriteriaHistory });
      searchCriteriaSaverService.updateSearchCriteriaHistory.mockReturnValue(of({}));
      const criteriaToUpdate = history('saved', '2020-01-01T00:00:00Z');
      component.criteriaToUpdate = criteriaToUpdate;

      component.update();

      expect(searchCriteriaSaverService.updateSearchCriteriaHistory).toHaveBeenCalledWith(criteriaToUpdate);
      expect(criteriaToUpdate.searchCriteriaList).toBe(searchCriteriaHistory.searchCriteriaList);
      expect(criteriaToUpdate.searchCriteriaList[0].criteria).toEqual(ORIGIN_WAITING_RECALCULATE);
      expect(criteriaToUpdate.savingDate).not.toEqual('2020-01-01T00:00:00Z');
      expect(dialogRef.close).toHaveBeenCalledWith(true);
      expect(snackBarService.open).toHaveBeenCalledWith(expect.objectContaining({ translateParams: { name: 'name saved' } }));
    });

    it('should display the error when the saved search cannot be updated', () => {
      createComponent({ searchCriteriaHistory: history('current', '2024-06-01T00:00:00Z') });
      searchCriteriaSaverService.updateSearchCriteriaHistory.mockReturnValue(throwError(() => ({ error: { message: 'Update failed' } })));
      component.criteriaToUpdate = history('saved', '2020-01-01T00:00:00Z');

      component.update();

      expect(dialogRef.close).not.toHaveBeenCalled();
      expect(snackBarService.open).toHaveBeenCalledWith({ message: 'Update failed', translate: false, duration: 10_000 });
    });
  });

  describe('preUpdate', () => {
    const clickEvent = () => {
      const target = document.createElement('div');
      return { target };
    };

    beforeEach(() => createComponent({ searchCriteriaHistory: history('current', '2024-06-01T00:00:00Z') }));

    it('should select the first clicked saved search', () => {
      const criteria = history('saved1', '2020-01-01T00:00:00Z');

      component.preUpdate(criteria, clickEvent());

      expect(component.criteriaToUpdate).toBe(criteria);
      expect(component.ToUpdate).toBeNull();
      expect(component.updateConfirm).toBe(true);
      expect(component.criteriaId).toEqual('');
      expect(component.events.length).toBe(1);
    });

    it('should select another saved search and highlight it', () => {
      const firstEvent = clickEvent();
      firstEvent.target.classList.add('dynamic-color');
      const secondEvent = clickEvent();
      const criteria = history('saved2', '2020-01-01T00:00:00Z');
      component.preUpdate(history('saved1', '2020-01-01T00:00:00Z'), firstEvent);

      component.preUpdate(criteria, secondEvent);

      expect(firstEvent.target.classList.contains('dynamic-color')).toBe(false);
      expect(secondEvent.target.classList.contains('dynamic-color')).toBe(true);
      expect(component.criteriaToUpdate).toBe(criteria);
      expect(component.events).toEqual([secondEvent]);
    });

    it('should remove the highlight of an already highlighted saved search', () => {
      const secondEvent = clickEvent();
      secondEvent.target.classList.add('dynamic-color');
      component.preUpdate(history('saved1', '2020-01-01T00:00:00Z'), clickEvent());

      component.preUpdate(history('saved2', '2020-01-01T00:00:00Z'), secondEvent);

      expect(secondEvent.target.classList.contains('dynamic-color')).toBe(false);
    });

    it('should unselect the selected saved search when it is clicked again', () => {
      const event = clickEvent();
      event.target.classList.add('dynamic-color');
      const criteria = history('saved1', '2020-01-01T00:00:00Z');
      component.events = [clickEvent()];
      component.criteriaId = 'saved1';

      component.preUpdate(criteria, event);

      expect(event.target.classList.contains('dynamic-color')).toBe(false);
      expect(component.criteriaToUpdate).toBeNull();
      expect(component.criteriaId).toEqual('');
      expect(component.updateConfirm).toBe(false);
      expect(component.events).toEqual([event]);
    });
  });

  describe('closing', () => {
    beforeEach(() => createComponent({ searchCriteriaHistory: history('current', '2024-06-01T00:00:00Z') }));

    it('should close the dialog when the form is untouched', () => {
      component.onCancel();

      expect(dialogRef.close).toHaveBeenCalled();
      expect(confirmDialogService.confirmBeforeClosing).not.toHaveBeenCalled();
    });

    it('should confirm before closing the dialog when the form is dirty', () => {
      component.searchCriteriaForm.name().markAsDirty();

      component.onCancel();

      expect(confirmDialogService.confirmBeforeClosing).toHaveBeenCalledWith(dialogRef);
      expect(dialogRef.close).not.toHaveBeenCalled();
    });

    it('should close the dialog with a positive result', () => {
      component.closeSaveCriteriaForm();

      expect(dialogRef.close).toHaveBeenCalledWith(true);
    });

    it('should unsubscribe on destroy', () => {
      searchCriteriaSaverService.updateSearchCriteriaHistory.mockReturnValue(new Subject());
      component.criteriaToUpdate = history('saved', '2020-01-01T00:00:00Z');
      component.update();

      fixture.destroy();

      expect(component.updateSearchCriteriaHistorySubscription.closed).toBe(true);
    });
  });

  describe('DOM', () => {
    it('should display the saved searches that can be replaced', () => {
      const searchCriteriaHistory = history('current', '2024-06-01T00:00:00Z');
      createComponent({ searchCriteriaHistory }, [history('saved', '2020-01-01T00:00:00Z'), searchCriteriaHistory]);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelectorAll('vitamui-elements').length).toBe(1);
      expect(fixture.nativeElement.querySelector('.text.danger')).toBeNull();
    });

    it('should prevent from saving more than 10 searches', () => {
      createComponent(
        { searchCriteriaHistory: history('current', '2024-06-01T00:00:00Z') },
        Array.from({ length: 10 }, (_, index) => history(`saved${index}`, '2020-01-01T00:00:00Z')),
      );
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.text.danger')).not.toBeNull();
      expect(fixture.nativeElement.querySelector('button.btn.primary').disabled).toBe(true);
    });

    it('should display the new search form', () => {
      createComponent({ searchCriteriaHistory: history('current', '2024-06-01T00:00:00Z') }, []);
      component.createNewCriteria();
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('form')).not.toBeNull();
      expect(fixture.nativeElement.querySelector('vitamui-input')).not.toBeNull();
    });

    it('should display the confirmation of the replacement', () => {
      createComponent({ searchCriteriaHistory: history('current', '2024-06-01T00:00:00Z') }, []);
      component.preUpdate(history('saved', '2020-01-01T00:00:00Z'), { target: document.createElement('div') });
      fixture.detectChanges();

      expect(fixture.nativeElement.textContent).toContain('ARCHIVE_SEARCH.SEARCH_CRITERIA_SAVER.SAVE_REPLACE_CONFIRM_MESSAGE');
      expect(fixture.nativeElement.querySelector('.no-results-center')).not.toBeNull();
    });
  });
});
