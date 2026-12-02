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
import { Directive, inject, input, OnChanges } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Colors } from '../../../../app/modules/models/operation/facet-colors.enum';
import { FacetDetails } from '../../../../app/modules/models/operation/facet-details.interface';
import { RuleFacets } from '../../../../app/modules/models/criteria/search-criteria.interface';
import { VitamTenantConfigService } from '../../../../app/modules/vitam-tenant-config.service';
import { ArchiveFacetsService } from '../services/archive-facets.service';
import { ArchiveSearchConstsEnum } from '../models/archive-search-consts-enum';

/** A final action of a rule category, displayed as a facet. */
export interface FinalActionFacet {
  /** Value of the final action in the facets results (upper case). */
  value: string;
  /** Last part of the translation key of the facet title. */
  label: string;
  color: Colors;
  filter?: string;
}

/**
 * Facets of a management rule category (archive units count, distinct rules, expired rules and, for some categories, final actions).
 * Each rule category component gives its facets, its translation keys prefix and its final actions.
 */
@Directive()
export abstract class AbstractSearchRulesFacetsComponent implements OnChanges {
  private readonly facetsService = inject(ArchiveFacetsService);
  private readonly translateService = inject(TranslateService);
  private readonly datePipe = inject(DatePipe);
  private readonly vitamConfigurationService = inject(VitamTenantConfigService);

  readonly totalResults = input<number>(undefined);

  readonly exactCount = input<boolean>(undefined);

  /** Prefix of the translation keys of the rule category, e.g. `ARCHIVE_SEARCH.FACETS.ACCESS_RULE`. */
  abstract readonly translationPrefix: string;
  /** Final actions of the rule category: their facets are displayed only when there are some. */
  readonly finalActions: FinalActionFacet[] = [];

  dateFilterValue: string;
  rulesFacetDetails: FacetDetails[] = [];
  expiredRulesFacetDetails: FacetDetails[] = [];
  finalActionFacetDetails: FacetDetails[] = [];
  archiveUnitsCountFacetDetails: FacetDetails[] = [];
  finalActionsFacetsValues: Map<string, number>;

  /** Facets of the rule category. */
  protected abstract ruleFacets(): RuleFacets;

  ngOnChanges(): void {
    this.finalActionsFacetsValues = new Map();
    this.rulesFacetDetails = [];
    this.expiredRulesFacetDetails = [];
    this.finalActionFacetDetails = [];
    this.archiveUnitsCountFacetDetails = [];
    if (this.ruleFacets()) {
      const archiveUnitWithRules = this.handleWaitingToRecalculateRulesFacets();
      if (this.finalActions.length > 0) {
        this.handleFinalActionsRulesFacets();
      }
      this.handleRulesDistinctsFacets();
      this.handleRulesExpirationFacets(archiveUnitWithRules);
    }
  }

  private translate(key: string): string {
    return this.translateService.instant(`${this.translationPrefix}.${key}`);
  }

  private facetDetails(title: string, count: number, color: Colors = Colors.GRAY, filter?: string): FacetDetails {
    return {
      title: this.translate(title),
      totalResults: this.facetsService.getFacetTextByExactCountFlag(count, this.exactCount(), this.totalResults()),
      clickable: false,
      color,
      ...(filter === undefined ? {} : { filter }),
      backgroundColor: Colors.DISABLED,
    };
  }

  private handleRulesExpirationFacets(archiveUnitWithRules: number) {
    let expiredRulesNb = 0;
    this.dateFilterValue = this.datePipe.transform(new Date(), 'dd-MM-yyyy');

    this.ruleFacets().expiredRulesListFacets?.forEach((elt) => {
      if (elt?.node?.length > 10) {
        this.dateFilterValue = ' ' + elt.node.substring(elt.node.length - 10, elt.node.length);
        expiredRulesNb = elt.count ? elt.count : 0;
      }
    });

    this.expiredRulesFacetDetails.push(
      this.facetDetails('EXPIRED', expiredRulesNb, Colors.GRAY, '>' + this.dateFilterValue),
      this.facetDetails('NOT_EXPIRED', archiveUnitWithRules - expiredRulesNb, Colors.GRAY, '<' + this.dateFilterValue),
    );
  }

  private handleRulesDistinctsFacets() {
    this.rulesFacetDetails.push(this.facetDetails('DISTINCT_RULES', this.ruleFacets().rulesListFacets?.length ?? 0));
  }

  private handleFinalActionsRulesFacets() {
    this.finalActions.forEach(({ value }) => this.finalActionsFacetsValues.set(value, 0));
    this.ruleFacets().finalActionsFacets?.forEach((elt) => {
      this.finalActionsFacetsValues.set(elt.node.toUpperCase(), elt.count ? elt.count : 0);
    });
    this.finalActions.forEach(({ value, label, color, filter }) => {
      this.finalActionFacetDetails.push(this.facetDetails(label, this.finalActionsFacetsValues.get(value), color, filter));
    });
  }

  private handleWaitingToRecalculateRulesFacets(): number {
    let archiveUnitWithRules = 0;
    const ruleFacets = this.ruleFacets();
    const totalResults = this.totalResults();
    if (ruleFacets.waitingToRecalculateRulesListFacets?.length > 0) {
      const computedCount = ruleFacets.waitingToRecalculateRulesListFacets.find((elt) => elt.node === 'true')?.count || 0;
      const resultThreshold = this.vitamConfigurationService.tenantConfig()?.resultThreshold;
      const notComputedCount =
        !this.exactCount() && (totalResults >= resultThreshold || computedCount >= resultThreshold)
          ? ArchiveSearchConstsEnum.BIG_RESULTS_FACETS_DEFAULT_TEXT
          : (totalResults - computedCount).toString();

      this.archiveUnitsCountFacetDetails.push(
        {
          title: this.translate('WAITING_TO_RECALCULATE'),
          totalResults: notComputedCount,
          clickable: false,
          color: notComputedCount === '0' ? Colors.GRAY : Colors.ORANGE,
          backgroundColor: Colors.DISABLED,
        },
        this.facetDetails('CALCULATED', computedCount),
      );
      archiveUnitWithRules = computedCount;
    } else {
      this.archiveUnitsCountFacetDetails.push(
        this.facetDetails('WAITING_TO_RECALCULATE', totalResults, totalResults === 0 ? Colors.GRAY : Colors.ORANGE),
        this.facetDetails('CALCULATED', 0),
      );
    }

    if (ruleFacets.noRulesFacets?.length > 0) {
      ruleFacets.noRulesFacets.forEach((elt) => {
        this.archiveUnitsCountFacetDetails.push(this.facetDetails('WITHOUT_RULES', elt.count));
        archiveUnitWithRules -= elt.count ? elt.count : 0;
      });
    } else {
      this.archiveUnitsCountFacetDetails.push(this.facetDetails('WITHOUT_RULES', 0));
    }
    return archiveUnitWithRules;
  }
}
