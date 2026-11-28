import { ChangeDetectionStrategy, Component, forwardRef } from '@angular/core';
import { NG_VALIDATORS, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CalendarAccessor, template } from './calendar-accessor';

@Component({
  selector: 'baft-date-range-picker', standalone: true, template,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftDateRangePicker), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => BaftDateRangePicker), multi: true },
  ],
})
export class BaftDateRangePicker extends CalendarAccessor {
  readonly kind = 'range';
}

