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
import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, Validators } from '@angular/forms';
import { provideTranslateService } from '@ngx-translate/core';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { EditorInputComponent } from './editor-input.component';
import { EditorListDateComponent } from './editor-list-date.component';
import { EditorSelectComponent } from './editor-select.component';
import { EditorTextareaComponent } from './editor-textarea.component';
import type { EditObject } from '../models/edit-object.model';

// The hint of an editor is shown as a Small neutral information bloc, only while its control is valid
describe('Editor hints', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideTranslateService(), provideNoopAnimations()] }));

  const hintOf = (element: HTMLElement) => element.querySelector('vitamui-information-bloc')?.textContent?.trim();

  describe.each([EditorInputComponent, EditorTextareaComponent, EditorSelectComponent] as Type<unknown>[])('%O', (component) => {
    const render = (control: FormControl, hint?: string) => {
      const fixture = TestBed.createComponent(component);
      fixture.componentRef.setInput('control', control);
      fixture.componentRef.setInput('hint', hint);
      fixture.detectChanges();
      return fixture.nativeElement as HTMLElement;
    };

    it('should show the hint of a valid control', () => {
      expect(hintOf(render(new FormControl('value'), 'Limited to 50 characters'))).toBe('Limited to 50 characters');
    });

    it('should hide the hint of an invalid control', () => {
      expect(hintOf(render(new FormControl('too long', Validators.maxLength(3)), 'Limited to 50 characters'))).toBeUndefined();
    });

    it('should show nothing without hint', () => {
      expect(hintOf(render(new FormControl('value')))).toBeUndefined();
    });
  });

  describe('EditorListDateComponent', () => {
    const render = (control: FormControl, hint?: string) => {
      const fixture = TestBed.createComponent(EditorListDateComponent);
      fixture.componentRef.setInput('editObject', {
        control,
        hint,
        required: false,
        displayRule: { ui: { label: 'Date' } },
      } as unknown as EditObject);
      fixture.detectChanges();
      return fixture.nativeElement as HTMLElement;
    };

    it('should show the hint below the date field', () => {
      expect(hintOf(render(new FormControl(['2026-12-16']), 'Format: YYYY-MM-DD'))).toBe('Format: YYYY-MM-DD');
    });

    it('should hide the hint of an invalid control', () => {
      expect(hintOf(render(new FormControl([], Validators.required), 'Format: YYYY-MM-DD'))).toBeUndefined();
    });

    it('should hide the hint while the date field itself is invalid', () => {
      const fixture = TestBed.createComponent(EditorListDateComponent);
      fixture.componentRef.setInput('editObject', {
        control: new FormControl(['not a date']),
        hint: 'Format: YYYY-MM-DD',
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        displayRule: { ui: { label: 'Date' } },
      } as unknown as EditObject);
      fixture.detectChanges();

      expect(hintOf(fixture.nativeElement)).toBeUndefined();
    });
  });
});
