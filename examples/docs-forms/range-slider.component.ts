import {Component, signal} from '@angular/core';
import {BaftRangeSliderComponent, type BaftRangeSliderValue} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-range-slider-demo', standalone: true, imports: [BaftRangeSliderComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `
    <baft-range-slider label="بازهٔ قیمت" [value]="range()" (valueChange)="range.set($event)" [step]="5" />
    <p role="status">{{range().from}} – {{range().to}}</p>`})
export class RangeSliderDemoComponent {
  readonly range = signal<BaftRangeSliderValue>({from: 20, to: 70});
}
