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

import { Observable, of, timer } from 'rxjs';
import { map } from 'rxjs/operators';

import { InfiniteScrollTable } from './infinite-scroll-table';
import { SearchService } from './search.service';

class SearchServiceMock extends SearchService<any> {
  constructor() {
    super(null);
  }

  override search(): Observable<any[]> {
    return of(['value1', 'value2']);
  }

  override loadMore(): Observable<any[]> {
    return of(['value3', 'value4']);
  }
}

describe('InfiniteScrollTable', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('search', () => {
    it('should set the dataSource', async () => {
      const serviceMock = new SearchServiceMock();
      const infiniteScrollTable = new InfiniteScrollTable(serviceMock);
      vi.spyOn(serviceMock, 'search').mockReturnValue(timer(10).pipe(map(() => ['value1', 'value2'])));
      expect(infiniteScrollTable.pending()).toBe(false);
      infiniteScrollTable.search();
      expect(infiniteScrollTable.pending()).toBe(true);
      expect(serviceMock.search).toHaveBeenCalledTimes(1);
      await vi.advanceTimersByTimeAsync(10);
      expect(infiniteScrollTable.pending()).toBe(false);
      expect(infiniteScrollTable.dataSource()).toEqual(['value1', 'value2']);
    });

    it('should ignore the result once the table is destroyed', async () => {
      // A subclass closing updatedData when it is destroyed
      class DestroyableTable extends InfiniteScrollTable<any> {
        destroy() {
          this.updatedData.unsubscribe();
        }

        get updatedDataSubject() {
          return this.updatedData;
        }
      }
      const serviceMock = new SearchServiceMock();
      const infiniteScrollTable = new DestroyableTable(serviceMock);
      vi.spyOn(serviceMock, 'search').mockReturnValue(timer(10).pipe(map(() => ['value1'])));
      infiniteScrollTable.search();
      infiniteScrollTable.destroy();
      // next() throws an ObjectUnsubscribedError on a closed subject
      const next = vi.spyOn(infiniteScrollTable.updatedDataSubject, 'next');
      await vi.advanceTimersByTimeAsync(10);
      expect(next).not.toHaveBeenCalled();
      expect(infiniteScrollTable.pending()).toBe(false);
    });
  });

  describe('loadMore', () => {
    it('should set infiniteScrollDisabled to true', async () => {
      const bigList: any[] = [];
      for (let i = 0; i < 150; i++) {
        bigList.push('value' + i);
      }
      const serviceMock = new SearchServiceMock();
      const infiniteScrollTable = new InfiniteScrollTable(serviceMock);
      vi.spyOn(serviceMock, 'loadMore').mockReturnValue(timer(10).pipe(map(() => bigList)));
      expect(infiniteScrollTable.infiniteScrollDisabled()).toBe(false);
      expect(infiniteScrollTable.pending()).toBe(false);
      infiniteScrollTable.loadMore();
      expect(infiniteScrollTable.pending()).toBe(true);
      await vi.advanceTimersByTimeAsync(10);
      expect(infiniteScrollTable.pending()).toBe(false);
      expect(infiniteScrollTable.infiniteScrollDisabled()).toBe(true);
    });
  });
});
