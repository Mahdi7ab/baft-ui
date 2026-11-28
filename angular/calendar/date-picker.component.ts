import { ChangeDetectionStrategy, Component, forwardRef } from '@angular/core';
import { NG_VALIDATORS, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CalendarAccessor, template } from './calendar-accessor';

@Component({
  selector: 'baft-date-picker', standalone: true, template,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftDatePicker), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => BaftDatePicker), multi: true },
  ],
})
export class BaftDatePicker extends CalendarAccessor {
  readonly kind = 'date';
}
