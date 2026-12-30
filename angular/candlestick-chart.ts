import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {candlestickModel, type BaftCandle} from '../shared/candlestick-chart';
export type {BaftCandle} from '../shared/candlestick-chart';

@Component({selector: 'baft-candlestick-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-candles" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong>@if (unit()) {<span>{{unit()}}</span>}</figcaption>
    @if (m.error !== null) {<p>{{m.error}}</p>} @else if (!m.rows.length) {<p>{{m.text.empty}}</p>} @else {
      <div class="bf-candles__scroll" role="region" [attr.aria-label]="label()" tabindex="0">
        <div class="bf-candles__chart" aria-hidden="true" [style.min-inline-size]="m.minWidth + 'rem'">
          <div class="bf-candles__axis">@for (tick of m.ticks; track $index) {<span dir="auto" [style.top.%]="tick.y">{{tick.label}}</span>}</div>
          <div class="bf-candles__plot">
            @for (tick of m.ticks; track $index) {<i class="bf-candles__grid" [style.top.%]="tick.y"></i>}
            @for (c of m.candles; track c.date) {<div class="bf-candles__candle" [attr.data-direction]="c.direction" [style.left.%]="c.x">
              <i class="bf-candles__wick" [style.top.%]="c.top" [style.height.%]="c.height"></i>
              <i class="bf-candles__body" [style.top.%]="c.bodyTop" [style.height.%]="c.bodyHeight"></i>
            </div>}
          </div>
          <div class="bf-candles__dates">@for (item of m.labels; track $index) {<span dir="auto"
            [style.left]="'clamp(2.5rem, ' + item.x + '%, calc(100% - 2.5rem))'">{{item.label}}</span>}</div>
        </div>
      </div>
      <ul class="bf-candles__legend">@for (direction of directions; track direction) {<li>
        <i [attr.data-direction]="direction" aria-hidden="true"></i>{{m.text[direction]}}</li>}</ul>
      <p class="bf-candles__hint">{{m.text.scroll}}</p>
      <details><summary>{{m.text.details}}</summary><div class="bf-candles__table" role="region" [attr.aria-label]="m.text.details" tabindex="0"><table>
        <thead><tr>@for (name of headings(m); track name) {<th scope="col">{{name}}</th>}</tr></thead>
        <tbody>@for (row of m.rows; track row.date) {<tr><th scope="row"><time [attr.datetime]="row.date">{{row.dateLabel}}</time></th>
          @for (v of [row.open, row.high, row.low, row.close]; track $index) {<td><bdi>{{v}}</bdi></td>}</tr>}</tbody>
      </table></div></details>
    }
  </figure>`})
export class BaftCandlestickChartComponent {
  readonly label = input.required<string>(); readonly values = input.required<readonly BaftCandle[]>();
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>(); readonly unit = input('');
  protected readonly directions = ['up', 'down', 'flat'] as const;
  protected readonly model = computed(() => candlestickModel(this.values(), this.locale()));
  protected headings(m: ReturnType<typeof candlestickModel>) {return [m.text.date, m.text.open, m.text.high, m.text.low, m.text.close];}
}
