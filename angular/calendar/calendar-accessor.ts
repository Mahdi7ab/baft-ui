import { booleanAttribute, computed, Directive, input, signal, type OnChanges, type SimpleChanges } from '@angular/core';
import type { AbstractControl, ControlValueAccessor, Validator } from '@angular/forms';
import type { BaftCalendar, BaftCalendarLocale, Parts } from '../../shared/calendar';
import { decode, edit, encode, fields, fieldText, limits, options, pickerClearLabel, pickerTitle, validation, validationMessage, type CalendarKind, type CalendarValue } from '../../shared/calendar/composition';

@Directive()
export abstract class CalendarAccessor implements ControlValueAccessor, Validator, OnChanges {
  abstract readonly kind: CalendarKind;
  readonly label = input<string>();
  /** Display calendar for date fields; does not change the committed model. */
  readonly calendar = input<BaftCalendar>('jalali');
  readonly locale = input<BaftCalendarLocale>();
  readonly clearable = input(false, { transform: booleanAttribute });
  readonly firstControlId = input<string>();
  readonly error = input<string>();
  private static nextId = 0;
  readonly errorId = `baft-calendar-error-${CalendarAccessor.nextId++}`;
  readonly min = input<string | null>();
  readonly max = input<string | null>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly formDisabled = signal(false);
  readonly bounds = computed(() => limits(this.kind, this.min(), this.max(), this.calendar()));
  private readonly model = signal<unknown>(null);
  private readonly draft = signal<Parts | null>(null);
  readonly invalid = computed(() => validation(this.kind, this.model(), this.bounds()));
  readonly message = computed(() => this.error() || validationMessage(this.kind, this.invalid(), this.locale()));
  readonly parts = computed(() => this.draft() ?? decode(this.kind, this.invalid() ? null : this.model(), this.bounds().calendar));
  readonly fields = computed(() => fields(this.kind, this.locale()));
  readonly canClear = computed(() => (this.model() != null && this.model() !== '') || this.parts().some(part => part != null));
  readonly title = computed(() => pickerTitle(this.kind, this.locale()));
  readonly clearLabel = computed(() => pickerClearLabel(this.kind, this.locale()));
  protected get triggerLabel(): string | null { return null; }
  protected get ariaInvalid(): string | null { return this.invalid() || this.error() ? 'true' : null; }
  protected get describedBy(): string | null { return this.message() ? this.errorId : null; }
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
    if (raw === '') { this.commitValue(null); return; }
    const parts = this.parts();
    const next = edit(this.kind, parts, index, raw, this.bounds());
    if (next === parts) return;
    this.acceptParts(next);
  }
  protected acceptParts(next: Parts) {
    const bounds = this.bounds();
    const result = encode(this.kind, next, bounds.calendar);
    if (!result || validation(this.kind, result, bounds)) { this.draft.set(next); return; }
    this.commitValue(result);
  }
  protected commitValue(value: CalendarValue | null) {
    this.writeValue(value);
    this.change(value);
  }
  selectNative(index: number, control: HTMLSelectElement) {
    this.select(index, control.value);
    // Forms can synchronously write the previous model back. Its option bindings
    // then look unchanged to Angular, even though the browser changed this select.
    const value = String(this.parts()[index] ?? '');
    if (control.value !== value) control.value = value;
  }
  leave(event: FocusEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) this.touched();
  }
}

export const template = `
  <fieldset class="bf-calendar" [disabled]="disabled() || formDisabled()" [attr.lang]="locale()" [attr.aria-invalid]="ariaInvalid" (focusout)="leave($event)">
    <legend>{{ label() ?? title() }}</legend>
    @if (showCalendar()) {
      <div class="bf-calendar-range__pickers">
        @for (end of endpoints(); track end.offset) {
          <baft-range-endpoint [label]="end.label" [locale]="locale()" [calendar]="calendar()" [presentation]="presentation()"
            [firstControlId]="end.offset === 0 ? firstControlId() : undefined"
            [disabled]="disabled() || formDisabled() || bounds().invalid" [min]="end.min" [max]="end.max" [value]="end.value" [anchor]="end.other"
            [rangeInvalid]="ariaInvalid" [rangeErrorId]="describedBy" (picked)="pick(end.offset, $event)" />
        }
      </div>
    } @else {
      <div class="bf-calendar-parts">
        @for (field of fields(); track $index; let i = $index) {
          @let available = options(kind, parts(), field, bounds());
          <label>{{ field.label }}<select #control [attr.id]="i === 0 ? firstControlId() : null"
            [attr.aria-invalid]="ariaInvalid" [attr.aria-describedby]="describedBy" [disabled]="!available.length" (change)="selectNative(i, control)">
            <option value="" [selected]="parts()[i] == null">—</option>
            @for (n of available; track n) {
              <option [value]="n" [selected]="parts()[i] === n">{{ fieldText(field, n, bounds().calendar, locale()) }}</option>
            }
          </select></label>
        }
      </div>
    }
    @if (clearable()) {
      <button class="bf-calendar-clear" type="button" [attr.aria-disabled]="canClear() ? null : 'true'"
        (click)="canClear() && select(0, '')">{{ clearLabel() }}</button>
    }
    @if (message()) { <p class="bf-calendar-error" [id]="errorId">{{ message() }}</p> }
  </fieldset>`;
