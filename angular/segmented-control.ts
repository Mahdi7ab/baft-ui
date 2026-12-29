import {Component, computed, forwardRef, Input, input, output, signal} from '@angular/core';
import {NG_VALUE_ACCESSOR, type ControlValueAccessor} from '@angular/forms';
import {navigateSegments, segmentOptions, type BaftSegmentOption} from '../shared/segments';

let sequence = 0;
@Component({selector: 'baft-segmented-control', standalone: true,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftSegmentedControlComponent), multi: true}],
  template: `<fieldset class="bf-segments" [disabled]="disabled() || formDisabled()" (focusout)="touch()" (keydown)="navigate($event)">
    <legend>{{label()}}</legend><div class="bf-segments-options">
      @for (option of choices(); track option.value) { <label class="bf-segment">
        <input type="radio" [name]="name() || generatedName" [value]="option.value" [checked]="state() === option.value"
          [disabled]="!!option.disabled" (change)="change(option.value)"/><span>{{option.label}}</span>
      </label> }
    </div></fieldset>`})
export class BaftSegmentedControlComponent implements ControlValueAccessor {
  readonly label = input.required<string>(); readonly options = input.required<readonly BaftSegmentOption[]>();
  readonly name = input(''); readonly disabled = input(false); readonly valueChange = output<string>();
  protected readonly generatedName = `baft-segments-${sequence++}`;
  protected readonly choices = computed(() => segmentOptions(this.options()));
  protected readonly state = signal<string | null>(null); protected readonly formDisabled = signal(false);
  @Input() set value(value: string | null) { this.state.set(value); }
  private onChange: (value: string) => void = () => {}; private onTouched: () => void = () => {};
  writeValue(value: unknown) { this.state.set(typeof value === 'string' ? value : null); }
  registerOnChange(fn: (value: string) => void) { this.onChange = fn; }
  registerOnTouched(fn: () => void) { this.onTouched = fn; }
  setDisabledState(disabled: boolean) { this.formDisabled.set(disabled); }
  protected change(value: string) { this.state.set(value); this.valueChange.emit(value); this.onChange(value); }
  protected touch() { this.onTouched(); }
  protected navigate(event: KeyboardEvent) { navigateSegments(event, event.currentTarget as HTMLFieldSetElement); }
}
