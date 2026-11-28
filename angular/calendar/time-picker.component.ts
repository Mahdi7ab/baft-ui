import { ChangeDetectionStrategy, Component, forwardRef } from '@angular/core';
import { NG_VALIDATORS, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CalendarAccessor, template } from './calendar-accessor';

@Component({
  selector: 'baft-time-picker', standalone: true, template,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftTimePicker), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => BaftTimePicker), multi: true },
  ],
})
export class BaftTimePicker extends CalendarAccessor {
  readonly kind = 'time';
}
