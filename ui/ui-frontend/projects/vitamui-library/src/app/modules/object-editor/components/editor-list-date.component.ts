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
import { Component, OnDestroy, OnInit, input } from '@angular/core';
import type { EditObject } from '../models/edit-object.model';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { InformationBlocComponent } from '../../components/information-bloc/information-bloc.component';
import { PipesModule } from '../../pipes/pipes.module';
import { TranslatePipe } from '@ngx-translate/core';
import { DatepickerComponent } from '../../components/datepicker/datepicker.component';

@Component({
  selector: 'vitamui-editor-list-date',
  template: `
    <vitamui-datepicker
      [formControl]="control"
      [label]="editObject().displayRule.ui.label | translate | empty"
      [required]="editObject().required"
      pickerType="day"
      outputType="String"
      format="yyyy-MM-dd"
    ></vitamui-datepicker>
    @if (editObject().hint && control.valid && editObject().control.valid) {
      <vitamui-information-bloc class="mt-1" color="neutral" icon="info" decoration="small">{{
        editObject().hint | translate
      }}</vitamui-information-bloc>
    }
  `,
  imports: [InformationBlocComponent, DatepickerComponent, PipesModule, TranslatePipe, ReactiveFormsModule],
})
export class EditorListDateComponent implements OnInit, OnDestroy {
  readonly editObject = input.required<EditObject>();

  control: FormControl;

  private readonly subscriptions = new Subscription();

  ngOnInit() {
    const values: any[] = [...this.editObject().control.value] as any[];
    const firstValue = values.shift();
    const validators = Object.keys(this.editObject()).reduce((acc, key) => {
      const editObject = this.editObject();
      if (key === 'required' && editObject[key]) acc.push(Validators.required);
      if (key === 'pattern' && editObject[key]) acc.push(Validators.pattern(editObject[key]));

      return acc;
    }, []);

    this.control = new FormControl(firstValue, validators);
    this.subscriptions.add(
      this.control.valueChanges.subscribe((value) => {
        this.editObject().control.setValue(value ? [value] : []);
        this.editObject().control.markAsDirty();
      }),
    );
  }

  ngOnDestroy() {
    this.subscriptions.unsubscribe();
  }
}
