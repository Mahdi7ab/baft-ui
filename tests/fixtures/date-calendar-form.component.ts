import {Component, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateCalendarComponent} from '../../angular/calendar/date-calendar';

@Component({selector: 'test-date-calendar-form', standalone: true, imports: [ReactiveFormsModule, BaftDateCalendarComponent],
  template: `<div dir="ltr"><baft-date-calendar label="Delivery" locale="en" calendar="gregorian" clearable
    [min]="min()" [max]="max()" [formControl]="date" (valueChange)="events.push($event)" />
    <button type="button" id="outside">Outside</button></div>`})
export class DateCalendarFormHost {
  readonly date = new FormControl<string | null>('2025-03-21');
  readonly min = signal('2025-03-01');
  readonly max = signal('2025-04-30');
  readonly events: (string | null)[] = [];
}
