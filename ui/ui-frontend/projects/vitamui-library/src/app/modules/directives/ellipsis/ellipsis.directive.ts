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
import {
  AfterViewInit,
  DestroyRef,
  Directive,
  ElementRef,
  HostBinding,
  HostListener,
  inject,
  input,
  OnInit,
  Renderer2,
} from '@angular/core';
import { coerceBooleanProperty } from '@angular/cdk/coercion';
import { MAT_TOOLTIP_DEFAULT_OPTIONS, MatTooltip } from '@angular/material/tooltip';

/** Delay of a long press before MatTooltip displays the tooltip, when its options do not give one */
const DEFAULT_LONG_PRESS_DELAY = 500;
import { provideTooltipFollowingOrigin } from '../../components/common-tooltip/tooltip-follow-origin';

/** Truncates its text with an ellipsis, and displays the whole text in a tooltip of the design system when it is truncated. */
@Directive({ selector: '[vitamuiCommonEllipsis]', hostDirectives: [MatTooltip], providers: [provideTooltipFollowingOrigin()] })
export class EllipsisDirective implements OnInit, AfterViewInit {
  private readonly renderer = inject(Renderer2);
  private readonly elementRef = inject(ElementRef);
  private readonly matTooltip = inject(MatTooltip, { self: true });
  private readonly tooltipOptions = inject(MAT_TOOLTIP_DEFAULT_OPTIONS, { optional: true });

  vitamuiCommonEllipsisLines = input(1);
  breakAll = input(false, { transform: coerceBooleanProperty });

  domElement: HTMLElement;

  private isTruncated = false;
  /** MatTooltip listens to the pointer events of its host once it has been enabled with a message. */
  private isTooltipListening = false;
  private longPressTimeout: ReturnType<typeof setTimeout>;
  private isShownByLongPress = false;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.longPressTimeout));
  }

  ngOnInit(): void {
    this.domElement = this.elementRef.nativeElement;
    this.renderer.addClass(this.domElement, 'text-ellipsis');
    if (this.breakAll()) this.renderer.addClass(this.domElement, 'break-all');
    this.checkTruncation();
  }

  ngAfterViewInit(): void {
    this.renderer.setProperty(this.domElement, 'scrollTop', 1);
    this.checkTruncation();
  }

  @HostListener('window:resize')
  checkTruncation() {
    this.isTruncated = this.domElement.offsetHeight < this.domElement.scrollHeight;
    this.updateTooltip();
  }

  @HostListener('mouseenter')
  onMouseEnter() {
    const wasTooltipListening = this.isTooltipListening;
    // The text may have changed since the last check (translation, asynchronous data)
    this.checkTruncation();
    // MatTooltip does not get the current mouseenter event when it starts listening while handling it
    if (this.isTruncated && !wasTooltipListening) this.matTooltip.show();
  }

  /** A long press opens the tooltip on touch screens, without any mouseenter: its message must be the current text */
  @HostListener('touchstart')
  onTouchStart() {
    const wasTooltipListening = this.isTooltipListening;
    this.checkTruncation();
    // MatTooltip does not get the current touchstart event when it starts listening while handling it: handle this long press for it
    if (this.isTruncated && !wasTooltipListening) {
      clearTimeout(this.longPressTimeout);
      this.longPressTimeout = setTimeout(() => {
        this.isShownByLongPress = true;
        this.matTooltip.show();
      }, this.tooltipOptions?.touchLongPressShowDelay ?? DEFAULT_LONG_PRESS_DELAY);
    }
  }

  @HostListener('touchend')
  @HostListener('touchcancel')
  onTouchEnd() {
    clearTimeout(this.longPressTimeout);
    if (this.isShownByLongPress) {
      this.isShownByLongPress = false;
      this.matTooltip.hide(this.tooltipOptions?.touchendHideDelay);
    }
  }

  @HostListener('mouseleave')
  @HostListener('click')
  onMouseLeave() {
    this.matTooltip.hide(0);
  }

  @HostBinding('style.-webkit-line-clamp')
  get lineClamp() {
    return this.vitamuiCommonEllipsisLines() > 1 ? this.vitamuiCommonEllipsisLines() : null;
  }

  private updateTooltip() {
    // An empty message disables the tooltip (not `disabled`, which is bound to a class of the host and may change after it was checked)
    const text = this.isTruncated ? (this.domElement.textContent?.trim() ?? '') : '';
    // Setting the message updates the ARIA description of the host: only do it when it changes (it is checked on every resize)
    if (this.matTooltip.message !== text) this.matTooltip.message = text;
    if (text) this.isTooltipListening = true;
  }
}
