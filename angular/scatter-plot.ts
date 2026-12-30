import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {scatterGridPath, scatterPlotModel, type BaftScatterPoint} from '../shared/scatter-plot';
export type {BaftScatterPoint} from '../shared/scatter-plot';

@Component({selector: 'baft-scatter-plot', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-scatter" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong></figcaption>
    @if (m.error) {<p class="bf-comparison-empty">{{m.error}}</p>} @else {
      <div class="bf-scatter__visual" aria-hidden="true"><div class="bf-scatter__axis-title">{{yLabel()}}</div>
        <div class="bf-scatter__plot-row"><div class="bf-scatter__y-axis" [attr.data-constant]="m.yConstant || null"><bdi>{{m.yMax}}</bdi>@if (!m.yConstant) {<bdi>{{m.yMin}}</bdi>}</div>
          <svg class="bf-scatter__plot" viewBox="0 0 100 60" focusable="false"><path [attr.d]="gridPath"/>
            @for (point of m.points; track $index) {<circle [attr.cx]="point.cx" [attr.cy]="point.cy" r="2"/>}
          </svg><div class="bf-scatter__x-axis" [attr.data-constant]="m.xConstant || null"><bdi>{{m.xMin}}</bdi>@if (!m.xConstant) {<bdi>{{m.xMax}}</bdi>}</div></div>
        <div class="bf-scatter__axis-title">{{xLabel()}}</div>
      </div>
      <details class="bf-scatter__data"><summary>{{m.text.details}}</summary><div class="bf-scatter__table-wrap"><table>
        <thead><tr><th scope="col">{{m.text.point}}</th><th scope="col">{{xLabel()}}</th><th scope="col">{{yLabel()}}</th></tr></thead>
        <tbody>@for (point of m.points; track $index) {<tr><th scope="row"><bdi>{{point.label}}</bdi></th><td><bdi>{{point.x}}</bdi></td><td><bdi>{{point.y}}</bdi></td></tr>}</tbody>
      </table></div></details>
    }
  </figure>`})
export class BaftScatterPlotComponent {
  readonly label = input.required<string>(); readonly xLabel = input.required<string>(); readonly yLabel = input.required<string>();
  readonly points = input.required<readonly BaftScatterPoint[]>(); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly gridPath = scatterGridPath;
  protected readonly model = computed(() => scatterPlotModel(this.points(), this.locale()));
}
