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
import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { SearchCriteriaHistory, SearchCriteriaSaverService } from 'vitamui-library';

/** The saved search criteria of the collect feature are stored with its own API. */
describe('SearchCriteriaSaverService of the collect feature', () => {
  let service: SearchCriteriaSaverService;
  let httpTestingController: HttpTestingController;

  const searchCriteriaHistory: SearchCriteriaHistory = {
    id: 'saveSearchCriteriaId',
    name: 'saveSearchCriteriaName',
    userId: 'userId',
    savingDate: '02/05/2022',
    searchCriteriaList: [],
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    httpTestingController = TestBed.inject(HttpTestingController);
    service = TestBed.inject(SearchCriteriaSaverService);
  });

  afterEach(() => httpTestingController.verify());

  it('should call GET /fake-api/projects/archive-units/searchcriteriahistory', () => {
    let result: SearchCriteriaHistory[];
    service.getSearchCriteriaHistory().subscribe((response) => (result = response));
    const req = httpTestingController.expectOne('/fake-api/projects/archive-units/searchcriteriahistory');
    expect(req.request.method).toEqual('GET');
    req.flush([searchCriteriaHistory]);
    expect(result).toEqual([searchCriteriaHistory]);
  });

  it('should call POST /fake-api/projects/archive-units/searchcriteriahistory', () => {
    let result: SearchCriteriaHistory;
    service.saveSearchCriteriaHistory(searchCriteriaHistory).subscribe((response) => (result = response));
    const req = httpTestingController.expectOne('/fake-api/projects/archive-units/searchcriteriahistory');
    expect(req.request.method).toEqual('POST');
    req.flush(searchCriteriaHistory);
    expect(result).toEqual(searchCriteriaHistory);
  });

  it('should call PUT /fake-api/projects/archive-units/searchcriteriahistory/saveSearchCriteriaId', () => {
    let result: SearchCriteriaHistory;
    service.updateSearchCriteriaHistory(searchCriteriaHistory).subscribe((response) => (result = response));
    const req = httpTestingController.expectOne('/fake-api/projects/archive-units/searchcriteriahistory/saveSearchCriteriaId');
    expect(req.request.method).toEqual('PUT');
    req.flush(searchCriteriaHistory);
    expect(result).toEqual(searchCriteriaHistory);
  });

  it('should call DELETE /fake-api/projects/archive-units/searchcriteriahistory/saveSearchCriteriaId', () => {
    service.deleteSearchCriteriaHistory('saveSearchCriteriaId').subscribe();
    const req = httpTestingController.expectOne('/fake-api/projects/archive-units/searchcriteriahistory/saveSearchCriteriaId');
    expect(req.request.method).toEqual('DELETE');
    req.flush(null);
  });
});
