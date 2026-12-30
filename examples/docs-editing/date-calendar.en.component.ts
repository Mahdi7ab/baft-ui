import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateCalendarComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-date-calendar-demo', standalone: true, imports: [BaftDateCalendarComponent, ReactiveFormsModule],
  host: {lang: 'en', dir: 'ltr'}, template: `
    <baft-date-calendar label="Delivery date" locale="en" calendar="gregorian" min="2025-03-01" max="2025-04-30" [formControl]="date" clearable />
    <p role="status">Model value <bdi dir="ltr">{{date.value ?? 'null'}}</bdi></p>`})
export class DateCalendarDemoComponent {
  readonly date = new FormControl<string | null>('2025-03-21');
}
