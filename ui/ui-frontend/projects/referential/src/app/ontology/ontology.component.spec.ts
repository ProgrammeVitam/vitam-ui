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
import { Component, NO_ERRORS_SCHEMA, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSidenavModule } from '@angular/material/sidenav';
import { OverlayContainer } from '@angular/cdk/overlay';
import { FileTypes, InjectorModule, LoggerModule, Role, SchemaService, SecurityService, StartupService } from 'vitamui-library';
import { VitamUICommonTestModule } from 'vitamui-library/testing';

import { OntologyComponent } from './ontology.component';
import { OntologyService } from './ontology.service';
import { EMPTY, of } from 'rxjs';
import { ImportDialogParam, ReferentialTypes } from '../shared/import-dialog/import-dialog-param.interface';

@Component({
  selector: 'app-ontology-preview',
  template: '',
  imports: [VitamUICommonTestModule, InjectorModule, MatSidenavModule, MatDialogModule],
})
class OntologyPreviewStub {
  readonly accessContract = input<any>(undefined);
}

@Component({
  selector: 'app-ontology-list',
  template: '',
  imports: [VitamUICommonTestModule, InjectorModule, MatSidenavModule, MatDialogModule],
})
class OntologyListStub {}

describe('OntologyComponent', () => {
  let component: OntologyComponent;
  let fixture: ComponentFixture<OntologyComponent>;
  let hasRole: (_appId: string, role: string) => boolean;

  beforeEach(async () => {
    hasRole = () => true;
    await TestBed.configureTestingModule({
      imports: [
        VitamUICommonTestModule,
        InjectorModule,
        LoggerModule.forRoot(),
        MatSidenavModule,
        MatDialogModule,
        OntologyComponent,
        OntologyListStub,
        OntologyPreviewStub,
      ],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: OntologyService, useValue: { search: () => EMPTY, updated: EMPTY } },
        { provide: SchemaService, useValue: { getSchemaTreeByCategory: () => EMPTY } },
        { provide: StartupService, useValue: { getConfigStringValue: (_param: string) => '' } },
        {
          provide: SecurityService,
          useValue: {
            hasRole: (appId: string, role: string) => hasRole(appId, role),
          },
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OntologyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('import menu', () => {
    async function openMenu(): Promise<HTMLButtonElement[]> {
      fixture.nativeElement.querySelector('vitamui-menu-button button').click();
      await fixture.whenStable();
      const overlay = TestBed.inject(OverlayContainer).getContainerElement();
      return Array.from(overlay.querySelectorAll<HTMLButtonElement>('button[mat-menu-item]:not(.menu-cancel-button)'));
    }

    it('should list the unit, object group and ontology imports in this order', async () => {
      const items = await openMenu();

      expect(items.map((item) => item.textContent.trim())).toEqual([
        'ONTOLOGY.HOME.IMPORT_SCHEMA',
        'ONTOLOGY.HOME.IMPORT_OBJECT_GROUP_SCHEMA',
        'ONTOLOGY.HOME.IMPORT_ONTOLOGY',
      ]);
    });

    it('should disable the unit and object group imports without the import schemas role', async () => {
      hasRole = (_appId, role) => role !== Role.ROLE_IMPORT_SCHEMAS;
      fixture = TestBed.createComponent(OntologyComponent);
      fixture.detectChanges();

      const [unitItem, objectGroupItem] = await openMenu();

      expect(unitItem.disabled).toBe(true);
      expect(objectGroupItem.disabled).toBe(true);
    });
  });

  describe('import dialogs', () => {
    let openedParams: () => ImportDialogParam;

    beforeEach(() => {
      const open = vi.spyOn(component.dialog, 'open').mockReturnValue({ afterClosed: () => of(undefined) } as any);
      openedParams = () => open.mock.calls[0][1].data as ImportDialogParam;
    });

    it('should open the unit schema import with its title and drop zone message', () => {
      component.openSchemaImportDialog();

      expect(openedParams()).toEqual({
        title: 'IMPORT_DIALOG.SCHEMA_TITLE',
        subtitle: 'IMPORT_DIALOG.SCHEMA_SUBTITLE',
        allowedFiles: [FileTypes.CSV],
        fileFormatDetailInfo: 'IMPORT_DIALOG.SCHEMA_FORMAT_CSV',
        referential: ReferentialTypes.SCHEMA_UNIT,
        successMessage: 'SNACKBAR.IMPORT_REFERENTIAL_SUCCESSED',
        errorMessage: 'SNACKBAR.IMPORT_REFERENTIAL_FAILED',
        iconMessage: 'vitamui-icon-ontologie',
      });
    });

    it('should keep the ontology import parameters unchanged', () => {
      component.openOntologyImportDialog();

      expect(openedParams()).toEqual({
        title: 'IMPORT_DIALOG.ONTOLOGY_TITLE',
        subtitle: 'IMPORT_DIALOG.ONTOLOGY_SUBTITLE',
        allowedFiles: [FileTypes.JSON],
        fileFormatDetailInfo: 'IMPORT_DIALOG.ONTOLOGY_FORMAT_JSON',
        referential: ReferentialTypes.ONTOLOGY,
        successMessage: 'SNACKBAR.IMPORT_REFERENTIAL_SUCCESSED',
        errorMessage: 'SNACKBAR.IMPORT_REFERENTIAL_FAILED',
        iconMessage: 'vitamui-icon-ontologie',
      });
    });

    it('should open the object group schema import with its own labels and banners, without icon', () => {
      component.openObjectGroupSchemaImportDialog();

      expect(openedParams()).toEqual({
        title: 'IMPORT_DIALOG.OBJECT_GROUP_SCHEMA_TITLE',
        subtitle: 'IMPORT_DIALOG.OBJECT_GROUP_SCHEMA_SUBTITLE',
        allowedFiles: [FileTypes.CSV],
        fileFormatDetailInfo: 'IMPORT_DIALOG.SCHEMA_FORMAT_CSV',
        referential: ReferentialTypes.SCHEMA_OBJECT_GROUP,
        successMessage: 'SNACKBAR.IMPORT_OBJECT_GROUP_SCHEMA_SUCCEEDED',
        errorMessage: 'SNACKBAR.IMPORT_OBJECT_GROUP_SCHEMA_FAILED',
        rejectedMessage: 'SNACKBAR.IMPORT_OBJECT_GROUP_SCHEMA_FAILED',
        invalidFileMessage: 'SNACKBAR.IMPORT_OBJECT_GROUP_SCHEMA_INVALID_FILE',
        iconMessage: undefined,
      });
    });
  });
});
