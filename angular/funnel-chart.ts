import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {funnelModel, type BaftFunnelStage} from '../shared/funnel-chart';
export type {BaftFunnelStage} from '../shared/funnel-chart';

@Component({selector: 'baft-funnel-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-funnel" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong>@if (description()) {<span>{{description()}}</span>}</figcaption>
    @if (m.error) {<p class="bf-comparison-empty">{{m.error}}</p>} @else {
      <ol class="bf-funnel__rows" role="list">@for (row of m.rows; track $index) {
        <li class="bf-funnel__row"><div class="bf-funnel__heading"><strong><bdi>{{row.label}}</bdi></strong><bdi>{{row.value}}</bdi></div>
          <div class="bf-funnel__track" aria-hidden="true"><i [style.inline-size]="row.width + '%'"></i></div>
          <div class="bf-funnel__details"><span>{{m.text.share}} <bdi>{{row.share}}</bdi></span>
            @if (row.previous !== null) {<span>{{m.text.previous}} <bdi>{{row.previous}}</bdi></span>}</div>
        </li>
      }</ol>
    }
  </figure>`})
export class BaftFunnelChartComponent {
  readonly label = input.required<string>(); readonly stages = input.required<readonly BaftFunnelStage[]>();
  readonly description = input(''); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => funnelModel(this.stages(), this.locale()));
}
