import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {paretoModel, type BaftParetoItem} from '../shared/pareto-chart';
export type {BaftParetoItem} from '../shared/pareto-chart';

@Component({selector: 'baft-pareto-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-pareto" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong></figcaption>
    @if (m.error !== null) {<p class="bf-chart-empty">{{m.error}}</p>} @else {
      <p class="bf-pareto__total">{{m.text.total}} <bdi>{{m.total}}</bdi></p>
      <div class="bf-pareto__legend"><span><i class="bf-pareto__key-bar"></i>{{m.text.bars}} <bdi>{{m.zero}}–{{m.max}}</bdi></span>
        <span><i class="bf-pareto__key-line"></i>{{m.text.line}} <bdi>{{m.none}}–{{m.full}}</bdi></span></div>
      <div class="bf-pareto__plot">
        <div class="bf-pareto__scale" aria-hidden="true"><bdi>{{m.max}}</bdi><bdi>{{m.zero}}</bdi></div>
        <div class="bf-pareto__scroll" role="region" [attr.aria-label]="label()" tabindex="0">
          <div class="bf-pareto__canvas" [style.--bf-pareto-count]="m.rows.length">
            <svg [attr.viewBox]="'0 0 ' + m.width + ' 120'" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path class="bf-pareto__grid" [attr.d]="'M0 10H' + m.width + ' M0 60H' + m.width + ' M0 110H' + m.width"/>
              @for (row of m.rows; track $index) {<rect class="bf-pareto__bar" [attr.x]="8 + $index * 40" [attr.y]="110 - row.height * 100" width="24" [attr.height]="row.height * 100"/>}
              <path class="bf-pareto__halo" [attr.d]="m.line"/><path class="bf-pareto__line" [attr.d]="m.line"/><path class="bf-pareto__dots" [attr.d]="m.dots"/>
            </svg>
            <div class="bf-pareto__labels" aria-hidden="true" [style.grid-template-columns]="'repeat(' + m.rows.length + ', minmax(0, 1fr))'">
              @for (row of m.rows; track $index) {<span><bdi>{{row.label}}</bdi><bdi>{{row.value}}</bdi></span>}
            </div>
          </div>
        </div>
        <div class="bf-pareto__scale" aria-hidden="true"><bdi>{{m.full}}</bdi><bdi>{{m.none}}</bdi></div>
      </div>
      @if (m.rows.length > 1) {<p class="bf-pareto__hint">{{m.text.scroll}}</p>}
      <details class="bf-pareto__data"><summary>{{m.text.details}}</summary><div class="bf-pareto__table"><table>
        <thead><tr><th scope="col">{{m.text.category}}</th><th scope="col">{{m.text.value}}</th><th scope="col">{{m.text.share}}</th></tr></thead>
        <tbody>@for (row of m.rows; track $index) {<tr><th scope="row"><bdi>{{row.label}}</bdi></th><td><bdi>{{row.value}}</bdi></td><td><bdi>{{row.share}}</bdi></td></tr>}</tbody>
      </table></div></details>
    }
  </figure>`})
export class BaftParetoChartComponent {
  readonly label = input.required<string>(); readonly items = input.required<readonly BaftParetoItem[]>();
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => paretoModel(this.items(), this.locale()));
}
