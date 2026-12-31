import {Component} from '@angular/core';
import {BaftMetricChangeComponent} from '../../angular';

// Load styles/tokens.css and styles/metric-duration.css globally.
@Component({selector: 'app-docs-metric-change-fa', standalone: true, imports: [BaftMetricChangeComponent],
  template: `<div lang="fa" dir="rtl" data-example="metric-change">
    <baft-metric-change [value]="112" [previous]="100" locale="fa" caption="نسبت به ماه قبل"/>
  </div>`})
export class MetricChangeDemo {}
