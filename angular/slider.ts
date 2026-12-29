import {Component, computed, forwardRef, Input, input, output, signal} from '@angular/core';
import {NG_VALUE_ACCESSOR, type ControlValueAccessor} from '@angular/forms';
import {sliderModel} from '../shared/slider';

@Component({selector: 'baft-slider', standalone: true,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftSliderComponent), multi: true}],
  template: `@let m = model(); <label class="bf-slider">
    <span class="bf-slider-heading"><strong>{{label()}}</strong>@if (showValue()) { <bdi aria-hidden="true">{{m.formatted}}</bdi> }</span>
    <input type="range" [attr.name]="name() || null" [min]="m.min" [max]="m.max" [step]="m.step" [value]="m.value"
      [disabled]="isDisabled()" [attr.aria-label]="label()" [attr.aria-valuetext]="m.formatted" (input)="change($event)" (blur)="touch()"/>
  </label>`})
export class BaftSliderComponent implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly min = input(0); readonly max = input(100); readonly step = input(1);
  readonly locale = input('fa'); readonly name = input(''); readonly disabled = input(false); readonly showValue = input(true);
  readonly valueChange = output<number>();
  private readonly state = signal(0);
  private readonly formDisabled = signal(false);
  protected readonly model = computed(() => sliderModel(this.state(), this.min(), this.max(), this.step(), this.locale()));
  protected isDisabled() { return this.disabled() || this.formDisabled(); }
  @Input() set value(value: number) { this.state.set(value); }
  private onChange: (value: number) => void = () => {};
  private onTouched: () => void = () => {};
  writeValue(value: unknown) { this.state.set(typeof value === 'number' ? value : 0); }
  registerOnChange(fn: (value: number) => void) { this.onChange = fn; }
  registerOnTouched(fn: () => void) { this.onTouched = fn; }
  setDisabledState(disabled: boolean) { this.formDisabled.set(disabled); }
  protected change(event: Event) {
    const value = (event.target as HTMLInputElement).valueAsNumber;
    if (!Number.isFinite(value)) return;
    this.state.set(value); this.valueChange.emit(value); this.onChange(value);
  }
  protected touch() { this.onTouched(); }
}
