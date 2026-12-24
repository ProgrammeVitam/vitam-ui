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
import { Injectable, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { map } from 'rxjs/operators';
import { DEFAULT_PAGE_SIZE, Direction, Option, PageRequest, Project, ProjectAttachments, SearchService } from 'vitamui-library';
import { ProjectsApiService } from '../core/api/project-api.service';

@Injectable()
export class ProjectsService extends SearchService<Project> {
  private readonly projectsApiService: ProjectsApiService;
  private readonly translationService = inject(TranslateService);

  pageEvent = new Subject<string>();
  tenantEvent = new Subject<string>();
  customerEvent = new Subject<string>();

  projectUpdated$ = new BehaviorSubject<Project>(null);
  /** project selected from the project list */
  selectedProjectId$: BehaviorSubject<string> = new BehaviorSubject('');

  acquisitionInformationsList = [
    this.translationService.instant('ACQUISITION_INFORMATION.PAYMENT'),
    this.translationService.instant('ACQUISITION_INFORMATION.PROTOCOL'),
    this.translationService.instant('ACQUISITION_INFORMATION.PURCHASE'),
    this.translationService.instant('ACQUISITION_INFORMATION.COPY'),
    this.translationService.instant('ACQUISITION_INFORMATION.DATION'),
    this.translationService.instant('ACQUISITION_INFORMATION.DEPOSIT'),
    this.translationService.instant('ACQUISITION_INFORMATION.DEVOLUTION'),
    this.translationService.instant('ACQUISITION_INFORMATION.DONATION'),
    this.translationService.instant('ACQUISITION_INFORMATION.BEQUEST'),
    this.translationService.instant('ACQUISITION_INFORMATION.REINSTATEMENT'),
    this.translationService.instant('ACQUISITION_INFORMATION.OTHER'),
    this.translationService.instant('ACQUISITION_INFORMATION.UNKNOWN'),
  ];

  legalStatusList: Option[] = [
    { key: 'Public Archive', label: this.translationService.instant('LEGAL_STATUS.PUBLIC_ARCHIVE') },
    { key: 'Private Archive', label: this.translationService.instant('LEGAL_STATUS.PRIVATE_ARCHIVE') },
    { key: 'Public and Private Archive', label: this.translationService.instant('LEGAL_STATUS.PUBLIC_PRIVATE_ARCHIVE') },
  ];

  constructor() {
    const projectsApiService = inject(ProjectsApiService);

    super(projectsApiService, 'ALL');

    this.projectsApiService = projectsApiService;
  }

  public create(project: Project): Observable<any> {
    return this.projectsApiService.create(project);
  }

  public getLegalStatusList() {
    return this.legalStatusList;
  }

  public getAcquisitionInformationsList() {
    return this.acquisitionInformationsList;
  }

  // FIXME: changer POJO avec moins d'attributs ?
  public updateProjectDescription(project: Project): Observable<Project> {
    return this.projectsApiService.updateDescription(project);
  }

  public updateProjectContext(project: Project): Observable<Project> {
    return this.projectsApiService.updateContext(project);
  }

  public updateProjectAttachments(project: ProjectAttachments): Observable<Project> {
    return this.projectsApiService.updateAttachments(project);
  }

  public updateProjectConfiguration(project: Project): Observable<Project> {
    return this.projectsApiService.updateConfiguration(project);
  }

  public getProjectById(projectId: string) {
    return this.projectsApiService.getById(projectId);
  }

  // The backend returns every project visible to the tenant in one response regardless of the page size requested.
  getAll(): Observable<Project[]> {
    return this.projectsApiService
      .getAllPaginated(new PageRequest(0, DEFAULT_PAGE_SIZE, 'name', Direction.ASCENDANT))
      .pipe(map((paginated) => paginated.values));
  }

  public deleteProjectId(projectId: string): Observable<void> {
    return this.projectsApiService.deletebyId(projectId);
  }

  getUpdatedProject$(): BehaviorSubject<Project> {
    return this.projectUpdated$;
  }

  nextUpdatedProject(project: Project) {
    this.projectUpdated$.next(project);
  }
}
