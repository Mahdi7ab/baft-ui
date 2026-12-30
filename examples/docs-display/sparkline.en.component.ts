import {Component} from '@angular/core';
import {BaftSparklineComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-sparkline-demo', standalone: true, imports: [BaftSparklineComponent], template: `
  <div lang="en" dir="ltr" data-example="sparkline">
    <baft-sparkline label="Daily visits" locale="en" [values]="values"/>
  </div>`})
export class SparklineDemo {
  readonly values = [12, 16, null, 14, 21, 19, 26];
}
