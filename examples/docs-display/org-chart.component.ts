import {Component, signal} from '@angular/core';
import {BaftOrgChartComponent, type BaftOrgNode} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-org-chart-demo', standalone: true, imports: [BaftOrgChartComponent],
  template: `<baft-org-chart label="ساختار تیم" locale="fa" dir="rtl" [nodes]="nodes" [selectable]="true" [selectedId]="selected()" (nodeSelect)="selected.set($event)" />`})
export class OrgChartExampleComponent {
  readonly nodes: readonly BaftOrgNode[] = [
  {
    "id": "lead",
    "name": "سرپرست تیم",
    "children": [
      {
        "id": "design",
        "name": "طراحی"
      },
      {
        "id": "engineering",
        "name": "مهندسی"
      }
    ]
  }
];
  readonly selected = signal('design');
}
