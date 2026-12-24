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
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { defer, EMPTY, NEVER, of, Subject } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { ApplicationService } from '../../application.service';
import { AuthService } from '../../auth.service';
import { GlobalEventService } from '../../global-event.service';
import { StartupService } from '../../startup.service';
import { ThemeService } from '../../theme.service';
import { CustomerSelectionService } from '../../customer-selection.service';
import { SubrogationService } from '../../subrogation/subrogation.service';
import { TenantSelectionService } from '../../tenant-selection.service';
import { HeaderComponent } from './header.component';
import { MenuOverlayService } from './menu/menu-overlay.service';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let navigateByUrl: ReturnType<typeof vi.spyOn>;
  const startupService = { getPortalRouterPath: vi.fn(), getPortalUrl: vi.fn(), getHasSiteSelection: vi.fn() };

  const currentAppId$ = new Subject<string>();
  let activeCustomerSubscriptions = 0;
  const followed = <T>() =>
    defer(() => {
      activeCustomerSubscriptions++;
      return NEVER.pipe(finalize(() => activeCustomerSubscriptions--));
    }) as unknown as T;
  let hasTenantList = false;
  let activeSelectedTenantSubscriptions = 0;
  const tenantSelectionService = {
    currentAppId$,
    getTenants: () => [],
    getLastTenantIdentifier$: () => NEVER,
    getSelectedTenant$: () =>
      defer(() => {
        activeSelectedTenantSubscriptions++;
        return NEVER.pipe(finalize(() => activeSelectedTenantSubscriptions--));
      }),
    setSelectedTenantByIdentifier: vi.fn(),
  };
  const customerSelectionService = { getCustomers$: () => followed(), getSelectedCustomerId$: () => followed() };

  const click = (init: MouseEventInit = {}) => new MouseEvent('click', { button: 0, cancelable: true, ...init });

  beforeEach(() => {
    hasTenantList = false;
    TestBed.overrideComponent(HeaderComponent, { set: { template: '' } });
    TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [
        { provide: StartupService, useValue: startupService },
        { provide: AuthService, useValue: { user$: EMPTY } },
        {
          provide: ApplicationService,
          useValue: {
            hasTenantList: () => of(hasTenantList),
            getAppById: () => of({ hasCustomerList: true }),
            getApplicationTenants: () => [],
          },
        },
        { provide: GlobalEventService, useValue: { pageEvent: EMPTY } },
        { provide: ThemeService, useValue: {} },
        { provide: SubrogationService, useValue: {} },
        { provide: MenuOverlayService, useValue: {} },
        { provide: TenantSelectionService, useValue: tenantSelectionService },
        { provide: CustomerSelectionService, useValue: customerSelectionService },
      ],
    });
    component = TestBed.createComponent(HeaderComponent).componentInstance;
    navigateByUrl = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
  });

  it('should release the tenant of the previous route when the route has no tenant', async () => {
    @Component({ template: '' })
    class PageComponent {}
    hasTenantList = true;
    component = TestBed.createComponent(HeaderComponent).componentInstance;
    const router = TestBed.inject(Router);
    navigateByUrl.mockRestore();
    router.resetConfig([
      { path: 'ingest/tenant/:tenantIdentifier', component: PageComponent },
      { path: 'identity', component: PageComponent },
    ]);
    component.ngOnInit();
    const followedWithoutRouteTenant = activeSelectedTenantSubscriptions;

    await router.navigateByUrl('/ingest/tenant/1');
    expect(tenantSelectionService.setSelectedTenantByIdentifier).toHaveBeenCalledWith(1);
    expect(activeSelectedTenantSubscriptions).toBe(followedWithoutRouteTenant + 1);

    await router.navigateByUrl('/identity');
    expect(activeSelectedTenantSubscriptions).toBe(followedWithoutRouteTenant);
    component.ngOnDestroy();
  });

  it('should only follow the customers of the current application', () => {
    component.ngOnInit();

    currentAppId$.next('IDENTITY_APP');
    currentAppId$.next('PORTAL_APP');
    currentAppId$.next('IDENTITY_APP');

    expect(activeCustomerSubscriptions).toBe(2);
    component.ngOnDestroy();
    expect(activeCustomerSubscriptions).toBe(0);
  });

  it('should open the portal with the router when it is served by this application', () => {
    startupService.getPortalRouterPath.mockReturnValue('/');
    const event = click();

    component.openPortal(event);

    expect(event.defaultPrevented).toBe(true);
    expect(navigateByUrl).toHaveBeenCalledWith('/');
  });

  it('should let the browser open the portal in a new tab', () => {
    startupService.getPortalRouterPath.mockReturnValue('/');
    const event = click({ ctrlKey: true });

    component.openPortal(event);

    expect(event.defaultPrevented).toBe(false);
    expect(navigateByUrl).not.toHaveBeenCalled();
  });

  it('should let the browser load the portal when it is served by another application', () => {
    startupService.getPortalRouterPath.mockReturnValue(undefined);
    const event = click();

    component.openPortal(event);

    expect(event.defaultPrevented).toBe(false);
    expect(navigateByUrl).not.toHaveBeenCalled();
  });
});
