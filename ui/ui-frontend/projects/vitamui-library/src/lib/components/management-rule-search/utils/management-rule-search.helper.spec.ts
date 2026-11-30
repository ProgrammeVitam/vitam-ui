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
import { CriteriaOperator } from '../../../../app/modules/models/criteria/criteria.enums';
import { SearchCriteriaTypeEnum } from '../../../../app/modules/models/criteria/search-criteria.interface';
import { ManagementRuleSearchHelper } from './management-rule-search.helper';

describe('ManagementRuleSearchHelper', () => {
  describe('buildDateCriteria', () => {
    // Days as picked in the datepicker: local midnight, whatever the browser timezone
    const july12 = new Date(2018, 6, 12);
    const july20 = new Date(2018, 6, 20);

    it('should send the picked day as yyyy-MM-dd, without timezone shift', () => {
      const criteria = ManagementRuleSearchHelper.buildDateCriteria(
        'RULE_END_DATE',
        'ACCESS_RULE',
        'END_DATE_ACCESS',
        CriteriaOperator.LTE,
        july12,
        null,
        SearchCriteriaTypeEnum.ACCESS_RULE,
      );

      expect(criteria.valueElt).toEqual({ id: 'END_DATE_ACCESS', value: '2018-07-12', beginInterval: '', endInterval: '2018-07-12' });
      expect(criteria.labelElt).toEqual('2018-07-12');
    });

    it('should send both picked days of an interval as yyyy-MM-dd', () => {
      const criteria = ManagementRuleSearchHelper.buildDateCriteria(
        'RULE_END_DATE',
        'ACCESS_RULE',
        'INTERVAL_DATE_ACCESS',
        CriteriaOperator.BETWEEN,
        july12,
        july20,
        SearchCriteriaTypeEnum.ACCESS_RULE,
      );

      expect(criteria.valueElt).toEqual({
        id: 'INTERVAL_DATE_ACCESS',
        value: '2018-07-12|2018-07-20',
        beginInterval: '2018-07-12',
        endInterval: '2018-07-20',
      });
    });
  });
});
