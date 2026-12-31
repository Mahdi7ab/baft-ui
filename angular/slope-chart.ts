import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {slopeChartModel, type BaftSlopeSeries} from '../shared/slope-chart';
export type {BaftSlopeSeries} from '../shared/slope-chart';

@Component({selector: 'baft-slope-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-slope" [attr.lang]="locale()" [attr.dir]="m.direction">
    <figcaption>{{label()}}</figcaption>
    @if (m.error !== null) {<p class="bf-slope__message">{{m.error}}</p>} @else {
      <div class="bf-slope__periods" aria-hidden="true">
        @for (period of m.periods; track $index) {<bdi>{{period}}</bdi>}
      </div>
      <div class="bf-slope__plot" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
          @for (row of m.rows; track row.index) {
            @if (row.path) {<path class="bf-slope__line" [attr.data-series]="row.index" [attr.d]="row.path"/>}
          }
        </svg>
        @for (row of m.rows; track row.index) {
          @if (row.startY !== null) {<i class="bf-slope__point" [attr.data-series]="row.index" [style.left.%]="m.startX" [style.top.%]="row.startY"></i>}
          @if (row.endY !== null) {<i class="bf-slope__point" [attr.data-series]="row.index" [style.left.%]="m.endX" [style.top.%]="row.endY"></i>}
        }
      </div>
      <p class="bf-slope__scale">{{m.text.scale}} <bdi>{{m.min}} – {{m.max}}</bdi></p>
      <table class="bf-slope__table"><caption class="bf-visually-hidden">{{label()}}</caption>
        <thead><tr><th scope="col">{{m.text.series}}</th>
          @for (period of m.periods; track $index) {<th scope="col"><bdi>{{period}}</bdi></th>}
        </tr></thead>
        <tbody>@for (row of m.rows; track row.index) {
          <tr><th scope="row"><i class="bf-slope__key" [attr.data-series]="row.index" aria-hidden="true"></i><bdi>{{row.label}}</bdi></th>
            <td><bdi>{{row.start}}</bdi></td><td><bdi>{{row.end}}</bdi></td></tr>
        }</tbody>
      </table>
    }
  </figure>`})
export class BaftSlopeChartComponent {
  readonly label = input.required<string>(); readonly periods = input.required<readonly [string, string]>();
  readonly series = input.required<readonly BaftSlopeSeries[]>(); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr' | undefined>();
  protected readonly model = computed(() => slopeChartModel(this.periods(), this.series(), this.locale(), this.dir()));
}
