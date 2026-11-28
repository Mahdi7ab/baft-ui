import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { DialogFrameComponent } from './dialog-frame';
@Component({
  selector: 'app-setup-prerequisite-dialog', standalone: true, imports: [DialogFrameComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <baft-dialog-frame [heading]="title()" (dismissed)="dismissed.emit()">
      <p>{{detail()}}</p><footer><button type="button" (click)="dismissed.emit()">بعداً</button>
        <button type="button" (click)="setup.emit(requiredStep())">تکمیل راه‌اندازی</button></footer>
    </baft-dialog-frame>
  `,
})
export class SetupPrerequisiteDialogComponent {
  readonly title = input('مرحله راه‌اندازی تکمیل نشده است');
  readonly detail = input.required<string>();
  readonly requiredStep = input.required<string>();
  readonly dismissed = output<void>();
  readonly setup = output<string>();
}
