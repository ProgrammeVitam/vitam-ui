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
import { inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';
import { GlobalEventService } from './global-event.service';
import { Tenant } from './models/customer/tenant.interface';
import { TenantsByApplication } from './models/user/tenants-by-application.interface';
import { StartupService } from './startup.service';
import { routePath } from './route-path';
import { TenantSelectionService } from './tenant-selection.service';

@Injectable()
export class ActiveTenantGuard {
  private readonly authService = inject(AuthService);
  private readonly startupService = inject(StartupService);
  private readonly tenantSelectionService = inject(TenantSelectionService);
  private readonly globalEventService = inject(GlobalEventService);
  private readonly router = inject(Router);

  canActivate(route: ActivatedRouteSnapshot): Observable<boolean> | boolean {
    return this.checkTenants(route);
  }

  canActivateChild(route: ActivatedRouteSnapshot): Observable<boolean> | boolean {
    return this.canActivate(route);
  }

  checkTenants(route: ActivatedRouteSnapshot): Observable<boolean> | boolean {
    const tenantIdentifier = route.paramMap.get('tenantIdentifier');
    const tenantsByApp: TenantsByApplication = this.authService.user.tenantsByApp.find((element) => element.name === route.data['appId']);
    if (tenantsByApp) {
      const result = tenantsByApp.tenants.find((tenant: Tenant) => tenant.identifier === +tenantIdentifier);
      if (result) {
        // set tenant Identifier whenever a tenant is selected
        this.startupService.setTenantIdentifier(tenantIdentifier);
        this.tenantSelectionService.setLastTenantIdentifier(+tenantIdentifier);
        // emit tenant change event
        this.globalEventService.tenantEvent.next(tenantIdentifier);

        return true;
      }
    }
    // redirect user to the tenant selection page
    this.router.navigate(tenantSelectionPath(route));

    return false;
  }
}

/**
 * Path of the tenant selection page of the given route: its path up to the segment of the tenant identifier
 * (e.g. '/referential/agencies/tenant' for '/referential/agencies/tenant/2/agencies/3').
 */
function tenantSelectionPath(route: ActivatedRouteSnapshot): string[] {
  const index = route.pathFromRoot.findIndex((r) => r.routeConfig?.path?.split('/').includes(':tenantIdentifier'));
  if (index < 0) {
    return routePath(route).concat(['tenant']);
  }
  const tenantRoute = route.pathFromRoot[index];
  const tenantSegmentIndex = tenantRoute.routeConfig.path.split('/').indexOf(':tenantIdentifier');
  const segments = [...route.pathFromRoot.slice(0, index).flatMap((r) => r.url), ...tenantRoute.url.slice(0, tenantSegmentIndex)];
  return ['/', ...segments.map((segment) => segment.path).filter((path) => path !== '')];
}
