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
import { Component, inject, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs/operators';
import { FooterComponent, HeaderModule, Logger, StartupService, SubrogationModule, VitamuiBodyComponent } from 'vitamui-library';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [HeaderModule, VitamuiBodyComponent, RouterOutlet, FooterComponent, SubrogationModule],
})
export class AppComponent implements OnInit {
  private readonly startupService = inject(StartupService);
  private readonly logger = inject(Logger);
  private readonly router = inject(Router);

  /** Whether the current page is displayed alone, without the header and the footer (route data 'fullPage'). */
  readonly fullPage = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => isFullPage(this.router.routerState.snapshot.root)),
    ),
    { initialValue: false },
  );

  title = 'Portal App';

  hasLangSelection: boolean;

  ngOnInit() {
    this.hasLangSelection = true;

    // If there is no startup data received (maybe an error!)
    // navigate to error route
    this.startupService.printConfiguration();
    if (!this.startupService.configurationLoaded()) {
      this.logger.log(this, 'startup data does not exists');
      // navigate(['error'], { replaceUrl: true });
      return;
    }

    const uiConfig: any = this.startupService.getConfigStringValue('UI');
    this.hasLangSelection = uiConfig?.hasLangSelection ?? true;
  }
}

function isFullPage(route: ActivatedRouteSnapshot): boolean {
  let deepest = route;
  while (deepest.firstChild) {
    deepest = deepest.firstChild;
  }
  return !!deepest.data['fullPage'];
}
