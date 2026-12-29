import { Directive, ElementRef, forwardRef, inject } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { formatGroupedNumber, normalizeNumericInput, restoreNumericCaret } from './numeric-format';

@Directive({host: {'data-baft-numeric': '', 'inputmode': 'decimal', 'type': 'text', '(input)': 'edit()', '(blur)': 'blur()'}})
abstract class NumericAccessor implements ControlValueAccessor {
  protected abstract allowNegative: boolean;
  private input = inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;
  private change: (v: number | null) => void = () => {};
  private touch = () => {};
  writeValue(value: number | string | null) {
    this.input.value = formatGroupedNumber(value, {allowNegative: this.allowNegative});
  }
  edit() {
    const raw = this.input.value, caret = this.input.selectionStart ?? raw.length;
    const {display, value} = normalizeNumericInput(raw, {allowNegative: this.allowNegative});
    this.input.value = display;
    restoreNumericCaret(this.input, raw, caret);
    this.change(value);
  }
  blur() {
    this.writeValue(normalizeNumericInput(this.input.value, {allowNegative: this.allowNegative}).value);
    this.touch();
  }
  registerOnChange(fn: typeof this.change) { this.change = fn; }
  registerOnTouched(fn: () => void) { this.touch = fn; }
  setDisabledState(disabled: boolean) { this.input.disabled = disabled; }
}

@Directive({selector: 'input[appGroupedNumber]', providers: [{provide: NG_VALUE_ACCESSOR, multi: true, useExisting: forwardRef(() => GroupedNumberInputDirective)}]})
export class GroupedNumberInputDirective extends NumericAccessor { protected allowNegative = true; }

@Directive({selector: 'input[appPriceInput]', providers: [{provide: NG_VALUE_ACCESSOR, multi: true, useExisting: forwardRef(() => PriceInputDirective)}]})
export class PriceInputDirective extends NumericAccessor { protected allowNegative = false; }
