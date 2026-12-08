import {Component, computed, signal} from '@angular/core';
import {BaftStepbarComponent, UiButtonComponent} from '../../angular';

const shipmentSteps = [
  {label: 'Packing', description: 'Three packs of paper are ready, each labeled for order 1042.'},
  {label: 'Arrange courier pickup', description: 'The courier will pick up the packages at the Tehran warehouse between 14:00 and 16:00.'},
  {label: 'Review', description: 'Check the packages and pickup time. Confirming in this example does not book a courier.'},
];

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-stepbar-demo',
  standalone: true,
  imports: [BaftStepbarComponent, UiButtonComponent],
  template: `
    <div lang="en" dir="ltr" data-example="stepbar">
      <p>Confirm each step to unlock the next one and plan dispatch for order 1042.</p>
      <baft-stepbar label="Dispatch planning steps" [steps]="steps()" [linear]="true"
        [(selectedIndex)]="selectedIndex" />
      <p role="status">
        Current step: {{ currentStep().label }}{{ done() ? '. Sample dispatch planning is complete.' : '.' }}
      </p>
      <p>{{ currentStep().description }}</p>
      <button app-button type="button" (click)="confirmStep()">
        {{ done() ? 'Start over' : isLast() ? 'Final confirmation' : 'Confirm and continue' }}
      </button>
    </div>
  `,
})
export class StepbarDemoComponent {
  readonly selectedIndex = signal(0);
  private readonly completedCount = signal(0);
  readonly steps = computed(() => shipmentSteps.map(({label}, index) => ({
    label, completed: index < this.completedCount(),
  })));
  readonly currentStep = computed(() => shipmentSteps[this.selectedIndex()]);
  readonly isLast = computed(() => this.selectedIndex() === shipmentSteps.length - 1);
  readonly done = computed(() => this.completedCount() === shipmentSteps.length);

  confirmStep() {
    if (this.done()) {
      this.selectedIndex.set(0);
      this.completedCount.set(0);
      return;
    }

    const index = this.selectedIndex();
    this.completedCount.update(count => Math.max(count, index + 1));
    if (!this.isLast()) this.selectedIndex.set(index + 1);
  }
}
