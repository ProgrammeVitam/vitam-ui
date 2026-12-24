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
import { BehaviorSubject, EMPTY, of } from 'rxjs';
import { ProjectsService } from '../projects.service';

import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ActivatedRoute, Router } from '@angular/router';
import {
  APP_ROUTE_PREFIX,
  FilingPlanService,
  LoggerModule,
  PaginatedResponse,
  Project,
  ProjectStatus,
  SchemaService,
  SnackBarService,
  TenantSelectionService,
  Transaction,
  TransactionStatus,
} from 'vitamui-library';
import { VitamUICommonTestModule } from 'vitamui-library/testing';
import { ProjectsApiService } from '../../core/api/project-api.service';
import { ProjectPreviewComponent } from './project-preview.component';

describe('ProjectPreviewComponent', () => {
  let component: ProjectPreviewComponent;
  let fixture: ComponentFixture<ProjectPreviewComponent>;

  const transaction: Transaction = {
    archivalAgencyIdentifier: 'archivalAgencyIdentifier',
    archivalAgreement: 'archivalAgreement',
    archiveProfile: 'archiveProfile',
    comment: 'comment',
    id: 'id',
    legalStatus: 'legalStatus',
    messageIdentifier: 'messageIdentifier',
    originatingAgencyIdentifier: 'originatingAgencyIdentifier',
    projectId: 'projectId',
    status: TransactionStatus.OPEN,
    submissionAgencyIdentifier: 'submissionAgencyIdentifier',
    transferringAgencyIdentifier: 'transferringAgencyIdentifier',
  };
  const transactionPaginatedResponse: PaginatedResponse<Transaction> = {
    pageNum: 0,
    pageSize: 1,
    totalElements: 1,
    hasMore: false,
    values: [transaction],
  };

  const project: Project = {
    id: 'newId',
    archivalAgreement: 'archivalAgreement',
    messageIdentifier: 'test test',
    archivalAgencyIdentifier: 'archivalAgencyIdentifier',
    transferringAgencyIdentifier: 'transferringAgencyIdentifier',
    originatingAgencyIdentifier: 'originatingAgencyIdentifier',
    submissionAgencyIdentifier: 'submissionAgencyIdentifier',
    archivalProfile: 'string',
    unitUp: '878dfdfd',
    comment: 'hello',
    status: ProjectStatus.CLOSE,
  } as Project;

  const projectAfterUpdate = {
    project,
    ...{ messageIdentifier: 'test' },
  };

  const projectServiceMock = {
    getBaseUrl: () => '/fake-api',
    getProjectById: () => of(project),
    selectedProjectId$: new BehaviorSubject<string>('previousId'),
    updateProjectDescription: () => of(projectAfterUpdate),
    updateProjectContext: () => of(projectAfterUpdate),
    updateProjectAttachments: () => of(projectAfterUpdate),
    updateProjectConfiguration: () => of(projectAfterUpdate),
    nextUpdatedProject: () => {},
    getLegalStatusList: () => [
      { id: 'Public Archive', value: 'Public archives' },
      { id: 'Private Archive', value: 'Private archives' },
      { id: 'Public and Private Archive', value: 'Public and private archives' },
    ],
    getAcquisitionInformationsList: () => [
      'Payment',
      'Protocol',
      'Purchase',
      'Copy',
      'Dation',
      'Deposit',
      'Devolution',
      'Donation',
      'Bequest',
      'Reinstatement',
      'Other',
      'Unknown',
    ],
  };

  beforeEach(async () => {
    const projectApiServiceMock = {
      getTransactionsByProjectId: () => of(transactionPaginatedResponse),
      updateTransaction: () => of(transaction),
    };

    const tenantSelectionServiceMock = {
      getSelectedTenant: () => of(1),
    };

    await TestBed.configureTestingModule({
      imports: [
        LoggerModule.forRoot(),
        ProjectPreviewComponent,
        MatDialogModule,
        VitamUICommonTestModule,
        BrowserModule,
        BrowserAnimationsModule,
        MatButtonToggleModule,
      ],
      providers: [
        {
          provide: MatDialogRef,
          useValue: {
            close: () => {},
          },
        },
        { provide: ActivatedRoute, useValue: { params: of({ tenantIdentifier: '1' }) } },
        { provide: Router, useValue: { navigate: vi.fn() } },
        { provide: APP_ROUTE_PREFIX, useValue: '/feature' },
      ],
    })
      .overrideProvider(ProjectsService, { useValue: projectServiceMock })
      .overrideProvider(ProjectsApiService, { useValue: projectApiServiceMock })
      .overrideProvider(TenantSelectionService, { useValue: tenantSelectionServiceMock })
      .overrideProvider(SchemaService, { useValue: { getDescriptiveSchemaTree: () => of(), getSchema: () => of([]) } })
      .overrideProvider(FilingPlanService, {
        useValue: {
          tree$: of([]),
          expandChange$: EMPTY,
          loadTree: () => of([]),
          loadFilingPlan: () => of([]),
        },
      })
      .overrideProvider(SnackBarService, {
        useValue: {
          open: vi.fn(),
        },
      })
      .compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(ProjectPreviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should get project', async () => {
    await fixture.whenStable();
    // Make assertions about the component
    expect(component.project()).toEqual(project);
  });

  it('should get project when update', async () => {
    component.showEdit(component.tabs().at(0));
    // showEdit is called from a click in the template, which marks the view for check
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();
    expect(component.form().value().messageIdentifier).toEqual(project.messageIdentifier ?? null);
    expect(component.form().value().legalStatus).toEqual(project.legalStatus ?? null);
    expect(component.form().value().archivalAgreement).toEqual(project.archivalAgreement ?? null);
    expect(component.form().value().acquisitionInformation).toEqual(project.acquisitionInformation ?? null);
    expect(component.form().value().submissionAgencyIdentifier).toEqual(project.submissionAgencyIdentifier ?? null);
    expect(component.form().value().originatingAgencyIdentifier).toEqual(project.originatingAgencyIdentifier ?? null);
  });

  it('should update project without transactions', async () => {
    vi.spyOn(projectServiceMock, 'updateProjectDescription').mockReturnValue(of(projectAfterUpdate));
    component.showEdit(component.tabs().at(0));
    component.form.messageIdentifier().value.set(projectAfterUpdate.messageIdentifier);
    component.update();
    component.updateProject(false);
    await fixture.whenStable();
    expect(projectServiceMock.updateProjectDescription).toHaveBeenCalled();
  });

  it('should update project with transactions', async () => {
    vi.spyOn(projectServiceMock, 'updateProjectDescription').mockReturnValue(of(projectAfterUpdate));
    component.showEdit(component.tabs().at(0));
    component.form.messageIdentifier().value.set(projectAfterUpdate.messageIdentifier);
    component.update();
    component.updateProject(true);
    expect(projectServiceMock.updateProjectDescription).toHaveBeenCalled();
  });

  it('should keep the name following messageIdentifier for a manual/flow project (name was equal to messageIdentifier)', async () => {
    const spy = vi.spyOn(projectServiceMock, 'updateProjectDescription').mockReturnValue(of(projectAfterUpdate));
    component.project.set({ ...project, name: project.messageIdentifier });
    component.showEdit(component.tabs().at(0));
    component.form.messageIdentifier().value.set('edited identifier');
    component.update();
    await component.updateProject(false);

    expect((spy.mock.lastCall as unknown as [Project])[0].name).toBe('edited identifier');
  });

  it('should keep the name frozen for a multi-transactions project (name was distinct from messageIdentifier)', async () => {
    const spy = vi.spyOn(projectServiceMock, 'updateProjectDescription').mockReturnValue(of(projectAfterUpdate));
    component.project.set({ ...project, name: 'My multi-transactions project' });
    component.showEdit(component.tabs().at(0));
    component.form.messageIdentifier().value.set('edited identifier');
    component.update();
    await component.updateProject(false);

    expect((spy.mock.lastCall as unknown as [Project])[0].name).toBe('My multi-transactions project');
  });

  it('should search the archive units of the project in the collect feature', async () => {
    await fixture.whenStable();

    component.searchArchiveUnitsByProject();

    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/feature/collect/tenant/1/units', 'newId']);
  });

  describe('emitClose', () => {
    let dialogStub: { open: ReturnType<typeof vi.fn> };

    beforeEach(() => {
      dialogStub = { open: vi.fn() };
      (component as unknown as { dialog: unknown }).dialog = dialogStub;
    });

    it('should close the panel without opening the cancel dialog when the form is unmodified', async () => {
      const previewCloseSpy = vi.fn();
      component.previewClose.subscribe(previewCloseSpy);

      await component.emitClose();

      expect(dialogStub.open).not.toHaveBeenCalled();
      expect(previewCloseSpy).toHaveBeenCalled();
      expect(projectServiceMock.selectedProjectId$.value).toBeNull();
    });

    it('should close the panel when discarding the modifications ("Annuler les modifications")', async () => {
      component.showEdit(component.tabs().at(0));
      component.form().markAsDirty();
      dialogStub.open.mockReturnValue({ afterClosed: () => of(false) });
      const previewCloseSpy = vi.fn();
      component.previewClose.subscribe(previewCloseSpy);

      await component.emitClose();

      expect(previewCloseSpy).toHaveBeenCalled();
      expect(projectServiceMock.selectedProjectId$.value).toBeNull();
    });

    it('should close the panel when saving the modifications succeeds ("Enregistrer")', async () => {
      component.showEdit(component.tabs().at(0));
      component.form().markAsDirty();
      dialogStub.open.mockReturnValue({ afterClosed: () => of(true) });
      vi.spyOn(component, 'update').mockResolvedValue(true);
      const previewCloseSpy = vi.fn();
      component.previewClose.subscribe(previewCloseSpy);

      await component.emitClose();

      expect(previewCloseSpy).toHaveBeenCalled();
      expect(projectServiceMock.selectedProjectId$.value).toBeNull();
    });

    it('should keep the panel open when the save confirmation is abandoned ("Enregistrer" then cancelled)', async () => {
      component.showEdit(component.tabs().at(0));
      component.form().markAsDirty();
      dialogStub.open.mockReturnValue({ afterClosed: () => of(true) });
      vi.spyOn(component, 'update').mockResolvedValue(false);
      const previewCloseSpy = vi.fn();
      component.previewClose.subscribe(previewCloseSpy);

      await component.emitClose();

      expect(previewCloseSpy).not.toHaveBeenCalled();
    });

    it('should keep the panel open when going back to the form ("Retour à la saisie")', async () => {
      component.showEdit(component.tabs().at(0));
      component.form().markAsDirty();
      dialogStub.open.mockReturnValue({ afterClosed: () => of(undefined) });
      const previewCloseSpy = vi.fn();
      component.previewClose.subscribe(previewCloseSpy);

      await component.emitClose();

      expect(previewCloseSpy).not.toHaveBeenCalled();
    });
  });
});
