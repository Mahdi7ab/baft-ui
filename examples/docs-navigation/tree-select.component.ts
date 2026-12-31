import {Component, signal} from '@angular/core';
import {BaftTreeSelectComponent, type BaftTreeNode} from '../../angular';
// Load styles/tokens.css and styles/tree-select.css globally.
@Component({selector: 'app-tree-select-example', standalone: true, imports: [BaftTreeSelectComponent],
  template: `<baft-tree-select label="مقصد" locale="fa" dir="rtl" [nodes]="nodes" [selectedId]="selected()" (selectChange)="selected.set($event)"/>`})
export class TreeSelectExampleComponent {
  readonly selected = signal('tehran');
  readonly nodes: readonly BaftTreeNode[] = [{id: 'warehouse', label: 'انبارها', children: [
    {id: 'tehran', label: 'تهران'}, {id: 'rasht', label: 'رشت'}, {id: 'closed', label: 'انبار بسته', disabled: true},
  ]}];
}
