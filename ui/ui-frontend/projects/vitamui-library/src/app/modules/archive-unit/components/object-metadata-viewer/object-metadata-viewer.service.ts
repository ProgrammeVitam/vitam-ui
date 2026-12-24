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
import { DestroyRef, inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, combineLatest, map, of, ReplaySubject } from 'rxjs';
import { Collection } from '../../../models/schema/collection.enum';
import { Schema } from '../../../models/schema/schema.interface';
import { Mode } from '../../../object-viewer/models/display-object.enum';
import { DisplayObjectService } from '../../../object-viewer/models/display-object-service';
import { DisplayObject } from '../../../object-viewer/models/display-object.model';
import { DisplayRule } from '../../../object-viewer/models/display-rule.model';
import { PathStrategyDisplayObjectService } from '../../../object-viewer/services/path-strategy-display-object.service';
import { SchemaService } from '../../../schema/schema.service';
import { ArchiveUnitEditObjectService, SchemaElementByApiPath } from '../../archive-unit-edit-object.service';

const metadataApiPath = '#qualifiers.versions.Metadata.';

const isBlockContent = (path: string) => path.includes('.');

function toSchemaByPath(schema: Schema): SchemaElementByApiPath {
  return Object.fromEntries(
    schema
      .filter(({ ApiPath }) => ApiPath?.startsWith(metadataApiPath))
      .map((element) => [element.ApiPath.slice(metadataApiPath.length), element] as const)
      .filter(([path]) => isBlockContent(path)),
  );
}

@Injectable()
export class ObjectMetadataViewerService implements DisplayObjectService<Mode> {
  private readonly pathStrategy = inject(PathStrategyDisplayObjectService);
  private readonly archiveUnitEditObjectService = inject(ArchiveUnitEditObjectService);
  private readonly schemaService = inject(SchemaService);
  private readonly destroyRef = inject(DestroyRef);

  private readonly template = new ReplaySubject<DisplayRule[]>(1);
  private readonly data = new ReplaySubject<any>(1);
  private readonly displayObject = new ReplaySubject<DisplayObject>(1);

  readonly displayObject$ = this.displayObject.asObservable();

  constructor() {
    const schemaByPath$ = this.schemaService.getSchema(Collection.OBJECT_GROUP).pipe(
      map(toSchemaByPath),
      catchError(() => of({})),
    );

    combineLatest([this.template, this.data])
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(([template, data]) => {
        this.pathStrategy.setTemplate(template);
        this.pathStrategy.setData(data);
      });

    combineLatest([this.pathStrategy.displayObject$, schemaByPath$])
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(([displayObject, schemaByPath]) => {
        if (displayObject) {
          this.archiveUnitEditObjectService.fillDisplayObjectLabelsWithSchemaShortNames(displayObject, schemaByPath);
        }
        this.displayObject.next(displayObject);
      });
  }

  setMode(mode: Mode): void {
    this.pathStrategy.setMode(mode);
  }

  setTemplate(template: DisplayRule[]): void {
    this.template.next(template ?? []);
  }

  setData(data: any): void {
    this.data.next(data);
  }
}
