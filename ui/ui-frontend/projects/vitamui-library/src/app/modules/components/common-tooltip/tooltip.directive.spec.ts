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
import { FocusMonitor } from '@angular/cdk/a11y';
import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { MatTooltip } from '@angular/material/tooltip';
import { TooltipDirective } from './tooltip.directive';
import type { TooltipPosition } from './TooltipPosition.enum';

@Component({
  template: `<span
    [vitamuiTooltip]="text()"
    [vitamuiTooltipPosition]="position()"
    [vitamuiTooltipClass]="color()"
    [outline]="outline()"
    [vitamuiTooltipShowDelay]="300"
    [vitamuiTooltipDisabled]="disabled()"
    >Text</span
  >`,
  imports: [TooltipDirective],
})
class TestHostComponent {
  readonly text = signal('Tooltip text');
  readonly position = signal<TooltipPosition>('TOP');
  readonly color = signal<string>('secondary');
  readonly outline = signal(true);
  readonly disabled = signal(false);
}

describe('TooltipDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: HTMLElement;
  let matTooltip: MatTooltip;

  beforeEach(() => {
    fixture = TestBed.createComponent(TestHostComponent);
    const debugElement = fixture.debugElement.query(By.directive(TooltipDirective));
    host = debugElement.nativeElement;
    matTooltip = debugElement.injector.get(MatTooltip);
  });

  it('should configure the Material tooltip from its inputs', () => {
    fixture.detectChanges();

    expect(matTooltip.message).toBe('Tooltip text');
    expect(matTooltip.position).toBe('above');
    expect(matTooltip.tooltipClass).toBe('secondary outline');
    expect(matTooltip.showDelay).toBe(300);
    expect(matTooltip.disabled).toBe(false);
    expect(host.classList).toContain('tooltip-trigger');
  });

  it('should follow the changes of its inputs', () => {
    fixture.detectChanges();
    fixture.componentInstance.text.set('Other text');
    fixture.componentInstance.position.set('LEFT');
    fixture.componentInstance.color.set(undefined);
    fixture.componentInstance.outline.set(false);
    fixture.detectChanges();

    expect(matTooltip.message).toBe('Other text');
    expect(matTooltip.position).toBe('left');
    expect(matTooltip.tooltipClass).toBe('');
  });

  it('should be displayed below when no position is given', () => {
    fixture.componentInstance.position.set(null);
    fixture.detectChanges();

    expect(matTooltip.position).toBe('below');
  });

  it('should be disabled from the first rendering', () => {
    fixture.componentInstance.disabled.set(true);

    expect(() => fixture.detectChanges()).not.toThrow();
    expect(matTooltip.disabled).toBe(true);
    expect(host.classList).not.toContain('tooltip-trigger');
  });

  it('should not be a trigger without text', () => {
    fixture.componentInstance.text.set(null);
    fixture.detectChanges();

    expect(matTooltip.message).toBe('');
    expect(host.classList).not.toContain('tooltip-trigger');
  });
});

@Component({
  template: `<label [vitamuiTooltip]="'Tooltip text'" [vitamuiTooltipFocusWithin]="focusWithin()"><input type="checkbox" /></label>`,
  imports: [TooltipDirective],
})
class FocusWithinHostComponent {
  readonly focusWithin = signal(true);
}

describe('TooltipDirective with vitamuiTooltipFocusWithin', () => {
  let fixture: ComponentFixture<FocusWithinHostComponent>;
  let input: HTMLInputElement;
  let matTooltip: MatTooltip;
  let focusMonitor: FocusMonitor;

  beforeEach(() => {
    fixture = TestBed.createComponent(FocusWithinHostComponent);
    const debugElement = fixture.debugElement.query(By.directive(TooltipDirective));
    input = debugElement.nativeElement.querySelector('input');
    matTooltip = debugElement.injector.get(MatTooltip);
    focusMonitor = TestBed.inject(FocusMonitor);
  });

  it('should be displayed when the keyboard focuses an element inside the host, and hidden on blur', () => {
    fixture.detectChanges();
    const show = vi.spyOn(matTooltip, 'show');
    const hide = vi.spyOn(matTooltip, 'hide');

    focusMonitor.focusVia(input, 'keyboard');
    input.blur();

    expect(show).toHaveBeenCalled();
    expect(hide).toHaveBeenCalledWith(0);
  });

  it('should not be displayed when an element inside the host is focused with the mouse', () => {
    fixture.detectChanges();
    const show = vi.spyOn(matTooltip, 'show');

    focusMonitor.focusVia(input, 'mouse');

    expect(show).not.toHaveBeenCalled();
  });

  it('should not stop the focus monitoring of the Material tooltip when it is turned off', () => {
    fixture.detectChanges();
    const stopMonitoring = vi.spyOn(focusMonitor, 'stopMonitoring');

    fixture.componentInstance.focusWithin.set(false);
    fixture.detectChanges();

    expect(stopMonitoring).not.toHaveBeenCalled();
  });

  it('should not follow the focus inside the host by default', () => {
    fixture.componentInstance.focusWithin.set(false);
    fixture.detectChanges();
    const show = vi.spyOn(matTooltip, 'show');

    focusMonitor.focusVia(input, 'keyboard');

    expect(show).not.toHaveBeenCalled();
  });
});
