import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {boxPlotModel, type BaftBoxSummary} from '../shared/box-plot';
export type {BaftBoxSummary} from '../shared/box-plot';

@Component({selector: 'baft-box-plot', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-box-plot" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong>@if (description()) {<span>{{description()}}</span>}</figcaption>
    @if (m.error) {<p class="bf-comparison-empty">{{m.error}}</p>} @else {
      <div class="bf-box-plot__graphic" aria-hidden="true">
        <i class="bf-box-plot__whisker" [style.inset-inline-start]="m.points![0].position + '%'" [style.inline-size]="(m.points![4].position - m.points![0].position) + '%'"></i>
        <i class="bf-box-plot__box" [style.inset-inline-start]="m.points![1].position + '%'" [style.inline-size]="(m.points![3].position - m.points![1].position) + '%'"></i>
        @for (point of [m.points![0], m.points![2], m.points![4]]; track $index) {<i class="bf-box-plot__mark" [style.inset-inline-start]="point.position + '%'"></i>}
        @for (point of m.outliers; track $index) {<i class="bf-box-plot__outlier" [style.inset-inline-start]="point.position + '%'"></i>}
      </div>
      <dl class="bf-box-plot__values">@for (point of m.points; track $index) {<div><dt>{{point.label}}</dt><dd><bdi>{{point.value}}</bdi></dd></div>}
        @if (m.outliers!.length) {<div><dt>{{m.text.outliers}}</dt><dd>@for (point of m.outliers; track $index; let last = $last) {<bdi>{{point.value}}</bdi>@if (!last) {, }}</dd></div>}
      </dl>
    }
  </figure>`})
export class BaftBoxPlotComponent {
  readonly label = input.required<string>(); readonly summary = input.required<BaftBoxSummary>();
  readonly description = input(''); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => boxPlotModel(this.summary(), this.locale()));
}
