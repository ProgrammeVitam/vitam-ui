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

import { TestBed } from '@angular/core/testing';
import { firstValueFrom, Observable } from 'rxjs';
import {
  CriteriaSearchCriteria,
  SearchCriteriaAddAction,
  SearchCriteriaRemoveAction,
} from '../../../../app/modules/models/criteria/search-criteria.interface';
import { SearchCriteriaHistory } from '../../../../app/modules/models/criteria/search-criteria-history.interface';
import { QueryParamsService } from '../../../../app/modules/url/query-params.service';
import { Direction } from '../../../../app/modules/vitamui-table/direction.enum';
import { ArchiveSharedDataService } from './archive-shared-data.service';

describe('ArchiveSharedDataService', () => {
  let service: ArchiveSharedDataService;
  let builder: { addQueryParam: ReturnType<typeof vi.fn>; removeQueryParam: ReturnType<typeof vi.fn>; navigate: ReturnType<typeof vi.fn> };

  const history = (id: string, savingDate: string): SearchCriteriaHistory => ({ id, name: id, savingDate, searchCriteriaList: [] });

  const addAction = (id: string, value: string, extra: Partial<SearchCriteriaAddAction['valueElt']> = {}): SearchCriteriaAddAction => ({
    keyElt: 'key',
    valueElt: { id, value, ...extra },
    labelElt: 'label',
    keyTranslated: false,
    operator: 'EQ',
    category: null,
    valueTranslated: false,
    dataType: 'STRING',
  });

  beforeEach(() => {
    builder = { addQueryParam: vi.fn(), removeQueryParam: vi.fn(), navigate: vi.fn() };
    TestBed.configureTestingModule({
      providers: [ArchiveSharedDataService, { provide: QueryParamsService, useValue: { builder: () => builder } }],
    });
    service = TestBed.inject(ArchiveSharedDataService);
  });

  it.each<[string, (value: any) => void, () => Observable<any>, any]>([
    ['rule category', (value) => service.emitRuleCategory(value), () => service.getRuleCategory(), 'AccessRule'],
    ['filing holding nodes', (value) => service.emitFilingHoldingNodes(value), () => service.getFilingHoldingNodes(), [{ id: 'node' }]],
    ['selected unit', (value) => service.emitSelectedUnit(value), () => service.selectedUnit$, { '#id': 'unit' }],
    ['node', (value) => service.emitNode(value), () => service.getNodes(), { id: 'node', checked: true }],
    ['target node', (value) => service.emitNodeTarget(value), () => service.getNodesTarget(), 'nodeId'],
    ['facets', (value) => service.emitFacets(value), () => service.getFacets(), [{ node: 'node', count: 1 }]],
    ['total results', (value) => service.emitTotalResults(value), () => service.getTotalResults(), 42],
    ['toggle', (value) => service.emitToggle(value), () => service.getToggle(), false],
    ['search criterias', (value) => service.emitSearchCriterias(value), () => service.getSearchCriterias(), { criteriaList: [] }],
    ['archive unit title', (value) => service.emitArchiveUnitTitle(value), () => service.getArchiveUnitTitle(), 'Title'],
    [
      'search criteria history',
      (value) => service.emitSearchCriteriaHistory(value),
      () => service.getSearchCriteriaHistoryShared(),
      history('h1', '2024-01-01'),
    ],
    [
      'all search criteria history',
      (value) => service.emitAllSearchCriteriaHistory(value),
      () => service.getAllSearchCriteriaHistoryShared(),
      [history('h1', '2024-01-01')],
    ],
    [
      'number of units without attachment',
      (value) => service.emitNumberOfAUsWithoutAttachment(value),
      () => service.numberOfAUsWithoutAttachment$,
      7,
    ],
    [
      'appraisal action from main',
      (value) => service.sendAppraisalFromMainSearchCriteriaAction(value),
      () => service.appraisalFromMainSearchCriteriaObservable,
      { keyElt: 'appraisal' },
    ],
    [
      'storage action from main',
      (value) => service.sendStorageFromMainSearchCriteriaAction(value),
      () => service.storageFromMainSearchCriteriaObservable,
      { keyElt: 'storage' },
    ],
    [
      'access action from main',
      (value) => service.sendAccessFromMainSearchCriteriaAction(value),
      () => service.accessFromMainSearchCriteriaObservable,
      { keyElt: 'access' },
    ],
    [
      'reuse action from main',
      (value) => service.sendReuseFromMainSearchCriteriaAction(value),
      () => service.reuseFromMainSearchCriteriaObservable,
      { keyElt: 'reuse' },
    ],
    [
      'dissemination action from main',
      (value) => service.sendDisseminationFromMainSearchCriteriaAction(value),
      () => service.disseminationFromMainSearchCriteriaObservable,
      { keyElt: 'dissemination' },
    ],
  ])('should share the %s', async (_, emit, get, value) => {
    emit(value);

    expect(await firstValueFrom(get())).toEqual(value);
  });

  it('should share the search criteria', async () => {
    const searchCriteria = new Map<string, CriteriaSearchCriteria>([['Title', { key: 'Title' } as CriteriaSearchCriteria]]);

    service.emitSearchCriteriaChange(searchCriteria);

    expect(service.searchCriteria).toBe(searchCriteria);
    expect(await firstValueFrom(service.searchCriteria$)).toBe(searchCriteria);
  });

  it('should have empty initial values', async () => {
    expect(await firstValueFrom(service.receiveAppraisalSearchCriteriaSubject())).toBeNull();
    expect(await firstValueFrom(service.receiveAccessSearchCriteriaSubject())).toBeNull();
    expect(await firstValueFrom(service.receiveSimpleSearchCriteriaSubject())).toBeNull();
    expect(await firstValueFrom(service.receiveRemoveFromChildSearchCriteriaSubject())).toBeNull();
    expect(await firstValueFrom(service.getToggle())).toBe(true);
    expect(service.searchCriteria).toBeNull();
  });

  it('should count the filters of a saved search', () => {
    expect(service.nbFilters({ ...history('h', '2024-01-01'), searchCriteriaList: [] })).toEqual(0);
    expect(
      service.nbFilters({
        ...history('h', '2024-01-01'),
        searchCriteriaList: [{ values: [{ id: 'a' }, { id: 'b' }] }, { values: [{ id: 'c' }] }] as any,
      }),
    ).toEqual(3);
  });

  it('should sort the saved searches by saving date', () => {
    const older = history('older', '2020-01-01T00:00:00Z');
    const newer = history('newer', '2024-01-01T00:00:00Z');

    expect(service.sort(Direction.ASCENDANT, [older, newer]).map(({ id }) => id)).toEqual(['newer', 'older']);
    expect(service.sort(Direction.DESCENDANT, [newer, older]).map(({ id }) => id)).toEqual(['older', 'newer']);
    expect(service.sort(null, [older, newer]).map(({ id }) => id)).toEqual(['older', 'newer']);
  });

  it('should add the search criteria to the URL and share them', () => {
    const received: SearchCriteriaAddAction[] = [];
    service.receiveSimpleSearchCriteriaSubject().subscribe((action) => received.push(action));
    const title = addAction('Title', 'my title');
    const virtualNode = addAction('VIRTUAL', 'virtualNodeId', {
      virtualNodeRealParentId: 'parentId',
      virtualNodeRealParentTitle: 'Parent',
    });

    service.addSimpleSearchCriteriaSubjects([title, virtualNode]);

    expect(builder.addQueryParam).toHaveBeenNthCalledWith(1, 'Title', 'my title');
    expect(builder.addQueryParam).toHaveBeenNthCalledWith(2, 'VIRTUAL', 'virtualNodeId/parentId/Parent');
    expect(builder.navigate).toHaveBeenCalledOnce();
    expect(builder.navigate).toHaveBeenCalledWith({ replaceUrl: false });
    expect(received).toEqual([null, title, virtualNode]);
  });

  it('should add one search criteria', () => {
    const title = addAction('Title', 'my title');

    service.addSimpleSearchCriteriaSubject(title);

    expect(builder.addQueryParam).toHaveBeenCalledWith('Title', 'my title');
    expect(builder.navigate).toHaveBeenCalledOnce();
  });

  it.each([
    ['a search criteria', { id: 'Title', value: 'my title' }, 'my title'],
    [
      'a virtual node',
      { id: 'VIRTUAL', value: 'virtualNodeId', virtualNodeRealParentId: 'parentId', virtualNodeRealParentTitle: 'Parent' },
      'virtualNodeId/parentId/Parent',
    ],
  ])('should remove %s from the URL and share it', async (_, valueElt, removedValue) => {
    const action = { keyElt: 'key', valueElt } as SearchCriteriaRemoveAction;

    service.sendRemoveFromChildSearchCriteriaAction(action);

    expect(builder.removeQueryParam).toHaveBeenCalledWith(valueElt.id, removedValue);
    expect(builder.navigate).toHaveBeenCalledWith({ replaceUrl: false });
    expect(await firstValueFrom(service.receiveRemoveFromChildSearchCriteriaSubject())).toBe(action);
  });
});
