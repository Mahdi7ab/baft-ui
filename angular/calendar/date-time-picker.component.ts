import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, forwardRef } from '@angular/core';
import { NG_VALIDATORS, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CalendarPicker } from './calendar-picker';

@Component({
  selector: 'baft-date-time-picker', standalone: true, imports: [NgTemplateOutlet], templateUrl: './calendar-picker.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftDateTimePicker), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => BaftDateTimePicker), multi: true },
  ],
})
export class BaftDateTimePicker extends CalendarPicker {
  readonly kind = 'datetime';
}
