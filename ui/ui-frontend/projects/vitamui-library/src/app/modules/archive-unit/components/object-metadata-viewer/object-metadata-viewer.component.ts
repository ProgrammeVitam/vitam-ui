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
import { Component, input } from '@angular/core';
import { MetadataDto } from '../../../models/units/object-group.interface';
import { Mode } from '../../../object-viewer/models/display-object.enum';
import { DisplayObjectService } from '../../../object-viewer/models/display-object-service';
import { DisplayRule } from '../../../object-viewer/models/display-rule.model';
import { ObjectViewerModule } from '../../../object-viewer/object-viewer.module';
import { PathStrategyDisplayObjectService } from '../../../object-viewer/services/path-strategy-display-object.service';
import { ObjectMetadataViewerService } from './object-metadata-viewer.service';

/** Typed blocks of the Metadata tag: the template only gives them a translated title. */
const metadataTemplate: DisplayRule[] = [
  { Path: 'Text', ui: { Path: 'Text', label: 'ARCHIVE_SEARCH.ARCHIVE_UNIT_PREVIEW.FIELDS.METADATA_TEXT' } },
  { Path: 'Document', ui: { Path: 'Document', label: 'ARCHIVE_SEARCH.ARCHIVE_UNIT_PREVIEW.FIELDS.METADATA_DOCUMENT' } },
  { Path: 'Image', ui: { Path: 'Image', label: 'ARCHIVE_SEARCH.ARCHIVE_UNIT_PREVIEW.FIELDS.METADATA_IMAGE' } },
  { Path: 'Audio', ui: { Path: 'Audio', label: 'ARCHIVE_SEARCH.ARCHIVE_UNIT_PREVIEW.FIELDS.METADATA_AUDIO' } },
  { Path: 'Video', ui: { Path: 'Video', label: 'ARCHIVE_SEARCH.ARCHIVE_UNIT_PREVIEW.FIELDS.METADATA_VIDEO' } },
];

@Component({
  selector: 'vitamui-common-object-metadata-viewer',
  templateUrl: './object-metadata-viewer.component.html',
  providers: [PathStrategyDisplayObjectService, { provide: DisplayObjectService, useClass: ObjectMetadataViewerService }],
  imports: [ObjectViewerModule],
})
export class ObjectMetadataViewerComponent {
  readonly metadata = input<MetadataDto>(undefined);

  protected readonly template = metadataTemplate;
  protected readonly mode = Mode.MIXED_DRIVEN;
}
