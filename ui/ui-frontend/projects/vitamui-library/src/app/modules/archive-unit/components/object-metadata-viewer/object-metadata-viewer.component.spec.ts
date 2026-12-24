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
import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService } from '@ngx-translate/core';
import { of, Subject, throwError } from 'rxjs';
import { AccordionComponent } from '../../../components/accordion/accordion.component';
import { LoggerModule } from '../../../logger/logger.module';
import { Schema } from '../../../models/schema/schema.interface';
import { MetadataDto } from '../../../models/units/object-group.interface';
import { ObjectEditorModule } from '../../../object-editor/object-editor.module';
import { SchemaService } from '../../../schema/schema.service';
import { ObjectMetadataViewerComponent } from './object-metadata-viewer.component';

/** Displays the viewers of two objects in the same template, as an objects tab does, the second one once it is opened. */
@Component({
  template: `
    <vitamui-common-object-metadata-viewer id="text" [metadata]="textMetadata"></vitamui-common-object-metadata-viewer>
    @if (audioOpened()) {
      <vitamui-common-object-metadata-viewer id="audio" [metadata]="audioMetadata"></vitamui-common-object-metadata-viewer>
    }
  `,
  imports: [ObjectMetadataViewerComponent],
})
class TwoViewersHostComponent {
  readonly textMetadata = { Text: { Author: ['Jean Dupont'] } } as unknown as MetadataDto;
  readonly audioMetadata = { Audio: { Codec: ['MP3'] } } as unknown as MetadataDto;
  readonly audioOpened = signal(false);
}

describe('ObjectMetadataViewerComponent', () => {
  const schemaService = { getSchema: vi.fn() };

  beforeEach(async () => {
    schemaService.getSchema.mockReturnValue(of([]));

    await TestBed.configureTestingModule({
      imports: [ObjectMetadataViewerComponent, ObjectEditorModule, LoggerModule.forRoot()],
      providers: [provideTranslateService(), { provide: SchemaService, useValue: schemaService }],
    }).compileComponents();
  });

  function schemaOf(shortNameByApiPath: Record<string, string>): Schema {
    return Object.entries(shortNameByApiPath).map(([ApiPath, ShortName]) => ({ ApiPath, ShortName })) as unknown as Schema;
  }

  function display(metadata: object): ComponentFixture<ObjectMetadataViewerComponent> {
    const fixture = TestBed.createComponent(ObjectMetadataViewerComponent);
    fixture.componentRef.setInput('metadata', metadata as MetadataDto);
    fixture.detectChanges();

    return fixture;
  }

  function sections(fixture: ComponentFixture<unknown>): AccordionComponent[] {
    return fixture.debugElement.queryAll(By.directive(AccordionComponent)).map((section) => section.componentInstance);
  }

  function sectionTitles(fixture: ComponentFixture<ObjectMetadataViewerComponent>): string[] {
    return fixture.debugElement
      .queryAll(By.directive(AccordionComponent))
      .map((section) => section.nativeElement.querySelector('.title').textContent.trim());
  }

  /** Opens every section, level by level: the sections nested in a section are only displayed once it is opened. */
  function openSections(fixture: ComponentFixture<unknown>) {
    for (let closed = sections(fixture).filter((section) => !section.opened()); closed.length; ) {
      closed.forEach((section) => section.opened.set(true));
      fixture.detectChanges();
      closed = sections(fixture).filter((section) => !section.opened());
    }
  }

  it('should title a section by type for each typed block, in the order of the types', () => {
    const fixture = display({ Audio: { Codec: ['MP3'] }, Text: { Author: ['Jean Dupont'] } });

    expect(sectionTitles(fixture)).toEqual([
      'ARCHIVE_SEARCH.ARCHIVE_UNIT_PREVIEW.FIELDS.METADATA_TEXT',
      'ARCHIVE_SEARCH.ARCHIVE_UNIT_PREVIEW.FIELDS.METADATA_AUDIO',
    ]);
  });

  it('should display the simple fields of a block and its nested tags in sections named after them', async () => {
    const fixture = display({ Text: { Author: ['Jean Dupont'], Extraction: [{ Tool: ['Tika'] }] } });

    openSections(fixture);
    await fixture.whenStable();
    openSections(fixture);

    expect(sectionTitles(fixture)).toEqual(['ARCHIVE_SEARCH.ARCHIVE_UNIT_PREVIEW.FIELDS.METADATA_TEXT', 'Extraction[0]']);
    const text = fixture.nativeElement.textContent;
    expect(text).toContain('Author');
    expect(text).toContain('Jean Dupont');
    expect(text).toContain('Tool');
    expect(text).toContain('Tika');
  });

  it('should display every value of a repeated tag', () => {
    const fixture = display({ Text: { Keyword: ['archive', 'mairie'] } });

    openSections(fixture);

    const values = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('li')).map((value) => value.textContent.trim());
    expect(fixture.nativeElement.textContent).toContain('Keyword');
    expect(values).toEqual(['archive', 'mairie']);
  });

  it('should display the dates as they come', () => {
    const fixture = display({ Text: { Created: ['2024-01-12T10:30:00'] } });

    openSections(fixture);

    expect(fixture.nativeElement.textContent).toContain('2024-01-12T10:30:00');
  });

  it('should not display an empty block', () => {
    const fixture = display({ Text: { Author: ['Jean Dupont'] }, Video: null });

    expect(sectionTitles(fixture)).toEqual(['ARCHIVE_SEARCH.ARCHIVE_UNIT_PREVIEW.FIELDS.METADATA_TEXT']);
  });

  it('should display the tags declared outside of a typed block', () => {
    const fixture = display({ Text: { Author: ['Jean Dupont'] }, Other: ['value'] });

    expect(fixture.nativeElement.textContent).toContain('Other');
    expect(fixture.nativeElement.textContent).toContain('value');
  });

  it('should keep displaying its own metadata when the viewer of another object is displayed', () => {
    const fixture = TestBed.createComponent(TwoViewersHostComponent);
    fixture.detectChanges();
    fixture.componentInstance.audioOpened.set(true);
    fixture.detectChanges();

    openSections(fixture);

    const textViewer: HTMLElement = fixture.nativeElement.querySelector('#text');
    const audioViewer: HTMLElement = fixture.nativeElement.querySelector('#audio');
    expect(textViewer.textContent).toContain('Jean Dupont');
    expect(textViewer.textContent).not.toContain('MP3');
    expect(audioViewer.textContent).toContain('MP3');
  });

  it('should label the fields declared in the object group schema with their short name', async () => {
    schemaService.getSchema.mockReturnValue(
      of(
        schemaOf({
          '#qualifiers.versions.Metadata.Text': 'Text',
          '#qualifiers.versions.Metadata.Text.Author': 'Auteur',
          '#qualifiers.versions.Metadata.Text.Keyword': 'Mots-clés',
          '#qualifiers.versions.Metadata.Text.Extraction': "Outil d'extraction",
          '#qualifiers.versions.Metadata.Text.Extraction.Tool': "Nom de l'outil",
          '#qualifiers.versions.Metadata.Text.NumeroFacture': 'Numéro de facture',
          '#qualifiers.versions.FileInfo.Filename': 'Nom du fichier',
        }),
      ),
    );
    const fixture = display({ Text: { Author: ['Jean Dupont'], Keyword: ['archive', 'mairie'], Extraction: [{ Tool: ['Tika'] }] } });

    openSections(fixture);
    await fixture.whenStable();
    openSections(fixture);

    expect(sectionTitles(fixture)).toEqual(['ARCHIVE_SEARCH.ARCHIVE_UNIT_PREVIEW.FIELDS.METADATA_TEXT', "Outil d'extraction"]);
    const text = fixture.nativeElement.textContent;
    expect(text).toContain('Auteur');
    expect(text).toContain('Mots-clés');
    expect(text).toContain("Nom de l'outil");
    expect(text).not.toContain('Author');
    expect(text).not.toContain('Tool');
    expect(text).not.toContain('Numéro de facture');
  });

  it('should keep the tag name of a field that the object group schema does not declare', () => {
    schemaService.getSchema.mockReturnValue(of(schemaOf({ '#qualifiers.versions.Metadata.Text.Author': 'Auteur' })));
    const fixture = display({ Text: { Author: ['Jean Dupont'], Pages: ['douze'] } });

    openSections(fixture);

    expect(fixture.nativeElement.textContent).toContain('Auteur');
    expect(fixture.nativeElement.textContent).toContain('Pages');
  });

  it('should keep the tag names when the object group schema cannot be loaded', () => {
    schemaService.getSchema.mockReturnValue(throwError(() => new Error('schema error')));
    const fixture = display({ Text: { Author: ['Jean Dupont'] } });

    openSections(fixture);

    expect(fixture.nativeElement.textContent).toContain('Author');
    expect(fixture.nativeElement.textContent).toContain('Jean Dupont');
  });

  it('should display the metadata once the object group schema is loaded', () => {
    const schema = new Subject<Schema>();
    schemaService.getSchema.mockReturnValue(schema);
    const fixture = display({ Text: { Author: ['Jean Dupont'] } });

    expect(sectionTitles(fixture)).toEqual([]);

    schema.next(schemaOf({ '#qualifiers.versions.Metadata.Text.Author': 'Auteur' }));
    fixture.detectChanges();
    openSections(fixture);

    expect(sectionTitles(fixture)).toEqual(['ARCHIVE_SEARCH.ARCHIVE_UNIT_PREVIEW.FIELDS.METADATA_TEXT']);
    expect(fixture.nativeElement.textContent).toContain('Auteur');
  });
});
