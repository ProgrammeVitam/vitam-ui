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
/* eslint-disable @angular-eslint/component-selector */
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { EMPTY, of, Subject } from 'rxjs';
import { AuthService, ENVIRONMENT, InjectorModule, LoggerModule, StartupService } from 'vitamui-library';
import { VitamUICommonTestModule } from 'vitamui-library/testing';
import { environment } from './../environments/environment.prod';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppComponent } from './app.component';

@Component({
  selector: 'router-outlet',
  template: '',
  imports: [InjectorModule, VitamUICommonTestModule, BrowserAnimationsModule],
})
class RouterOutletStubComponent {}

describe('AppComponent', () => {
  const routerEvents = new Subject<unknown>();
  const routerState: { snapshot: { root: { data: object; firstChild: object } } } = { snapshot: { root: { data: {}, firstChild: null } } };

  beforeEach(async () => {
    const startupServiceStub = {
      configurationLoaded: () => true,
      printConfiguration: () => {},
      getPlatformName: () => '',
      load: () => {},
      getPortalUrl: () => '',
      getConfigStringValue: () => '',
    };

    await TestBed.configureTestingModule({
      imports: [
        InjectorModule,
        VitamUICommonTestModule,
        BrowserAnimationsModule,
        LoggerModule.forRoot(),
        RouterOutletStubComponent,
        AppComponent,
      ],
      providers: [
        { provide: StartupService, useValue: startupServiceStub },
        { provide: AuthService, useValue: { userLoaded: of(null) } },
        {
          provide: Router,
          useValue: {
            navigate: () => {},
            events: routerEvents,
            routerState,
          },
        },
        { provide: ENVIRONMENT, useValue: environment },
        { provide: ActivatedRoute, useValue: { data: EMPTY } },
      ],
    })
      .overrideTemplate(AppComponent, '<div></div>')
      .compileComponents();
  });

  it('should create the app Portal', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    fixture.detectChanges();
    console.log('Create App: ', app);
    expect(app).toBeTruthy();
  });

  it(`should have as title 'Portal App'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const title = fixture.componentInstance.title;
    console.log('Title App: ', title);
    expect(title).toEqual('Portal App');
  });

  it('should display a full page without the header and the footer', () => {
    const app = TestBed.createComponent(AppComponent).componentInstance;
    expect(app.fullPage()).toBe(false);

    routerState.snapshot.root.firstChild = { data: { fullPage: true }, firstChild: null };
    routerEvents.next(new NavigationEnd(1, '/pastis/tenant/1/sedaview', '/pastis/tenant/1/sedaview'));
    expect(app.fullPage()).toBe(true);

    routerState.snapshot.root.firstChild = { data: {}, firstChild: null };
    routerEvents.next(new NavigationEnd(2, '/pastis/tenant/1', '/pastis/tenant/1'));
    expect(app.fullPage()).toBe(false);
  });
});
