import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {dumbbellModel, type BaftDumbbellPoint} from '../shared/dumbbell-chart';
export type {BaftDumbbellPoint} from '../shared/dumbbell-chart';

@Component({selector: 'baft-dumbbell-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-dumbbell" [attr.lang]="locale()" [attr.dir]="direction()">
    <figcaption>{{label()}}</figcaption>
    @if (m.error !== null) {<p class="bf-dumbbell__empty">{{m.error}}</p>} @else {
      <div class="bf-dumbbell__legend" aria-hidden="true">
        <span><i class="bf-dumbbell__key" data-end="from"></i><bdi>{{fromLabel()}}</bdi></span>
        <span><i class="bf-dumbbell__key" data-end="to"></i><bdi>{{toLabel()}}</bdi></span>
      </div>
      <ul class="bf-dumbbell__rows" role="list">@for (row of m.rows; track row.label) {<li>
        <strong class="bf-dumbbell__label"><bdi>{{row.label}}</bdi></strong>
        <span class="bf-dumbbell__track" aria-hidden="true"><span class="bf-dumbbell__axis">
          @if (row.start !== null) {<i class="bf-dumbbell__link" [style.inset-inline-start.%]="row.start" [style.inline-size.%]="row.width"></i>}
          @if (row.a !== null) {<i class="bf-dumbbell__point" data-end="from" [style.inset-inline-start.%]="row.a"></i>}
          @if (row.b !== null) {<i class="bf-dumbbell__point" data-end="to" [style.inset-inline-start.%]="row.b"></i>}
        </span></span>
        <dl class="bf-dumbbell__values"><div><dt><bdi>{{fromLabel()}}</bdi></dt><dd><bdi>{{row.from}}</bdi></dd></div>
          <div><dt><bdi>{{toLabel()}}</bdi></dt><dd><bdi>{{row.to}}</bdi></dd></div></dl>
      </li>}</ul>
      <p class="bf-dumbbell__scale">{{m.text.scale}} <bdi>{{m.min}} – {{m.max}}</bdi></p>
    }
  </figure>`})
export class BaftDumbbellChartComponent {
  readonly label = input.required<string>(); readonly fromLabel = input.required<string>(); readonly toLabel = input.required<string>();
  readonly points = input.required<readonly BaftDumbbellPoint[]>(); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr' | undefined>();
  protected readonly direction = computed(() => this.dir() ?? (this.locale().toLowerCase().startsWith('fa') ? 'rtl' : 'ltr'));
  protected readonly model = computed(() => dumbbellModel(this.points(), this.locale()));
}
