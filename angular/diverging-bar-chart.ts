import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {divergingBarModel, type BaftDivergingBar} from '../shared/diverging-bar-chart';
export type {BaftDivergingBar} from '../shared/diverging-bar-chart';

@Component({selector: 'baft-diverging-bar-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  @let m = model(); <figure class="bf-diverging" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong>@if (description()) {<span>{{description()}}</span>}</figcaption>
    @if (m.error !== null) {<p role="status">{{m.error}}</p>} @else if (!m.rows.length) {<p>{{m.text.empty}}</p>} @else {
      <ul class="bf-diverging__rows" role="list">@for (row of m.rows; track $index) {
        <li><div class="bf-diverging__heading"><bdi>{{row.label}}</bdi><bdi>{{row.formatted}}</bdi></div>
          <div class="bf-diverging__track" aria-hidden="true"><i [attr.data-tone]="row.tone"
            [style.inline-size]="row.width + '%'" [style.inset-inline-start]="(row.tone === 'negative' ? 50 - row.width : 50) + '%'"></i></div></li>
      }</ul>
      <div class="bf-diverging__scale" role="group" [attr.aria-label]="m.text.scale">
        @if (m.hasScale) {<bdi>{{m.min}}</bdi>}<bdi>{{m.zero}}</bdi>@if (m.hasScale) {<bdi>{{m.max}}</bdi>}
      </div>
      <div class="bf-diverging__legend"><span data-tone="negative">{{m.text.negative}}</span><span data-tone="positive">{{m.text.positive}}</span></div>
    }
  </figure>`})
export class BaftDivergingBarChartComponent {
  readonly label = input.required<string>(); readonly values = input.required<readonly BaftDivergingBar[]>();
  readonly description = input(''); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => divergingBarModel(this.values(), this.locale()));
}
