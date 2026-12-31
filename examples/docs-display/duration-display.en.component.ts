import {Component} from '@angular/core';
import {BaftDurationDisplayComponent} from '../../angular';

// Load styles/tokens.css and styles/metric-duration.css globally.
@Component({selector: 'app-docs-duration-display-en', standalone: true, imports: [BaftDurationDisplayComponent],
  template: `<div lang="en" dir="ltr" data-example="duration-display">
    <baft-duration-display [seconds]="3725" locale="en"/>
  </div>`})
export class DurationDisplayDemo {}
