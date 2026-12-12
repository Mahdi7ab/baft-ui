import '@angular/compiler';
import {Component, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {createApplication} from '@angular/platform-browser';
import {BaftDateRangePicker, type BaftDateRange} from '../angular/calendar';

@Component({
  selector: 'range-host',
  imports: [BaftDateRangePicker, ReactiveFormsModule],
  template: `
    <baft-date-range-picker firstControlId="legacy" [formControl]="legacy" />
    <baft-date-range-picker firstControlId="start" locale="en" calendar="gregorian" presentation="auto"
      [showCalendar]="enhanced()" clearable [min]="min()" max="2025-04-02" [formControl]="range" />
    <button type="button">After range</button>
  `,
})
export class RangeHost {
  readonly legacy = new FormControl<BaftDateRange | null>(null);
  readonly range = new FormControl<BaftDateRange | null>(null, Validators.required);
  readonly enhanced = signal(true);
  readonly min = signal('2025-03-30');
  readonly changes: (BaftDateRange | null)[] = [];

  constructor() {
    this.range.valueChanges.subscribe(value => this.changes.push(value));
  }
}

createApplication().then(app => {
  const {instance} = app.bootstrap(RangeHost);
  Object.assign(window, {rangeHost: instance});
});
