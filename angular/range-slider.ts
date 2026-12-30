import {booleanAttribute, Component, computed, forwardRef, input, output, signal} from '@angular/core';
import {NG_VALUE_ACCESSOR, type ControlValueAccessor} from '@angular/forms';
import {rangeSliderChange, rangeSliderModel, type BaftRangeSliderValue} from '../shared/range-slider';

export type {BaftRangeSliderValue} from '../shared/range-slider';

@Component({selector: 'baft-range-slider', standalone: true,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftRangeSliderComponent), multi: true}],
  template: `<fieldset class="bf-range-slider" [disabled]="inactive()" [attr.lang]="locale()" (focusout)="leave($event)">
    <legend>{{label()}}</legend>
    @for (handle of handles; track handle) {
      <label class="bf-range-slider__handle"><span><strong>{{handle === 'from' ? (fromLabel() || model().fromLabel) : (toLabel() || model().toLabel)}}</strong>
        <bdi aria-hidden="true">{{handle === 'from' ? model().fromText : model().toText}}</bdi></span>
        <input type="range" [attr.name]="name() ? name() + '.' + handle : null" [min]="model().min" [max]="model().max" [step]="model().step"
          [value]="model()[handle]" [attr.aria-valuemin]="handle === 'to' ? model().from : model().min"
          [attr.aria-valuemax]="handle === 'from' ? model().to : model().max"
          [attr.aria-valuetext]="handle === 'from' ? model().fromText : model().toText" (input)="change(handle, $event)"/>
      </label>
    }
  </fieldset>`})
export class BaftRangeSliderComponent implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly min = input(0); readonly max = input(100); readonly step = input(1); readonly locale = input('fa');
  readonly name = input(''); readonly fromLabel = input(''); readonly toLabel = input('');
  readonly disabled = input(false, {transform: booleanAttribute});
  readonly value = input<BaftRangeSliderValue | null>(null);
  readonly valueChange = output<BaftRangeSliderValue>();
  protected readonly handles = ['from', 'to'] as const;
  private readonly formValue = signal<BaftRangeSliderValue | null | undefined>(undefined);
  private readonly formDisabled = signal(false);
  protected readonly inactive = computed(() => this.disabled() || this.formDisabled());
  protected readonly model = computed(() => rangeSliderModel(this.formValue() === undefined ? this.value() : this.formValue(), this.min(), this.max(), this.step(), this.locale()));
  private onChange: (value: BaftRangeSliderValue) => void = () => {};
  private onTouched = () => {};
  writeValue(value: BaftRangeSliderValue | null) {this.formValue.set(value);}
  registerOnChange(fn: (value: BaftRangeSliderValue) => void) {this.onChange = fn;}
  registerOnTouched(fn: () => void) {this.onTouched = fn;}
  setDisabledState(disabled: boolean) {this.formDisabled.set(disabled);}
  protected change(handle: 'from' | 'to', event: Event) {
    const input = event.target as HTMLInputElement, model = this.model();
    const next = rangeSliderChange(model, handle, input.valueAsNumber);
    input.value = String(next?.[handle] ?? model[handle]);
    if (!next || this.inactive()) return;
    if (this.formValue() !== undefined) this.formValue.set(next);
    this.onChange(next); this.valueChange.emit(next);
  }
  protected leave(event: FocusEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) this.onTouched();
  }
}
