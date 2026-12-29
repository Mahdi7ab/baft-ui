import {Component, computed, input} from '@angular/core';
import {progressRingModel} from '../shared/progress-ring';

@Component({selector: 'baft-progress-ring', standalone: true, template: `@let m = model();
  <div class="bf-progress-ring" [attr.data-indeterminate]="m.progress === null || null">
    <div class="bf-ring-graphic" role="progressbar" [attr.aria-label]="label()" aria-valuemin="0"
      [attr.aria-valuemax]="m.progress?.max ?? null" [attr.aria-valuenow]="m.progress?.value ?? null" [attr.aria-valuetext]="m.text">
      <svg viewBox="0 0 40 40" aria-hidden="true"><circle class="bf-ring-track" cx="20" cy="20" r="16"/>
        <circle class="bf-ring-fill" cx="20" cy="20" r="16" pathLength="100"
          [attr.stroke-dasharray]="m.fraction === null ? '25 75' : '100'" [attr.stroke-dashoffset]="m.fraction === null ? 0 : 100 - m.fraction * 100"/></svg>
      <span aria-hidden="true">{{m.fraction === null ? '…' : m.text}}</span>
    </div><span class="bf-ring-label">{{label()}}</span>
  </div>`})
export class BaftProgressRingComponent {
  readonly label = input.required<string>(); readonly value = input<number | null>(null);
  readonly max = input(100); readonly locale = input('fa');
  protected readonly model = computed(() => progressRingModel(this.value(), this.max(), this.locale()));
}
