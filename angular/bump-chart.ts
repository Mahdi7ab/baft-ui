import {afterRenderEffect, ChangeDetectionStrategy, Component, computed, ElementRef, input, signal, viewChild} from '@angular/core';
import {bumpChartModel, type BaftRankSeries} from '../shared/bump-chart';
import {observeScrollOverflow} from '../shared/scroll';
export type {BaftRankSeries} from '../shared/bump-chart';

@Component({selector: 'baft-bump-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  @let m = model(); <figure class="bf-bump" [attr.lang]="locale()" [attr.dir]="m.direction">
    <figcaption><strong>{{label()}}</strong></figcaption>
    @if (m.error !== null) {<p role="status">{{m.error}}</p>} @else {
      <p class="bf-bump__hint">{{m.text.rankHint}}</p>
      <ul class="bf-bump__legend">@for (row of m.rows; track row.index) {<li [attr.data-series]="row.index">
        <i aria-hidden="true"></i><bdi>{{row.label}}</bdi></li>}</ul>
      @if (overflow()) {<p class="bf-bump__hint">{{m.text.scroll}}</p>}
      <div #scroll class="bf-bump__scroll" [attr.tabindex]="overflow() ? 0 : null" [attr.role]="overflow() ? 'region' : null"
        [attr.aria-label]="overflow() ? m.text.region : null">
        <div class="bf-bump__canvas" [style.min-inline-size]="m.minWidth" aria-hidden="true">
          <div class="bf-bump__plot"><div class="bf-bump__axis"><div class="bf-bump__axis-track">
            @for (tick of m.ticks; track tick.label) {<span [style.top.%]="tick.position">{{tick.label}}</span>}
          </div></div><div class="bf-bump__graph"><div class="bf-bump__track">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
              @for (tick of m.ticks; track tick.label) {<line class="bf-bump__grid" x1="0" x2="100" [attr.y1]="tick.position" [attr.y2]="tick.position"/>}
              @for (row of m.rows; track row.index) {<path class="bf-bump__line" [attr.data-series]="row.index" [attr.d]="row.path"/>}
            </svg>
            @for (row of m.rows; track row.index) {@for (point of row.points; track $index) {
              @if (point) {<i class="bf-bump__point" [attr.data-series]="row.index" [style.left.%]="point.x" [style.top.%]="point.y"></i>}
            }}
          </div></div>
          <div class="bf-bump__periods" [style.grid-template-columns]="'repeat(' + m.periods.length + ', minmax(0, 1fr))'">
            @for (period of m.periods; track period) {<bdi>{{period}}</bdi>}
          </div></div>
        </div>
      </div>
      <details class="bf-bump__data"><summary>{{m.text.details}}</summary>
        <div class="bf-bump__data-scroll" tabindex="0" role="region" [attr.aria-label]="m.text.details">
          <table><caption class="bf-visually-hidden">{{label()}}</caption><thead><tr><th scope="col">{{m.text.series}}</th>
            @for (period of m.periods; track period) {<th scope="col"><bdi>{{period}}</bdi></th>}</tr></thead>
            <tbody>@for (row of m.rows; track row.index) {<tr><th scope="row"><bdi>{{row.label}}</bdi></th>
              @for (point of row.points; track $index) {<td><bdi>{{point?.label ?? m.text.missing}}</bdi></td>}</tr>}</tbody>
          </table>
        </div>
      </details>
    }
  </figure>`})
export class BaftBumpChartComponent {
  readonly label = input.required<string>(); readonly periods = input.required<readonly string[]>(); readonly series = input.required<readonly BaftRankSeries[]>();
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  private readonly scroll = viewChild<ElementRef<HTMLElement>>('scroll');
  protected readonly overflow = signal(false);
  protected readonly model = computed(() => bumpChartModel(this.periods(), this.series(), this.locale(), this.dir()));
  constructor() {afterRenderEffect(cleanup => {
    const element = this.scroll()?.nativeElement;
    if (element) cleanup(observeScrollOverflow(element, value => this.overflow.set(value))); else this.overflow.set(false);
  });}
}
