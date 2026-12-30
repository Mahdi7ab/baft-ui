import {Component} from '@angular/core';
import {BaftSparklineComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-sparkline-demo', standalone: true, imports: [BaftSparklineComponent], template: `
  <div lang="fa" dir="rtl" data-example="sparkline">
    <baft-sparkline label="بازدید روزانه" locale="fa" [values]="values"/>
  </div>`})
export class SparklineDemo {
  readonly values = [12, 16, null, 14, 21, 19, 26];
}
