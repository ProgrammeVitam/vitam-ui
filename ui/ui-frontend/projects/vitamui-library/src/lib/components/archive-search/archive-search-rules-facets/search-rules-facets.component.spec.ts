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
import { signal, Type } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RuleFacets } from '../../../../app/modules/models/criteria/search-criteria.interface';
import { Colors } from '../../../../app/modules/models/operation/facet-colors.enum';
import { VitamTenantConfigService } from '../../../../app/modules/vitam-tenant-config.service';
import { ArchiveFacetsService } from '../services/archive-facets.service';
import { AbstractSearchRulesFacetsComponent } from './abstract-search-rules-facets.component';
import { SearchAccessRulesFacetsComponent } from './search-access-rules-facets/search-access-rules-facets.component';
import { SearchAppraisalRulesFacetsComponent } from './search-appraisal-rules-facets/search-appraisal-rules-facets.component';
import { SearchDisseminationRulesFacetsComponent } from './search-dissemination-rules-facets/search-dissemination-rules-facets.component';
import { SearchReuseRulesFacetsComponent } from './search-reuse-rules-facets/search-reuse-rules-facets.component';
import { SearchStorageRulesFacetsComponent } from './search-storage-rules-facets/search-storage-rules-facets.component';

const RESULT_THRESHOLD = 1000;
const BIG_RESULTS_TEXT = '-';

const ruleCategories: { component: Type<AbstractSearchRulesFacetsComponent>; ruleFacetsInput: string; prefix: string }[] = [
  { component: SearchAccessRulesFacetsComponent, ruleFacetsInput: 'accessRuleFacets', prefix: 'ARCHIVE_SEARCH.FACETS.ACCESS_RULE' },
  {
    component: SearchAppraisalRulesFacetsComponent,
    ruleFacetsInput: 'appraisalRuleFacets',
    prefix: 'ARCHIVE_SEARCH.FACETS.APPRAISAL_RULE',
  },
  {
    component: SearchDisseminationRulesFacetsComponent,
    ruleFacetsInput: 'disseminationRuleFacets',
    prefix: 'ARCHIVE_SEARCH.FACETS.DISSEMINATION_RULE',
  },
  { component: SearchReuseRulesFacetsComponent, ruleFacetsInput: 'reuseRuleFacets', prefix: 'ARCHIVE_SEARCH.FACETS.REUSE_RULE' },
  { component: SearchStorageRulesFacetsComponent, ruleFacetsInput: 'storageRuleFacets', prefix: 'ARCHIVE_SEARCH.FACETS.STORAGE_RULE' },
];

function ruleFacets(facets: Partial<RuleFacets>): RuleFacets {
  return {
    waitingToRecalculateRulesListFacets: [],
    expiredRulesListFacets: [],
    rulesListFacets: [],
    noRulesFacets: [],
    unexpiredRulesListFacets: [],
    ...facets,
  };
}

function setUp<T extends AbstractSearchRulesFacetsComponent>(component: Type<T>): ComponentFixture<T> {
  TestBed.configureTestingModule({
    imports: [component],
    providers: [
      DatePipe,
      ArchiveFacetsService,
      { provide: VitamTenantConfigService, useValue: { tenantConfig: signal({ resultThreshold: RESULT_THRESHOLD }) } },
    ],
  });
  return TestBed.createComponent(component);
}

function render(
  fixture: ComponentFixture<AbstractSearchRulesFacetsComponent>,
  ruleFacetsInput: string,
  facets: RuleFacets,
  totalResults: number,
  exactCount = true,
) {
  fixture.componentRef.setInput(ruleFacetsInput, facets);
  fixture.componentRef.setInput('totalResults', totalResults);
  fixture.componentRef.setInput('exactCount', exactCount);
  fixture.detectChanges();
}

describe.each(ruleCategories)('$component.name', ({ component: componentType, ruleFacetsInput, prefix }) => {
  let fixture: ComponentFixture<AbstractSearchRulesFacetsComponent>;
  let component: AbstractSearchRulesFacetsComponent;

  beforeEach(() => {
    fixture = setUp(componentType);
    component = fixture.componentInstance;
  });

  it('should not compute any facet without rule facets', () => {
    fixture.componentRef.setInput('totalResults', 10);
    fixture.detectChanges();

    expect(component.archiveUnitsCountFacetDetails).toEqual([]);
    expect(component.rulesFacetDetails).toEqual([]);
    expect(component.expiredRulesFacetDetails).toEqual([]);
    expect(component.finalActionFacetDetails).toEqual([]);
  });

  it('should compute the facets of the rule category', () => {
    render(
      fixture,
      ruleFacetsInput,
      ruleFacets({
        waitingToRecalculateRulesListFacets: [
          { node: 'false', count: 20 },
          { node: 'true', count: 30 },
        ],
        noRulesFacets: [{ node: 'noRules', count: 5 }],
        rulesListFacets: [
          { node: 'RULE-1', count: 1 },
          { node: 'RULE-2', count: 2 },
          { node: 'RULE-3', count: 3 },
        ],
        expiredRulesListFacets: [
          { node: 'short', count: 100 },
          { node: 'EXPIRED_AT_2024-01-31', count: 4 },
        ],
      }),
      50,
    );

    expect(component.archiveUnitsCountFacetDetails).toEqual([
      {
        title: `${prefix}.WAITING_TO_RECALCULATE`,
        totalResults: '20',
        clickable: false,
        color: Colors.ORANGE,
        backgroundColor: Colors.DISABLED,
      },
      { title: `${prefix}.CALCULATED`, totalResults: '30', clickable: false, color: Colors.GRAY, backgroundColor: Colors.DISABLED },
      { title: `${prefix}.WITHOUT_RULES`, totalResults: '5', clickable: false, color: Colors.GRAY, backgroundColor: Colors.DISABLED },
    ]);
    expect(component.rulesFacetDetails).toEqual([
      { title: `${prefix}.DISTINCT_RULES`, totalResults: '3', clickable: false, color: Colors.GRAY, backgroundColor: Colors.DISABLED },
    ]);
    expect(component.dateFilterValue).toEqual(' 2024-01-31');
    expect(component.expiredRulesFacetDetails).toEqual([
      {
        title: `${prefix}.EXPIRED`,
        totalResults: '4',
        clickable: false,
        color: Colors.GRAY,
        filter: '> 2024-01-31',
        backgroundColor: Colors.DISABLED,
      },
      {
        title: `${prefix}.NOT_EXPIRED`,
        totalResults: '21',
        clickable: false,
        color: Colors.GRAY,
        filter: '< 2024-01-31',
        backgroundColor: Colors.DISABLED,
      },
    ]);
  });

  it('should count every archive unit as waiting to recalculate when no unit is computed', () => {
    render(fixture, ruleFacetsInput, ruleFacets({}), 12);

    expect(component.archiveUnitsCountFacetDetails.map(({ title, totalResults, color }) => ({ title, totalResults, color }))).toEqual([
      { title: `${prefix}.WAITING_TO_RECALCULATE`, totalResults: '12', color: Colors.ORANGE },
      { title: `${prefix}.CALCULATED`, totalResults: '0', color: Colors.GRAY },
      { title: `${prefix}.WITHOUT_RULES`, totalResults: '0', color: Colors.GRAY },
    ]);
    expect(component.rulesFacetDetails[0].totalResults).toEqual('0');
    expect(component.dateFilterValue).toEqual(TestBed.inject(DatePipe).transform(new Date(), 'dd-MM-yyyy'));
    expect(component.expiredRulesFacetDetails.map(({ totalResults, filter }) => ({ totalResults, filter }))).toEqual([
      { totalResults: '0', filter: '>' + component.dateFilterValue },
      { totalResults: '0', filter: '<' + component.dateFilterValue },
    ]);
  });

  it('should display the waiting to recalculate count in gray when it is zero', () => {
    render(fixture, ruleFacetsInput, ruleFacets({}), 0);
    expect(component.archiveUnitsCountFacetDetails[0].color).toEqual(Colors.GRAY);

    render(fixture, ruleFacetsInput, ruleFacets({ waitingToRecalculateRulesListFacets: [{ node: 'true', count: 8 }] }), 8);
    expect(component.archiveUnitsCountFacetDetails[0]).toEqual(expect.objectContaining({ totalResults: '0', color: Colors.GRAY }));
  });

  it('should consider no unit computed when the computed units facet is missing or empty', () => {
    render(fixture, ruleFacetsInput, ruleFacets({ waitingToRecalculateRulesListFacets: [{ node: 'false', count: 8 }] }), 8);
    expect(component.archiveUnitsCountFacetDetails[0].totalResults).toEqual('8');
    expect(component.archiveUnitsCountFacetDetails[1].totalResults).toEqual('0');

    render(fixture, ruleFacetsInput, ruleFacets({ waitingToRecalculateRulesListFacets: [{ node: 'true', count: null }] }), 8);
    expect(component.archiveUnitsCountFacetDetails[0].totalResults).toEqual('8');
    expect(component.archiveUnitsCountFacetDetails[1].totalResults).toEqual('0');
  });

  it('should hide the counts when they are not exact and the results exceed the threshold', () => {
    render(
      fixture,
      ruleFacetsInput,
      ruleFacets({
        waitingToRecalculateRulesListFacets: [{ node: 'true', count: 10 }],
        rulesListFacets: [{ node: 'RULE-1', count: 1 }],
        noRulesFacets: [{ node: 'noRules', count: 2 }],
      }),
      RESULT_THRESHOLD,
      false,
    );

    const counts = [...component.archiveUnitsCountFacetDetails, ...component.rulesFacetDetails, ...component.expiredRulesFacetDetails];
    expect(counts.map((facet) => facet.totalResults)).toEqual(Array(counts.length).fill(BIG_RESULTS_TEXT));
  });

  it('should hide the units waiting to recalculate when the computed units exceed the threshold', () => {
    render(
      fixture,
      ruleFacetsInput,
      ruleFacets({ waitingToRecalculateRulesListFacets: [{ node: 'true', count: RESULT_THRESHOLD }] }),
      10,
      false,
    );

    expect(component.archiveUnitsCountFacetDetails[0]).toEqual(
      expect.objectContaining({ totalResults: BIG_RESULTS_TEXT, color: Colors.ORANGE }),
    );
    expect(component.archiveUnitsCountFacetDetails[1].totalResults).toEqual(String(RESULT_THRESHOLD));
  });

  it('should reset the facets on each change', () => {
    render(fixture, ruleFacetsInput, ruleFacets({}), 3);
    render(fixture, ruleFacetsInput, ruleFacets({}), 4);

    expect(component.archiveUnitsCountFacetDetails.length).toEqual(3);
    expect(component.rulesFacetDetails.length).toEqual(1);
    expect(component.expiredRulesFacetDetails.length).toEqual(2);
  });

  it('should display the facets titles of the rule category', () => {
    render(fixture, ruleFacetsInput, ruleFacets({}), 3);

    const facets: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('vitamui-facet'));
    expect(facets.length).toEqual(component.finalActions.length > 0 ? 4 : 3);
    expect(fixture.nativeElement.querySelector('#count-facet-details')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('#rules-facet-details')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('#expired-rules-facet-details')).not.toBeNull();
    expect(fixture.nativeElement.textContent).toContain(`${prefix}.ARCHIVE_UNITS_COUNT`);
    expect(fixture.nativeElement.textContent).toContain(`${prefix}.RULES_COUNT`);
    expect(fixture.nativeElement.textContent).toContain(`${prefix}.EXPIRED_RULES`);
  });
});

describe.each(
  ruleCategories.filter(
    ({ component }) => component !== SearchAppraisalRulesFacetsComponent && component !== SearchStorageRulesFacetsComponent,
  ),
)('$component.name final actions', ({ component: componentType, ruleFacetsInput }) => {
  it('should not compute nor display any final action facet', () => {
    const fixture = setUp(componentType);

    render(fixture, ruleFacetsInput, ruleFacets({ finalActionsFacets: [{ node: 'keep', count: 2 }] }), 3);

    expect(fixture.componentInstance.finalActionFacetDetails).toEqual([]);
    expect(fixture.componentInstance.finalActionsFacetsValues.size).toEqual(0);
    expect(fixture.nativeElement.querySelector('#final-action-facetDetails')).toBeNull();
  });
});

describe('SearchAppraisalRulesFacetsComponent final actions', () => {
  it('should compute the final actions facets', () => {
    const fixture = setUp(SearchAppraisalRulesFacetsComponent);

    render(
      fixture,
      'appraisalRuleFacets',
      ruleFacets({
        finalActionsFacets: [
          { node: 'keep', count: 2 },
          { node: 'Destroy', count: 0 },
        ],
      }),
      3,
    );

    const prefix = 'ARCHIVE_SEARCH.FACETS.APPRAISAL_RULE';
    expect(fixture.componentInstance.finalActionFacetDetails).toEqual([
      {
        title: `${prefix}.KEEP`,
        totalResults: '2',
        clickable: false,
        color: Colors.GREEN,
        filter: 'KEEP',
        backgroundColor: Colors.DISABLED,
      },
      {
        title: `${prefix}.DESTROY`,
        totalResults: '0',
        clickable: false,
        color: Colors.ORANGE,
        filter: 'DESTROY',
        backgroundColor: Colors.DISABLED,
      },
      {
        title: `${prefix}.CONFLICT`,
        totalResults: '0',
        clickable: false,
        color: Colors.RED,
        filter: 'CONFLICT',
        backgroundColor: Colors.DISABLED,
      },
    ]);
    expect(fixture.nativeElement.querySelector('#final-action-facetDetails')?.textContent).toContain(`${prefix}.FINAL_ACTIONS`);
  });
});

describe('SearchStorageRulesFacetsComponent final actions', () => {
  it('should compute the final actions facets', () => {
    const fixture = setUp(SearchStorageRulesFacetsComponent);

    render(fixture, 'storageRuleFacets', ruleFacets({ finalActionsFacets: [{ node: 'RestrictAccess', count: 7 }] }), 3);

    const prefix = 'ARCHIVE_SEARCH.FACETS.STORAGE_RULE';
    expect(fixture.componentInstance.finalActionFacetDetails).toEqual([
      { title: `${prefix}.COPY`, totalResults: '0', clickable: false, color: Colors.GRAY, backgroundColor: Colors.DISABLED },
      { title: `${prefix}.TRANSFER`, totalResults: '0', clickable: false, color: Colors.GRAY, backgroundColor: Colors.DISABLED },
      { title: `${prefix}.RESTRICT_ACCESS`, totalResults: '7', clickable: false, color: Colors.GRAY, backgroundColor: Colors.DISABLED },
    ]);
    expect(fixture.nativeElement.querySelector('#final-action-facetDetails')?.textContent).toContain(`${prefix}.FINAL_ACTIONS`);
  });

  it('should compute the final actions facets without final actions results', () => {
    const fixture = setUp(SearchStorageRulesFacetsComponent);

    render(fixture, 'storageRuleFacets', ruleFacets({}), 3);

    expect(fixture.componentInstance.finalActionFacetDetails.map((facet) => facet.totalResults)).toEqual(['0', '0', '0']);
  });
});
