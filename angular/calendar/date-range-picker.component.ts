import { NgTemplateOutlet } from '@angular/common';
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, forwardRef, input, output, type SimpleChanges } from '@angular/core';
import { NG_VALIDATORS, NG_VALUE_ACCESSOR } from '@angular/forms';
import { writeValue } from '../../shared/calendar';
import type { CalendarValue } from '../../shared/calendar/composition';
import { readDate } from '../../shared/calendar/systems';
import { CalendarAccessor, template } from './calendar-accessor';
import { CalendarPicker, type BaftDatePickerPresentation } from './calendar-picker';

// Reuse the single-date grid and overlay, but keep the range as the only Forms
// control. The parent owns both the draft and any synchronous host write-back.
@Component({
  selector: 'baft-range-endpoint', standalone: true, imports: [NgTemplateOutlet], templateUrl: './calendar-picker.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RangeEndpoint extends CalendarPicker {
  readonly kind = 'date';
  readonly value = input<string | null>(null);
  readonly anchor = input<string | null>(null);
  readonly rangeInvalid = input<string | null>(null);
  readonly rangeErrorId = input<string | null>(null);
  readonly picked = output<string>();

  protected override get triggerLabel() { return `${this.label()}: ${this.selectedText() || this.placeholder()}`; }
  protected override get ariaInvalid() { return this.rangeInvalid(); }
  protected override get describedBy() { return this.rangeErrorId(); }

  override ngOnChanges(changes: SimpleChanges) {
    super.ngOnChanges(changes);
    if (changes['value']) this.writeValue(this.value());
  }
  override leave(event: FocusEvent) {
    // Tabbing out of a non-modal calendar must not leave it covering the next control.
    if (this.surface() !== 'modal' && event.relatedTarget &&
        !(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node)) this.close(false);
  }
  protected override toggle() {
    super.toggle();
    // On an empty side, start at the opposite date without selecting it.
    const anchor = this.anchor();
    if (this.open() && !this.value() && anchor) this.active.set(anchor);
  }
  protected override commitValue(value: CalendarValue | null) {
    if (typeof value === 'string') this.picked.emit(value);
  }
}

function normalizePresentation(value: BaftDatePickerPresentation | 'auto'): BaftDatePickerPresentation {
  return value === 'auto' ? 'responsive' : value;
}

@Component({
  selector: 'baft-date-range-picker', standalone: true, imports: [RangeEndpoint], template,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftDateRangePicker), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => BaftDateRangePicker), multi: true },
  ],
})
export class BaftDateRangePicker extends CalendarAccessor {
  readonly kind = 'range';
  /** Use start/end calendars instead of the six native date fields. */
  readonly showCalendar = input(false, { transform: booleanAttribute });
  readonly presentation = input('responsive', { transform: normalizePresentation });
  protected readonly endpoints = computed(() => {
    const calendar = this.bounds().calendar;
    const from = writeValue('date', this.parts(), calendar);
    const to = writeValue('date', this.parts().slice(3), calendar);
    const english = this.locale() === 'en';
    return [
      {offset: 0, label: english ? 'Start date' : 'تاریخ آغاز', value: from, other: to, min: this.min(), max: to ?? this.max()},
      {offset: 3, label: english ? 'End date' : 'تاریخ پایان', value: to, other: from, min: from ?? this.min(), max: this.max()},
    ] as const;
  });

  override leave(event: FocusEvent) {
    if (!this.showCalendar() || event.relatedTarget) return super.leave(event);
    // Paging across a month can remove the focused cell. Wait for the grid to
    // refocus its new active day before notifying Forms of a genuine blur.
    const group = event.currentTarget as HTMLElement;
    queueMicrotask(() => {
      if (group.isConnected && !group.contains(group.ownerDocument.activeElement)) this.touched();
    });
  }

  protected pick(offset: 0 | 3, iso: string) {
    if (!this.showCalendar() || this.disabled() || this.formDisabled() || this.bounds().invalid) return;
    const {min, max} = this.endpoints()[offset === 0 ? 0 : 1];
    const date = readDate(this.bounds().calendar, iso);
    if (!date || (min && iso < min) || (max && iso > max)) return;
    // Replace all three parts atomically, never emitting intermediate dates.
    const next = this.parts().slice();
    next.splice(offset, 3, ...date);
    this.acceptParts(next);
  }
}
