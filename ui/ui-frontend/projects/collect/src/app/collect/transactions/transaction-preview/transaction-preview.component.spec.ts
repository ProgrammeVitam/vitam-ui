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
import { ActivatedRoute, Router } from '@angular/router';
import { BehaviorSubject, EMPTY, of, Subject, throwError } from 'rxjs';
import { FilingPlanService, Project, ProjectStatus, Transaction, TransactionStatus } from 'vitamui-library';
import { VitamUICommonTestModule } from 'vitamui-library/testing';
import { ProjectsService } from '../../projects/projects.service';
import { TransactionsToProcessService } from '../transactions-to-process.service';
import { TransactionsService } from '../transactions.service';
import { TransactionPreviewComponent } from './transaction-preview.component';

describe('TransactionPreviewComponent', () => {
  let component: TransactionPreviewComponent;
  let fixture: ComponentFixture<TransactionPreviewComponent>;

  const transaction: Transaction = {
    id: 'transactionId',
    projectId: 'projectId',
    status: TransactionStatus.VALIDATED,
    archivalAgreement: 'archivalAgreement',
    messageIdentifier: 'messageIdentifier',
    archivalAgencyIdentifier: 'archivalAgencyIdentifier',
    transferringAgencyIdentifier: 'transferringAgencyIdentifier',
    originatingAgencyIdentifier: 'originatingAgencyIdentifier',
    submissionAgencyIdentifier: 'submissionAgencyIdentifier',
    archiveProfile: 'archiveProfile',
    legalStatus: 'legalStatus',
    comment: 'comment',
    automaticIngest: false,
  };

  const project: Project = {
    id: 'projectId',
    name: 'My project',
    description: 'A description',
    archivalAgreement: 'archivalAgreement',
    messageIdentifier: 'messageIdentifier',
    archivalAgencyIdentifier: 'archivalAgencyIdentifier',
    transferringAgencyIdentifier: 'transferringAgencyIdentifier',
    originatingAgencyIdentifier: 'originatingAgencyIdentifier',
    submissionAgencyIdentifier: 'submissionAgencyIdentifier',
    archivalProfile: 'archivalProfile',
    unitUp: null,
    unitUps: [],
    comment: 'comment',
    status: ProjectStatus.OPEN,
    // null (not false/undefined) marks a manual workflow project, per getProjectWorkflow()
    automaticIngest: null,
  } as Project;

  const transactionsServiceMock = {
    getTransactionById: () => of(transaction),
    downloadSipTransaction: vi.fn(),
  };

  const transactionsToProcessServiceMock = {
    selectedTransactionId$: new BehaviorSubject<string>('transactionId'),
    transactionUpdated$: new Subject<string>(),
  };

  const projectsServiceMock = {
    getProjectById: () => of(project),
  };

  beforeEach(async () => {
    // Each test gets a fresh subject: the component never unsubscribes from it, so reusing one instance
    // across tests would let earlier tests' (now-stale) component subscriptions react to later notifications.
    transactionsToProcessServiceMock.transactionUpdated$ = new Subject<string>();

    await TestBed.configureTestingModule({
      imports: [TransactionPreviewComponent, VitamUICommonTestModule],
      providers: [
        { provide: ActivatedRoute, useValue: { params: of({ tenantIdentifier: '1' }) } },
        { provide: Router, useValue: { navigateByUrl: vi.fn() } },
      ],
    })
      .overrideProvider(TransactionsService, { useValue: transactionsServiceMock })
      .overrideProvider(TransactionsToProcessService, { useValue: transactionsToProcessServiceMock })
      .overrideProvider(ProjectsService, { useValue: projectsServiceMock })
      .overrideProvider(FilingPlanService, {
        useValue: {
          tree$: of([]),
          expandChange$: EMPTY,
          loadTree: () => of([]),
          loadFilingPlan: () => of([]),
        },
      })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionPreviewComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('transactionId', 'transactionId');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load the transaction and its owning project', async () => {
    await fixture.whenStable();

    expect(component.transaction()).toEqual(transaction);
    expect(component.project()).toEqual(project);
  });

  describe('isDownloadable', () => {
    it.each([TransactionStatus.VALIDATED, TransactionStatus.SENDING, TransactionStatus.SENT, TransactionStatus.ACK_KO])(
      'should be true for status %s',
      (status) => {
        expect(component.isDownloadable({ ...transaction, status })).toBe(true);
      },
    );

    it.each([TransactionStatus.OPEN, TransactionStatus.READY, TransactionStatus.ACK_OK, TransactionStatus.ABORTED])(
      'should be false for status %s',
      (status) => {
        expect(component.isDownloadable({ ...transaction, status })).toBe(false);
      },
    );
  });

  describe('downloadSip', () => {
    it('should delegate to TransactionsService with the transaction id', async () => {
      await fixture.whenStable();

      component.downloadSip();

      expect(transactionsServiceMock.downloadSipTransaction).toHaveBeenCalledWith('transactionId');
    });
  });

  describe('secondaryActionsEnabled', () => {
    it('should be true when the owning project is a manual project', async () => {
      await fixture.whenStable();

      expect(component.secondaryActionsEnabled()).toBe(true);
    });

    it('should be false when the owning project is an automatic flow project', async () => {
      component.project.set({ ...project, automaticIngest: true });

      expect(component.secondaryActionsEnabled()).toBe(false);
    });
  });

  describe('editActionsActive', () => {
    it('should be true when the owning project is OPEN', async () => {
      await fixture.whenStable();

      expect(component.editActionsActive()).toBe(true);
    });

    it('should be false when the owning project is not OPEN', async () => {
      component.project.set({ ...project, status: ProjectStatus.CLOSE });

      expect(component.editActionsActive()).toBe(false);
    });
  });

  describe('operationUrl', () => {
    it('should be null when the transaction has no Vitam operation id yet', async () => {
      await fixture.whenStable();

      expect(component.operationUrl()).toBeNull();
    });

    it('should build the logbook-operation URL once the transaction carries a Vitam operation id', async () => {
      component.transaction.set({ ...transaction, vitamOperationId: 'opId' });

      expect(component.operationUrl()).toContain('guid=opId');
    });
  });

  describe('transactionUpdated$', () => {
    it('should reload the transaction when notified for the currently displayed id', async () => {
      await fixture.whenStable();
      const updatedTransaction = { ...transaction, status: TransactionStatus.SENT };
      vi.spyOn(transactionsServiceMock, 'getTransactionById').mockReturnValueOnce(of(updatedTransaction));

      transactionsToProcessServiceMock.transactionUpdated$.next('transactionId');

      expect(component.transaction()).toEqual(updatedTransaction);
    });

    it('should ignore a notification for another transaction id', async () => {
      await fixture.whenStable();
      const getTransactionByIdSpy = vi.spyOn(transactionsServiceMock, 'getTransactionById');
      getTransactionByIdSpy.mockClear();

      transactionsToProcessServiceMock.transactionUpdated$.next('anotherTransactionId');

      expect(getTransactionByIdSpy).not.toHaveBeenCalled();
    });
  });

  describe('switching transactions', () => {
    it('should clear the previous transaction and project while the new one loads', () => {
      const pending$ = new Subject<Transaction>();
      vi.spyOn(transactionsServiceMock, 'getTransactionById').mockReturnValueOnce(pending$);

      fixture.componentRef.setInput('transactionId', 'transactionB');
      fixture.detectChanges();

      expect(component.transaction()).toBeUndefined();
      expect(component.project()).toBeUndefined();
    });

    it('should discard a late response for an id that is no longer selected (switchMap)', () => {
      const transactionA$ = new Subject<Transaction>();
      const transactionB = { ...transaction, id: 'transactionB' };
      const getTransactionByIdSpy = vi.spyOn(transactionsServiceMock, 'getTransactionById');
      getTransactionByIdSpy.mockReturnValueOnce(transactionA$);
      getTransactionByIdSpy.mockReturnValueOnce(of(transactionB));

      fixture.componentRef.setInput('transactionId', 'transactionA');
      fixture.detectChanges();
      fixture.componentRef.setInput('transactionId', 'transactionB');
      fixture.detectChanges();

      // transactionA's request resolves last, after transactionB's: switchMap must have already cancelled it.
      transactionA$.next({ ...transaction, id: 'transactionA' });

      expect(component.transaction()).toEqual(transactionB);
    });

    it('should keep loading further transactions after an HTTP error', () => {
      const getTransactionByIdSpy = vi.spyOn(transactionsServiceMock, 'getTransactionById');
      getTransactionByIdSpy.mockReturnValueOnce(throwError(() => new Error('failure')));

      fixture.componentRef.setInput('transactionId', 'transactionB');
      fixture.detectChanges();

      expect(component.transaction()).toBeUndefined();

      getTransactionByIdSpy.mockReturnValueOnce(of(transaction));
      fixture.componentRef.setInput('transactionId', 'transactionId');
      fixture.detectChanges();

      expect(component.transaction()).toEqual(transaction);
    });

    it('should keep loading further projects after an HTTP error', () => {
      vi.spyOn(projectsServiceMock, 'getProjectById').mockReturnValueOnce(throwError(() => new Error('failure')));

      fixture.componentRef.setInput('transactionId', 'transactionB');
      fixture.detectChanges();

      expect(component.project()).toBeUndefined();

      vi.spyOn(projectsServiceMock, 'getProjectById').mockReturnValueOnce(of(project));
      fixture.componentRef.setInput('transactionId', 'transactionId');
      fixture.detectChanges();

      expect(component.project()).toEqual(project);
    });
  });

  describe('emitClose', () => {
    it('should emit previewClose and clear the selected transaction highlight', () => {
      const previewCloseSpy = vi.fn();
      component.previewClose.subscribe(previewCloseSpy);

      component.emitClose();

      expect(previewCloseSpy).toHaveBeenCalled();
      expect(transactionsToProcessServiceMock.selectedTransactionId$.value).toBeNull();
    });
  });
});
