import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, forwardRef } from '@angular/core';
import { NG_VALIDATORS, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CalendarPicker } from './calendar-picker';

@Component({
  selector: 'baft-date-picker', standalone: true, imports: [NgTemplateOutlet], templateUrl: './calendar-picker.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftDatePicker), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => BaftDatePicker), multi: true },
  ],
})
export class BaftDatePicker extends CalendarPicker {
  readonly kind = 'date';
}
