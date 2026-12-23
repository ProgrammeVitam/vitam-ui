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
import { Component, Input, NO_ERRORS_SCHEMA, forwardRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ControlValueAccessor, FormBuilder, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';
import type { Context, Option } from 'vitamui-library';
import { VitamUICommonTestModule } from 'vitamui-library/testing';
import { SecurityProfileService } from '../../../security-profile/security-profile.service';
import { ContextService } from '../../context.service';
import { ContextInformationTabComponent } from './context-information-tab.component';

/* eslint-disable @angular-eslint/component-selector */
@Component({
  selector: 'vitamui-datepicker',
  template: '',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DatepickerStubComponent),
      multi: true,
    },
  ],
  standalone: false,
})
class DatepickerStubComponent implements ControlValueAccessor {
  @Input() label: any;
  @Input() outputType: any;
  @Input() format: any;
  @Input() disabled: boolean;

  writeValue() {}

  registerOnChange() {}

  registerOnTouched() {}
}

@Component({
  selector: 'vitamui-select',
  template: '',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectStubComponent),
      multi: true,
    },
  ],
  standalone: false,
})
class SelectStubComponent implements ControlValueAccessor {
  @Input() placeholder: any;
  @Input() options: Option[];
  @Input() enableSearch: boolean;

  writeValue() {}

  registerOnChange() {}

  registerOnTouched() {}
}

describe('ContextInformationTabComponent', () => {
  let component: ContextInformationTabComponent;
  let fixture: ComponentFixture<ContextInformationTabComponent>;
  let patchedData: Partial<Context>;

  const context: Context = {
    id: 'vitam_id',
    identifier: 'CT-000001',
    name: 'Name',
    status: 'ACTIVE',
    creationDate: '2024-01-01T00:00:00.000Z',
    lastUpdate: '2024-01-01T00:00:00.000Z',
    activationDate: '2024-01-01T00:00:00.000Z',
    deactivationDate: '',
    enableControl: true as unknown as string,
    securityProfile: 'SP-000001',
    permissions: [],
  };

  const contextServiceMock = {
    patch: (data: Partial<Context>) => {
      patchedData = data;
      return of(null);
    },
  };

  beforeEach(async () => {
    const securityProfileServiceMock = {
      getAll: () => of([]),
    };

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, VitamUICommonTestModule],
      declarations: [ContextInformationTabComponent, DatepickerStubComponent, SelectStubComponent],
      providers: [
        FormBuilder,
        { provide: SecurityProfileService, useValue: securityProfileServiceMock },
        { provide: ContextService, useValue: contextServiceMock },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    patchedData = undefined;
    fixture = TestBed.createComponent(ContextInformationTabComponent);
    component = fixture.componentInstance;
    component.context = context;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should send id, identifier and name when patching', () => {
    component.form.get('name').setValue('New Name');

    component.prepareSubmit().subscribe();

    expect(patchedData).toEqual({ id: 'vitam_id', identifier: 'CT-000001', name: 'New Name' });
  });
});
