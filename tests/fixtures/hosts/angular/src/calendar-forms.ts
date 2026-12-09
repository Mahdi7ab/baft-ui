import {Component, signal} from '@angular/core';
import {takeUntilDestroyed, toSignal} from '@angular/core/rxjs-interop';
import {map} from 'rxjs';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateTimePicker, BaftTimePicker, UiButtonComponent} from '../baft/angular';

@Component({
  selector: 'fixture-calendar-forms',
  imports: [BaftDateTimePicker, BaftTimePicker, ReactiveFormsModule, UiButtonComponent],
  template: `
    <section aria-labelledby="calendar-fixture-title">
      <h2 id="calendar-fixture-title">Scheduling form controls</h2>
      @for (example of examples; track example.kind) {
        @let control = example.control;
        @let min = example.tightened() ? example.tightMin : example.min;
        @let state = example.state();
        @let error = state.belowMinimum ? 'Choose a value at or after ' + min + '.' : undefined;
        <section [attr.data-host-calendar]="example.kind">
          @if (example.kind === 'time') {
            <baft-time-picker locale="en" presentation="inline" label="Opening time" [formControl]="control"
              [min]="min" [max]="example.max" [error]="error" />
          } @else {
            <baft-date-time-picker locale="en" presentation="inline" calendar="gregorian" label="Delivery date and time"
              [formControl]="control" [min]="min" [max]="example.max" [error]="error" />
          }
          <button app-button type="button" data-action="reset" (click)="control.reset()">Reset</button>
          <button app-button type="button" data-action="disable" (click)="control.disabled ? control.enable() : control.disable()">
            {{ control.disabled ? 'Enable' : 'Disable' }}
          </button>
          <button app-button type="button" data-action="min" (click)="example.tightened.set(!example.tightened())">
            {{ example.tightened() ? 'Restore minimum' : 'Raise minimum' }}
          </button>
          <button app-button type="button" data-action="reject" [attr.aria-pressed]="example.rejectNext()"
            (click)="example.rejectNext.set(!example.rejectNext())">Reject next edit</button>
          <output [attr.data-touched]="state.touched" [attr.data-pristine]="state.pristine" [attr.data-status]="state.status">
            {{ state.value ?? 'No value' }}
          </output>
        </section>
      }
    </section>
  `,
})
export class FixtureCalendarForms {
  readonly examples = [
    {kind: 'time', control: new FormControl('09:30'), min: '09:00', tightMin: '09:31', max: '10:00'},
    {kind: 'datetime', control: new FormControl('2025-03-20T09:30'), min: '2025-03-20T09:00',
      tightMin: '2025-03-20T09:31', max: '2025-03-20T10:00'},
  ].map(example => {
    const {control} = example;
    const initial = control.value;
    const rejectNext = signal(false);
    control.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      if (!rejectNext()) return;
      rejectNext.set(false);
      control.reset(initial);
    });
    const read = () => ({value: control.value, status: control.status, touched: control.touched,
      pristine: control.pristine, belowMinimum: control.hasError('min')});
    // Validator callbacks can run during the child view's render. Observe Forms events
    // so the zoneless host updates even when no further user event occurs.
    return {...example, rejectNext, tightened: signal(false), state: toSignal(control.events.pipe(map(read)), {initialValue: read()})};
  });
}
