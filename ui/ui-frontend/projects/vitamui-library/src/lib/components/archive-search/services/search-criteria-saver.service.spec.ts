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
import { of } from 'rxjs';
import { SearchCriteriaHistory } from '../../../../app/modules/models/criteria/search-criteria-history.interface';
import { SEARCH_CRITERIA_HISTORY_API, SearchCriteriaHistoryApi, SearchCriteriaSaverService } from './search-criteria-saver.service';

describe('SearchCriteriaSaverService', () => {
  let service: SearchCriteriaSaverService;
  let api: SearchCriteriaHistoryApi;

  const searchCriteriaHistory: SearchCriteriaHistory = {
    id: 'saveSearchCriteriaId',
    name: 'saveSearchCriteriaName',
    userId: 'userId',
    savingDate: '02/05/2022',
    searchCriteriaList: [],
  };

  beforeEach(() => {
    api = {
      getSearchCriteriaHistory: vi.fn(() => of([searchCriteriaHistory])),
      saveSearchCriteriaHistory: vi.fn(() => of(searchCriteriaHistory)),
      updateSearchCriteriaHistory: vi.fn(() => of(searchCriteriaHistory)),
      deleteSearchCriteriaHistory: vi.fn(() => of(undefined)),
    };
    TestBed.configureTestingModule({
      providers: [SearchCriteriaSaverService, { provide: SEARCH_CRITERIA_HISTORY_API, useValue: api }],
    });
    service = TestBed.inject(SearchCriteriaSaverService);
  });

  it('should get the search criteria history from the API of the feature', () => {
    let result: SearchCriteriaHistory[];
    service.getSearchCriteriaHistory().subscribe((response) => (result = response));
    expect(api.getSearchCriteriaHistory).toHaveBeenCalled();
    expect(result).toEqual([searchCriteriaHistory]);
  });

  it('should save a search criteria history with the API of the feature', () => {
    let result: SearchCriteriaHistory;
    service.saveSearchCriteriaHistory(searchCriteriaHistory).subscribe((response) => (result = response));
    expect(api.saveSearchCriteriaHistory).toHaveBeenCalledWith(searchCriteriaHistory);
    expect(result).toEqual(searchCriteriaHistory);
  });

  it('should update a search criteria history with the API of the feature', () => {
    let result: SearchCriteriaHistory;
    service.updateSearchCriteriaHistory(searchCriteriaHistory).subscribe((response) => (result = response));
    expect(api.updateSearchCriteriaHistory).toHaveBeenCalledWith(searchCriteriaHistory);
    expect(result).toEqual(searchCriteriaHistory);
  });

  it('should delete a search criteria history with the API of the feature', () => {
    service.deleteSearchCriteriaHistory('saveSearchCriteriaId').subscribe();
    expect(api.deleteSearchCriteriaHistory).toHaveBeenCalledWith('saveSearchCriteriaId');
  });
});
