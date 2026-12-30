import {Component, signal} from '@angular/core';
import {BaftTreeViewComponent, type BaftTreeNode} from '../../angular';

// Load styles/tokens.css and styles/tree-view.css globally.
@Component({selector: 'app-docs-tree-view-demo', standalone: true, imports: [BaftTreeViewComponent],
  template: `
    <div lang="en" dir="ltr" data-example="tree-view">
      <baft-tree-view label="Projects" [nodes]="nodes" [selectedId]="selected()" [expandedIds]="expanded()"
        (selectedChange)="selected.set($event)" (expandedChange)="expanded.set($event)"/>
      <p role="status">Selected: {{nodeLabels[selected()]}}</p>
    </div>`,
})
export class TreeViewDemo {
  readonly nodeLabels: Record<string, string> = {projects: "Projects", orders: "Orders", reports: "Reports", settings: "Settings"};
  readonly nodes: readonly BaftTreeNode[] = [
  {
    "id": "projects",
    "label": "Projects",
    "children": [
      {
        "id": "orders",
        "label": "Orders"
      },
      {
        "id": "reports",
        "label": "Reports"
      }
    ]
  },
  {
    "id": "settings",
    "label": "Settings"
  }
];
  readonly expanded = signal(['projects']);
  readonly selected = signal('orders');
}
