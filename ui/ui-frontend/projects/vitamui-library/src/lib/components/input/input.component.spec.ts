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
import { FormsModule } from '@angular/forms';
import { applyEach, disabled, form, FormField, maxLength, required } from '@angular/forms/signals';
import { provideTranslateService } from '@ngx-translate/core';

import { input } from '../../../../testing/src/helpers';
import { TooltipDirective } from '../../../app/modules/components/common-tooltip/tooltip.directive';
import { InputComponent } from './input.component';

let component: InputComponent;
let fixture: ComponentFixture<InputComponent>;

function getInputs() {
  return fixture.nativeElement.querySelectorAll('input, textarea');
}

describe('VitamuiInputComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule, TooltipDirective],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('multiple', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('multiple', true);
    });

    it('should update component items and input values on writeValue', () => {
      const values = ['test1', 'test2'];
      component.writeValue(values);
      fixture.detectChanges();

      expect(component.items.length).toEqual(2);
      expect(component.items[0].value).toEqual(values[0]);
      expect(component.items[1].value).toEqual(values[1]);

      fixture.whenStable().then(() => {
        const inputs = getInputs();
        expect(inputs[0].value).toEqual(values[0]);
        expect(inputs[1].value).toEqual(values[1]);
      });
    });

    it('should update component item value and call onChange on input change', () => {
      const onChangeSpy = vi.spyOn(component, 'onChange');
      const initialValues = ['value1'];
      component.writeValue(initialValues);
      fixture.detectChanges();

      const updatedValue = 'updated value';
      input(getInputs()[0], updatedValue);

      expect(component.items[0].value).toEqual(updatedValue);
      expect(onChangeSpy).toHaveBeenCalledWith([updatedValue]);
    });

    it('should focus the first input on component click', () => {
      component.writeValue(['value1']);
      fixture.detectChanges();

      fixture.nativeElement.click();
      expect(document.activeElement).toBe(getInputs()[0]);
    });

    it('should set focus to current element and unset on blur', () => {
      component.writeValue(['value1', 'value2']);
      fixture.detectChanges();

      component.onFocus(0);
      expect(component.focused).toBe(0);

      component.onFocus(1);
      expect(component.focused).toBe(1);

      component.onBlur(1);
      expect(component.focused).toBeNull();
    });

    it('should add input', () => {
      const initialValues = ['value1'];
      component.writeValue(initialValues);
      fixture.detectChanges();
      expect(getInputs().length).toBe(1);

      // We add an input
      const setTimeoutSpy = vi.spyOn(globalThis, 'setTimeout').mockImplementation(() => 0 as any);
      component.addInput();
      setTimeoutSpy.mockRestore();
      expect(component.items.length).toBe(2);

      // We set a value to that new input
      const onChangeSpy = vi.spyOn(component, 'onChange');
      const newValue = 'value2';
      component.onValueChange(newValue, 1);
      expect(onChangeSpy).toHaveBeenCalledWith([...initialValues, newValue]);
    });

    it('should remove input', () => {
      const onChangeSpy = vi.spyOn(component, 'onChange');
      const initialValues = ['value1', 'value2'];
      component.writeValue(initialValues);
      fixture.detectChanges();
      expect(getInputs().length).toBe(2);

      component.removeInput(0);
      expect(component.items.length).toBe(1);
      expect(onChangeSpy).toHaveBeenCalledWith([initialValues[1]]);
    });

    it('should remove empty input on blur', () => {
      const initialValues = ['value1', 'value2'];
      component.writeValue(initialValues);
      fixture.detectChanges();

      const onChangeSpy = vi.spyOn(component, 'onChange');
      expect(getInputs().length).toBe(2);
      input(getInputs()[1], '');
      component.onBlur(1);

      fixture.detectChanges();

      expect(getInputs().length).toBe(1);

      expect(onChangeSpy).toHaveBeenCalledWith([initialValues[0]]);
    });
  });

  describe('signal forms', () => {
    @Component({
      template: `<vitamui-input [formField]="testForm.name" placeholder="Name"></vitamui-input>`,
      imports: [InputComponent, FormField],
    })
    class SignalFormHostComponent {
      readonly locked = signal(false);
      readonly testForm = form(signal({ name: '' }), (path) => {
        required(path.name);
        maxLength(path.name, 3);
        disabled(path.name, () => this.locked());
      });
    }

    let hostFixture: ComponentFixture<SignalFormHostComponent>;
    let host: SignalFormHostComponent;

    beforeEach(async () => {
      TestBed.resetTestingModule();
      await TestBed.configureTestingModule({
        imports: [SignalFormHostComponent],
        providers: [provideTranslateService()],
      }).compileComponents();
      hostFixture = TestBed.createComponent(SignalFormHostComponent);
      host = hostFixture.componentInstance;
      await hostFixture.whenStable();
    });

    it('should display the required marker', () => {
      expect(hostFixture.nativeElement.querySelector('.required-marker')).toBeTruthy();
    });

    it('should update the field value on input', () => {
      input(hostFixture.nativeElement.querySelector('input'), 'ab');
      expect(host.testForm.name().value()).toEqual('ab');
    });

    it('should display the field errors once touched', async () => {
      input(hostFixture.nativeElement.querySelector('input'), 'abcd');
      hostFixture.nativeElement.querySelector('input').dispatchEvent(new Event('blur'));
      await hostFixture.whenStable();

      expect(host.testForm.name().touched()).toBe(true);
      expect(hostFixture.nativeElement.querySelectorAll('vitamui-form-error').length).toEqual(1);
    });

    it('should set the ng-invalid and ng-touched classes used by the error style once touched', async () => {
      const element: HTMLElement = hostFixture.nativeElement.querySelector('vitamui-input');
      expect(element.classList).toContain('ng-invalid');
      expect(element.classList).not.toContain('ng-touched');

      hostFixture.nativeElement.querySelector('input').dispatchEvent(new Event('blur'));
      await hostFixture.whenStable();

      expect(element.classList).toContain('ng-touched');
    });

    it('should display the value set on the field', async () => {
      host.testForm.name().value.set('xyz');
      await hostFixture.whenStable();
      expect(hostFixture.nativeElement.querySelector('input').value).toEqual('xyz');
    });

    it('should disable the input when the field is disabled', async () => {
      host.locked.set(true);
      await hostFixture.whenStable();

      expect(hostFixture.nativeElement.querySelector('input').disabled).toBe(true);
    });
  });

  describe('signal forms array', () => {
    @Component({
      template: `
        @for (item of testForm.items; track $index) {
          <vitamui-input [formField]="item.name" placeholder="Name"></vitamui-input>
        }
      `,
      imports: [InputComponent, FormField],
    })
    class SignalFormArrayHostComponent {
      readonly model = signal({ items: [{ name: 'a' }, { name: 'b' }, { name: 'c' }] });
      readonly testForm = form(this.model, (path) => {
        applyEach(path.items, (item) => required(item.name));
      });
    }

    let hostFixture: ComponentFixture<SignalFormArrayHostComponent>;
    let host: SignalFormArrayHostComponent;

    const inputValues = () =>
      Array.from(hostFixture.nativeElement.querySelectorAll('input') as NodeListOf<HTMLInputElement>).map((element) => element.value);

    beforeEach(async () => {
      TestBed.resetTestingModule();
      await TestBed.configureTestingModule({
        imports: [SignalFormArrayHostComponent],
        providers: [provideTranslateService()],
      }).compileComponents();
      hostFixture = TestBed.createComponent(SignalFormArrayHostComponent);
      host = hostFixture.componentInstance;
      await hostFixture.whenStable();
    });

    it('should support removing an item of the array', async () => {
      host.model.update(({ items }) => ({ items: items.filter((_, index) => index !== 0) }));
      await hostFixture.whenStable();
      // Let the pending timeouts (updateDisabled) run on the remaining and destroyed inputs
      await new Promise((resolve) => setTimeout(resolve));
      await hostFixture.whenStable();

      expect(inputValues()).toEqual(['b', 'c']);
    });

    it('should support replacing an item of the array', async () => {
      host.model.update(({ items }) => ({ items: [{ name: 'x' }, ...items.slice(1)] }));
      await hostFixture.whenStable();
      await new Promise((resolve) => setTimeout(resolve));
      await hostFixture.whenStable();

      expect(inputValues()).toEqual(['x', 'b', 'c']);
    });

    it('should support items added and removed in the same change detection', async () => {
      host.model.update(({ items }) => ({ items: [{ name: 'y' }] }));
      host.model.update(({ items }) => ({ items: [...items, { name: 'z' }] }));
      await new Promise((resolve) => setTimeout(resolve));
      await hostFixture.whenStable();
      await new Promise((resolve) => setTimeout(resolve));

      expect(inputValues()).toEqual(['y', 'z']);
      expect(host.testForm().valid()).toBe(true);
    });
  });
});
