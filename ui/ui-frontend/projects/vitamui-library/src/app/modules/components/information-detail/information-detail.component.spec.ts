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
import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import type { ValidationError } from '../../models/units/unit.interface';
import { InformationDetailComponent } from './information-detail.component';

const errorWithoutEvDetData: ValidationError = {
  evId: 'evId',
  obId: 'obId',
  evTypeProc: 'COLLECT_SIP_INGEST',
  outDetail: 'LFC.CHECK_DIGEST.CALC_CHECK.INVALID.KO',
  outMessg: "Échec de la vérification de l'empreinte du fichier",
  evIdProc: 'evIdProc',
  evDateTime: '2026-01-16T08:43:15.287',
};
const errorWithEvDetData: ValidationError = { ...errorWithoutEvDetData, evDetData: '{"evDetTechData":"Invalid date format"}' };

@Component({
  template: `<vitamui-information-detail [error]="error()" [hideEvDetData]="hideEvDetData()"></vitamui-information-detail>`,
  imports: [InformationDetailComponent],
})
class TestHostComponent {
  readonly error = signal<ValidationError>(errorWithEvDetData);
  readonly hideEvDetData = signal(true);
}

describe('InformationDetailComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;

  const query = (selector: string): HTMLElement => fixture.nativeElement.querySelector(selector);
  const toggle = (): HTMLButtonElement => query('button.toggle') as HTMLButtonElement;
  const detail = (): HTMLElement => query('.ev-det-data');

  const create = async (error: ValidationError, hideEvDetData = true) => {
    fixture = TestBed.createComponent(TestHostComponent);
    fixture.componentInstance.error.set(error);
    fixture.componentInstance.hideEvDetData.set(hideEvDetData);
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TestHostComponent], providers: [provideTranslateService()] }).compileComponents();
    const translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('fr', {
      COLLECT: {
        ARCHIVE_UNIT_PREVIEW: { FIELDS: { KEY_AND_OUT_DETAIL: 'Clé : {{outDetail}}', SHOW_HIDE_DETAIL: 'Voir/Masquer le détail' } },
      },
    });
    translateService.use('fr');
  });

  it('should display the key and the message of the error, without toggle when it has no detail', async () => {
    await create(errorWithoutEvDetData);

    expect(query('.caption').textContent.trim()).toBe('Clé : LFC.CHECK_DIGEST.CALC_CHECK.INVALID.KO');
    expect(query('.medium').textContent.trim()).toBe("Échec de la vérification de l'empreinte du fichier");
    expect(toggle()).toBeNull();
  });

  it('should collapse the detail by default and toggle it on click', async () => {
    await create(errorWithEvDetData);

    expect(toggle().textContent.trim()).toBe('Voir/Masquer le détail');
    expect(toggle().getAttribute('aria-expanded')).toBe('false');
    expect(query('.vitamui-icon-chevron-right')).not.toBeNull();
    expect(detail()).toBeNull();

    toggle().click();
    await fixture.whenStable();

    expect(toggle().getAttribute('aria-expanded')).toBe('true');
    expect(query('.vitamui-icon-chevron-down')).not.toBeNull();
    expect(detail().textContent.trim()).toBe('{"evDetTechData":"Invalid date format"}');

    toggle().click();
    await fixture.whenStable();

    expect(detail()).toBeNull();
  });

  it('should display the detail expanded when asked at creation', async () => {
    await create(errorWithEvDetData, false);

    expect(toggle().getAttribute('aria-expanded')).toBe('true');
    expect(detail()).not.toBeNull();
  });

  it('should collapse the detail when another error is displayed', async () => {
    await create(errorWithEvDetData, false);

    fixture.componentInstance.error.set({ ...errorWithEvDetData, outDetail: 'OTHER.KO' });
    await fixture.whenStable();

    expect(detail()).toBeNull();
  });
});
