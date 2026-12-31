import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTimeZonePickerComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-time-zone-picker-example', standalone: true, imports: [BaftTimeZonePickerComponent, ReactiveFormsModule],
  template: `<div lang="fa" dir="rtl">
    <baft-time-zone-picker label="منطقهٔ زمانی" locale="fa" [timeZones]="timeZones" [referenceTime]="referenceTime" [formControl]="zone" />
  </div>`})
export default class TimeZonePickerExampleComponent {
  readonly zone = new FormControl<string | null>('Asia/Tehran');
  readonly timeZones = ['UTC', 'Asia/Tehran', 'Europe/London', 'America/New_York'];
  readonly referenceTime = Date.UTC(2026, 3, 6, 9);
}
