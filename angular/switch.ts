import {Component, EventEmitter, forwardRef, Input, output, input, signal} from '@angular/core';
import {NG_VALUE_ACCESSOR, type ControlValueAccessor} from '@angular/forms';

@Component({selector: 'baft-switch', standalone: true,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftSwitchComponent), multi: true}],
  template: `<label class="bf-switch" [attr.data-disabled]="isDisabled() || null">
    <input type="checkbox" role="switch" [attr.name]="name() || null" [checked]="state()" [disabled]="isDisabled()"
      [attr.aria-label]="label()" [attr.aria-description]="description() || null" (change)="change($event)" (blur)="touch()"/>
    <span class="bf-switch-track" aria-hidden="true"></span><span class="bf-switch-copy"><strong>{{label()}}</strong>
      @if (description()) { <span>{{description()}}</span> }</span>
  </label>`})
export class BaftSwitchComponent implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly description = input('');
  readonly name = input('');
  readonly disabled = input(false);
  readonly checkedChange = output<boolean>();
  protected readonly state = signal(false);
  private readonly formDisabled = signal(false);
  protected isDisabled() { return this.disabled() || this.formDisabled(); }
  @Input() set checked(value: boolean) { this.state.set(!!value); }
  private onChange: (value: boolean) => void = () => {};
  private onTouched: () => void = () => {};
  writeValue(value: unknown) { this.state.set(!!value); }
  registerOnChange(fn: (value: boolean) => void) { this.onChange = fn; }
  registerOnTouched(fn: () => void) { this.onTouched = fn; }
  setDisabledState(disabled: boolean) { this.formDisabled.set(disabled); }
  protected change(event: Event) {
    const value = (event.target as HTMLInputElement).checked;
    this.state.set(value); this.checkedChange.emit(value); this.onChange(value);
  }
  protected touch() { this.onTouched(); }
}
