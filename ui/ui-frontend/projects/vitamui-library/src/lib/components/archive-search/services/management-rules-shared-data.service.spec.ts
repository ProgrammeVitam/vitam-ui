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
import { ManagementRulesSharedDataService } from './management-rules-shared-data.service';

describe('ManagementRulesSharedDataService', () => {
  let service: ManagementRulesSharedDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [ManagementRulesSharedDataService] });
    service = TestBed.inject(ManagementRulesSharedDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  it.each<[string, (value: any) => void, () => Observable<any>, any]>([
    ['rule category', (value) => service.emitRuleCategory(value), () => service.getRuleCategory(), 'AppraisalRule'],
    ['access contract', (value) => service.emitAccessContract(value), () => service.getAccessContract(), 'contract'],
    ['selected items', (value) => service.emitselectedItems(value), () => service.getselectedItems(), 3],
    ['selected items observable', (value) => service.emitselectedItems(value), () => service.selectedItem, 4],
    ['bulk operations threshold', (value) => service.emitBulkOperationsThreshold(value), () => service.getBulkOperationsThreshold(), 100],
    [
      'criteria search list to save',
      (value) => service.emitCriteriaSearchListToSave(value),
      () => service.getCriteriaSearchListToSave(),
      [{ criteria: 'Title' }],
    ],
    [
      'criteria search list to save observable',
      (value) => service.emitCriteriaSearchListToSave(value),
      () => service.allCriteriaSearchListToSave,
      [{ criteria: 'Description' }],
    ],
    ['DSL query', (value) => service.emitCriteriaSearchDSLQuery(value), () => service.getCriteriaSearchDSLQuery(), { criteriaList: [] }],
    ['DSL query observable', (value) => service.emitCriteriaSearchDSLQuery(value), () => service.allCriteriaSearchDSLQuery, { size: 1 }],
    ['rule actions', (value) => service.emitRuleActions(value), () => service.getRuleActions(), [{ rule: 'R1' }]],
    ['rule actions observable', (value) => service.emitRuleActions(value), () => service.allRuleActions, [{ rule: 'R2' }]],
    ['management rules', (value) => service.emitManagementRules(value), () => service.getManagementRules(), [{ category: 'AccessRule' }]],
    ['management rules observable', (value) => service.emitManagementRules(value), () => service.allManagementRules, [{ category: 'X' }]],
    ['exact count', (value) => service.emitHasExactCount(value), () => service.getHasExactCount(), true],
    ['exact count observable', (value) => service.emitHasExactCount(value), () => service.hasExactCounts, true],
    ['rule duplication', (value) => service.emitIsRuleDuplicated(value), () => service.getIsRuleDuplicated(), true],
  ])('should share the %s', async (_, emit, get, value) => {
    emit(value);

    expect(await firstValueFrom(get())).toEqual(value);
  });

  it('should have default values', async () => {
    expect(await firstValueFrom(service.getRuleCategory())).toEqual('');
    expect(await firstValueFrom(service.getselectedItems())).toEqual(0);
    expect(await firstValueFrom(service.getBulkOperationsThreshold())).toEqual(-1);
    expect(await firstValueFrom(service.getCriteriaSearchDSLQuery())).toBeNull();
    expect(await firstValueFrom(service.getHasExactCount())).toBe(false);
    expect(await firstValueFrom(service.getIsRuleDuplicated())).toBe(false);
  });
});
