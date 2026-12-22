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
import { FileTypes } from 'vitamui-library';

export interface ImportDialogParam {
  title: string;
  subtitle: string;
  fileFormatDetailInfo?: string;
  allowedFiles: FileTypes[];
  referential: ReferentialTypes;
  successMessage: string;
  errorMessage?: string;
  iconMessage?: string;
  /** Message shown, with a link to the operations log, when VITAM rejected the import after logging an operation. */
  rejectedMessage?: string;
  /** Message shown, with the backend detail, when the file was rejected before any operation was created. */
  invalidFileMessage?: string;
}

export enum ReferentialTypes {
  AGENCY = 'agency',
  ACCESS_CONTRACTS = 'accesscontracts',
  INGEST_CONTRACT = 'ingestcontract',
  FILE_FORMAT = 'fileformat',
  ONTOLOGY = 'ontology',
  SCHEMA_UNIT = 'schemas-unit',
  SCHEMA_OBJECT_GROUP = 'schemas-object-group',
  RULE = 'rule',
}

/**
 * Raised when the imported file was rejected by the backend before any operation was created
 * (e.g. invalid XML/CSV). `detail` holds the backend error message.
 */
export class ReferentialImportInvalidFileError extends Error {
  constructor(public readonly detail: string) {
    super(detail);
    this.name = 'ReferentialImportInvalidFileError';
  }
}

/**
 * Raised when VITAM rejected the imported file after logging an operation: the detail is in the operations log.
 * It extends ReferentialImportInvalidFileError so that imports which do not handle it keep their current message.
 */
export class ReferentialImportRejectedByVitamError extends ReferentialImportInvalidFileError {
  constructor(detail: string) {
    super(detail);
    this.name = 'ReferentialImportRejectedByVitamError';
  }
}
