import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {radarModel, type BaftRadarSeries} from '../shared/radar-chart';
export type {BaftRadarSeries} from '../shared/radar-chart';

@Component({selector: 'baft-radar-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-radar" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong></figcaption>
    @if (m.error !== null) {<p class="bf-chart-empty">{{m.error}}</p>} @else {
      <p class="bf-radar__scale">{{m.text.scale}} <bdi>{{m.zero}}–{{m.scale}}</bdi></p>
      <svg class="bf-radar__plot" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
        @for (ring of m.rings; track $index) {<polygon class="bf-radar__grid" [attr.points]="ring"/>}
        @for (s of m.spokes; track $index) {<g><line class="bf-radar__grid" x1="120" y1="120" [attr.x2]="s.end.x" [attr.y2]="s.end.y"/>
          <text [attr.x]="s.labelAt.x" [attr.y]="s.labelAt.y" text-anchor="middle" dominant-baseline="central">{{s.index}}</text></g>}
        @for (p of m.plots; track $index) {<polygon class="bf-radar__series" [attr.data-series]="$index" [attr.points]="p.points"/>}
      </svg>
      <ul class="bf-radar__legend">@for (p of m.plots; track $index) {<li [attr.data-series]="$index"><i aria-hidden="true"></i><bdi>{{p.label}}</bdi></li>}</ul>
      <div class="bf-radar__axes"><strong>{{m.text.axes}}</strong><ol>@for (s of m.spokes; track $index) {
        <li><bdi>{{s.index}}</bdi><span>{{s.label}}</span></li>}</ol></div>
      <details><summary>{{m.text.details}}</summary><div class="bf-radar__table" role="region" [attr.aria-label]="m.text.details" tabindex="0">
        <table><thead><tr><th scope="col">{{m.text.axis}}</th>@for (p of m.plots; track $index) {<th scope="col"><bdi>{{p.label}}</bdi></th>}</tr></thead>
          <tbody>@for (s of m.spokes; track $index) {<tr><th scope="row">{{s.label}}</th>
            @for (p of m.plots; track $index) {<td><bdi>{{p.values[$index]}}</bdi></td>}</tr>}</tbody></table>
      </div><p class="bf-radar__scale">{{m.text.scroll}}</p></details>
    }
  </figure>`})
export class BaftRadarChartComponent {
  readonly label = input.required<string>(); readonly axes = input.required<readonly string[]>();
  readonly series = input.required<readonly BaftRadarSeries[]>(); readonly max = input(100);
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => radarModel(this.axes(), this.series(), this.max(), this.locale()));
}
