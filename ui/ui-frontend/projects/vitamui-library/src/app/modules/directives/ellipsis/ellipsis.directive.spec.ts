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
import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { MatTooltip } from '@angular/material/tooltip';
import { EllipsisDirective } from './ellipsis.directive';

@Component({
  template: `<div vitamuiCommonEllipsis>A long text</div>`,
  imports: [EllipsisDirective],
})
class TestHostComponent {}

describe('EllipsisDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: HTMLElement;
  let matTooltip: MatTooltip;

  const setTruncated = (truncated: boolean) => {
    Object.defineProperty(host, 'offsetHeight', { configurable: true, value: 20 });
    Object.defineProperty(host, 'scrollHeight', { configurable: true, value: truncated ? 40 : 20 });
  };

  beforeEach(() => {
    fixture = TestBed.createComponent(TestHostComponent);
    const debugElement = fixture.debugElement.query(By.directive(EllipsisDirective));
    host = debugElement.nativeElement;
    matTooltip = debugElement.injector.get(MatTooltip);
  });

  it('should not have a tooltip when the text is not truncated', () => {
    setTruncated(false);
    fixture.detectChanges();
    host.dispatchEvent(new MouseEvent('mouseenter'));

    expect(host.classList).toContain('text-ellipsis');
    expect(matTooltip.message).toBe('');
  });

  it('should display the whole text when it is truncated', () => {
    setTruncated(true);
    fixture.detectChanges();

    expect(matTooltip.message).toBe('A long text');
  });

  it('should check the truncation again on mouse enter', () => {
    setTruncated(false);
    fixture.detectChanges();
    const show = vi.spyOn(matTooltip, 'show');

    // E.g. the text was translated after the first rendering
    setTruncated(true);
    host.dispatchEvent(new MouseEvent('mouseenter'));

    expect(matTooltip.message).toBe('A long text');
    expect(show).toHaveBeenCalled();
  });

  it('should take the current text before a long press can open the tooltip', () => {
    setTruncated(true);
    fixture.detectChanges();

    // E.g. a reused row of a virtual list displays another label
    host.textContent = 'Another long text';
    host.dispatchEvent(new Event('touchstart'));

    expect(matTooltip.message).toBe('Another long text');
  });

  it('should open the tooltip on the first long press on a text that became truncated', () => {
    vi.useFakeTimers();
    try {
      setTruncated(false);
      fixture.detectChanges();
      const show = vi.spyOn(matTooltip, 'show');
      const hide = vi.spyOn(matTooltip, 'hide');

      setTruncated(true);
      host.dispatchEvent(new Event('touchstart'));
      vi.advanceTimersByTime(500);
      host.dispatchEvent(new Event('touchend'));

      expect(show).toHaveBeenCalled();
      expect(hide).toHaveBeenCalledWith(1500);
    } finally {
      vi.useRealTimers();
    }
  });

  it('should not open the tooltip on a short touch on a text that became truncated', () => {
    vi.useFakeTimers();
    try {
      setTruncated(false);
      fixture.detectChanges();
      const show = vi.spyOn(matTooltip, 'show');

      setTruncated(true);
      host.dispatchEvent(new Event('touchstart'));
      vi.advanceTimersByTime(100);
      host.dispatchEvent(new Event('touchend'));
      vi.advanceTimersByTime(1000);

      expect(show).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  it('should hide the tooltip on mouse leave and on click', () => {
    setTruncated(true);
    fixture.detectChanges();
    const hide = vi.spyOn(matTooltip, 'hide');

    host.dispatchEvent(new MouseEvent('mouseleave'));
    host.dispatchEvent(new MouseEvent('click'));

    expect(hide).toHaveBeenCalledTimes(2);
    expect(hide).toHaveBeenCalledWith(0);
  });
});
