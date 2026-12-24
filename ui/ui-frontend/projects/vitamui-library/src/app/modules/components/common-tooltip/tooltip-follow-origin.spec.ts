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
import { TooltipDirective } from './tooltip.directive';
import { MatTooltip } from '@angular/material/tooltip';

@Component({
  template: `<span vitamuiTooltip="Tooltip text">Text</span>`,
  imports: [TooltipDirective],
})
class TestHostComponent {}

const rect = (left: number, top: number, width: number, height: number) =>
  ({ left, top, width, height, right: left + width, bottom: top + height }) as DOMRect;

describe('provideTooltipFollowingOrigin', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let origin: HTMLElement;
  let tooltip: MatTooltip;

  const show = async (originRect: DOMRect) => {
    vi.spyOn(origin, 'getBoundingClientRect').mockReturnValue(originRect);
    tooltip.show(0);
    fixture.detectChanges();
    await fixture.whenStable();
  };

  /** Simulates a positioning of the overlay pane by the CDK, and returns the offset of the arrow. */
  const positionPane = async (panelClass: string, paneRect: DOMRect) => {
    const pane = document.querySelector<HTMLElement>('.cdk-overlay-pane.mat-mdc-tooltip-panel');
    vi.spyOn(pane, 'getBoundingClientRect').mockReturnValue(paneRect);
    pane.classList.remove(...[...pane.classList].filter((cssClass) => cssClass.startsWith('mat-mdc-tooltip-panel-')));
    pane.classList.add(panelClass);
    pane.style.left = `${paneRect.left}px`;
    await new Promise((resolve) => setTimeout(resolve));
    return pane.style.getPropertyValue('--vitamui-tooltip-arrow-offset');
  };

  beforeEach(() => {
    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const debugElement = fixture.debugElement.query(By.directive(TooltipDirective));
    origin = debugElement.nativeElement;
    tooltip = debugElement.injector.get(MatTooltip);
  });

  afterEach(() => vi.restoreAllMocks());

  it('should center the arrow when the tooltip is centered on its origin', async () => {
    await show(rect(100, 100, 50, 20));

    expect(await positionPane('mat-mdc-tooltip-panel-above', rect(75, 60, 100, 26))).toBe('0px');
  });

  it('should shift the arrow to its origin when the tooltip was pushed inside the screen', async () => {
    await show(rect(900, 100, 50, 20));

    // Origin center: 925, tooltip center: 850
    expect(await positionPane('mat-mdc-tooltip-panel-above', rect(650, 60, 400, 42))).toBe('75px');
  });

  it('should keep the arrow away from the ends of the tooltip', async () => {
    await show(rect(990, 100, 10, 20));

    // Half of the tooltip (50px) minus the margin of the arrow (10px)
    expect(await positionPane('mat-mdc-tooltip-panel-below', rect(850, 126, 100, 26))).toBe('40px');
  });

  it('should shift the arrow vertically for a tooltip on the left or the right', async () => {
    await show(rect(100, 100, 50, 20));

    // Origin center: 110, tooltip center: 90
    expect(await positionPane('mat-mdc-tooltip-panel-right', rect(158, 59, 200, 62))).toBe('20px');
  });

  it('should not display the tooltip when its origin is out of the screen', async () => {
    await show(rect(100, window.innerHeight + 100, 50, 20));

    expect(document.querySelector('.mat-mdc-tooltip')).toBeNull();
  });

  it('should hide the tooltip when its origin leaves the screen', async () => {
    await show(rect(100, 100, 50, 20));
    expect(document.querySelector('.mat-mdc-tooltip')).not.toBeNull();

    // The page is scrolled: the CDK repositions the tooltip and pushes it inside the screen
    vi.spyOn(origin, 'getBoundingClientRect').mockReturnValue(rect(100, -100, 50, 20));
    await positionPane('mat-mdc-tooltip-panel-above', rect(75, 0, 100, 26));

    expect(document.querySelector('.mat-mdc-tooltip')).toBeNull();
  });
});
