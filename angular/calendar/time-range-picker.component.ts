import {NgTemplateOutlet} from '@angular/common';
import {booleanAttribute, ChangeDetectionStrategy, Component, computed, Directive, forwardRef, input, output, type SimpleChanges} from '@angular/core';
import {NG_VALIDATORS, NG_VALUE_ACCESSOR} from '@angular/forms';
import {decode, encode, type CalendarValue} from '../../shared/calendar/composition';
import {CalendarAccessor} from './calendar-accessor';
import {CalendarPicker, type BaftDatePickerPresentation} from './calendar-picker';

// Each endpoint owns its calendar draft. The containing control owns the range.
@Directive()
abstract class TimeRangeEndpoint extends CalendarPicker {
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
    if (this.surface() !== 'modal' && event.relatedTarget &&
        !(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node)) this.close(false);
  }
  protected override toggle() {
    super.toggle();
    const anchor = this.anchor();
    if (this.open() && !this.value() && anchor && this.kind === 'datetime') this.active.set(anchor.slice(0, 10));
  }
  protected override commitValue(value: CalendarValue | null) {
    if (typeof value === 'string') this.picked.emit(value);
  }
}

@Component({
  selector: 'baft-time-range-endpoint', standalone: true, imports: [NgTemplateOutlet],
  templateUrl: './calendar-picker.html', changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimeEndpoint extends TimeRangeEndpoint { readonly kind = 'time'; }

@Component({
  selector: 'baft-date-time-range-endpoint', standalone: true, imports: [NgTemplateOutlet],
  templateUrl: './calendar-picker.html', changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateTimeEndpoint extends TimeRangeEndpoint { readonly kind = 'datetime'; }

const rangeTemplate = `
  <fieldset class="bf-calendar" [disabled]="disabled() || formDisabled()" [attr.lang]="locale()"
    [attr.aria-invalid]="ariaInvalid" (focusout)="leave($event)">
    <legend>{{ label() ?? title() }}</legend>
    <div class="bf-calendar-range__pickers">
      @for (end of endpoints(); track end.offset) {
        @if (timeOnly()) {
          <baft-time-range-endpoint [label]="end.label" [locale]="locale()" [presentation]="presentation()"
            [firstControlId]="end.offset === 0 ? firstControlId() : undefined" [disabled]="disabled() || formDisabled() || bounds().invalid"
            [min]="end.min" [max]="end.max" [value]="end.value" [rangeInvalid]="ariaInvalid"
            [rangeErrorId]="describedBy" (picked)="pick(end.offset, $event)" />
        } @else {
          <baft-date-time-range-endpoint [label]="end.label" [locale]="locale()" [calendar]="calendar()" [presentation]="presentation()"
            [firstControlId]="end.offset === 0 ? firstControlId() : undefined" [disabled]="disabled() || formDisabled() || bounds().invalid"
            [min]="end.min" [max]="end.max" [value]="end.value" [anchor]="end.other" [rangeInvalid]="ariaInvalid"
            [rangeErrorId]="describedBy" (picked)="pick(end.offset, $event)" />
        }
      }
    </div>
    @if (clearable()) {
      <button class="bf-calendar-clear" type="button" [attr.aria-disabled]="canClear() ? null : 'true'"
        (click)="canClear() && select(0, '')">{{ clearLabel() }}</button>
    }
    @if (message()) { <p class="bf-calendar-error" [id]="errorId">{{ message() }}</p> }
  </fieldset>`;

@Directive()
abstract class TimeRangeAccessor extends CalendarAccessor {
  abstract override readonly kind: 'timerange' | 'datetimerange';
  readonly presentation = input<BaftDatePickerPresentation>('responsive');
  protected timeOnly() { return this.kind === 'timerange'; }
  private readonly unit = computed(() => this.kind === 'timerange' ? 'time' as const : 'datetime' as const);
  protected readonly endpoints = computed(() => {
    const size = this.kind === 'timerange' ? 2 : 5, unit = this.unit(), parts = this.parts();
    const start = encode(unit, parts.slice(0, size), this.bounds().calendar);
    const end = encode(unit, parts.slice(size), this.bounds().calendar);
    const from = typeof start === 'string' ? start : null, to = typeof end === 'string' ? end : null;
    const english = this.locale() === 'en', timeOnly = this.kind === 'timerange';
    const startLabel = english ? (timeOnly ? 'Start time' : 'Start date and time') : (timeOnly ? 'زمان آغاز' : 'تاریخ و زمان آغاز');
    const endLabel = english ? (timeOnly ? 'End time' : 'End date and time') : (timeOnly ? 'زمان پایان' : 'تاریخ و زمان پایان');
    return [
      {offset: 0, label: startLabel, value: from, other: to, min: this.bounds().lo?.text, max: to ?? this.bounds().hi?.text},
      {offset: size, label: endLabel, value: to, other: from, min: from ?? this.bounds().lo?.text, max: this.bounds().hi?.text},
    ];
  });
  protected pick(offset: number, value: string) {
    if (this.disabled() || this.formDisabled() || this.bounds().invalid) return;
    const endpoint = this.endpoints().find(end => end.offset === offset);
    if (!endpoint || (endpoint.min && value < endpoint.min) || (endpoint.max && value > endpoint.max)) return;
    const parts = this.parts().slice();
    parts.splice(offset, this.kind === 'timerange' ? 2 : 5, ...decode(this.unit(), value, this.bounds().calendar));
    this.acceptParts(parts);
  }
  override leave(event: FocusEvent) {
    if (event.relatedTarget) return super.leave(event);
    // Paging can replace the focused day before the next day receives focus.
    const group = event.currentTarget as HTMLElement;
    queueMicrotask(() => {
      if (group.isConnected && !group.contains(group.ownerDocument.activeElement)) this.touched();
    });
  }
}

@Component({
  selector: 'baft-time-range-picker', standalone: true, imports: [TimeEndpoint, DateTimeEndpoint], template: rangeTemplate,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftTimeRangePicker), multi: true},
    {provide: NG_VALIDATORS, useExisting: forwardRef(() => BaftTimeRangePicker), multi: true},
  ],
})
export class BaftTimeRangePicker extends TimeRangeAccessor { readonly kind = 'timerange'; }

@Component({
  selector: 'baft-date-time-range-picker', standalone: true, imports: [TimeEndpoint, DateTimeEndpoint], template: rangeTemplate,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftDateTimeRangePicker), multi: true},
    {provide: NG_VALIDATORS, useExisting: forwardRef(() => BaftDateTimeRangePicker), multi: true},
  ],
})
export class BaftDateTimeRangePicker extends TimeRangeAccessor { readonly kind = 'datetimerange'; }
