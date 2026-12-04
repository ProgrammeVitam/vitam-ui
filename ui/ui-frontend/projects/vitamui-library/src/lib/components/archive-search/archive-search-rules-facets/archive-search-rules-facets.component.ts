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

import { Component, input } from '@angular/core';
import { RuleFacets } from '../../../../app/modules/models/criteria/search-criteria.interface';
import { MatTab, MatTabGroup, MatTabLabel } from '@angular/material/tabs';
import { SearchStorageRulesFacetsComponent } from './search-storage-rules-facets/search-storage-rules-facets.component';
import { SearchAppraisalRulesFacetsComponent } from './search-appraisal-rules-facets/search-appraisal-rules-facets.component';
import { SearchAccessRulesFacetsComponent } from './search-access-rules-facets/search-access-rules-facets.component';
import { SearchDisseminationRulesFacetsComponent } from './search-dissemination-rules-facets/search-dissemination-rules-facets.component';
import { SearchReuseRulesFacetsComponent } from './search-reuse-rules-facets/search-reuse-rules-facets.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'vitamui-archive-search-rules-facets',
  templateUrl: './archive-search-rules-facets.component.html',
  styleUrls: ['./archive-search-rules-facets.component.css'],
  imports: [
    MatTabGroup,
    MatTab,
    MatTabLabel,
    SearchStorageRulesFacetsComponent,
    SearchAppraisalRulesFacetsComponent,
    SearchAccessRulesFacetsComponent,
    SearchDisseminationRulesFacetsComponent,
    SearchReuseRulesFacetsComponent,
    TranslatePipe,
  ],
})
export class ArchiveSearchRulesFacetsComponent {
  readonly totalResults = input<number>(undefined);

  readonly appraisalRuleFacets = input<RuleFacets>(undefined);

  readonly accessRuleFacets = input<RuleFacets>(undefined);

  readonly storageRuleFacets = input<RuleFacets>(undefined);

  readonly disseminationRuleFacets = input<RuleFacets>(undefined);

  readonly reuseRuleFacets = input<RuleFacets>(undefined);
  readonly classificationRuleFacets = input<RuleFacets>(undefined);

  readonly holdRuleFacets = input<RuleFacets>(undefined);

  readonly tenantIdentifier = input<number>(undefined);

  readonly exactCount = input<boolean>(undefined);

  facetsVisibles = true;

  readonly defaultFacetTabIndex = input<number>(undefined);

  showHideFacets(show: boolean) {
    this.facetsVisibles = show;
  }
}
