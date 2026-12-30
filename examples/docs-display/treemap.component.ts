import {Component} from '@angular/core';
import {BaftTreemapComponent, type BaftTreemapNode} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-treemap-demo', standalone: true, imports: [BaftTreemapComponent],
  template: `<baft-treemap label="فضای ذخیره‌سازی تیم‌ها" locale="fa" dir="rtl" [nodes]="nodes" />`})
export class TreemapExampleComponent {
  readonly nodes: readonly BaftTreemapNode[] = [
  {
    "id": "product",
    "label": "محصول",
    "children": [
      {
        "id": "design",
        "label": "طراحی",
        "value": 35
      },
      {
        "id": "code",
        "label": "کد",
        "value": 45
      }
    ]
  },
  {
    "id": "ops",
    "label": "عملیات",
    "value": 40
  }
];
}
