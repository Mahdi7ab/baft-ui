import {Component} from '@angular/core';
import {BaftMetricChangeComponent} from '../../angular';

// Load styles/tokens.css and styles/metric-duration.css globally.
@Component({selector: 'app-docs-metric-change-en', standalone: true, imports: [BaftMetricChangeComponent],
  template: `<div lang="en" dir="ltr" data-example="metric-change">
    <baft-metric-change [value]="112" [previous]="100" locale="en" caption="Compared with last month"/>
  </div>`})
export class MetricChangeDemo {}
