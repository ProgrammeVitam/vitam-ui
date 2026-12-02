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
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Unit } from '../../../app/modules/models/units/unit.interface';
import { ARCHIVE_UNIT_INHERITED_RULES_LOADER, ArchiveUnitInheritedRulesLoader } from './archive-unit-inherited-rules-loader';
import { ArchiveUnitRulesDetailsTabComponent } from './archive-unit-rules-details-tab.component';

describe('ArchiveUnitRulesDetailsTabComponent', () => {
  let component: ArchiveUnitRulesDetailsTabComponent;
  let fixture: ComponentFixture<ArchiveUnitRulesDetailsTabComponent>;
  let loader: ArchiveUnitInheritedRulesLoader;

  const unitResponse: Unit = {
    '#allunitups': [],
    '#id': 'id',
    '#object': '',
    '#unitType': undefined,
    '#unitups': [],
    '#opi': '',
    StartDate: new Date(),
    EndDate: new Date(),
    Title_: { fr: 'Teste', en: 'Test' },
    Description_: { fr: 'DescriptionFr', en: 'DescriptionEn' },
  };

  const archiveUnit: Unit = {
    '#allunitups': [],
    '#id': 'id',
    '#object': '',
    '#unitType': undefined,
    '#unitups': [],
    '#opi': '',
    Title_: { fr: 'Teste', en: 'Test' },
    Description_: { fr: 'DescriptionFr', en: 'DescriptionEn' },
  };

  function createComponent(inheritedRulesLoader: ArchiveUnitInheritedRulesLoader) {
    loader = inheritedRulesLoader;
    TestBed.configureTestingModule({
      imports: [ArchiveUnitRulesDetailsTabComponent],
      providers: [{ provide: ARCHIVE_UNIT_INHERITED_RULES_LOADER, useValue: loader }],
    });
    fixture = TestBed.createComponent(ArchiveUnitRulesDetailsTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }

  describe('when the inherited rules of every archive unit can be loaded', () => {
    beforeEach(() => {
      createComponent({ load: vi.fn(() => of(unitResponse)) });
      fixture.componentRef.setInput('archiveUnit', archiveUnit);
      fixture.detectChanges();
    });

    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should load the inherited rules of the archive unit by its id', () => {
      expect(loader.load).toHaveBeenCalledWith(
        archiveUnit,
        expect.objectContaining({ criteriaList: [expect.objectContaining({ criteria: 'GUID', values: [{ value: 'id', id: 'id' }] })] }),
      );
      expect(component.archiveUnitRules()).toEqual(unitResponse);
    });

    it('should the length of listOfCriteriaSearch to be 0', () => {
      component.selectUnitWithInheritedRules(component.archiveUnit());
      expect(component.listOfCriteriaSearch.length).toEqual(0);
    });

    it('should the archiveUnitRules exists ', () => {
      component.selectUnitWithInheritedRules(component.archiveUnit());
      expect(component.archiveUnitRules()).not.toBeNull();
    });
  });

  describe('when the inherited rules of an archive unit cannot be loaded', () => {
    beforeEach(() => {
      createComponent({ canLoad: (unit) => !!unit['#opi'], load: vi.fn(() => of(unitResponse)) });
    });

    it('should not load the inherited rules of the archive unit', () => {
      fixture.componentRef.setInput('archiveUnit', archiveUnit);
      fixture.detectChanges();

      expect(loader.load).not.toHaveBeenCalled();
      expect(component.archiveUnitRules()).toBeUndefined();
      expect(component.listOfCriteriaSearch.length).toEqual(0);
    });

    it('should load the inherited rules of the archive units it can load', () => {
      fixture.componentRef.setInput('archiveUnit', { ...archiveUnit, '#opi': 'transactionId' });
      fixture.detectChanges();

      expect(loader.load).toHaveBeenCalledTimes(1);
      expect(component.archiveUnitRules()).toEqual(unitResponse);
    });
  });
});
