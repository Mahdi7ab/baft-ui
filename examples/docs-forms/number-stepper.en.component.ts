import {Component, signal} from '@angular/core';
import {BaftNumberStepperComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-number-stepper-demo', standalone: true, imports: [BaftNumberStepperComponent], template: `
  <div lang="en" dir="ltr" data-example="number-stepper">
    <baft-number-stepper label="Item quantity" locale="en" [value]="value()" (valueChange)="value.set($event)" [min]="0" [max]="10"/>
  </div>`})
export class NumberStepperDemo {
  readonly value = signal(3);
}
