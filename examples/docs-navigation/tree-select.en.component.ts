import {Component, signal} from '@angular/core';
import {BaftTreeSelectComponent, type BaftTreeNode} from '../../angular';
// Load styles/tokens.css and styles/tree-select.css globally.
@Component({selector: 'app-tree-select-example', standalone: true, imports: [BaftTreeSelectComponent],
  template: `<baft-tree-select label="Destination" locale="en" dir="ltr" [nodes]="nodes" [selectedId]="selected()" (selectChange)="selected.set($event)"/>`})
export class TreeSelectExampleComponent {
  readonly selected = signal('tehran');
  readonly nodes: readonly BaftTreeNode[] = [{id: 'warehouse', label: 'Warehouses', children: [
    {id: 'tehran', label: 'Tehran'}, {id: 'rasht', label: 'Rasht'}, {id: 'closed', label: 'Closed warehouse', disabled: true},
  ]}];
}
