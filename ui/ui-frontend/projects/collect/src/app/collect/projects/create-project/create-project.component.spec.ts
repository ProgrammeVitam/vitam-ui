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
import { NO_ERRORS_SCHEMA, Pipe, PipeTransform } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { environment } from 'projects/collect/src/environments/environment';
import { of } from 'rxjs';
import {
  ENVIRONMENT,
  FlowType,
  InjectorModule,
  LoggerModule,
  MessageIdentifierRule,
  Project,
  ProjectStatus,
  SchemaElement,
  TenantSelectionService,
  Transaction,
  TransactionStatus,
  WINDOW_LOCATION,
  Workflow,
} from 'vitamui-library';
import { CollectZippedUploadFile } from '../../shared/collect-upload/collect-upload-file';
import { CollectUploadService } from '../../shared/collect-upload/collect-upload.service';
import { ProjectsService } from '../projects.service';
import { TransactionsService } from '../transactions.service';
import { AttachmentMode, CreateProjectComponent } from './create-project.component';

@Pipe({ name: 'fileSize' })
export class MockFileSizePipe implements PipeTransform {
  transform(value: string = ''): any {
    return value;
  }
}

describe('CreateProjectComponent', () => {
  let component: CreateProjectComponent;
  let fixture: ComponentFixture<CreateProjectComponent>;

  const matDialogRefSpy = {
    close: vi.fn().mockName('MatDialogRef.close'),
  };
  const matDialogSpy = {
    open: vi.fn().mockName('MatDialog.open'),
  };
  const defaultProject: Project = {
    id: '',
    name: '',
    archivalAgreement: '',
    messageIdentifier: '',
    archivalAgencyIdentifier: '',
    transferringAgencyIdentifier: '',
    originatingAgencyIdentifier: '',
    submissionAgencyIdentifier: '',
    archivalProfile: '',
    archiveProfile: '',
    acquisitionInformation: '',
    legalStatus: '',
    unitUp: '',
    unitUps: [],
    comment: '',
    status: ProjectStatus.OPEN,
    createdOn: new Date(),
    lastModifyOn: new Date(),
    facets: [],
    tenant: '',
    automaticIngest: false,
  };
  const defaultTransation: Transaction = {
    id: '',
    status: TransactionStatus.OPEN,
    projectId: '',
    archivalAgreement: '',
    messageIdentifier: '',
    archivalAgencyIdentifier: '',
    transferringAgencyIdentifier: '',
    originatingAgencyIdentifier: '',
    submissionAgencyIdentifier: '',
    archiveProfile: '',
    legalStatus: '',
    comment: '',
    acquisitionInformation: '',
    creationDate: new Date(),
    lastUpdate: new Date(),
  };

  let tenantSelectionServiceMock: any;
  let projectsServiceMock: any;
  let transactionServiceMock: any;
  let uploadServiceMock: any;

  beforeEach(async () => {
    tenantSelectionServiceMock = {
      getSelectedTenant: vi.fn().mockReturnValue({ identifier: 'tenant1' }),
    };

    projectsServiceMock = {
      create: vi.fn().mockName('ProjectsService.create').mockReturnValue(of(defaultProject)),
      updateProjectDescription: vi.fn().mockName('ProjectsService.updateProjectDescription').mockReturnValue(of(defaultProject)),
    };

    transactionServiceMock = {
      create: vi.fn().mockName('TransactionsService.create').mockReturnValue(of(defaultTransation)),
    };

    uploadServiceMock = {
      uploadZip: vi
        .fn()
        .mockName('UploadService.uploadZip')
        .mockReturnValue(of(of({})).toPromise()),
      getUploadingFiles: vi.fn().mockName('UploadService.getUploadingFiles').mockReturnValue(of([])),
      getZipFile: vi
        .fn()
        .mockName('UploadService.getZipFile')
        .mockReturnValue(of({} as CollectZippedUploadFile)),
      reinitializeZip: vi.fn().mockName('UploadService.reinitializeZip').mockReturnValue(null),
    };

    await TestBed.configureTestingModule({
      teardown: { destroyAfterEach: false },
      schemas: [NO_ERRORS_SCHEMA],
      imports: [
        BrowserAnimationsModule,
        InjectorModule,
        MatButtonToggleModule,
        LoggerModule.forRoot(),
        CreateProjectComponent,
        MockFileSizePipe,
      ],
      providers: [
        { provide: ENVIRONMENT, useValue: environment },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MatDialogRef, useValue: matDialogRefSpy },
        { provide: MatDialog, useValue: matDialogSpy },
        { provide: WINDOW_LOCATION, useValue: window.location },
        { provide: ProjectsService, useValue: projectsServiceMock },
        { provide: TenantSelectionService, useValue: tenantSelectionServiceMock },
        { provide: TransactionsService, useValue: transactionServiceMock },
        { provide: CollectUploadService, useValue: uploadServiceMock },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateProjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('stepIndex should be 2', () => {
    component.stepIndex = 1;
    component.moveToNextStep();
    expect(component.stepIndex).toEqual(2);
  });

  it('stepIndex should be 0', () => {
    component.stepIndex = 1;
    component.backToPreviousStep();
    expect(component.stepIndex).toEqual(0);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should call close for all close dialog', () => {
    const matDialogSpyTest = TestBed.inject(MatDialogRef);
    component.onClose();
    expect(matDialogSpyTest.close).toHaveBeenCalled();
  });

  it('should call "create" with project having unitUp and no automatic ingest', () => {
    vi.useFakeTimers();
    // Given
    const form = {
      messageIdentifier: 'abcd',
      connectedToArchivingSystem: true,
      unitUp: 'test',
      linkParentId: {
        included: ['inc'],
        excluded: [] as string[],
      },
    };

    component.setWorkflow(Workflow.MANUAL);
    component.selectedFlowType = FlowType.FIX;
    component.projectForm().value.update((value) => ({ ...value, ...form }));

    // When
    component.validateAndCreateProject();

    // Then
    expect(projectsServiceMock.create).toHaveBeenCalled();
    expect(transactionServiceMock.create).toHaveBeenCalled();
    const arg = vi.mocked(projectsServiceMock.create).mock.lastCall[0] as Project;
    expect(arg.name).toBe(form.messageIdentifier);
    expect(arg.messageIdentifier).toBe(form.messageIdentifier);
    expect(arg.unitUp).toBe(form.unitUp);
    expect(arg.unitUps).toBeUndefined();
    expect(arg.automaticIngest).toBeFalsy();

    vi.runOnlyPendingTimers();
  });

  it('should call "create" with project having no unitUp and automatic ingest', () => {
    // Given
    const form = {
      messageIdentifier: 'abcd',
      linkParentId: {
        included: ['inc'],
        excluded: [] as string[],
      },
      automaticIngest: true,
    };

    component.setWorkflow(Workflow.FLOW);
    component.selectedFlowType = FlowType.RULES;
    component.projectForm().value.update((value) => ({ ...value, ...form }));

    // When
    component.validateAndCreateProject();

    // Then
    expect(projectsServiceMock.create).toHaveBeenCalled();
    const arg = vi.mocked(projectsServiceMock.create).mock.lastCall[0] as Project;
    expect(arg.name).toBe(form.messageIdentifier);
    expect(arg.messageIdentifier).toBe(form.messageIdentifier);
    expect(arg.unitUp).toBeUndefined();
    expect(arg.automaticIngest).toBeTruthy();
  });

  describe('multi-transactions workflow', () => {
    it('should have no workflow selected by default', () => {
      expect(component.selectedWorkflow).toBeFalsy();
    });

    it('should require the project name but not the context metadata', () => {
      component.setWorkflow(Workflow.MULTI_TRANSACTION);
      fixture.detectChanges();

      expect(component.stepProjectNameIsInvalid()).toBe(true);
      expect(component.projectForm.originatingAgencyIdentifier().invalid()).toBe(false);
      expect(component.projectForm.archivalAgencyIdentifier().invalid()).toBe(false);

      component.projectForm().value.update((value) => ({ ...value, name: 'My project' }));
      fixture.detectChanges();

      expect(component.stepProjectNameIsInvalid()).toBe(false);
    });

    it('should create a project using name, description and messageIdentifierRule instead of messageIdentifier as name', () => {
      component.setWorkflow(Workflow.MULTI_TRANSACTION);
      component.setFlowType(FlowType.NONE);
      component.projectForm().value.update((value) => ({
        ...value,
        name: 'My project',
        description: 'My description',
        messageIdentifier: 'abcd',
        messageIdentifierRule: MessageIdentifierRule.IDENTICAL,
      }));

      component.validateAndCreateProject();

      const arg = vi.mocked(projectsServiceMock.create).mock.lastCall[0] as Project;
      expect(arg.name).toBe('My project');
      expect(arg.description).toBe('My description');
      expect(arg.messageIdentifier).toBe('abcd');
      expect(arg.messageIdentifierRule).toBe(MessageIdentifierRule.IDENTICAL);
      expect(arg.unitUp).toBeUndefined();
      expect(arg.unitUps).toBeUndefined();
    });

    it('should not send automaticIngest, specific to the flow workflow', () => {
      component.setWorkflow(Workflow.MULTI_TRANSACTION);
      component.setFlowType(FlowType.NONE);
      component.projectForm().value.update((value) => ({ ...value, name: 'My project', messageIdentifier: 'abcd' }));

      component.validateAndCreateProject();

      const arg = vi.mocked(projectsServiceMock.create).mock.lastCall[0] as Project;
      expect(arg.automaticIngest).toBeNull();
    });

    it('should create a project using unitUp for a fixed attachment', () => {
      component.setWorkflow(Workflow.MULTI_TRANSACTION);
      component.setFlowType(FlowType.FIX);
      component.projectForm().value.update((value) => ({
        ...value,
        name: 'My project',
        messageIdentifier: 'abcd',
        unitUp: 'unit-guid',
      }));

      component.validateAndCreateProject();

      const arg = vi.mocked(projectsServiceMock.create).mock.lastCall[0] as Project;
      expect(arg.unitUp).toBe('unit-guid');
      expect(arg.unitUps).toBeUndefined();
    });

    it('should create a project using unitUps for a rules attachment', () => {
      component.setWorkflow(Workflow.MULTI_TRANSACTION);
      component.setFlowType(FlowType.RULES);
      component.projectForm().value.update((value) => ({
        ...value,
        name: 'My project',
        messageIdentifier: 'abcd',
        rulesParams: [
          {
            ontologyList: { ApiField: 'Field1' } as SchemaElement,
            metadataValue: 'val1',
            attachmentMode: AttachmentMode.GUID,
            unitUp: 'unit-guid',
          },
        ],
      }));

      component.validateAndCreateProject();

      const arg = vi.mocked(projectsServiceMock.create).mock.lastCall[0] as Project;
      expect(arg.unitUps).toEqual([{ metadataKey: 'Field1', metadataValue: 'val1', unitUp: 'unit-guid' }]);
      expect(arg.unitUp).toBeUndefined();
    });

    it('should not create a transaction, unlike the manual workflow', () => {
      component.setWorkflow(Workflow.MULTI_TRANSACTION);
      component.setFlowType(FlowType.NONE);
      component.projectForm().value.update((value) => ({ ...value, name: 'My project', messageIdentifier: 'abcd' }));

      component.validateAndCreateProject();

      expect(projectsServiceMock.create).toHaveBeenCalled();
      expect(transactionServiceMock.create).not.toHaveBeenCalled();
    });
  });

  describe('setWorkflow', () => {
    it('should realign selectedFlowType with the FLOW workflow when leaving multi-transactions with "rules" selected', () => {
      component.setWorkflow(Workflow.MULTI_TRANSACTION);
      component.setFlowType(FlowType.RULES);

      component.setWorkflow(Workflow.FLOW);

      expect(component.selectedFlowType).toBe(FlowType.FIX);
    });

    it('should realign selectedFlowType with the FLOW workflow when leaving multi-transactions without attachment', () => {
      component.setWorkflow(Workflow.MULTI_TRANSACTION);
      component.setFlowType(FlowType.NONE);

      component.setWorkflow(Workflow.FLOW);

      expect(component.selectedFlowType).toBe(FlowType.FIX);
    });

    it('should not send unitUps instead of unitUp after switching from multi-transactions "rules" back to flow', () => {
      component.setWorkflow(Workflow.MULTI_TRANSACTION);
      component.setFlowType(FlowType.RULES);

      component.setWorkflow(Workflow.FLOW);
      component.projectForm().value.update((value) => ({
        ...value,
        messageIdentifier: 'abcd',
        unitUp: 'unit-guid',
        linkParentId: { included: ['inc'], excluded: [] as string[] },
      }));

      component.validateAndCreateProject();

      const arg = vi.mocked(projectsServiceMock.create).mock.lastCall[0] as Project;
      expect(arg.unitUp).toBe('unit-guid');
      expect(arg.unitUps).toBeUndefined();
    });
  });

  describe('getStepTitle', () => {
    it.each`
      workflow                      | flowType          | stepIndex | hasError | expectedKey
      ${undefined}                  | ${undefined}      | ${0}      | ${false} | ${'COLLECT.MODAL.WORKFLOW_CHOICE'}
      ${undefined}                  | ${undefined}      | ${1}      | ${false} | ${'COLLECT.PROJECT_REFERENTIAL_CONNECTION_SUB_TITLE'}
      ${Workflow.MANUAL}            | ${undefined}      | ${2}      | ${false} | ${'COLLECT.PROJECT_DESCRIPTION_SUB_TITLE'}
      ${Workflow.MANUAL}            | ${undefined}      | ${3}      | ${false} | ${'COLLECT.PROJECT_CONTEXT_SUB_TITLE'}
      ${Workflow.MANUAL}            | ${undefined}      | ${4}      | ${false} | ${'COLLECT.MODAL.UPLOAD_SUB_TITLE'}
      ${Workflow.MANUAL}            | ${undefined}      | ${5}      | ${false} | ${'COLLECT.MODAL.ARCHIVE_POSITION_SUB_TITLE'}
      ${Workflow.MANUAL}            | ${undefined}      | ${6}      | ${false} | ${'COLLECT.MODAL.UPLOAD_FILES'}
      ${Workflow.MANUAL}            | ${undefined}      | ${7}      | ${false} | ${'COLLECT.MODAL.PROJECT_CREATED'}
      ${Workflow.MANUAL}            | ${undefined}      | ${7}      | ${true}  | ${'COLLECT.MODAL.PROJECT_CREATION_ERROR'}
      ${Workflow.MANUAL}            | ${undefined}      | ${8}      | ${false} | ${'COLLECT.MODAL.TITLE'}
      ${Workflow.FLOW}              | ${FlowType.FIX}   | ${2}      | ${false} | ${'COLLECT.PROJECT_DESCRIPTION_SUB_TITLE'}
      ${Workflow.FLOW}              | ${FlowType.FIX}   | ${3}      | ${false} | ${'COLLECT.PROJECT_CONTEXT_SUB_TITLE'}
      ${Workflow.FLOW}              | ${FlowType.FIX}   | ${4}      | ${false} | ${'COLLECT.MODAL.FLOW_WORKFLOW_TYPE_CHOICE'}
      ${Workflow.FLOW}              | ${FlowType.FIX}   | ${5}      | ${false} | ${'COLLECT.MODAL.ARCHIVE_POSITION_SUB_TITLE'}
      ${Workflow.FLOW}              | ${FlowType.RULES} | ${5}      | ${false} | ${'COLLECT.MODAL.RULES_TITLE'}
      ${Workflow.FLOW}              | ${FlowType.FIX}   | ${6}      | ${false} | ${'COLLECT.MODAL.UPLOAD_CONF_FILES'}
      ${Workflow.FLOW}              | ${FlowType.FIX}   | ${7}      | ${false} | ${'COLLECT.MODAL.PROJECT_CREATED'}
      ${Workflow.MULTI_TRANSACTION} | ${FlowType.NONE}  | ${2}      | ${false} | ${'COLLECT.MODAL.MULTI_TRANSACTION_PROJECT_DESCRIPTION_TITLE'}
      ${Workflow.MULTI_TRANSACTION} | ${FlowType.NONE}  | ${3}      | ${false} | ${'COLLECT.MODAL.MULTI_TRANSACTION_MESSAGE_IDENTIFIER_RULES_TITLE'}
      ${Workflow.MULTI_TRANSACTION} | ${FlowType.NONE}  | ${4}      | ${false} | ${'COLLECT.MODAL.MULTI_TRANSACTION_CONTEXT_RULES_TITLE'}
      ${Workflow.MULTI_TRANSACTION} | ${FlowType.NONE}  | ${5}      | ${false} | ${'COLLECT.MODAL.MULTI_TRANSACTION_ATTACHMENT_TYPE_CHOICE'}
      ${Workflow.MULTI_TRANSACTION} | ${FlowType.NONE}  | ${6}      | ${false} | ${'COLLECT.MODAL.NO_ATTACHMENT_TITLE'}
      ${Workflow.MULTI_TRANSACTION} | ${FlowType.FIX}   | ${6}      | ${false} | ${'COLLECT.MODAL.ARCHIVE_POSITION_SUB_TITLE'}
      ${Workflow.MULTI_TRANSACTION} | ${FlowType.RULES} | ${6}      | ${false} | ${'COLLECT.MODAL.RULES_TITLE'}
      ${Workflow.MULTI_TRANSACTION} | ${FlowType.NONE}  | ${7}      | ${false} | ${'COLLECT.MODAL.UPLOAD_CONF_FILES'}
      ${Workflow.MULTI_TRANSACTION} | ${FlowType.NONE}  | ${8}      | ${false} | ${'COLLECT.MODAL.PROJECT_CREATED'}
      ${Workflow.MULTI_TRANSACTION} | ${FlowType.NONE}  | ${8}      | ${true}  | ${'COLLECT.MODAL.PROJECT_CREATION_ERROR'}
    `(
      'workflow=$workflow flowType=$flowType stepIndex=$stepIndex hasError=$hasError -> $expectedKey',
      ({ workflow, flowType, stepIndex, hasError, expectedKey }) => {
        if (workflow) {
          component.setWorkflow(workflow);
        }
        if (flowType) {
          component.setFlowType(flowType);
        }
        component.stepIndex = stepIndex;
        component.hasError = hasError;

        expect(component.getStepTitle()).toBe(expectedKey);
      },
    );
  });

  describe('FLOW attachment type toggle', () => {
    const flowToggleLabels = () =>
      Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('mat-button-toggle'))
        .filter((toggle) => toggle.classList.contains('mat-button-toggle-checked'))
        .map((toggle) => toggle.textContent.trim());

    it('should display "rules" as selected after switching from flow "rules" to manual and back to flow', () => {
      component.setWorkflow(Workflow.FLOW);
      component.setFlowType(FlowType.RULES);
      fixture.detectChanges();

      component.setWorkflow(Workflow.MANUAL);
      fixture.detectChanges();
      component.setWorkflow(Workflow.FLOW);
      fixture.detectChanges();

      expect(component.selectedFlowType).toBe(FlowType.RULES);
      expect(flowToggleLabels()).toContain('COLLECT.MODAL.RULES_FLOW_WORKFLOW');
      expect(flowToggleLabels()).not.toContain('COLLECT.MODAL.FIX_FLOW_WORKFLOW');
    });

    it('should display "fix" as selected by default in the flow workflow', () => {
      component.setWorkflow(Workflow.FLOW);
      fixture.detectChanges();

      expect(flowToggleLabels()).toContain('COLLECT.MODAL.FIX_FLOW_WORKFLOW');
      expect(flowToggleLabels()).not.toContain('COLLECT.MODAL.RULES_FLOW_WORKFLOW');
    });
  });

  describe('DOM', () => {
    it('should have an input file', () => {
      const form = {
        importType: 'DIRECTORIES_FILES',
      };

      component.projectForm().value.update((value) => ({ ...value, ...form }));

      expect(component.importType).toBe('DIRECTORIES_FILES');
    });
  });
});
