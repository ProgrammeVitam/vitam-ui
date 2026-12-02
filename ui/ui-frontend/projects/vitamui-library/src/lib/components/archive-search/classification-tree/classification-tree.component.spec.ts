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
import { NestedTreeControl } from '@angular/cdk/tree';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatTreeNestedDataSource } from '@angular/material/tree';
import { FilingHoldingSchemeNode } from '../../../../app/modules/models/nodes/node.interface';
import { ClassificationTreeComponent } from './classification-tree.component';

describe('ClassificationTreeComponent', () => {
  let component: ClassificationTreeComponent;
  let fixture: ComponentFixture<ClassificationTreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [ClassificationTreeComponent] });
    fixture = TestBed.createComponent(ClassificationTreeComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('loadingHolding', false);
    fixture.componentRef.setInput('nestedDataSourceFull', new MatTreeNestedDataSource<FilingHoldingSchemeNode>());
    fixture.componentRef.setInput('nestedTreeControlFull', new NestedTreeControl<FilingHoldingSchemeNode>((node) => node.children));
    fixture.componentRef.setInput('hasMatchesInSearch', true);
    fixture.componentRef.setInput('showEveryNodes', false);
  });

  it('should display the link to switch the view by default', () => {
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.tree-show-link')).not.toBeNull();
  });

  it('should not display the link to switch the view when it cannot be switched', () => {
    fixture.componentRef.setInput('canSwitchView', false);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.tree-show-link')).toBeNull();
  });

  it('should emit the id of the archive unit to show', () => {
    const showNodeDetail = vi.fn();
    component.showNodeDetail.subscribe(showNodeDetail);

    component.onShowNodeDetails('unitId');

    expect(showNodeDetail).toHaveBeenCalledWith('unitId');
  });
  it('should emit the node to add to the search criteria', () => {
    const addToSearchCriteria = vi.fn();
    component.addToSearchCriteria.subscribe(addToSearchCriteria);
    const node = { id: 'nodeId' } as FilingHoldingSchemeNode;

    component.addToSearchCriteriaList(node);

    expect(addToSearchCriteria).toHaveBeenCalledWith(node);
  });

  it('should emit the view switch and the panel closing', () => {
    const switchView = vi.fn();
    const closePanel = vi.fn();
    component.switchView.subscribe(switchView);
    component.closePanel.subscribe(closePanel);

    component.onViewSwitched();
    component.onClosePanel();

    expect(switchView).toHaveBeenCalledOnce();
    expect(closePanel).toHaveBeenCalledOnce();
  });

  it('should tell whether a node has children', () => {
    const parent = { id: 'parent', children: [{ id: 'child' }] } as FilingHoldingSchemeNode;
    const leaf = { id: 'leaf', children: [] } as FilingHoldingSchemeNode;

    expect(component.nodeHasChidren(0, parent)).toBe(true);
    expect(component.nodeHasNoChidren(0, parent)).toBe(false);
    expect(component.nodeHasChidren(0, leaf)).toBe(false);
    expect(component.nodeHasNoChidren(0, leaf)).toBe(true);
  });

  it('should show the nodes with matches or every node', () => {
    const node = { id: 'node', count: 0 } as FilingHoldingSchemeNode;

    expect(component.nodeHasMatchsOrShowAll(node)).toBeFalsy();

    fixture.componentRef.setInput('showEveryNodes', true);
    expect(component.nodeHasMatchsOrShowAll(node)).toBe(true);
  });

  it('should return the icon of a node', () => {
    expect(component.getNodeUnitIcon({ id: 'node', type: 'RecordGrp', unitType: 'INGEST' } as FilingHoldingSchemeNode)).toBeTruthy();
  });

  it('should display the nodes of the tree', () => {
    const dataSource = new MatTreeNestedDataSource<FilingHoldingSchemeNode>();
    dataSource.data = [
      { id: 'parent', title: 'Parent', count: 2, children: [{ id: 'child', title: 'Child', count: 1, children: [] }] },
    ] as FilingHoldingSchemeNode[];
    fixture.componentRef.setInput('nestedDataSourceFull', dataSource);
    fixture.componentRef.setInput('showEveryNodes', true);

    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('vitamui-tree-node').length).toBeGreaterThan(0);
  });
});
