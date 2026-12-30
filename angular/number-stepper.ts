import {ChangeDetectionStrategy, Component, computed, input, output} from '@angular/core';
import {numberStepperModel, numberStepperText} from '../shared/number-stepper';

@Component({selector: 'baft-number-stepper', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  @let m = model(); @let t = text();
  <div class="bf-number-stepper" role="group" [attr.aria-label]="label()">
    <span class="bf-stepper-label">{{label()}}</span><div class="bf-stepper-controls">
      <button type="button" [disabled]="disabled()" [attr.aria-label]="t.decrease" [attr.aria-disabled]="m.previous === m.current ? 'true' : null"
        (click)="change(m.previous)"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/></svg></button>
      <output aria-live="polite">{{t.value}}</output>
      <button type="button" [disabled]="disabled()" [attr.aria-label]="t.increase" [attr.aria-disabled]="m.next === m.current ? 'true' : null"
        (click)="change(m.next)"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M12 5v14"/></svg></button>
    </div>
    @if (name()) { <input type="hidden" [name]="name()" [value]="m.current" [disabled]="disabled()"/> }
  </div>`})
export class BaftNumberStepperComponent {
  readonly label = input.required<string>();
  readonly value = input(0);
  readonly min = input(0);
  readonly max = input<number>();
  readonly step = input(1);
  readonly disabled = input(false);
  readonly locale = input('fa');
  readonly name = input('');
  readonly valueChange = output<number>();
  protected readonly model = computed(() => numberStepperModel(this.value(), this.min(), this.max(), this.step()));
  protected readonly text = computed(() => numberStepperText(this.model().current, this.label(), this.locale()));
  protected change(value: number) { if (!this.disabled() && value !== this.model().current) this.valueChange.emit(value); }
}
