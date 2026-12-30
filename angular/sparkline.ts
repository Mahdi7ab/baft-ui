import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {sparklineModel, sparklineText, type BaftSparklineValue} from '../shared/sparkline';

@Component({selector: 'baft-sparkline', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  @let m = model(); @let t = text();
  <figure class="bf-sparkline"><figcaption><span>{{label()}}</span><span class="bf-sparkline-value" aria-hidden="true">{{t.value}}</span></figcaption>
    @if (m.count) { <svg viewBox="0 0 160 44" preserveAspectRatio="none" aria-hidden="true">
      <path [attr.d]="m.path"/> @for (dot of m.dots; track $index) { <circle [attr.cx]="dot.x" [attr.cy]="dot.y" r="2"/> }
    </svg> }
    <span class="bf-compact-sr">{{t.summary}}</span>
  </figure>`})
export class BaftSparklineComponent {
  readonly label = input.required<string>();
  readonly values = input.required<readonly BaftSparklineValue[]>();
  readonly locale = input('fa');
  protected readonly model = computed(() => sparklineModel(this.values()));
  protected readonly text = computed(() => sparklineText(this.model(), this.locale()));
}
