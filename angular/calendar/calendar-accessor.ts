import { booleanAttribute, computed, Directive, input, signal, type OnChanges, type SimpleChanges } from '@angular/core';
import type { AbstractControl, ControlValueAccessor, Validator } from '@angular/forms';
import type { BaftCalendar, Parts } from '../../shared/calendar';
import { decode, edit, encode, fields, fieldText, limits, options, pickerTitles, validation, type CalendarKind, type CalendarValue } from '../../shared/calendar/composition';

@Directive()
export abstract class CalendarAccessor implements ControlValueAccessor, Validator, OnChanges {
  abstract readonly kind: CalendarKind;
  readonly label = input<string>();
  /** Display calendar for date fields; does not change the committed model. */
  readonly calendar = input<BaftCalendar>('jalali');
  readonly min = input<string | null>();
  readonly max = input<string | null>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly formDisabled = signal(false);
  readonly bounds = computed(() => limits(this.kind, this.min(), this.max(), this.calendar()));
  private readonly model = signal<unknown>(null);
  private readonly draft = signal<Parts | null>(null);
  readonly invalid = computed(() => validation(this.kind, this.model(), this.bounds()));
  readonly parts = computed(() => this.draft() ?? decode(this.kind, this.invalid() ? null : this.model(), this.bounds().calendar));
  readonly fields = computed(() => fields(this.kind));
  readonly titles = pickerTitles;
  readonly options = options;
  readonly fieldText = fieldText;
  private change: (value: CalendarValue | null) => void = () => {};
  private validatorChange = () => {};
  touched: () => void = () => {};

  writeValue(value: unknown) { this.draft.set(null); this.model.set(value); }
  registerOnChange(fn: (value: CalendarValue | null) => void) { this.change = fn; }
  registerOnTouched(fn: () => void) { this.touched = fn; }
  setDisabledState(value: boolean) { this.formDisabled.set(value); }
  registerOnValidatorChange(fn: () => void) { this.validatorChange = fn; }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['calendar'] && this.kind !== 'time') this.draft.set(null);
    if (changes['min'] || changes['max']) { this.draft.set(null); this.validatorChange(); }
  }
  validate(control: AbstractControl) { return validation(this.kind, control.value, this.bounds()); }
  select(index: number, raw: string) {
    if (this.disabled() || this.formDisabled()) return;
    const parts = this.parts();
    const bounds = this.bounds();
    const next = edit(this.kind, parts, index, raw, bounds);
    if (next === parts) return;
    const result = encode(this.kind, next, bounds.calendar);
    if (raw && (!result || validation(this.kind, result, bounds))) { this.draft.set(next); return; }
    this.writeValue(result);
    this.change(result);
  }
  leave(event: FocusEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) this.touched();
  }
}

export const template = `
  <fieldset class="bf-calendar" [disabled]="disabled() || formDisabled()" [attr.aria-invalid]="invalid() ? 'true' : null" (focusout)="leave($event)">
    <legend>{{ label() ?? titles[kind] }}</legend>
    <div class="bf-calendar-parts">
      @for (field of fields(); track field.label; let i = $index) {
        @let available = options(kind, parts(), field, bounds());
        <label>{{ field.label }}<select #control [disabled]="!available.length" (change)="select(i, control.value)">
          <option value="" [selected]="parts()[i] == null">—</option>
          @for (n of available; track n) {
            <option [value]="n" [selected]="parts()[i] === n">{{ fieldText(field, n, bounds().calendar) }}</option>
          }
        </select></label>
      }
    </div>
  </fieldset>`;
