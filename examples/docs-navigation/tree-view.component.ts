import {Component, signal} from '@angular/core';
import {BaftTreeViewComponent, type BaftTreeNode} from '../../angular';

// Load styles/tokens.css and styles/tree-view.css globally.
@Component({selector: 'app-docs-tree-view-demo', standalone: true, imports: [BaftTreeViewComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="tree-view">
      <baft-tree-view label="پروژه‌ها" [nodes]="nodes" [selectedId]="selected()" [expandedIds]="expanded()"
        (selectedChange)="selected.set($event)" (expandedChange)="expanded.set($event)"/>
      <p role="status">انتخاب: {{nodeLabels[selected()]}}</p>
    </div>`,
})
export class TreeViewDemo {
  readonly nodeLabels: Record<string, string> = {projects: "پروژه‌ها", orders: "سفارش‌ها", reports: "گزارش‌ها", settings: "تنظیمات"};
  readonly nodes: readonly BaftTreeNode[] = [
  {
    "id": "projects",
    "label": "پروژه‌ها",
    "children": [
      {
        "id": "orders",
        "label": "سفارش‌ها"
      },
      {
        "id": "reports",
        "label": "گزارش‌ها"
      }
    ]
  },
  {
    "id": "settings",
    "label": "تنظیمات"
  }
];
  readonly expanded = signal(['projects']);
  readonly selected = signal('orders');
}
