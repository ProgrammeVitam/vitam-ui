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
import { DataStructureService } from './data-structure.service';
import { DisplayRuleHelperService } from './display-rule-helper.service';
import { TypeService } from './type.service';

describe('DisplayRuleHelperService', () => {
  let service: DisplayRuleHelperService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [DisplayRuleHelperService, TypeService, DataStructureService],
    });
    service = TestBed.inject(DisplayRuleHelperService);
  });

  describe('convertDataPathToSchemaPath', () => {
    it('should convert data paths into schema paths', () => {
      expect(service).toBeTruthy();
      expect(service.convertDataPathToSchemaPath('Signature[0]')).toEqual('Signature');
      expect(service.convertDataPathToSchemaPath('Signature[0].Signer[0]')).toEqual('Signature.Signer');
      expect(service.convertDataPathToSchemaPath('Signature[0].Signer[0].Activity')).toEqual('Signature.Signer.Activity');
    });
  });

  describe('toDisplayRule', () => {
    it.each([
      ['a primitive', 'value', { columns: 1, size: 'small' }],
      ['a primitive list', ['value1', 'value2'], { columns: 1, size: 'small' }],
      ['a group', { key: 'value' }, { columns: 2, size: 'medium' }],
      ['a group list', [{ key: 'value' }], { columns: 2, size: 'medium' }],
    ])('should compute the default layout of %s', (_, data, expectedLayout) => {
      expect(service.toDisplayRule(data).ui.layout).toEqual(expectedLayout);
    });
  });
});
