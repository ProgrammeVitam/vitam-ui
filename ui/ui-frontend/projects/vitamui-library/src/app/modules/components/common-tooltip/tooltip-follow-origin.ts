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
import { createRepositionScrollStrategy, OverlayRef, ScrollStrategy } from '@angular/cdk/overlay';
import { afterNextRender, ElementRef, inject, Injector, NgZone, Provider } from '@angular/core';
import { MAT_TOOLTIP_SCROLL_STRATEGY, SCROLL_THROTTLE_MS } from '@angular/material/tooltip';

/** Distance kept between the arrow and the ends of the tooltip: its border radius (5px) and half of the arrow (5px). */
const ARROW_MARGIN = 10;
const ARROW_OFFSET_PROPERTY = '--vitamui-tooltip-arrow-offset';

/**
 * Makes the Material tooltip of the element follow its origin each time the CDK positions it:
 * - it hides the tooltip when its origin is out of the viewport (the CDK would push it to the edge of the screen);
 * - it shifts the arrow when the CDK pushed the tooltip to keep it inside the screen, so that the arrow still points to the origin.
 *
 * The scroll strategy of the tooltip is the public way to get its overlay: this one also repositions the tooltip on scroll, as the default
 * one of Material.
 */
export function provideTooltipFollowingOrigin(): Provider {
  return {
    provide: MAT_TOOLTIP_SCROLL_STRATEGY,
    useFactory: () => {
      const injector = inject(Injector);
      const ngZone = inject(NgZone);
      const origin: HTMLElement = inject(ElementRef).nativeElement;
      return () =>
        new FollowOriginScrollStrategy(
          createRepositionScrollStrategy(injector, { scrollThrottle: SCROLL_THROTTLE_MS }),
          origin,
          injector,
          ngZone,
        );
    },
  };
}

class FollowOriginScrollStrategy implements ScrollStrategy {
  #overlayRef?: OverlayRef;
  #paneObserver?: MutationObserver;

  constructor(
    private readonly repositionStrategy: ScrollStrategy,
    private readonly origin: HTMLElement,
    private readonly injector: Injector,
    private readonly ngZone: NgZone,
  ) {}

  /** Called once, when the overlay of the tooltip is created: the overlay is then reused by each display. */
  attach(overlayRef: OverlayRef): void {
    this.repositionStrategy.attach(overlayRef);
    this.#overlayRef = overlayRef;
    // The CDK positions the tooltip with the style of the overlay pane, and sets the class of its position on it
    this.#paneObserver = new MutationObserver(() => this.#followOrigin());
    this.#paneObserver.observe(overlayRef.overlayElement, { attributes: true, attributeFilter: ['style', 'class'] });
  }

  /** Called on each display of the tooltip. */
  enable(): void {
    this.repositionStrategy.enable();
    // The pane may keep the same style as the previous display: check once it is positioned
    afterNextRender(() => this.#followOrigin(), { injector: this.injector });
  }

  disable(): void {
    this.repositionStrategy.disable();
  }

  detach(): void {
    this.#paneObserver?.disconnect();
    this.repositionStrategy.detach?.();
  }

  #followOrigin() {
    const overlayRef = this.#overlayRef;
    if (!overlayRef?.hasAttached()) return;

    const originRect = this.origin.getBoundingClientRect();
    if (isOutOfViewport(originRect)) {
      this.ngZone.run(() => overlayRef.detach());
      return;
    }

    const pane = overlayRef.overlayElement;
    const paneRect = pane.getBoundingClientRect();
    const isVertical = pane.classList.contains('mat-mdc-tooltip-panel-above') || pane.classList.contains('mat-mdc-tooltip-panel-below');
    const offset = isVertical
      ? originRect.left + originRect.width / 2 - (paneRect.left + paneRect.width / 2)
      : originRect.top + originRect.height / 2 - (paneRect.top + paneRect.height / 2);
    const maxOffset = Math.max((isVertical ? paneRect.width : paneRect.height) / 2 - ARROW_MARGIN, 0);
    const arrowOffset = `${Math.round(Math.min(Math.max(offset, -maxOffset), maxOffset))}px`;

    // Setting the property changes the style of the pane: only do it when it changes, so that the observer does not loop
    if (pane.style.getPropertyValue(ARROW_OFFSET_PROPERTY) !== arrowOffset) pane.style.setProperty(ARROW_OFFSET_PROPERTY, arrowOffset);
  }
}

function isOutOfViewport(rect: DOMRect): boolean {
  return rect.bottom <= 0 || rect.right <= 0 || rect.top >= window.innerHeight || rect.left >= window.innerWidth;
}
