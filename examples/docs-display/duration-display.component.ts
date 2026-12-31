import {Component} from '@angular/core';
import {BaftDurationDisplayComponent} from '../../angular';

// Load styles/tokens.css and styles/metric-duration.css globally.
@Component({selector: 'app-docs-duration-display-fa', standalone: true, imports: [BaftDurationDisplayComponent],
  template: `<div lang="fa" dir="rtl" data-example="duration-display">
    <baft-duration-display [seconds]="3725" locale="fa"/>
  </div>`})
export class DurationDisplayDemo {}
