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
import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { RuleFacets } from '../../../../app/modules/models/criteria/search-criteria.interface';
import { VitamTenantConfigService } from '../../../../app/modules/vitam-tenant-config.service';
import { ArchiveFacetsService } from '../services/archive-facets.service';
import { ArchiveSearchRulesFacetsComponent } from './archive-search-rules-facets.component';
import { SearchAppraisalRulesFacetsComponent } from './search-appraisal-rules-facets/search-appraisal-rules-facets.component';
import { SearchStorageRulesFacetsComponent } from './search-storage-rules-facets/search-storage-rules-facets.component';

describe('ArchiveSearchRulesFacetsComponent', () => {
  let component: ArchiveSearchRulesFacetsComponent;
  let fixture: ComponentFixture<ArchiveSearchRulesFacetsComponent>;

  const storageRuleFacets: RuleFacets = {
    waitingToRecalculateRulesListFacets: [],
    expiredRulesListFacets: [],
    rulesListFacets: [],
    noRulesFacets: [],
    unexpiredRulesListFacets: [],
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ArchiveSearchRulesFacetsComponent],
      providers: [
        DatePipe,
        ArchiveFacetsService,
        { provide: VitamTenantConfigService, useValue: { tenantConfig: signal({ resultThreshold: 1000 }) } },
      ],
    });
    fixture = TestBed.createComponent(ArchiveSearchRulesFacetsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('totalResults', 42);
    fixture.componentRef.setInput('exactCount', true);
    fixture.componentRef.setInput('storageRuleFacets', storageRuleFacets);
  });

  it('should give its inputs to the facets of the selected rule category', () => {
    fixture.detectChanges();

    const storageFacets = fixture.debugElement.query(By.directive(SearchStorageRulesFacetsComponent))
      .componentInstance as SearchStorageRulesFacetsComponent;
    expect(storageFacets.storageRuleFacets()).toBe(storageRuleFacets);
    expect(storageFacets.totalResults()).toEqual(42);
    expect(storageFacets.exactCount()).toBe(true);
    expect(fixture.debugElement.query(By.directive(SearchAppraisalRulesFacetsComponent))).toBeNull();
  });

  it('should display the facets of the default rule category', async () => {
    fixture.componentRef.setInput('defaultFacetTabIndex', 1);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.debugElement.query(By.directive(SearchAppraisalRulesFacetsComponent))).not.toBeNull();
  });

  it('should show and hide the facets', () => {
    fixture.detectChanges();

    component.showHideFacets(false);
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(component.facetsVisibles).toBe(false);
    expect(fixture.debugElement.query(By.directive(SearchStorageRulesFacetsComponent))).toBeNull();

    component.showHideFacets(true);
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(component.facetsVisibles).toBe(true);
    expect(fixture.debugElement.query(By.directive(SearchStorageRulesFacetsComponent))).not.toBeNull();
  });
});
