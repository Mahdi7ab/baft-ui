import {afterRenderEffect, ChangeDetectionStrategy, Component, computed, ElementRef, input, signal, viewChild} from '@angular/core';
import {cohortTableModel, type BaftCohort} from '../shared/cohort-table';
import {observeScrollOverflow} from '../shared/scroll';
export type {BaftCohort} from '../shared/cohort-table';

@Component({selector: 'baft-cohort-table', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  @let m = model(); <figure class="bf-cohort" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong></figcaption>
    @if (m.error !== null) {<p role="status">{{m.error}}</p>} @else if (!m.rows.length || !m.periods.length) {<p>{{m.text.empty}}</p>} @else {
      @if (overflow()) {<p class="bf-cohort__hint">{{m.text.scroll}}</p>}
      <div #scroll class="bf-cohort__scroll" [attr.tabindex]="overflow() ? 0 : null" [attr.role]="overflow() ? 'region' : null"
        [attr.aria-label]="overflow() ? m.text.region : null">
        <table><caption class="bf-visually-hidden">{{label()}}</caption><thead><tr>
          <th scope="col">{{m.text.cohort}}</th><th scope="col">{{m.text.size}}</th>
          @for (period of m.periods; track period) {<th scope="col"><bdi>{{period}}</bdi></th>}
        </tr></thead><tbody>@for (row of m.rows; track row.label) {<tr>
          <th scope="row"><bdi>{{row.label}}</bdi></th><td><bdi>{{row.size}}</bdi></td>
          @for (cell of row.cells; track $index) {<td [attr.data-level]="cell?.level ?? null">
            @if (cell) {<strong><bdi>{{cell.rate}}</bdi></strong>@if (showCounts()) {<small>{{m.text.count}} <bdi>{{cell.count}}</bdi></small>}}
            @else {<span aria-hidden="true">—</span><span class="bf-visually-hidden">{{m.text.missing}}</span>}
          </td>}
        </tr>}</tbody></table>
      </div>
    }
  </figure>`})
export class BaftCohortTableComponent {
  readonly label = input.required<string>(); readonly periods = input.required<readonly string[]>(); readonly cohorts = input.required<readonly BaftCohort[]>();
  readonly showCounts = input(true); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  private readonly scroll = viewChild<ElementRef<HTMLElement>>('scroll');
  protected readonly overflow = signal(false);
  protected readonly model = computed(() => cohortTableModel(this.periods(), this.cohorts(), this.locale()));
  constructor() {afterRenderEffect(cleanup => {
    const element = this.scroll()?.nativeElement;
    if (element) cleanup(observeScrollOverflow(element, value => this.overflow.set(value))); else this.overflow.set(false);
  });}
}
