import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { DialogFrameComponent } from './dialog-frame';
import { feedbackLabels, type FeedbackLocale } from '../../shared/feedback/pattern-labels';
@Component({
  selector: 'app-setup-prerequisite-dialog', standalone: true, imports: [DialogFrameComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <baft-dialog-frame [heading]="title() || labels().setupTitle" [lang]="locale()" (dismissed)="dismissed.emit()">
      <p>{{detail()}}</p><footer><button type="button" (click)="dismissed.emit()">{{labels().later}}</button>
        <button type="button" (click)="setup.emit(requiredStep())">{{labels().completeSetup}}</button></footer>
    </baft-dialog-frame>
  `,
})
export class SetupPrerequisiteDialogComponent {
  readonly title = input<string>();
  readonly locale = input<FeedbackLocale>('fa');
  protected readonly labels = computed(() => feedbackLabels(this.locale()));
  readonly detail = input.required<string>();
  readonly requiredStep = input.required<string>();
  readonly dismissed = output<void>();
  readonly setup = output<string>();
}
