import {Component} from '@angular/core';
import {BaftTreemapComponent, type BaftTreemapNode} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-treemap-demo', standalone: true, imports: [BaftTreemapComponent],
  template: `<baft-treemap label="Storage by team" locale="en" dir="ltr" [nodes]="nodes" />`})
export class TreemapExampleComponent {
  readonly nodes: readonly BaftTreemapNode[] = [
  {
    "id": "product",
    "label": "Product",
    "children": [
      {
        "id": "design",
        "label": "Design",
        "value": 35
      },
      {
        "id": "code",
        "label": "Code",
        "value": 45
      }
    ]
  },
  {
    "id": "ops",
    "label": "Operations",
    "value": 40
  }
];
}
