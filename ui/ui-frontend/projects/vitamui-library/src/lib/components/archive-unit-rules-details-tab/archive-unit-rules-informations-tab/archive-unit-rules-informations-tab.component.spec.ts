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
import { Directive, Pipe, PipeTransform, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {
  InheritedPropertyDto,
  InheritedRulesDto,
  ManagementRule,
  RuleCategoryVitamUiDto,
  Unit,
  UnitRuleDto,
} from '../../../../app/modules/models/units/unit.interface';
import { InjectorModule } from '../../../../app/modules/helper/injector.module';
import { Logger } from '../../../../app/modules/logger/logger';
import { LoggerModule } from '../../../../app/modules/logger/logger.module';
import { provideI18n } from '../../../i18n/i18n.provider';
import { UnitType } from '../../../../app/modules/models/units/unit-type.enum';
import { VitamUICommonTestModule } from '../../../../../testing/src/vitamui-common-test.module';
import { ArchiveUnitRulesInformationsTabComponent } from './archive-unit-rules-informations-tab.component';

describe('ArchiveUnitRulesInformationsTabComponent', () => {
  let component: ArchiveUnitRulesInformationsTabComponent;
  let fixture: ComponentFixture<ArchiveUnitRulesInformationsTabComponent>;

  @Directive({
    // eslint-disable-next-line @angular-eslint/directive-selector
    selector: '[app-VitamuiCommonCollapseTriggerFor]',
  })
  class CollapseTriggerForStubDirective {
    readonly vitamuiCommonCollapseTriggerFor = input<any>(undefined);
  }

  @Directive({
    // eslint-disable-next-line @angular-eslint/directive-selector
    selector: '[app-vitamuiCommonCollapse]',
    exportAs: 'vitamuiCommonCollapse',
  })
  class CollapseStubDirective {
    readonly vitamuiCommonCollapse = input<any>(undefined);
  }

  @Pipe({ name: 'dateTime' })
  class DateTimeStubPipe implements PipeTransform {
    transform(value: string = ''): string {
      return value;
    }
  }

  const inheritedPropertyCarried: InheritedPropertyDto = {
    PropertyName: 'name',
    PropertyValue: '',
    Paths: [['firstId']],
  };
  const inheritedProperty: InheritedPropertyDto = {
    PropertyName: 'name',
    PropertyValue: '',
    Paths: [
      ['firstId', 'secondId', 'thirdId'],
      ['firstId2', 'secondId2', 'thirdId2'],
    ],
  };

  const archiveUnit: Unit = {
    '#management': null,
    '#allunitups': [],
    '#id': 'id',
    '#object': '',
    '#unitType': UnitType.INGEST,
    '#unitups': [],
    '#opi': '',
    Title_: { fr: 'Teste', en: 'Test' },
    Description_: { fr: 'DescriptionFr', en: 'DescriptionEn' },
  };

  const unitRuleDto: UnitRuleDto = {
    Rule: 'ruleId',
    StartDate: '22/02/2015',
    EndDate: '01/09/2050',
    Paths: [],
    status: 'Portée',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CollapseStubDirective,
        CollapseTriggerForStubDirective,
        BrowserAnimationsModule,
        InjectorModule,
        LoggerModule.forRoot(),
        VitamUICommonTestModule,
        ArchiveUnitRulesInformationsTabComponent,
        DateTimeStubPipe,
      ],
      providers: [provideI18n()],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ArchiveUnitRulesInformationsTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('the component should be created', () => {
    expect(component).toBeTruthy();
  });

  it('should the returned key as Final Action value be', () => {
    expect(component.getFinalActionStatus(inheritedProperty)).toEqual(
      'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULES_FINAL_ACTION.INHERITED',
    );
  });

  it('should return Elimination as Rule Property Name', () => {
    expect(component.getPropertyValue('DESTROY')).not.toBeNull();
    expect(component.getPropertyValue('DESTROY')).toEqual('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULES_FINAL_ACTION.DESTROY');
    expect(component.getPropertyValue('DESTROY')).toBeDefined();
  });

  it('should the returned key as Rule Category Name be', () => {
    expect(component.getRuleCategoryName('AppraisalRule')).toBeDefined();
    expect(component.getRuleCategoryName('AppraisalRule')).toEqual('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.CATEGORY_NAME.APPRAISALRULE');
    expect(component.getRuleCategoryName('AppraisalRule')).not.toBeNull();
  });

  it('should return Sort final as Rule Property Name', () => {
    expect(component.getPropertyName('FinalAction')).not.toBeNull();
    expect(component.getPropertyName('FinalAction')).not.toBeNaN();
    expect(component.getPropertyName('FinalAction')).toBeDefined();
    expect(component.getPropertyName('FinalAction')).toEqual('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.FINAL_ACTION_VALUE');
  });

  it('should the returned key as Rule Property Name be', () => {
    expect(component.getPropertyValue('KEEP')).not.toBeNull();
    expect(component.getPropertyValue('KEEP')).not.toBeNaN();
    expect(component.getPropertyValue('KEEP')).toBeDefined();
    expect(component.getPropertyValue('KEEP')).toEqual('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULES_FINAL_ACTION.KEEP');
  });

  it('should the returned key as Final Action be carried when the paths contain one element', () => {
    expect(component.getFinalActionStatus(inheritedPropertyCarried)).not.toBeNull();
    expect(component.getFinalActionStatus(inheritedPropertyCarried)).not.toBeNaN();
    expect(component.getFinalActionStatus(inheritedPropertyCarried)).toBeDefined();
    expect(component.getFinalActionStatus(inheritedPropertyCarried)).toEqual(
      'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULES_FINAL_ACTION.CARRIED',
    );
  });

  it('should the returned key as Final Action be inherited when the paths contains more than 1 element', () => {
    expect(component.getFinalActionStatus(inheritedProperty)).not.toBeNull();
    expect(component.getFinalActionStatus(inheritedProperty)).not.toBeNaN();
    expect(component.getFinalActionStatus(inheritedProperty)).toBeDefined();
    expect(component.getFinalActionStatus(inheritedProperty)).toEqual(
      'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULES_FINAL_ACTION.INHERITED',
    );
  });

  it('the parameter of showing properties list should be true', () => {
    // Given
    fixture.componentRef.setInput('ruleCategory', 'AppraisalRule');
    // When
    fixture.componentRef.setInput('archiveUnitRules', archiveUnit);

    // Then
    expect(component.isToShowPropertiesList).not.toBeDefined();
    expect(component.getInheritedRulesDetails(archiveUnit)).not.toBeDefined();
    expect(component.isToShowPropertiesList).not.toBeNull();
  });

  it('the value of listOfPropertiesCollapsed should be false', () => {
    // When
    component.getHoldRuleInformations(unitRuleDto);
    // Then
    expect(component.listOfPropertiesCollapsed).not.toBeTruthy();
  });

  it('the returned value of getClassificationRulePropertyStatus should be undefined when the property is unknown', () => {
    // Given
    const property = 'UnknownProperty';
    // When
    fixture.componentRef.setInput('archiveUnitRules', archiveUnit);
    // Then
    expect(component.getClassificationRulePropertyStatus(property)).not.toBeDefined();
    expect(component.getClassificationRulePropertyStatus(property)).not.toBeNull();
  });

  it('should have the correct values', () => {
    component.initializeParameters();

    expect(component.unitRuleDTO).toBeNull();
    expect(component.listOfPropertiesCollapsed).toBeFalsy();
    expect(component.propertiesList).toBeNull();
    expect(component.isPreventInheritance).toBeFalsy();
    expect(component.isShowHoldRuleDetails).toBeFalsy();
    expect(component.holdRuleDetails).toBeNull();
  });

  it('should be false', () => {
    component.listOfRulesCollapsed = true;
    component.showlistOfRulesBloc();

    expect(component.listOfRulesCollapsed).toBeFalsy();
  });

  it('should be true', () => {
    component.listOfPropertiesCollapsed = false;
    component.showListOfPropertiesBloc();

    expect(component.listOfPropertiesCollapsed).toBeTruthy();
  });

  it('should return the rigth key to translate', () => {
    // Given
    const expectedResponse = 'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.CLASSIFICATION_RULE_PROPERTIES.TEST';
    // When
    const response = component.getClassificationRulePropertyName('test');
    // Then
    expect(response).toEqual(expectedResponse);
  });

  // new tests
  it('the returned key of getClassificationRulePropertyStatus when the proprty is ClassificationAudience should be', () => {
    // Given
    const property = 'ClassificationAudience';
    const classificationRule: RuleCategoryVitamUiDto = {
      Rules: [],
      FinalAction: 'sort final',
      ClassificationLevel: 'ClassificationLevel',
      ClassificationOwner: 'ClassificationOwner',
      ClassificationAudience: 'ClassificationAudience',
      ClassificationReassessingDate: '2020/12/12',
      NeedReassessingAuthorization: true,
      Inheritance: null,
    };

    const unitManagementRules: ManagementRule = {
      AppraisalRule: null,
      HoldRule: null,
      StorageRule: null,
      ReuseRule: null,
      ClassificationRule: classificationRule,
      DisseminationRule: null,
      AccessRule: null,
      UpdateOperation: null,
    };
    const archiveUnitDetails: Unit = {
      '#management': unitManagementRules,
      '#allunitups': [],
      '#id': 'id',
      '#object': '',
      '#unitType': UnitType.INGEST,
      '#unitups': [],
      '#opi': '',
      Title_: { fr: 'Teste', en: 'Test' },
      Description_: { fr: 'DescriptionFr', en: 'DescriptionEn' },
    };
    // When
    fixture.componentRef.setInput('archiveUnitRules', archiveUnitDetails);

    // Then
    expect(component.getClassificationRulePropertyStatus(property)).toBeDefined();
    expect(component.getClassificationRulePropertyStatus(property)).not.toBeNull();
    expect(component.getClassificationRulePropertyStatus(property)).toEqual(
      'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULE_STATUS.CARRIED',
    );
  });

  describe('rules of a category', () => {
    const rule = (id: string, Paths: string[][] = [['unitId']]): UnitRuleDto => ({
      Rule: id,
      StartDate: '2020-01-01',
      EndDate: '2030-01-01',
      Paths,
    });
    const finalAction: InheritedPropertyDto = { PropertyName: 'FinalAction', PropertyValue: 'Keep', Paths: [['unitId']] };
    const emptyRuleCategories = {
      AppraisalRule: null,
      HoldRule: null,
      StorageRule: null,
      ReuseRule: null,
      ClassificationRule: null,
      DisseminationRule: null,
      AccessRule: null,
    };

    function unitWith(inheritedRules: Partial<InheritedRulesDto>, management: Partial<ManagementRule> = null): Unit {
      return {
        ...archiveUnit,
        InheritedRules: { ...emptyRuleCategories, ...inheritedRules },
        '#management': management ? ({ ...emptyRuleCategories, UpdateOperation: null, ...management } as ManagementRule) : null,
      };
    }

    function display(ruleCategory: string, unit: Unit) {
      fixture.componentRef.setInput('ruleCategory', ruleCategory);
      fixture.componentRef.setInput('archiveUnitRules', unit);
      fixture.detectChanges();
    }

    describe.each(['AppraisalRule', 'StorageRule', 'ClassificationRule'])('%s', (ruleCategory) => {
      it('should show the rules and the properties of the category', () => {
        const rules = [rule('R1')];
        const properties = [finalAction];

        display(ruleCategory, unitWith({ [ruleCategory]: { Rules: rules, Properties: properties } }));

        expect(component.unitRuleDTO).toBe(rules);
        expect(component.isToShowRulesList).toBe(true);
        expect(component.propertiesList).toBe(properties);
        expect(component.isToShowPropertiesList).toBe(true);
        expect(component.categoryHasPropertiesList).toBe(true);
        expect(component.listOfPropertiesCollapsed).toBe(true);
      });

      it('should not show empty rules and properties lists', () => {
        display(ruleCategory, unitWith({ [ruleCategory]: { Rules: [], Properties: [] } }));

        expect(component.isToShowRulesList).toBe(false);
        expect(component.isToShowPropertiesList).toBe(true);
        expect(component.categoryHasPropertiesList).toBe(false);
      });

      it('should not show anything when the category has no inherited rules', () => {
        display(ruleCategory, unitWith({}));

        expect(component.unitRuleDTO).toBeNull();
        expect(component.propertiesList).toBeNull();
        expect(component.isToShowRulesList).toBeUndefined();
        expect(component.isToShowPropertiesList).toBeUndefined();
      });
    });

    describe.each(['AccessRule', 'ReuseRule', 'DisseminationRule'])('%s', (ruleCategory) => {
      it('should show the rules but not the properties of the category', () => {
        const rules = [rule('R1'), rule('R2')];

        display(ruleCategory, unitWith({ [ruleCategory]: { Rules: rules, Properties: [finalAction] } }));

        expect(component.unitRuleDTO).toBe(rules);
        expect(component.isToShowRulesList).toBe(true);
        expect(component.propertiesList).toBeNull();
        expect(component.isToShowPropertiesList).toBe(false);
        expect(fixture.nativeElement.querySelectorAll('.vitamui-table-body .vitamui-row').length).toBe(2);
      });
    });

    it('should always show the properties of the hold rules', () => {
      const rules = [rule('HOL-1')];

      display('HoldRule', unitWith({ HoldRule: { Rules: rules, Properties: null } }));

      expect(component.unitRuleDTO).toBe(rules);
      expect(component.isToShowRulesList).toBe(true);
      expect(component.isToShowPropertiesList).toBe(true);
      expect(component.categoryHasPropertiesList).toBe(true);
    });

    it('should warn about an unknown category', () => {
      const warn = vi.spyOn(TestBed.inject(Logger), 'warn');

      display('UnknownRule', unitWith({}));

      expect(warn).toHaveBeenCalledWith('No Category with name ', 'UnknownRule', 'found');
      expect(component.unitRuleDTO).toBeNull();
    });

    describe.each(['AppraisalRule', 'StorageRule', 'AccessRule', 'ReuseRule', 'DisseminationRule', 'HoldRule', 'ClassificationRule'])(
      '%s management',
      (ruleCategory) => {
        it('should add the blocked rules to the rules', () => {
          display(
            ruleCategory,
            unitWith(
              { [ruleCategory]: { Rules: [rule('R1')], Properties: [] } },
              { [ruleCategory]: { Inheritance: { PreventInheritance: false, PreventRulesId: ['R2'] } } as any },
            ),
          );

          expect(component.isPreventInheritance).toBe(false);
          expect(component.isToShowBlockedRulesList).toBe(true);
          expect(component.unitRuleDTO.map(({ Rule, status }) => ({ Rule, status }))).toEqual([
            { Rule: 'R1', status: undefined },
            { Rule: 'R2', status: 'BLOCKED' },
          ]);
        });

        it('should show that the inheritance is blocked', () => {
          display(
            ruleCategory,
            unitWith(
              { [ruleCategory]: { Rules: [], Properties: [] } },
              { [ruleCategory]: { Inheritance: { PreventInheritance: true } } as any },
            ),
          );

          expect(component.isPreventInheritance).toBe(true);
          expect(component.isToShowBlockedRulesList).toBeUndefined();
          expect(fixture.nativeElement.textContent).toContain('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.INHERITANCE_BLOCKED');
          expect(fixture.nativeElement.querySelectorAll('.col').length).toBe(0);
        });

        it('should ignore a category without inheritance', () => {
          display(ruleCategory, unitWith({ [ruleCategory]: { Rules: [rule('R1')], Properties: [] } }, { [ruleCategory]: {} as any }));

          expect(component.isPreventInheritance).toBe(false);
          expect(component.unitRuleDTO.length).toBe(1);
        });
      },
    );

    it('should ignore the management of an unknown category', () => {
      display('UpdateOperation', unitWith({}, { UpdateOperation: { Inheritance: { PreventInheritance: true } } as any }));

      expect(component.isPreventInheritance).toBe(false);
    });

    it('should display the final action properties', () => {
      display('AppraisalRule', unitWith({ AppraisalRule: { Rules: [rule('R1')], Properties: [finalAction] } }));

      const rows: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('.vitamui-table .vitamui-row'));
      expect(rows.length).toBe(1);
      expect(rows[0].textContent).toContain('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.FINAL_ACTION_VALUE');
      expect(rows[0].textContent).toContain('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULES_FINAL_ACTION.KEEP');
      expect(rows[0].textContent).toContain('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULES_FINAL_ACTION.CARRIED');
    });

    it('should display the classification rule properties', () => {
      const classificationRule = { ClassificationLevel: 'Secret' } as RuleCategoryVitamUiDto;
      display(
        'ClassificationRule',
        unitWith(
          {
            ClassificationRule: {
              Rules: [rule('CLASS-1')],
              Properties: [{ PropertyName: 'ClassificationLevel', PropertyValue: 'Secret', Paths: [['unitId']] }],
            },
          },
          { ClassificationRule: classificationRule },
        ),
      );

      const rows: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('.vitamui-table .vitamui-row'));
      expect(rows.length).toBe(1);
      expect(rows[0].textContent).toContain('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.CLASSIFICATION_RULE_PROPERTIES.CLASSIFICATIONLEVEL');
      expect(rows[0].textContent).toContain('Secret');
      expect(rows[0].textContent).toContain('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULE_STATUS.CARRIED');
    });

    it('should display the properties of the selected hold rule', () => {
      const holdRule = { Rule: 'HOL-1', HoldReason: 'reason', HoldOwner: 'owner', PreventRearrangement: true, Paths: [['unitId']] };
      display('HoldRule', unitWith({ HoldRule: { Rules: [holdRule], Properties: [] } }));
      expect(fixture.nativeElement.querySelectorAll('.vitamui-table .vitamui-row').length).toBe(0);

      fixture.nativeElement.querySelector('.vitamui-table-body .vitamui-row').click();
      fixture.detectChanges();

      expect(component.isShowHoldRuleDetails).toBe(true);
      expect(component.holdRuleStatus).toEqual('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULE_STATUS.CARRIED');
      const rows: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('.vitamui-table .vitamui-row'));
      expect(rows.map((row) => row.querySelector('.col-6').textContent.trim())).toEqual([
        'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.HOLD_RULE_PROPERTIES.HOLDREASON',
        'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.HOLD_RULE_PROPERTIES.HOLDOWNER',
        'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.HOLD_RULE_PROPERTIES.PREVENTREARRANGEMENT',
        'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.HOLD_RULE_PROPERTIES.HOLDREASSESSINGDATE',
        'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.HOLD_RULE_PROPERTIES.HOLDENDDATE',
      ]);
      expect(rows.map((row) => row.querySelector('.col-4').textContent.trim())).toEqual(['reason', 'owner', 'COMMON.COMMON_YES', '', '']);
    });

    it('should not show the details of a hold rule without any property', () => {
      const holdRule = {
        Rule: 'HOL-1',
        HoldReason: null,
        HoldOwner: null,
        PreventRearrangement: null,
        HoldReassessingDate: null,
        HoldEndDate: null,
      } as UnitRuleDto;
      display('HoldRule', unitWith({ HoldRule: { Rules: [holdRule], Properties: [] } }));

      component.getHoldRuleInformations(holdRule);

      expect(component.holdRuleDetails).toBe(holdRule);
      expect(component.isShowHoldRuleDetails).toBe(false);
      expect(component.listOfPropertiesCollapsed).toBe(false);
    });
  });

  describe('getRuleStatus', () => {
    it('should return the status of a rule', () => {
      expect(component.getRuleStatus({ Rule: 'R1', status: 'BLOCKED' })).toEqual(
        'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULE_STATUS.BLOCKED',
      );
      expect(component.getRuleStatus({ Rule: 'R1', Paths: [['parentId', 'unitId']] })).toEqual(
        'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULE_STATUS.INHERITED',
      );
      expect(component.getRuleStatus({ Rule: 'R1', Paths: [['unitId']] })).toEqual(
        'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULE_STATUS.CARRIED',
      );
      expect(component.getRuleStatus({ Rule: 'R1' })).toBeNull();
      expect(component.getRuleStatus(null)).toBeNull();
    });
  });

  describe('getMaxEndDate', () => {
    it('should return the latest end date of the rules', () => {
      expect(
        component.getMaxEndDate([
          { Rule: 'R1', EndDate: '2030-01-01' },
          { Rule: 'R2' },
          { Rule: 'R3', EndDate: '2040-06-01' },
          { Rule: 'R4', EndDate: '2035-01-01' },
        ]),
      ).toEqual('2040-06-01');
      expect(component.getMaxEndDate([{ Rule: 'R1' }])).toBeUndefined();
      expect(component.getMaxEndDate(null)).toBeNull();
    });
  });

  describe('getFinalActionValue', () => {
    it('should return the final action of the properties', () => {
      const keep = { PropertyName: 'FinalAction', PropertyValue: 'Keep', Paths: [] };
      const destroy = { PropertyName: 'FinalAction', PropertyValue: 'Destroy', Paths: [] };

      expect(component.getFinalActionValue([keep])).toEqual('ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULES_FINAL_ACTION.KEEP');
      expect(component.getFinalActionValue([keep, destroy])).toEqual(
        'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULES_FINAL_ACTION.CONFLICT',
      );
      expect(component.getFinalActionValue([inheritedProperty])).toBeNull();
      expect(component.getFinalActionValue(null)).toBeNull();
    });
  });

  describe('translation keys', () => {
    it('should return null without value', () => {
      expect(component.getRuleCategoryName(null)).toBeNull();
      expect(component.getPropertyName('OtherProperty')).toBeNull();
      expect(component.getPropertyName(null)).toBeNull();
      expect(component.getPropertyValue(null)).toBeNull();
      expect(component.getFinalActionStatus({ PropertyName: 'FinalAction', PropertyValue: 'Keep' } as InheritedPropertyDto)).toBeNull();
      expect(component.getClassificationRulePropertyName(null)).toBeUndefined();
      expect(component.getHoldRulePropertyName(null)).toBeUndefined();
    });

    it('should return the translation key of a hold rule property', () => {
      expect(component.getHoldRulePropertyName('HoldOwner')).toEqual(
        'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.HOLD_RULE_PROPERTIES.HOLDOWNER',
      );
    });

    it('should return the translation key of a property according to the rule category', () => {
      const warn = vi.spyOn(TestBed.inject(Logger), 'warn');

      fixture.componentRef.setInput('ruleCategory', 'ClassificationRule');
      expect(component.getHoldAndClassificationRulePropertyName('ClassificationOwner')).toEqual(
        'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.CLASSIFICATION_RULE_PROPERTIES.CLASSIFICATIONOWNER',
      );
      expect(component.getHoldAndClassificationRulePropertyName(null)).toBeUndefined();

      fixture.componentRef.setInput('ruleCategory', 'HoldRule');
      expect(component.getHoldAndClassificationRulePropertyName('HoldOwner')).toEqual(
        'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.HOLD_RULE_PROPERTIES.HOLDOWNER',
      );
      expect(component.getHoldAndClassificationRulePropertyName(null)).toBeUndefined();

      fixture.componentRef.setInput('ruleCategory', 'AccessRule');
      expect(component.getHoldAndClassificationRulePropertyName('HoldOwner')).toBeUndefined();
      expect(warn).toHaveBeenCalledWith('No property found');
    });
  });

  describe('getClassificationRulePropertyStatus', () => {
    const properties = [
      'ClassificationAudience',
      'ClassificationLevel',
      'NeedReassessingAuthorization',
      'ClassificationReassessingDate',
      'ClassificationOwner',
    ];

    function setClassificationRule(classificationRule: Partial<RuleCategoryVitamUiDto>) {
      fixture.componentRef.setInput('archiveUnitRules', {
        ...archiveUnit,
        '#management': { ClassificationRule: classificationRule } as ManagementRule,
      });
    }

    it.each(properties)('should return that %s is carried when the unit has it', (property) => {
      setClassificationRule({ [property]: property === 'NeedReassessingAuthorization' ? true : 'value' });

      expect(component.getClassificationRulePropertyStatus(property)).toEqual(
        'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULE_STATUS.CARRIED',
      );
    });

    it.each(properties)('should return that %s is inherited when the unit does not have it', (property) => {
      setClassificationRule({});

      expect(component.getClassificationRulePropertyStatus(property)).toEqual(
        'ARCHIVE_SEARCH.ARCHIVE_UNIT_RULES_DETAILS.RULE_STATUS.INHERITED',
      );
    });

    it('should warn about an unknown property', () => {
      const warn = vi.spyOn(TestBed.inject(Logger), 'warn');
      setClassificationRule({ ClassificationLevel: 'value' });

      expect(component.getClassificationRulePropertyStatus('Unknown')).toBeUndefined();
      expect(warn).toHaveBeenCalledWith('No property found');
    });
  });

  describe('DOM', () => {
    it('should have 2 columns ', () => {
      // When
      const nativeElement = fixture.nativeElement;
      const elementColumn = nativeElement.querySelectorAll('.col');

      // Then
      expect(elementColumn.length).toBe(2);
    });
  });
});
