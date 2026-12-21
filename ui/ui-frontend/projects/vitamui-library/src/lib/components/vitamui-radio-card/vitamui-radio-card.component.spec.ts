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
import { MatRadioButton, MatRadioChange, MatRadioGroup } from '@angular/material/radio';
import { By } from '@angular/platform-browser';

import { VitamuiRadioCardComponent } from './vitamui-radio-card.component';

describe('VitamuiRadioCardComponent', () => {
  let component: VitamuiRadioCardComponent;
  let fixture: ComponentFixture<VitamuiRadioCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VitamuiRadioCardComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VitamuiRadioCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the heading and description', () => {
    fixture.componentRef.setInput('heading', 'Some heading');
    fixture.componentRef.setInput('description', 'Some description');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Some heading');
    expect(fixture.nativeElement.textContent).toContain('Some description');
  });
});

@Component({
  template: `
    <mat-radio-group [value]="value()" (change)="onChange($event)">
      <mat-radio-button [value]="1">
        <vitamui-radio-card heading="First option" description="First description"></vitamui-radio-card>
      </mat-radio-button>
      <mat-radio-button [value]="2">
        <vitamui-radio-card heading="Second option" description="Second description"></vitamui-radio-card>
      </mat-radio-button>
    </mat-radio-group>
  `,
  imports: [MatRadioGroup, MatRadioButton, VitamuiRadioCardComponent],
})
class RadioCardGroupHostComponent {
  readonly value = signal(1);
  onChange(event: MatRadioChange) {
    this.value.set(event.value);
  }
}

describe('VitamuiRadioCardComponent in a mat-radio-group', () => {
  let fixture: ComponentFixture<RadioCardGroupHostComponent>;
  let host: RadioCardGroupHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadioCardGroupHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RadioCardGroupHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  function getRadioButtons() {
    return fixture.debugElement.queryAll(By.directive(MatRadioButton)).map((debugEl) => debugEl.componentInstance as MatRadioButton);
  }

  it('should select the radio button matching the group value on init', () => {
    const [first, second] = getRadioButtons();

    expect(first.checked).toBe(true);
    expect(second.checked).toBe(false);
  });

  it('should select a card and emit a change event when its radio button is clicked', () => {
    const [, second] = fixture.debugElement.queryAll(By.css('.vitamui-radio-card'));

    second.nativeElement.click();
    fixture.detectChanges();

    expect(host.value()).toBe(2);
    const [, secondRadioButton] = getRadioButtons();
    expect(secondRadioButton.checked).toBe(true);
  });

  it('should update the checked radio button when the group value changes programmatically', () => {
    host.value.set(2);
    fixture.detectChanges();

    const [first, second] = getRadioButtons();

    expect(first.checked).toBe(false);
    expect(second.checked).toBe(true);
  });
});
