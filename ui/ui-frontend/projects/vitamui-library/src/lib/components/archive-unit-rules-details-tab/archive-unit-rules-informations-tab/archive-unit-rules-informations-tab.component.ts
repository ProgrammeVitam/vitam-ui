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
import { Component, inject, OnChanges, SimpleChanges, input } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import {
  InheritanceRuleDto,
  InheritedPropertyDto,
  InheritedRulesDto,
  RuleActionDetails,
  RuleCategoryVitamUiDto,
  Unit,
  UnitRuleDto,
} from '../../../../app/modules/models/units/unit.interface';
import { Logger } from '../../../../app/modules/logger/logger';
import { PipesModule } from '../../../../app/modules/pipes/pipes.module';
import { NgClass } from '@angular/common';

type RuleCategory = keyof InheritedRulesDto;

const HOLD_RULE = 'HoldRule';
/** Rule categories whose inherited properties (e.g. the final action) are displayed in a properties list. */
const RULE_CATEGORIES_WITH_PROPERTIES = ['AppraisalRule', 'StorageRule', 'ClassificationRule'];
const RULE_CATEGORIES = [...RULE_CATEGORIES_WITH_PROPERTIES, 'AccessRule', 'ReuseRule', 'DisseminationRule', HOLD_RULE];
const CLASSIFICATION_RULE_PROPERTIES = [
  'ClassificationAudience',
  'ClassificationLevel',
  'NeedReassessingAuthorization',
  'ClassificationReassessingDate',
  'ClassificationOwner',
];

@Component({
  selector: 'vitamui-archive-unit-rules-informations-tab',
  templateUrl: './archive-unit-rules-informations-tab.component.html',
  styleUrls: ['./archive-unit-rules-informations-tab.component.css'],
  imports: [NgClass, PipesModule, TranslatePipe],
})
export class ArchiveUnitRulesInformationsTabComponent implements OnChanges {
  private readonly translateService = inject(TranslateService);
  private readonly logger = inject(Logger);

  readonly archiveUnitRules = input<Unit>(undefined);
  readonly ruleCategory = input<string>(undefined);

  unitRuleDTO: UnitRuleDto[];
  propertiesList: InheritedPropertyDto[];

  categoryHasPropertiesList: boolean;
  holdRuleDetails: RuleActionDetails;
  holdRuleStatus: string;
  isShowHoldRuleDetails = false;
  listOfPropertiesCollapsed = true;
  listOfRulesCollapsed = false;
  isPreventInheritance = false;
  isToShowPropertiesList: boolean;
  isToShowRulesList: boolean;
  isToShowBlockedRulesList: boolean;
  /** Properties of the selected hold rule, in their display order. */
  readonly holdRuleProperties: (keyof RuleActionDetails)[] = [
    'HoldReason',
    'HoldOwner',
    'PreventRearrangement',
    'HoldReassessingDate',
    'HoldEndDate',
  ];

  ngOnChanges(changes: SimpleChanges): void {
    this.initializeParameters();
    if (changes['archiveUnitRules']) {
      this.getInheritedRulesDetails(changes['archiveUnitRules']['currentValue']);
      this.showListOfPropertiesBloc();
    }
  }

  getRuleCategoryName(ruleCategoryId: string): string {
    if (ruleCategoryId) {
      return this.translateService.instant('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.CATEGORY_NAME.' + ruleCategoryId.toUpperCase());
    }
    return null;
  }

  getRuleStatus(ruleDUA: UnitRuleDto): string {
    if (ruleDUA && ruleDUA.status && ruleDUA.status === 'BLOCKED') {
      return this.translateService.instant('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULE_STATUS.BLOCKED');
    }
    if (ruleDUA && ruleDUA.Paths) {
      return ruleDUA.Paths[0].length > 1
        ? this.translateService.instant('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULE_STATUS.INHERITED')
        : this.translateService.instant('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULE_STATUS.CARRIED');
    }
    return null;
  }

  getMaxEndDate(rules: UnitRuleDto[]): string {
    if (rules) {
      const response = rules.filter((rule) => rule.EndDate != null).sort((a, b) => (new Date(a.EndDate) < new Date(b.EndDate) ? 1 : -1));

      return response ? response[0]?.EndDate : null;
    }
    return null;
  }

  getFinalActionValue(propertiesDUA: InheritedPropertyDto[]): string {
    if (propertiesDUA) {
      if (propertiesDUA.filter((property) => property.PropertyName === 'FinalAction').length === 0) {
        return null;
      } else {
        return propertiesDUA.filter((property) => property.PropertyName === 'FinalAction').length > 1
          ? this.translateService.instant('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULES_FINAL_ACTION.CONFLICT')
          : this.translateService.instant(
              'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULES_FINAL_ACTION.' +
                String(propertiesDUA.find((property) => property.PropertyName === 'FinalAction').PropertyValue).toUpperCase(),
            );
      }
    }
    return null;
  }

  getPropertyName(property: string): string {
    if (property) {
      if (property === 'FinalAction') {
        return this.translateService.instant('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.FINAL_ACTION_VALUE');
      }
    }
    return null;
  }
  getPropertyValue(property: string): string {
    if (property) {
      return this.translateService.instant('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULES_FINAL_ACTION.' + property.toUpperCase());
    }
    return null;
  }

  getFinalActionStatus(propertiesDUA: InheritedPropertyDto): string {
    if (propertiesDUA && propertiesDUA.Paths) {
      const listOfAUParentsIds: string[] = [];

      propertiesDUA.Paths.forEach((parentAUId: string[]) => {
        parentAUId.forEach((ArchiveUnitId) => {
          listOfAUParentsIds.push(ArchiveUnitId);
        });
      });

      return listOfAUParentsIds.length > 1
        ? this.translateService.instant('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULES_FINAL_ACTION.INHERITED')
        : this.translateService.instant('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULES_FINAL_ACTION.CARRIED');
    }
    return null;
  }

  showlistOfRulesBloc() {
    this.listOfRulesCollapsed = !this.listOfRulesCollapsed;
  }

  showListOfPropertiesBloc() {
    this.listOfPropertiesCollapsed = !this.listOfPropertiesCollapsed;
  }

  getInheritedRulesDetails(archiveUnit: Unit) {
    const ruleCategory = this.ruleCategory();
    if (archiveUnit?.InheritedRules) {
      if (RULE_CATEGORIES.includes(ruleCategory)) {
        this.setInheritedRules(archiveUnit.InheritedRules[ruleCategory as RuleCategory], ruleCategory);
      } else {
        this.logger.warn('No Category with name ', ruleCategory, 'found');
      }
    }

    if (archiveUnit?.['#management'] && RULE_CATEGORIES.includes(ruleCategory)) {
      this.addBlockedRules(archiveUnit['#management'][ruleCategory as RuleCategory]?.Inheritance);
    }
  }

  private setInheritedRules(inheritedRules: InheritedRulesDto[RuleCategory], ruleCategory: string) {
    if (inheritedRules?.Rules) {
      this.unitRuleDTO = inheritedRules.Rules;
      this.isToShowRulesList = inheritedRules.Rules.length !== 0;
    }
    if (ruleCategory === HOLD_RULE) {
      this.categoryHasPropertiesList = true;
      this.isToShowPropertiesList = true;
    } else if (RULE_CATEGORIES_WITH_PROPERTIES.includes(ruleCategory)) {
      if (inheritedRules?.Properties) {
        this.propertiesList = inheritedRules.Properties;
        this.isToShowPropertiesList = true;
        this.categoryHasPropertiesList = inheritedRules.Properties.length !== 0;
      }
    } else {
      this.isToShowPropertiesList = false;
    }
  }

  private addBlockedRules(inheritance: InheritanceRuleDto) {
    if (inheritance) {
      this.isPreventInheritance = inheritance.PreventInheritance;
      const preventRulesIds: string[] = inheritance.PreventRulesId;
      if (preventRulesIds) {
        this.isToShowBlockedRulesList = preventRulesIds.length !== 0;
        preventRulesIds.forEach((ruleId) => {
          this.unitRuleDTO.push({ Rule: ruleId, status: 'BLOCKED' });
        });
      }
    }
  }

  getClassificationRulePropertyName(property: string) {
    if (property) {
      return this.translateService.instant(
        'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.CLASSIFICATION_RULE_PROPERTIES.' + property.toUpperCase(),
      );
    }
  }

  getHoldRulePropertyName(property: string) {
    if (property) {
      return this.translateService.instant('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.HOLD_RULE_PROPERTIES.' + property.toUpperCase());
    }
  }

  getHoldAndClassificationRulePropertyName(property: string) {
    switch (this.ruleCategory()) {
      case 'ClassificationRule':
        if (property) {
          return this.translateService.instant(
            'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.CLASSIFICATION_RULE_PROPERTIES.' + property.toUpperCase(),
          );
        }
        break;
      case 'HoldRule':
        if (property) {
          return this.translateService.instant('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.HOLD_RULE_PROPERTIES.' + property.toUpperCase());
        }
        break;

      default:
        this.logger.warn('No property found');
        break;
    }
  }

  getClassificationRulePropertyStatus(property: string) {
    const classificationRule = this.archiveUnitRules()['#management']?.ClassificationRule;
    if (classificationRule) {
      if (CLASSIFICATION_RULE_PROPERTIES.includes(property)) {
        return classificationRule[property as keyof RuleCategoryVitamUiDto]
          ? this.translateService.instant('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULE_STATUS.CARRIED')
          : this.translateService.instant('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULE_STATUS.INHERITED');
      }
      this.logger.warn('No property found');
    }
  }

  getHoldRuleInformations(ruleDetails: UnitRuleDto) {
    this.listOfPropertiesCollapsed = false;

    const archiveUnitRules = this.archiveUnitRules();
    if (archiveUnitRules?.InheritedRules?.HoldRule) {
      this.holdRuleDetails = archiveUnitRules.InheritedRules.HoldRule.Rules.find((rule) => rule.Rule === ruleDetails.Rule);
      this.holdRuleStatus = this.getRuleStatus(ruleDetails);
      this.isShowHoldRuleDetails = !(
        this.holdRuleDetails &&
        this.holdRuleDetails.PreventRearrangement === null &&
        this.holdRuleDetails.HoldReassessingDate === null &&
        this.holdRuleDetails.HoldReason === null &&
        this.holdRuleDetails.HoldOwner === null &&
        this.holdRuleDetails.HoldEndDate === null
      );
    }
  }

  initializeParameters() {
    this.unitRuleDTO = null;
    this.propertiesList = null;
    this.isPreventInheritance = false;
    this.holdRuleDetails = null;
    this.isShowHoldRuleDetails = false;
    this.listOfPropertiesCollapsed = false;
  }
}
