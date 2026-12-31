import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {rangeBandModel, type BaftRangeBandPoint} from '../shared/range-band-chart';
export type {BaftRangeBandPoint} from '../shared/range-band-chart';

@Component({selector: 'baft-range-band-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-range-band" [attr.lang]="locale()" [attr.dir]="direction()">
    <figcaption>{{label()}}</figcaption>
    @if (m.error !== null) {<p class="bf-range-band__empty">{{m.error}}</p>} @else {
      <div class="bf-range-band__legend"><span><i data-key="range" aria-hidden="true"></i>{{m.text.range}}</span>
        @if (m.hasValue) {<span><i data-key="value" aria-hidden="true"></i>{{m.text.value}}</span>}</div>
      <div class="bf-range-band__plot" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          @for (y of grid; track y) {<line class="bf-range-band__grid" x1="5" x2="95" [attr.y1]="y" [attr.y2]="y"/>}
          @for (band of m.bands; track $index) {<g><path class="bf-range-band__area" [attr.d]="band.area"/>
            <path class="bf-range-band__edge" [attr.d]="band.lower"/><path class="bf-range-band__edge" [attr.d]="band.upper"/></g>}
          @for (r of m.rows; track r.label) { @if (r.lowY !== null) {<g class="bf-range-band__interval">
            <line [attr.x1]="r.x" [attr.x2]="r.x" [attr.y1]="r.lowY" [attr.y2]="r.highY"/>
            <line [attr.x1]="r.x - 1.2" [attr.x2]="r.x + 1.2" [attr.y1]="r.lowY" [attr.y2]="r.lowY"/>
            @if (r.lowY !== r.highY) {<line [attr.x1]="r.x - 1.2" [attr.x2]="r.x + 1.2" [attr.y1]="r.highY" [attr.y2]="r.highY"/>}
          </g>} }
          @for (path of m.values; track $index) {<path class="bf-range-band__line" [attr.d]="path"/>}
        </svg>
        @for (r of m.rows; track r.label) { @if (r.valueY !== null) {<i class="bf-range-band__point"
          [style.left.%]="r.x" [style.top.%]="r.valueY"></i>} }
      </div>
      <p class="bf-range-band__scale">{{m.text.scale}} <bdi>{{m.min}} – {{m.max}}</bdi></p>
      <div class="bf-range-band__ends" aria-hidden="true"><bdi>{{m.rows[0].label}}</bdi>
        @if (m.rows.length > 1) {<bdi>{{m.rows[m.rows.length - 1].label}}</bdi>}</div>
      <details class="bf-range-band__data"><summary>{{m.text.data}}</summary>
        <table><caption class="bf-range-band__caption">{{label()}}</caption>
          <thead><tr><th scope="col">{{m.text.category}}</th><th scope="col">{{m.text.low}}</th><th scope="col">{{m.text.high}}</th>
            @if (m.hasValue) {<th scope="col">{{m.text.value}}</th>}</tr></thead>
          <tbody>@for (r of m.rows; track r.label) {<tr><th scope="row"><bdi>{{r.label}}</bdi></th>
            <td><bdi>{{r.low}}</bdi></td><td><bdi>{{r.high}}</bdi></td>
            @if (m.hasValue) {<td><bdi>{{r.value}}</bdi></td>}</tr>}</tbody>
        </table>
      </details>
    }
  </figure>`})
export class BaftRangeBandChartComponent {
  readonly label = input.required<string>(); readonly points = input.required<readonly BaftRangeBandPoint[]>();
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly grid = [8, 29, 50, 71, 92];
  protected readonly direction = computed(() => this.dir() ?? (this.locale().toLowerCase().startsWith('fa') ? 'rtl' : 'ltr'));
  protected readonly model = computed(() => rangeBandModel(this.points(), this.locale(), this.direction() === 'rtl'));
}
