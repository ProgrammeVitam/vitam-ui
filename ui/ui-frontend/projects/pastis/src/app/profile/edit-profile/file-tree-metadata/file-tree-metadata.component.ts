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
import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { Component, inject, OnDestroy, OnInit, signal, ViewEncapsulation, output, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableDataSource,
} from '@angular/material/table';
import { Router } from '@angular/router';
import { LangChangeEvent, TranslatePipe, TranslateService } from '@ngx-translate/core';
import { environment } from 'projects/pastis/src/environments/environment';
import { mergeMap, Subscription } from 'rxjs';
import {
  ChipComponent,
  DatePatternConstants,
  EditableInputComponent,
  EditableTextareaComponent,
  InputComponent,
  Logger,
  Option,
  SelectComponent,
  SnackBarService,
  StartupService,
  TooltipDirective,
  VitamuiBannerComponent,
} from 'vitamui-library';
import { FileService } from '../../../core/services/file.service';
import { ProfileService } from '../../../core/services/profile.service';
import { SedaService } from '../../../core/services/seda.service';
import { BreadcrumbDataMetadata, BreadcrumbDataTop } from '../../../models/breadcrumb';
import { AttributeData } from '../../../models/edit-attribute-models';
import {
  DataTypeConstants,
  DateFormatType,
  FileNode,
  FileNodeInsertAttributeParams,
  FileNodeInsertParams,
  TypeConstants,
} from '../../../models/file-node';
import { MetadataHeaders } from '../../../models/models';
import { ProfileType } from '../../../models/profile-type.enum';
import { PuaData } from '../../../models/pua-data';
import { SedaData, SedaElementConstants } from '../../../models/seda-data';
import { PastisDialogData } from '../../../shared/pastis-dialog/classes/pastis-dialog-data';
import { PastisPopupMetadataLanguageService } from '../../../shared/pastis-popup-metadata-language/pastis-popup-metadata-language.service';
import { UserActionAddPuaControlComponent } from '../../../user-actions/add-pua-control/add-pua-control.component';
import { FileTreeComponent } from '../file-tree/file-tree.component';
import { FileTreeService } from '../file-tree/file-tree.service';
import { AttributesPopupComponent } from './attributes/attributes.component';
import { FileTreeMetadataService } from './file-tree-metadata.service';
import { filter, map, tap } from 'rxjs/operators';
import { BreadcrumbService } from '../../../core/services/breadcrumb.service';
import { MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { PastisTitleBreadcrumbComponent } from '../../../shared/pastis-breadcrumb-components/pastis-title-breadcrumb/pastis-title-breadcrumb.component';
import { PastisBreadcrumbComponent } from '../../../shared/pastis-breadcrumb-components/pastis-breadcrumb/pastis-breadcrumb.component';
import { AllowAdditionalPropertiesComponent } from '../../../user-actions/allow-additional-properties/allow-additional-properties.component';
import { UserActionSaveProfileComponent } from '../../../user-actions/save-profile/save-profile.component';
import { UserActionsDownloadDocComponent } from '../../../user-actions/download-doc/download-doc.component';
import { PastisPopupMetadataLanguageComponent } from '../../../shared/pastis-popup-metadata-language/pastis-popup-metadata-language.component';
import { CommonModule, NgClass } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { disabled, form, FormField, maxLength, required } from '@angular/forms/signals';
import { MatOption, MatSelect, MatSelectModule } from '@angular/material/select';
import { MatIconButton } from '@angular/material/button';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatDivider } from '@angular/material/list';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatDialogModule, MatDialogTitle } from '@angular/material/dialog';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { OverlayModule } from '@angular/cdk/overlay';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';

const FILE_TREE_METADATA_TRANSLATE_PATH = 'PROFILE.EDIT_PROFILE.FILE_TREE_METADATA';
const ADD_PUA_CONTROL_TRANSLATE_PATH = 'USER_ACTION.ADD_PUA_CONTROL';
const PA_MANDATORY_ENUM_FIELDS = [
  'NeedAuthorization',
  'LegalStatus',
  'DescriptionLevel',
  'KeywordType',
  'PreventRearrangement',
  'PreventInheritance',
  'FinalAction',
  'NeedReassessingAuthorization',
  'SigningRole',
  'DetachedSigningRole',
];

type RegexControlMode = 'select' | 'input';

interface RegexControlForm {
  mode: RegexControlMode | null;
  regex: string | null;
  customRegex: string | null;
  commentaire: string | null;
}

function constantToTranslate() {
  this.notificationAjoutMetadonnee = this.translated('.NOTIFICATION_AJOUT_METADONNEE');
  this.boutonAjoutMetadonnee = this.translated('.BOUTON_AJOUT_METADONNEE');
  this.boutonAjoutUA = this.translated('.BOUTON_AJOUT_UA');
  this.popupSousTitre = this.translated('.POPUP_SOUS_TITRE');
  this.popupValider = this.translated('.POPUP_VALIDER');
  this.popupAnnuler = this.translated('.POPUP_ANNULER');
  this.popupControlOkLabel = this.translated('.POPUP_CONTROL_OK_BUTTON_LABEL');
  this.popupControlTitleDialog = this.translated('.POPUP_CONTROL_TITLE_DIALOG');
  this.popupControlSubTitleDialog = this.translated('.POPUP_CONTROL_SUB_TITLE_DIALOG');
}

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'pastis-file-tree-metadata',
  templateUrl: './file-tree-metadata.component.html',
  styleUrls: ['./file-tree-metadata.component.scss'],
  // Encapsulation has to be disabled in order for the
  // component style to apply to the select panel.
  encapsulation: ViewEncapsulation.None,
  imports: [
    MatSidenavContainer,
    MatSidenavContent,
    PastisTitleBreadcrumbComponent,
    ChipComponent,
    PastisBreadcrumbComponent,
    TooltipDirective,
    AllowAdditionalPropertiesComponent,
    UserActionSaveProfileComponent,
    UserActionsDownloadDocComponent,
    PastisPopupMetadataLanguageComponent,
    VitamuiBannerComponent,
    MatTable,
    MatColumnDef,
    MatHeaderCellDef,
    MatHeaderCell,
    MatCellDef,
    MatCell,
    NgClass,
    MatIcon,
    FormsModule,
    MatSelect,
    MatOption,
    MatIconButton,
    MatMenuTrigger,
    MatMenu,
    MatDivider,
    MatMenuItem,
    MatCheckbox,
    MatHeaderRowDef,
    MatHeaderRow,
    MatRowDef,
    MatRow,
    MatDialogTitle,
    MatRadioGroup,
    MatRadioButton,
    SelectComponent,
    InputComponent,
    TranslatePipe,
    CommonModule,
    EditableInputComponent,
    EditableTextareaComponent,
    MatButtonToggleModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    OverlayModule,
    FormField,
  ],
})
export class FileTreeMetadataComponent implements OnInit, OnDestroy {
  profileService = inject(ProfileService);
  private readonly fileService = inject(FileService);
  private readonly fileMetadataService = inject(FileTreeMetadataService);
  private readonly sedaService = inject(SedaService);
  private readonly router = inject(Router);
  private readonly startupService = inject(StartupService);
  private readonly fileTreeService = inject(FileTreeService);
  private readonly metadataLanguageService = inject(PastisPopupMetadataLanguageService);
  private readonly translateService = inject(TranslateService);
  private readonly logger = inject(Logger);
  private readonly breadcrumbService = inject(BreadcrumbService);
  private readonly snackBarService = inject(SnackBarService);

  readonly autosize = viewChild<CdkTextareaAutosize>('autosize');

  sedaVersionLabel: string;
  rootAdditionalProperties: boolean;
  dataType = Object.values(DataTypeConstants);
  selected = -1;
  matDataSource = signal(new MatTableDataSource<MetadataHeaders>([]));
  displayedColumns: string[] = ['nomDuChamp', 'valeurFixe', 'cardinalite', 'commentaire', 'menuoption'];
  clickedNode = signal<FileNode>({} as FileNode);
  // The seda node that has been opened from the left menu
  selectedSedaNode = signal<SedaData>(null);
  selectedCardinalities = signal<string[]>([]);
  hoveredElementId: number;
  buttonIsClicked: boolean;
  isStandalone: boolean = environment.standalone;
  enumerationControl = signal(false);
  valueControl = signal(false);
  lengthControl = signal(false);
  expressionControl = signal(false);
  arrayControl: string[];
  clickedControl = signal<FileNode>(null);
  enumerationsSedaControl: string[];
  enumsControlSelected: string[] = [];
  editedEnumControl: string[];
  openControls = signal(false);
  private readonly formatagePredefini: Option[] = [
    { label: 'AAAA-MM-JJ', key: DatePatternConstants.YEAR_MONTH_DAY },
    { label: 'AAAA-MM-JJTHH:MM:SS', key: DatePatternConstants.FULL_DATE },
    { label: 'AAAA', key: DatePatternConstants.YEAR },
    { label: 'AAAA-MM', key: DatePatternConstants.YEAR_MONTH },
  ];
  readonly availableRegex = signal<Option[]>(undefined);
  readonly regexControlForm = form(signal<RegexControlForm>({ mode: null, regex: null, customRegex: null, commentaire: null }), (path) => {
    disabled(path.regex, () => this.availableRegex()?.length <= 1);
    disabled(path.customRegex, () => this.isNotRegexCustomisable());
    disabled(path.commentaire, () => this.isNotRegexCustomisable());
    required(path.customRegex, { when: ({ valueOf }) => valueOf(path.mode) === 'input' });
    required(path.commentaire, { when: ({ valueOf }) => valueOf(path.mode) === 'input' });
    maxLength(path.customRegex, 115);
    maxLength(path.commentaire, 115);
  });
  public breadcrumbDataTop: Array<BreadcrumbDataTop>;
  public breadcrumbDataMetadata = signal<Array<BreadcrumbDataMetadata>>(null);
  profileModeLabel: string;
  notificationAjoutMetadonnee: string;
  boutonAjoutMetadonnee: string;
  boutonAjoutUA: string;
  popupSousTitre: string;
  popupValider: string;
  popupAnnuler: string;
  popupControlTitleDialog: string;
  popupControlSubTitleDialog: string;
  popupControlOkLabel: string;

  sedaLanguage = toSignal(this.metadataLanguageService.sedaLanguage, { initialValue: true });
  languagePopup: boolean;
  id: number;
  nomDuChamp: string;
  type: string;
  valeurFixe: string;
  cardinalite: string[];
  enumeration: string[];
  additionalPropertiesMetadonnee: boolean;
  buttonClickedId?: number;

  readonly insertItem = output<FileNodeInsertParams>();
  readonly addNode = output<FileNode>();
  readonly insertAttributes = output<FileNodeInsertAttributeParams>();
  readonly removeNode = output<FileNode>();
  readonly duplicateNode = output<FileNode>();

  private _profileServiceProfileModeSubscription: Subscription;
  private _fileServiceSubscription: Subscription;
  private _fileMetadataServiceSubscriptionSelectedCardinalities: Subscription;
  private _fileServiceSubscriptionNodeChange: Subscription;
  private _sedaServiceSubscriptionSelectedSedaNode: Subscription;
  private _fileMetadataServiceSubscriptionDataSource: Subscription;
  private _sedaRulesSubscription: Subscription;

  constructor() {}

  ngOnInit() {
    if (!this.isStandalone) {
      constantToTranslate.call(this);
      this.translatedOnChange();
    } else if (this.isStandalone) {
      this.notificationAjoutMetadonnee = 'La métadonnée ArchiveUnit a été ajoutée';
      this.boutonAjoutMetadonnee = 'Ajouter une métadonnée';
      this.boutonAjoutUA = 'Ajouter une UA';
      this.popupSousTitre = 'Edition des attributs de';
      this.popupValider = 'Valider';
      this.popupAnnuler = 'Annuler';
      this.popupControlTitleDialog = 'Veuillez séléctionner un ou plusieurs contrôles';
      this.popupControlSubTitleDialog = 'Ajouter des contrôles supplémentaires à';
      this.popupControlOkLabel = 'AJOUTER LES CONTROLES';
    }

    this.additionalPropertiesMetadonnee = false;
    this.languagePopup = false;
    this._fileServiceSubscriptionNodeChange = this.fileService.nodeChange
      .pipe(
        filter((node) => Boolean(node)),
        tap((node) => this.clickedNode.set(node)),
        mergeMap((node) =>
          this.breadcrumbService.root$.pipe(
            filter((root: FileNode) => Boolean(root)),
            map((root: FileNode) => ({ node, root })),
          ),
        ),
      )
      .subscribe(({ node, root }) => {
        this.breadcrumbDataMetadata.set(this.breadcrumbService.computeBreadcrumb({ node, root }));
      });
    this.sedaVersionLabel = this.profileService.getSedaVersionLabel();
    this.updateBreadcrumbTop();

    this._fileServiceSubscription = this.fileService.currentTree
      .pipe(
        tap((_node) => {
          this.sedaVersionLabel = this.profileService.getSedaVersionLabel();
          this.updateBreadcrumbTop();
        }),
      )
      .subscribe((fileTree) => {
        if (fileTree) {
          this.clickedNode.set(fileTree[0]);
          // Subscription to sedaRules
          if (this.clickedNode()) {
            const rulesFromService = this.fileService.tabChildrenRulesChange.getValue();
            const tabChildrenToInclude = rulesFromService[0];
            const tabChildrenToExclude = rulesFromService[1];
            this.fileService.nodeChange.next(this.clickedNode());
            const filteredData = this.fileService.filteredNode.getValue();
            // Initial data for metadata table based on rules defined by tabChildrenRulesChange
            // The tree of the previous opening of the editor is replayed (currentTree is a BehaviorSubject) before the
            // SEDA node of this one is known: the table is filled once the tree of this profile is loaded
            if (filteredData && this.selectedSedaNode()) {
              const dataTable = this.fileMetadataService.fillDataTable(
                this.selectedSedaNode(),
                filteredData,
                tabChildrenToInclude,
                tabChildrenToExclude,
              );
              this.matDataSource.set(new MatTableDataSource<MetadataHeaders>(dataTable));
            }
          }
        }
      });

    // Forward seda rules to the selected seda node (single subscription, avoids re-subscribing on each tree load)
    this._sedaRulesSubscription = this.sedaService.sedaRules$.subscribe((value) => {
      this.sedaService.selectedSedaNode.next(value);
    });

    this._fileMetadataServiceSubscriptionSelectedCardinalities = this.fileMetadataService.selectedCardinalities.subscribe((cards) => {
      this.selectedCardinalities.set(cards ?? []);
    });

    // Get Current sedaNode
    this._sedaServiceSubscriptionSelectedSedaNode = this.sedaService.selectedSedaNode.subscribe((sedaNode) => {
      this.selectedSedaNode.set(sedaNode);
    });

    this._fileMetadataServiceSubscriptionDataSource = this.fileMetadataService.dataSource.subscribe((data) => {
      this.matDataSource.set(new MatTableDataSource<MetadataHeaders>(data));
    });

    if (this.clickedNode()) {
      this.rootAdditionalProperties = this.clickedNode().additionalProperties;
    }
  }

  ngOnDestroy() {
    if (this._fileServiceSubscription != null) {
      this._fileServiceSubscription.unsubscribe();
    }
    if (this._fileMetadataServiceSubscriptionSelectedCardinalities != null) {
      this._fileMetadataServiceSubscriptionSelectedCardinalities.unsubscribe();
    }
    if (this._fileServiceSubscriptionNodeChange != null) {
      this._fileServiceSubscriptionNodeChange.unsubscribe();
    }
    if (this._sedaServiceSubscriptionSelectedSedaNode != null) {
      this._sedaServiceSubscriptionSelectedSedaNode.unsubscribe();
    }
    if (this._fileMetadataServiceSubscriptionDataSource != null) {
      this._fileMetadataServiceSubscriptionDataSource.unsubscribe();
    }
    if (this._profileServiceProfileModeSubscription != null) {
      this._profileServiceProfileModeSubscription.unsubscribe();
    }
    if (this._sedaRulesSubscription != null) {
      this._sedaRulesSubscription.unsubscribe();
    }
  }

  navigate(d: BreadcrumbDataTop) {
    // The portal is opened with the router when PASTIS is a feature of the single application (not in standalone mode)
    const portalPath = d.external && d.url === this.startupService.getPortalUrl() ? this.startupService.getPortalRouterPath?.() : undefined;
    if (portalPath !== undefined) {
      this.router.navigateByUrl(portalPath);
    } else if (d.external) {
      window.location.assign(d.url);
    } else {
      this.router.navigate([d.url], { skipLocationChange: false });
    }
  }

  navigateMetadata(d: BreadcrumbDataMetadata) {
    if (d.node) {
      this.fileTreeService.updateMetadataTable.next(d.node);
    }
  }

  // Permet de surcharger le filterPredicate de Material et de filtrer seulement sur la colonne selectionnée au lieu de toutes.
  setupFilter(column: string) {
    this.matDataSource().filterPredicate = (d: MetadataHeaders, filter: string) => {
      // @ts-ignore
      const textToSearch = (d[column] && d[column].toLowerCase()) || '';
      return textToSearch.indexOf(filter) !== -1;
    };
  }

  // Application du filtre sur la colonne 'nomDuChamp' correspondant aux noms métadonnées
  applyFilterTier(filterValue: string) {
    const nomDuchamp: string = this.sedaLanguage() ? 'nomDuChamp' : 'nomDuChampFr';
    this.setupFilter(nomDuchamp);
    // Lors d'un reset sur le search component on renvoie un string null.
    if (filterValue == null) {
      filterValue = '';
    }
    this.matDataSource().filter = filterValue.trim().toLowerCase();
  }

  translatedOnChange(): void {
    this.translateService.onLangChange.subscribe((event: LangChangeEvent) => {
      constantToTranslate.call(this);
      this.logger.log(this, event.lang);
    });
  }

  translated(nameOfFieldToTranslate: string): string {
    return this.translateService.instant(FILE_TREE_METADATA_TRANSLATE_PATH + nameOfFieldToTranslate);
  }

  getMetadataInputType(element: MetadataHeaders) {
    if (element) {
      if (element.type === 'date') {
        return 'date';
      } else if (PA_MANDATORY_ENUM_FIELDS.includes(element.nomDuChamp) || (element.enumeration && element.enumeration.length > 0)) {
        return 'enumeration';
      } else {
        return '';
      }
    } else {
      return '';
    }
  }

  isSedaCardinalityConform(cardList: string[], card: string) {
    return cardList.includes(card);
  }

  setNodeChildrenCardinalities(metadata: MetadataHeaders, newCard: string) {
    if (this.clickedNode().name === metadata.nomDuChamp && this.clickedNode().id === metadata.id) {
      this.clickedNode().cardinality = newCard;
    } else if (this.clickedNode().children.length > 0) {
      const childNode = this.fileService.getFileNodeById(this.clickedNode(), metadata.id);
      if (childNode) {
        childNode.cardinality = newCard;
      }
    }
  }

  setNodeValue(metadata: MetadataHeaders, newValue: string) {
    if (newValue != null) {
      const updatedValue = newValue.length > 0 ? newValue : null;
      if (this.clickedNode().name === metadata.nomDuChamp) {
        this.clickedNode().value = updatedValue;
      } else if (this.clickedNode().children.length > 0) {
        const childNode = this.fileService.getFileNodeById(this.clickedNode(), metadata.id);
        if (childNode) {
          childNode.value = updatedValue;
        }
      }
    }
  }

  setDocumentation(metadata: MetadataHeaders, comment: string) {
    if (this.clickedNode().name === metadata.nomDuChamp && this.clickedNode().id === metadata.id) {
      this.clickedNode().documentation = comment || null;
    } else {
      for (const node of this.clickedNode().children) {
        if (node.name === metadata.nomDuChamp && node.id === metadata.id) {
          node.documentation = comment || null;
        }
      }
    }
  }

  isElementComplex(elementName: string): boolean {
    const childFound = this.selectedSedaNode()?.children.find((el) => el.name === elementName);
    if (childFound) {
      return childFound.element === SedaElementConstants.COMPLEX;
    }
    return undefined;
  }

  onAddNode() {
    if (this.clickedNode().name === 'DescriptiveMetadata') {
      const elements: SedaData[] = [];
      elements.push({
        name: 'ArchiveUnit',
        nameFr: null,
        type: null,
        element: null,
        cardinality: null,
        definition: null,
        extensible: null,
        choice: null,
        children: null,
        enumeration: null,
        collection: null,
        external: null,
      });
      const params: FileNodeInsertParams = {
        node: this.clickedNode(),
        elementsToAdd: elements,
      };
      this.insertItem.emit(params);
      this.snackBarService.open({ message: this.notificationAjoutMetadonnee, duration: 5000 });
    } else {
      this.addNode.emit(this.clickedNode());
    }
  }

  onDuplicateNode(id: number) {
    const nodeToDuplicate = this.fileService.getFileNodeById(this.fileService.nodeChange.getValue(), id);
    this.duplicateNode.emit(nodeToDuplicate);
  }

  onEditAttributesClick(fileNodeId: number): void {
    if (!fileNodeId) return;

    const editAttributeDialogData = {} as PastisDialogData;
    const attributeFileNodeListToAdd: FileNode[] = [];
    const attributeFileNodeListToRemove: FileNode[] = [];

    editAttributeDialogData.fileNode = this.fileService.findChildById(fileNodeId, this.clickedNode());
    editAttributeDialogData.subTitleDialog = this.popupSousTitre;
    editAttributeDialogData.titleDialog = editAttributeDialogData.fileNode.name;
    editAttributeDialogData.width = '1120px';
    editAttributeDialogData.component = AttributesPopupComponent;
    editAttributeDialogData.okLabel = this.popupValider;
    editAttributeDialogData.cancelLabel = this.popupAnnuler;

    this.fileService.openDialog(editAttributeDialogData).subscribe((attributes: AttributeData[]) => {
      // Create a list of attributes to add
      attributes
        .filter((a) => a.selected)
        .forEach((attr) => {
          const fileNode = {} as FileNode;
          fileNode.cardinality = attr.selected ? '1' : null;
          fileNode.value = attr.valeurFixe ? attr.valeurFixe : null;
          fileNode.documentation = attr.commentaire ? attr.commentaire : null;
          fileNode.name = attr.nomDuChamp;
          fileNode.type = TypeConstants.ATTRIBUTE;
          fileNode.sedaData = this.sedaService.findSedaChildByName(attr.nomDuChamp, editAttributeDialogData.fileNode.sedaData);
          fileNode.children = [];
          fileNode.id = attr.id;
          attributeFileNodeListToAdd.push(fileNode);
        });
      // Create a list of attributes to remove
      attributes
        .filter((a) => !a.selected)
        .forEach((attr) => {
          const fileNode: FileNode = {} as FileNode;
          fileNode.name = attr.nomDuChamp;
          attributeFileNodeListToRemove.push(fileNode);
        });
      if (attributeFileNodeListToAdd) {
        const insertOrEditParams: FileNodeInsertAttributeParams = {
          node: editAttributeDialogData.fileNode,
          elementsToAdd: attributeFileNodeListToAdd,
        };
        const attrsToAdd = attributeFileNodeListToAdd.map((e) => e.name);
        const attributeExists = editAttributeDialogData.fileNode.children.some((child: { name: string }) =>
          attrsToAdd.includes(child.name),
        );

        // Add attribute (if it does not exist), or update them if they do
        if (attrsToAdd && !attributeExists) {
          this.insertAttributes.emit(insertOrEditParams);
        } else {
          this.fileService.updateNodeChildren(editAttributeDialogData.fileNode, attributeFileNodeListToAdd);
        }
      }
      if (attributeFileNodeListToRemove.length) {
        this.fileService.removeItem(attributeFileNodeListToRemove, editAttributeDialogData.fileNode);
      }
    });
  }

  async onControlClick(fileNodeId: number) {
    const controlDialogData = {} as PastisDialogData;
    if (fileNodeId && fileNodeId === this.clickedNode().id) {
      this.resetControls();
      controlDialogData.fileNode = this.fileService.findChildById(fileNodeId, this.clickedNode());
      controlDialogData.titleDialog = this.popupControlTitleDialog;
      controlDialogData.subTitleDialog = this.popupControlSubTitleDialog + ' "' + controlDialogData.fileNode.name + '"';
      this.clickedControl.set(controlDialogData.fileNode);
      controlDialogData.width = '800px';
      controlDialogData.component = UserActionAddPuaControlComponent;
      controlDialogData.okLabel = this.popupControlOkLabel;
      controlDialogData.cancelLabel = this.popupAnnuler;

      this.fileService.openDialog(controlDialogData).subscribe((arrayControl: string[]) => {
        this.logger.log(this, 'The answer for arrays control was ', arrayControl);
        this.arrayControl = arrayControl;
        this.setControlsVues(this.arrayControl, controlDialogData.fileNode);
        this.openControls.set(true);
      });
    }
  }

  onEditControlClick(fileNodeId: number) {
    this.resetControls();
    const fileNode = this.fileService.findChildById(fileNodeId, this.clickedNode());
    this.clickedControl.set(fileNode);
    if (fileNode.puaData && fileNode.puaData.enum) {
      this.enumerationsSedaControl = this.selectedSedaNode().enumeration;
      this.enumerationControl.set(true);
      this.editedEnumControl = [];
      this.enumsControlSelected = [];
      this.openControls.set(true);
      fileNode.puaData.enum.forEach((e) => {
        this.editedEnumControl.push(e);
        this.enumsControlSelected.push(e);
      });
    }
    if (fileNode.puaData && fileNode.puaData.pattern) {
      const actualPattern = fileNode.puaData.pattern;
      this.openControls.set(true);
      this.expressionControl.set(true);
      this.patchRegexControlForm({ commentaire: fileNode.documentation ?? null });
      this.setAvailableRegex(this.selectedSedaNode().type);
      if (
        this.availableRegex()
          .map((e) => e.key)
          .includes(actualPattern)
      ) {
        this.patchRegexControlForm({
          regex: this.availableRegex()
            .filter((e) => e.key === actualPattern)
            .map((e) => e.key)[0],
          mode: 'select',
        });
      } else {
        this.patchRegexControlForm({ customRegex: actualPattern, mode: 'input' });
      }
    } else {
      this.patchRegexControlForm({ customRegex: '' });
    }
  }

  isAppliedControl(fileNodeId: number): boolean {
    const fileNode = this.fileService.findChildById(fileNodeId, this.clickedNode());
    if (fileNode.puaData && fileNode.puaData.enum) {
      return true;
    }
    return !!(fileNode.puaData && fileNode.puaData.pattern);
  }

  hasCustomRegex(element: MetadataHeaders): boolean {
    const fileNode = this.fileService.getFileNodeById(this.fileService.nodeChange.getValue(), element.id);
    const actualPattern = fileNode?.puaData?.pattern;
    return (
      actualPattern &&
      !this.getAvailableRegex(fileNode?.sedaData?.['Type'])
        .map((e) => e.key)
        .includes(actualPattern)
    );
  }

  resetControls() {
    this.arrayControl = [];
    this.enumerationControl.set(false);
    this.expressionControl.set(false);
    this.lengthControl.set(false);
    this.valueControl.set(false);
    this.enumsControlSelected = [];
    this.editedEnumControl = [];
    this.openControls.set(false);
    this.patchRegexControlForm({ regex: null, customRegex: null });
    this.enumerationsSedaControl = [];
  }

  private patchRegexControlForm(value: Partial<RegexControlForm>) {
    this.regexControlForm().value.update((formValue) => ({ ...formValue, ...value }));
  }

  setRegexControlMode(mode: RegexControlMode) {
    this.regexControlForm.mode().value.set(mode);
  }

  isSubmitControlsDisabled(): boolean {
    const { mode, customRegex, commentaire } = this.regexControlForm().value();
    return mode === 'input' && (!customRegex || !commentaire);
  }

  private setAvailableRegex(type: string) {
    this.availableRegex.set(this.getAvailableRegex(type));
  }

  private getAvailableRegex(type: string): Option[] {
    switch (type) {
      case DateFormatType.date:
        return this.formatagePredefini.filter((e) => e.label === 'AAAA-MM-JJ');
      case DateFormatType.dateTime:
        return this.formatagePredefini.filter((e) => e.label === 'AAAA-MM-JJTHH:MM:SS');
      case DateFormatType.dateType:
        return this.formatagePredefini;
      default:
        return this.formatagePredefini.filter((e) => e.label === 'AAAA-MM-JJ' || e.label === 'AAAA');
    }
  }

  isDataType(): boolean {
    const type: string = this.selectedSedaNode()?.type;
    return type === DateFormatType.date || type === DateFormatType.dateTime || type === DateFormatType.dateType;
  }

  private setControlsVues(elements: string[], fileNode: FileNode) {
    const sedaName = fileNode.name;
    if (elements.includes('Enumération') || elements.includes(this.translated(ADD_PUA_CONTROL_TRANSLATE_PATH + '.ENUMERATIONS_LABEL'))) {
      this.enumerationControl.set(true);

      this.enumerationsSedaControl = this.sedaService.findSedaChildByName(sedaName, this.selectedSedaNode()).enumeration;
      this.editedEnumControl = this.enumerationsSedaControl;
      this.enumsControlSelected = this.enumerationsSedaControl;
      const type: string = this.sedaService.findSedaChildByName(sedaName, this.selectedSedaNode()).type;
      this.setAvailableRegex(type);
    }
    if (
      elements.includes('Expression régulière') ||
      elements.includes(this.translated(ADD_PUA_CONTROL_TRANSLATE_PATH + '.EXPRESSION_REGULIERE_LABEL'))
    ) {
      this.expressionControl.set(true);
      this.patchRegexControlForm({ mode: 'select', customRegex: '', commentaire: fileNode.documentation ?? null });
      const type: string = this.sedaService.findSedaChildByName(sedaName, this.selectedSedaNode()).type;
      this.setAvailableRegex(type);
      this.patchRegexControlForm({ regex: this.formatagePredefini[0].key });
    }
    if (
      (this.isStandalone && elements.includes('Longueur Min/Max')) ||
      elements.includes(this.translated(ADD_PUA_CONTROL_TRANSLATE_PATH + '.LENGTH_MIN_MAX_LABEL'))
    ) {
      this.lengthControl.set(true);
    }
    if (
      (this.isStandalone && elements.includes('Valeur Min/Max')) ||
      elements.includes(this.translated(ADD_PUA_CONTROL_TRANSLATE_PATH + '.VALUE_MIN_MAX_LABEL'))
    ) {
      this.valueControl.set(true);
    }
  }

  isNotRegexCustomisable(): boolean {
    const type: string = this.selectedSedaNode()?.type;
    return type === DateFormatType.date || type === DateFormatType.dateTime;
  }

  onDeleteNode(nodeId: number) {
    const nodeToDelete = this.fileService.getFileNodeById(this.fileService.nodeChange.getValue(), nodeId);
    this.removeNode.emit(nodeToDelete);
  }

  onButtonClicked(elementId: number) {
    this.hoveredElementId = elementId;
    this.buttonClickedId = elementId;
  }

  isButtonClicked(elementId: number) {
    return this.buttonClickedId === elementId;
  }

  isRowHovered(elementId: number) {
    return this.hoveredElementId === elementId || this.buttonClickedId === elementId;
  }

  onMouseOver(row: MetadataHeaders) {
    this.buttonIsClicked = false;
    this.hoveredElementId = row.id;
  }

  onMouseLeave() {
    if (!this.buttonIsClicked) {
      this.hoveredElementId = 0;
    }
  }

  checkElementType(elementName?: string): boolean {
    if (this.selectedSedaNode()) {
      const nameToSearch = elementName ? elementName : this.sedaService.selectedSedaNode.getValue().name;
      const nodeElementType = this.sedaService.checkSedaElementType(nameToSearch, this.selectedSedaNode());
      return nodeElementType === SedaElementConstants.COMPLEX;
    }
    return undefined;
  }

  shouldLoadMetadataTable() {
    return this.fileMetadataService.shouldLoadMetadataTable.getValue();
  }

  /**
   * Returns a boolean if a given node has one or more attributes
   * regarding its seda specification
   * @param nodeName The node's name to be tested
   */
  hasAttributes(nodeName: string): boolean {
    const node = this.sedaService.findSedaChildByName(nodeName, this.selectedSedaNode());

    if (node && node.children.length > 0) {
      return node.children.find((c) => c.element === SedaElementConstants.ATTRIBUTE) !== undefined;
    }
    return false;
  }

  isDeletable(element: SedaData): boolean {
    const node = this.fileService.getFileNodeById(this.clickedNode(), element['id']);
    return !this.sedaService.isMandatory(element.name) || node.parent.children.filter((child) => child.name === element.name).length > 1;
  }

  getSedaDefinition(elementName: string) {
    const node = this.getSedaNode(elementName);
    if (node != null) {
      return node.definition;
    }
    return '';
  }

  getSedaNode(elementName: string): SedaData {
    if (this.selectedSedaNode()?.name === elementName) {
      return this.selectedSedaNode();
    } else {
      for (const node of this.selectedSedaNode()?.children ?? []) {
        if (node.name === elementName) {
          return node;
        }
      }
    }
    return null;
  }

  onResolveName(elementName: string) {
    if (this.sedaLanguage()) {
      return elementName;
    }
    const node = this.getSedaNode(elementName);
    if (node != null) {
      if (node.nameFr) {
        return node.nameFr;
      }
      return node.name;
    }
    return elementName;
  }

  resolveButtonLabel(node: FileNode): string {
    if (node) {
      return node.name === 'DescriptiveMetadata' ? null : this.boutonAjoutMetadonnee;
    }
    return undefined;
  }

  onChangeSelected(element: any, value: any) {
    if (value === undefined) {
      this.setOrigineNodeValue(element, value);
    } else {
      this.logger.log(this, value + ' Valeur On Change Selected');
      this.setNodeValue(element, value);
    }
  }

  private setOrigineNodeValue(metadata: any, newValue: any) {
    this.logger.log(this, metadata.cardinalite + 'new Value ' + newValue);
    if (this.clickedNode().name === metadata.nomDuChamp) {
      this.clickedNode().value = null;
    } else if (this.clickedNode().children.length > 0) {
      const childNode = this.fileService.getFileNodeById(this.clickedNode(), metadata.id);
      if (childNode) {
        childNode.value = null;
      }
    }
  }

  changeSedaLanguage() {
    // Language is driven by PastisPopupMetadataLanguageComponent through
    // PastisPopupMetadataLanguageService; sedaLanguage signal follows it automatically.
  }

  openChoicePopup() {
    this.languagePopup = !this.languagePopup;
  }

  isDuplicated(nomDuChamp: any) {
    return this.sedaService.isDuplicated(nomDuChamp, this.selectedSedaNode());
  }

  isElementEdit(node: MetadataHeaders): boolean {
    if (this.profileService.profileType === ProfileType.PUA) {
      return false;
    }
    return !!node.nomDuChampEdit;
  }

  isEmptyEnumeration(enumerations: string[]): boolean {
    return enumerations ? enumerations.length === 0 : false;
  }

  private setPatternRegex() {
    if (!this.clickedControl().puaData) {
      this.clickedControl().puaData = {} as PuaData;
    }

    const { mode, regex, customRegex, commentaire } = this.regexControlForm().value();
    this.clickedControl().puaData.pattern = mode === 'select' ? regex : customRegex;
    if (mode === 'input') {
      this.clickedControl().documentation = commentaire;
      const item = this.matDataSource().data.find((d) => d.id === this.clickedControl().id);
      if (item) item.commentaire = commentaire; // Force la mise à jour du commentaire dans le matTable
    }
  }

  onDeleteControls() {
    if (this.clickedControl()) {
      this.clickedControl().puaData.enum = null;
      this.clickedControl().sedaData.enumeration = [];
    }
    if (this.expressionControl()) {
      this.clickedControl().puaData.pattern = null;
    }
    this.resetControls();
  }

  onSubmitControls() {
    if (this.enumerationControl()) {
      if (this.clickedControl().puaData) {
        this.clickedControl().puaData.enum = this.enumsControlSelected;
      } else {
        this.clickedControl().puaData = {
          enum: this.enumsControlSelected,
        };
      }
    }
    if (this.expressionControl()) {
      this.setPatternRegex();
    }
    this.resetControls();
  }

  onRemoveEnumsControl(element: string) {
    let indexOfElement = this.enumsControlSelected.indexOf(element);
    if (indexOfElement >= 0) {
      this.enumsControlSelected.splice(indexOfElement, 1);
      this.editedEnumControl = [];
      this.enumsControlSelected.forEach((e) => {
        this.editedEnumControl.push(e);
      });
    }

    if (this.editedEnumControl.includes(element)) {
      indexOfElement = this.editedEnumControl.indexOf(element);
      this.editedEnumControl.splice(indexOfElement, 1);
    }
    if (this.enumsControlSelected.length === 0) {
      this.editedEnumControl = null;
    }
  }

  addEnumsControl(element: string) {
    this.enumsControlSelected.push(element);
  }

  closeControlsVue() {
    this.openControls.set(false);
    this.resetControls();
  }

  changeStatusAdditionalProperties($event: boolean) {
    FileTreeComponent.archiveUnits.additionalProperties = $event;
    this.rootAdditionalProperties = FileTreeComponent.archiveUnits.additionalProperties;
  }

  isElementNameNotContentManagement(nomDuChamp: string) {
    return !(nomDuChamp === 'Content');
  }

  toggleAutorisation(element: any) {
    this.additionalPropertiesMetadonnee = !this.getNodeAdditionalProperties(element);
    this.setNodeAdditionalPropertiesChange(this.additionalPropertiesMetadonnee, element);
  }

  private setNodeAdditionalPropertiesChange(additionalProperties: boolean, element: MetadataHeaders) {
    this.clickedNode().children = this.clickedNode().children.map((node) => {
      const hasSameId = node.id === element.id;
      const hasSameName = node.name === element.nomDuChamp;

      if (hasSameId && hasSameName) {
        return {
          ...node,
          puaData: {
            additionalProperties,
          },
          additionalProperties,
        };
      }

      return node;
    });
  }

  getNodeAdditionalProperties(element: MetadataHeaders): boolean {
    for (const node of this.clickedNode().children) {
      if (node.name === element.nomDuChamp && node.id === element.id && node.puaData) {
        return node.puaData.additionalProperties;
      }
    }
    return false;
  }

  private updateBreadcrumbTop(): void {
    this.profileModeLabel =
      this.profileService.profileType === ProfileType.PUA
        ? 'PROFILE.EDIT_PROFILE.FILE_TREE_METADATA.PUA'
        : 'PROFILE.EDIT_PROFILE.FILE_TREE_METADATA.PA';
    this.breadcrumbDataTop = [
      {
        label: 'PROFILE.EDIT_PROFILE.BREADCRUMB.PORTAIL',
        url: this.startupService.getPortalUrl(),
        external: true,
      },
      { label: 'PROFILE.EDIT_PROFILE.BREADCRUMB.CREER_ET_GERER_PROFIL', url: '/' },
      { label: this.profileModeLabel },
    ];
  }
}
