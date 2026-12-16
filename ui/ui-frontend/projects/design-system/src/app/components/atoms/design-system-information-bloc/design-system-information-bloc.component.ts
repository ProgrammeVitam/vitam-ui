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
import { Component } from '@angular/core';
import { InformationBlocComponent } from 'vitamui-library';

type InformationBlocColor = ReturnType<InformationBlocComponent['color']>;
type InformationBlocIcon = ReturnType<InformationBlocComponent['icon']>;
type InformationBlocDecoration = ReturnType<InformationBlocComponent['decoration']>;

interface InformationBlocVariant {
  decoration: InformationBlocDecoration;
  label: string;
  // One icon per color, in the order of COLORS
  icons: InformationBlocIcon[];
  // Number of first colors whose message ends with a link
  withLink?: number;
  messages?: Partial<Record<InformationBlocColor, string>>;
}

const COLORS: InformationBlocColor[] = ['danger', 'warning', 'success', 'primary', 'secondary', 'neutral'];
const DEFAULT_MESSAGE = 'Message d’alerte sur des erreurs sans les détailler.';
const REQUIRED_ERROR = 'Message d’erreur obligatoire';

// Cases listed in the Figma DS ("InformationBloc" component): one column per variant
@Component({
  imports: [InformationBlocComponent],
  templateUrl: './design-system-information-bloc.component.html',
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 440px));
      gap: 40px;
      align-items: start;
    }
  `,
})
export class DesignSystemInformationBlocComponent {
  protected readonly colors = COLORS;
  protected readonly defaultMessage = DEFAULT_MESSAGE;
  protected readonly variants: InformationBlocVariant[] = [
    {
      decoration: 'bordered',
      label: 'Strong (bordered)',
      icons: ['exclamation-point', 'anomalie', 'exclamation-point', 'exclamation-point', 'exclamation-point', 'exclamation-point'],
      withLink: 3,
    },
    {
      decoration: 'default',
      label: 'Medium (default)',
      icons: ['exclamation-point', 'anomalie', 'info', 'info', 'info', 'info'],
      withLink: 3,
    },
    {
      decoration: 'light',
      label: 'Light',
      icons: ['exclamation-point', 'anomalie', 'info', 'info', 'info', 'info'],
      messages: { danger: 'Message d’erreur sous input par exemple' },
    },
    {
      decoration: 'small',
      label: 'Small',
      icons: ['anomalie', 'anomalie', 'info', 'info', 'info', 'info'],
      messages: Object.fromEntries(COLORS.map((color) => [color, REQUIRED_ERROR])),
    },
  ];
}
