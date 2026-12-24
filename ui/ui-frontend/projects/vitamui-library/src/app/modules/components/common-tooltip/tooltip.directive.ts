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
import { coerceBooleanProperty, coerceNumberProperty } from '@angular/cdk/coercion';
import { FocusMonitor } from '@angular/cdk/a11y';
import { Directive, effect, ElementRef, inject, input } from '@angular/core';
import { MatTooltip, TooltipPosition as MatTooltipPosition } from '@angular/material/tooltip';
import { provideTooltipFollowingOrigin } from './tooltip-follow-origin';
import type { TooltipPosition } from './TooltipPosition.enum';

const MAT_TOOLTIP_POSITIONS: Record<TooltipPosition, MatTooltipPosition> = {
  TOP: 'above',
  BOTTOM: 'below',
  LEFT: 'left',
  RIGHT: 'right',
};

/**
 * Tooltip of the design system, built on the Angular Material tooltip (positioning, accessibility, keyboard and touch support).
 * Its look (colors, outline variant and arrow) comes from the global styles of `_tooltip.scss`.
 * The text is displayed as plain text: line breaks (`\n`) are kept.
 */
@Directive({
  selector: '[vitamuiTooltip]',
  hostDirectives: [MatTooltip],
  providers: [provideTooltipFollowingOrigin()],
  host: {
    '[class.tooltip-trigger]': '!disabled() && !!text()',
    // If the tooltip host is destroyed (removed from DOM) on click (e.g.: an option in a select input), we'll never have mouseleave/blur event, so we also hide the tooltip on click
    '(click)': 'hide(0)',
  },
})
export class TooltipDirective {
  private readonly matTooltip = inject(MatTooltip, { self: true });
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly focusMonitor = inject(FocusMonitor);

  readonly text = input<string>(undefined, { alias: 'vitamuiTooltip' });
  /** Displays the light variant: white background, colored border and text. */
  readonly outline = input(false, { transform: coerceBooleanProperty });
  readonly vitamuiTooltipPosition = input<TooltipPosition>('BOTTOM');
  /** Color of the tooltip: `primary` (default), `secondary`, `red` or `orange`. Other classes are added to the tooltip element. */
  readonly vitamuiTooltipClass = input<string>(undefined);
  readonly vitamuiTooltipShowDelay = input(0, { transform: (value: unknown) => coerceNumberProperty(value, 0) });
  /** Disables the display of the tooltip. */
  readonly disabled = input<boolean, any>(false, { alias: 'vitamuiTooltipDisabled', transform: coerceBooleanProperty });
  /**
   * Also displays the tooltip when the keyboard focuses an element inside the host, e.g. the input of a toggle:
   * MatTooltip only follows the focus of the host itself.
   * Once enabled, the focus inside the host stays followed: FocusMonitor shares the monitoring of the host with MatTooltip.
   */
  readonly focusWithin = input(false, { alias: 'vitamuiTooltipFocusWithin', transform: coerceBooleanProperty });

  constructor() {
    effect(() => (this.matTooltip.message = this.text()));
    effect(() => (this.matTooltip.position = MAT_TOOLTIP_POSITIONS[this.vitamuiTooltipPosition()] ?? 'below'));
    effect(() => (this.matTooltip.tooltipClass = [this.vitamuiTooltipClass() ?? '', this.outline() ? 'outline' : ''].join(' ').trim()));
    effect(() => (this.matTooltip.showDelay = this.vitamuiTooltipShowDelay()));
    effect(() => (this.matTooltip.disabled = this.disabled()));
    effect((onCleanup) => {
      if (!this.focusWithin()) return;
      const host = this.elementRef.nativeElement;
      const subscription = this.focusMonitor.monitor(host, true).subscribe((origin) => {
        if (origin === 'keyboard') this.matTooltip.show();
        else if (!origin) this.matTooltip.hide(0);
      });
      // Not stopMonitoring(): it would also stop the monitoring of MatTooltip on the same host
      onCleanup(() => subscription.unsubscribe());
    });
  }

  show(delay?: number) {
    this.matTooltip.show(delay);
  }

  hide(delay?: number) {
    this.matTooltip.hide(delay);
  }
}
