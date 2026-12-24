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
import { inject, TestBed } from '@angular/core/testing';

import { Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subject } from 'rxjs';
import { AppGuard } from './app.guard';
import { ApplicationService } from './application.service';
import { AuthService } from './auth.service';
import { WINDOW_LOCATION } from './injection-tokens';
import { StartupService } from './startup.service';

const expectedApp = [
  {
    id: 'CUSTOMERS_APP',
    identifier: 'CUSTOMERS_APP',
    name: 'Organisations',
    url: '',
  },
  {
    id: 'USERS_APP',
    identifier: 'USERS_APP',
    name: 'Utilisateurs',
    url: '',
  },
  {
    id: 'GROUPS_APP',
    identifier: 'GROUPS_APP',
    name: 'Groupes de profils',
    url: '',
  },
  {
    id: 'PROFILES_APP',
    identifier: 'PROFILES_APP',
    name: 'Profils APP Utilisateurs',
    url: '',
  },
];

describe('AppGuard', () => {
  let portalRouterPath: string | undefined;
  let location: { href?: string };

  beforeEach(() => {
    portalRouterPath = undefined;
    location = {};
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        AppGuard,
        {
          provide: AuthService,
          useValue: { user: { profileGroup: { profiles: [{ applicationName: 'USERS_APP' }, { applicationName: 'GROUPS_APP' }] } } },
        },
        {
          provide: StartupService,
          useValue: {
            getPortalUrl: () => 'https://dev.vitamui.com',
            getPortalRouterPath: () => portalRouterPath,
            setTenantIdentifier: () => {},
          },
        },
        { provide: ApplicationService, useValue: { applications: expectedApp } },
        { provide: WINDOW_LOCATION, useFactory: () => location },
      ],
    });
  });

  it('should create', inject([AppGuard], (guard: AppGuard) => {
    expect(guard).toBeTruthy();
  }));

  it('should not allow activate if no appId is sent', inject([AppGuard], (guard: AppGuard) => {
    const param: ActivatedRouteSnapshot = new ActivatedRouteSnapshot();
    param.data = {};
    expect(guard.canActivate(param)).toBeFalsy();
  }));

  it('should not allow and redirect if no profile match appId in user permissions', inject([AppGuard], (guard: AppGuard) => {
    const param: ActivatedRouteSnapshot = new ActivatedRouteSnapshot();
    param.data = { appId: 'BAD_APP' };

    expect(guard.canActivate(param)).toBeFalsy();
  }));

  it('should open the portal of the single application with the router', inject([AppGuard], (guard: AppGuard) => {
    portalRouterPath = '/';
    const param: ActivatedRouteSnapshot = new ActivatedRouteSnapshot();
    param.data = { appId: 'BAD_APP' };

    expect(guard.canActivate(param)).toEqual(TestBed.inject(Router).parseUrl('/'));
    expect(location.href).toBeUndefined();
  }));

  it('should open the portal of another application by reloading the page', inject([AppGuard], (guard: AppGuard) => {
    const param: ActivatedRouteSnapshot = new ActivatedRouteSnapshot();
    param.data = { appId: 'BAD_APP' };

    expect(guard.canActivate(param)).toBe(false);
    expect(location.href).toBe('https://dev.vitamui.com');
  }));

  it('should allow activation with good app', inject([AppGuard], (guard: AppGuard) => {
    const param: ActivatedRouteSnapshot = new ActivatedRouteSnapshot();
    param.data = { appId: 'USERS_APP' };

    expect(guard.canActivate(param)).toBeTruthy();
  }));

  it('should title the page with the current application only when the language changes', () => {
    const onLangChange = new Subject<unknown>();
    TestBed.overrideProvider(TranslateService, {
      useValue: { onLangChange, getCurrentLang: () => undefined, instant: (key: string) => key },
    });
    const guard = TestBed.inject(AppGuard);
    const setTitle = vi.spyOn(TestBed.inject(Title), 'setTitle');
    const route = (appId: string) => Object.assign(new ActivatedRouteSnapshot(), { data: { appId } });

    guard.canActivate(route('USERS_APP'));
    guard.canActivate(route('GROUPS_APP'));
    onLangChange.next({ lang: 'en' });

    expect(setTitle).toHaveBeenCalledTimes(1);
    expect(setTitle).toHaveBeenCalledWith('APPLICATION.GROUPS_APP.NAME');
  });
});
