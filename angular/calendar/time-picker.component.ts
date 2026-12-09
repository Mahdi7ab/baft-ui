import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, forwardRef } from '@angular/core';
import { NG_VALIDATORS, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CalendarPicker } from './calendar-picker';

@Component({
  selector: 'baft-time-picker', standalone: true, imports: [NgTemplateOutlet], templateUrl: './calendar-picker.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftTimePicker), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => BaftTimePicker), multi: true },
  ],
})
export class BaftTimePicker extends CalendarPicker {
  readonly kind = 'time';
}
