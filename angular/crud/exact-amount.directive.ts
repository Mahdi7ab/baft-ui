import {Directive, ElementRef, forwardRef, inject, input, type OnChanges} from '@angular/core';
import {NG_VALIDATORS, NG_VALUE_ACCESSOR, type AbstractControl, type ControlValueAccessor, type ValidationErrors, type Validator} from '@angular/forms';
import {formatExactAmount, parseExactAmount, type ExactAmount, type ExactAmountDraft, type ExactAmountPolicy} from '../../shared/money/exact-amount';

/** Opt-in exact amount mode; never combine with appPriceInput on the same input. */
@Directive({
  selector: 'input[appExactAmount]',
  standalone: true,
  host: {'data-baft-numeric': '', type: 'text', inputmode: 'decimal', '(input)': 'edit()', '(blur)': 'touch()'},
  providers: [
    {provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => ExactAmountDirective), multi: true},
    {provide: NG_VALIDATORS, useExisting: forwardRef(() => ExactAmountDirective), multi: true},
  ],
})
export class ExactAmountDirective implements ControlValueAccessor, Validator, OnChanges {
  readonly policy = input.required<ExactAmountPolicy>({alias: 'appExactAmount'});
  private readonly element = inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;
  private policyBound = false;
  private written: ExactAmount | null = null;
  private draft: {policy: ExactAmountPolicy; result: ExactAmountDraft} | null = null;
  private change: (value: ExactAmount | null) => void = () => {};
  private validateAgain = () => {};
  touch = () => {};

  ngOnChanges() {
    this.policyBound = true;
    if (!this.draft) this.renderModel();
    this.validateAgain();
  }

  writeValue(value: ExactAmount | null) {
    this.written = value ?? null;
    this.draft = null;
    this.renderModel();
  }

  edit() {
    if (this.element.disabled) return;
    const policy = {...this.policy()};
    const result = parseExactAmount(this.element.value, policy);
    this.draft = {policy, result};
    this.change(result.kind === 'valid' ? result.amount : null);
  }

  validate(control: AbstractControl<ExactAmount | null>): ValidationErrors | null {
    const policy = this.policy();
    if (parseExactAmount('', policy).kind === 'invalid') return {exactAmount: 'policy'};
    if (this.draft) {
      const {policy: editingPolicy, result} = this.draft;
      if (editingPolicy.unit !== policy.unit || editingPolicy.scale !== policy.scale ||
          !!editingPolicy.allowNegative !== !!policy.allowNegative) return {exactAmount: 'policyChanged'};
      if (result.kind === 'incomplete') return {exactAmount: 'incomplete'};
      if (result.kind === 'invalid') return {exactAmount: result.error};
    }
    return control.value == null || formatExactAmount(control.value, policy) !== null ? null : {exactAmount: 'model'};
  }

  registerOnChange(fn: typeof this.change) { this.change = fn; }
  registerOnTouched(fn: typeof this.touch) { this.touch = fn; }
  registerOnValidatorChange(fn: typeof this.validateAgain) { this.validateAgain = fn; }
  setDisabledState(disabled: boolean) { this.element.disabled = disabled; }

  private renderModel() {
    this.element.value = !this.policyBound || this.written === null ? '' : formatExactAmount(this.written, this.policy()) ?? '';
  }
}
