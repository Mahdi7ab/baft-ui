import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {waterfallModel, type BaftWaterfallItem} from '../shared/waterfall-chart';
export type {BaftWaterfallItem} from '../shared/waterfall-chart';

@Component({selector: 'baft-waterfall-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-waterfall" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong>@if (description()) {<span>{{description()}}</span>}</figcaption>
    @if (m.error) {<p class="bf-waterfall__empty">{{m.error}}</p>} @else {
      <ol class="bf-waterfall__rows" role="list">@for (row of m.rows; track $index) {
        <li class="bf-waterfall__row" [attr.data-kind]="row.kind">
          <div class="bf-waterfall__heading"><strong><bdi>{{row.label}}</bdi></strong><span>{{m.text[row.kind]}} <bdi>{{row.value}}</bdi></span></div>
          <div class="bf-waterfall__track" aria-hidden="true"><i class="bf-waterfall__zero" [style.inset-inline-start]="m.zero + '%'"></i>
            <i class="bf-waterfall__bar" [style.inset-inline-start]="row.offset + '%'" [style.inline-size]="row.width + '%'"></i></div>
          <span class="bf-waterfall__balance">{{m.text.balance}} <bdi>{{row.balance}}</bdi></span>
        </li>
      }</ol>
    }
  </figure>`})
export class BaftWaterfallChartComponent {
  readonly label = input.required<string>(); readonly items = input.required<readonly BaftWaterfallItem[]>();
  readonly description = input(''); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => waterfallModel(this.items(), this.locale()));
}
