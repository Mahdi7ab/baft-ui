import {Component, signal} from '@angular/core';
import {BaftRangeSliderComponent, type BaftRangeSliderValue} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-range-slider-demo', standalone: true, imports: [BaftRangeSliderComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `
    <baft-range-slider label="Price range" locale="en" [value]="range()" (valueChange)="range.set($event)" [step]="5" />
    <p role="status">{{range().from}} – {{range().to}}</p>`})
export class RangeSliderDemoComponent {
  readonly range = signal<BaftRangeSliderValue>({from: 20, to: 70});
}
