import {Component, signal} from '@angular/core';
import {BaftOrgChartComponent, type BaftOrgNode} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-org-chart-demo', standalone: true, imports: [BaftOrgChartComponent],
  template: `<baft-org-chart label="Team structure" locale="en" dir="ltr" [nodes]="nodes" [selectable]="true" [selectedId]="selected()" (nodeSelect)="selected.set($event)" />`})
export class OrgChartExampleComponent {
  readonly nodes: readonly BaftOrgNode[] = [
  {
    "id": "lead",
    "name": "Team lead",
    "children": [
      {
        "id": "design",
        "name": "Design"
      },
      {
        "id": "engineering",
        "name": "Engineering"
      }
    ]
  }
];
  readonly selected = signal('design');
}
