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
import { ActivatedRouteSnapshot } from '@angular/router';

/**
 * Absolute navigation commands to the given route. The routes that consume no URL segment (e.g. the one delimiting a
 * feature in the single application) are skipped: an empty command would add an empty segment to the URL.
 */
export function routePath(route: ActivatedRouteSnapshot): string[] {
  // One command per URL segment: a route may consume several of them (e.g. 'tenant/:tenantIdentifier')
  return ['/', ...route.pathFromRoot.flatMap((r) => r.url.map((segment) => segment.path)).filter((path) => path !== '')];
}

/**
 * Router path of the given URL when it is served by this (single) application, i.e. when it is under its UI_URL:
 * navigating to it with the router avoids reloading the page. Undefined when the URL belongs to another application.
 */
export function appRouterPath(url: string, uiUrl: string): string | undefined {
  if (!url || !uiUrl) {
    return undefined;
  }
  const appUrl = trimSlashes(uiUrl, 'end');
  const targetUrl = trimSlashes(url, 'end');
  if (targetUrl !== appUrl && !targetUrl.startsWith(`${appUrl}/`)) {
    return undefined;
  }
  return '/' + trimSlashes(targetUrl.substring(appUrl.length), 'start');
}

/** Removes the slashes at the start or at the end of the given string (without a regular expression, which may backtrack). */
function trimSlashes(value: string, side: 'start' | 'end'): string {
  let start = 0;
  let end = value.length;
  while (side === 'start' && start < end && value[start] === '/') {
    start++;
  }
  while (side === 'end' && end > start && value[end - 1] === '/') {
    end--;
  }
  return value.substring(start, end);
}
