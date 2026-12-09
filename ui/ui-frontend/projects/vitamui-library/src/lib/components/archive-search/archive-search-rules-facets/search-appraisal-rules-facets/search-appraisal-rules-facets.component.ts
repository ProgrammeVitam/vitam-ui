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
import { TranslatePipe } from '@ngx-translate/core';
import { RuleFacets } from '../../../../../app/modules/models/criteria/search-criteria.interface';
import { VitamuiFacetComponent } from '../../../../../app/modules/components/vitamui-facet/vitamui-facet.component';
import { Colors } from '../../../../../app/modules/models/operation/facet-colors.enum';
import { AbstractSearchRulesFacetsComponent, FinalActionFacet } from '../abstract-search-rules-facets.component';

@Component({
  selector: 'vitamui-search-appraisal-rules-facets',
  templateUrl: '../search-rules-facets.component.html',
  styleUrls: ['./search-appraisal-rules-facets.component.scss'],
  imports: [VitamuiFacetComponent, TranslatePipe],
})
export class SearchAppraisalRulesFacetsComponent extends AbstractSearchRulesFacetsComponent {
  readonly appraisalRuleFacets = input<RuleFacets>(undefined);

  readonly translationPrefix = 'ARCHIVE_SEARCH.FACETS.APPRAISAL_RULE';

  override readonly finalActions: FinalActionFacet[] = [
    { value: 'KEEP', label: 'KEEP', color: Colors.GREEN, filter: 'KEEP' },
    { value: 'DESTROY', label: 'DESTROY', color: Colors.ORANGE, filter: 'DESTROY' },
    { value: 'CONFLICT', label: 'CONFLICT', color: Colors.RED, filter: 'CONFLICT' },
  ];

  protected ruleFacets(): RuleFacets {
    return this.appraisalRuleFacets();
  }
}
