import {Component} from '@angular/core';
import {BaftSankeyChartComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-sankey-chart-example', standalone: true, imports: [BaftSankeyChartComponent],
  template: `<baft-sankey-chart label="جریان سفارش‌ها" locale="fa" dir="rtl" [sources]="sources" [targets]="targets" [links]="links" />`})
export class SankeyChartExampleComponent {
  readonly sources = [
    {
      "id": "web",
      "label": "وب"
    },
    {
      "id": "store",
      "label": "فروشگاه"
    }
  ];
  readonly targets = [
    {
      "id": "ship",
      "label": "ارسال"
    },
    {
      "id": "pickup",
      "label": "دریافت حضوری"
    }
  ];
  readonly links = [
    {
      "source": "web",
      "target": "ship",
      "value": 45
    },
    {
      "source": "web",
      "target": "pickup",
      "value": 15
    },
    {
      "source": "store",
      "target": "ship",
      "value": 10
    },
    {
      "source": "store",
      "target": "pickup",
      "value": 30
    }
  ];
}
