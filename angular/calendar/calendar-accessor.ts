import { booleanAttribute, Directive, input, signal } from '@angular/core';
import type { AbstractControl, ControlValueAccessor, Validator } from '@angular/forms';
import { choices, labels, optionText, readValue, selectPart, titles, writeValue, type Parts, type PickerKind } from '../../shared/calendar';

@Directive()
export abstract class CalendarAccessor implements ControlValueAccessor, Validator {
  abstract readonly kind: PickerKind;
  readonly label = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly formDisabled = signal(false);
  readonly parts = signal<Parts>([]);
  readonly labels = labels;
  readonly titles = titles;
  readonly choices = choices;
  readonly optionText = optionText;
  private change: (value: string | null) => void = () => {};
  touched: () => void = () => {};

  writeValue(value: unknown) { this.parts.set(readValue(this.kind, value)); }
  registerOnChange(fn: (value: string | null) => void) { this.change = fn; }
  registerOnTouched(fn: () => void) { this.touched = fn; }
  setDisabledState(value: boolean) { this.formDisabled.set(value); }
  validate(control: AbstractControl) {
    const v = control.value;
    return v == null || v === '' || writeValue(this.kind, readValue(this.kind, v)) === v
      ? null : { [this.kind === 'date' ? 'isoDate' : 'time24']: true };
  }
  select(index: number, raw: string) {
    if (this.disabled() || this.formDisabled()) return;
    const next = selectPart(this.kind, this.parts(), index, raw);
    this.parts.set(next);
    const result = writeValue(this.kind, next);
    if (result !== null || raw === '') this.change(result);
  }
  leave(event: FocusEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) this.touched();
  }
}

export const template = `
  <fieldset class="bf-calendar" dir="rtl" [disabled]="disabled() || formDisabled()" (focusout)="leave($event)">
    <legend>{{ label() ?? titles[kind] }}</legend>
    <div class="bf-calendar-parts">
      @for (text of labels[kind]; track text; let i = $index) {
        @let options = choices(kind, parts(), i);
        <label>{{ text }}<select #field [disabled]="!options.length" (change)="select(i, field.value)">
          <option value="" [selected]="parts()[i] == null">—</option>
          @for (n of options; track n) {
            <option [value]="n" [selected]="parts()[i] === n">{{ optionText(kind, i, n) }}</option>
          }
        </select></label>
      }
    </div>
  </fieldset>`;
