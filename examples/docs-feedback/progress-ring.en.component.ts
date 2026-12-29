import {Component, signal} from '@angular/core';
import {BaftProgressRingComponent} from '../../angular';

// Load styles/tokens.css, styles/react.css and styles/controls-extra.css globally.
@Component({selector: 'app-docs-progress-ring-demo', standalone: true, imports: [BaftProgressRingComponent],
  template: `<div lang="en" dir="ltr" data-example="progress-ring">
    <baft-progress-ring label="Sync progress" locale="en" [value]="value()" [max]="100"/>
    <button type="button" class="bf-button" (click)="value.set(value() >= 100 ? 0 : value() + 5)">Advance</button>
  </div>`})
export class ProgressRingDemo { readonly value = signal(65); }
