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
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_SNACK_BAR_DATA, MatSnackBarRef } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { WINDOW_LOCATION } from '../../injection-tokens';
import { StartupService } from '../../startup.service';
import { SnackBarComponent } from './snack-bar.component';

describe('SnackbarComponent', () => {
  let component: SnackBarComponent;
  let fixture: ComponentFixture<SnackBarComponent>;
  const dismiss = vi.fn();
  const startupService = { getRouterPath: vi.fn() };

  const click = (init: MouseEventInit = {}) => new MouseEvent('click', { button: 0, cancelable: true, ...init });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SnackBarComponent],
      providers: [
        { provide: WINDOW_LOCATION, useValue: {} },
        { provide: MAT_SNACK_BAR_DATA, useValue: {} },
        { provide: MatSnackBarRef, useValue: { dismiss } },
        { provide: StartupService, useValue: startupService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SnackBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open a page of this application with the router', () => {
    const navigateByUrl = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    startupService.getRouterPath.mockReturnValue('/referential/logbook-operation/tenant/1?guid=op');
    const event = click();

    component.open(event, { label: 'open', url: 'https://ui/referential/logbook-operation/tenant/1?guid=op' });

    expect(event.defaultPrevented).toBe(true);
    expect(navigateByUrl).toHaveBeenCalledWith('/referential/logbook-operation/tenant/1?guid=op');
    expect(dismiss).toHaveBeenCalled();
  });

  it('should let the browser open the URL of another application or in a new tab', () => {
    const navigateByUrl = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    startupService.getRouterPath.mockReturnValueOnce(undefined).mockReturnValue('/page');
    const events = [click(), click(), click({ ctrlKey: true })];

    component.open(events[0], { label: 'open', url: 'https://elsewhere/page' });
    component.open(events[1], { label: 'open', url: 'https://ui/page', target: '_blank' });
    component.open(events[2], { label: 'open', url: 'https://ui/page' });

    events.forEach((event) => expect(event.defaultPrevented).toBe(false));
    expect(navigateByUrl).not.toHaveBeenCalled();
  });
});
