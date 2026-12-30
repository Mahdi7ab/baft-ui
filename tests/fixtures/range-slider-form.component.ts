import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftRangeSliderComponent, type BaftRangeSliderValue} from '../../angular/range-slider';

@Component({selector: 'range-form-host', standalone: true, imports: [ReactiveFormsModule, BaftRangeSliderComponent],
  template: `<baft-range-slider label="Price" locale="en" [formControl]="range" [step]="5" (valueChange)="events.push($event)"/>
    <button id="outside">Outside</button>`})
export class RangeSliderFormHost {
  readonly range = new FormControl<BaftRangeSliderValue | null>({from: 20, to: 70});
  readonly events: BaftRangeSliderValue[] = [];
}
