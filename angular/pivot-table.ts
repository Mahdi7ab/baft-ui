import {afterRenderEffect, ChangeDetectionStrategy, Component, computed, ElementRef, input, signal, viewChild} from '@angular/core';
import {NgTemplateOutlet} from '@angular/common';
import {pivotTableModel, type BaftPivotAggregation, type BaftPivotRecord} from '../shared/pivot-table';
import {observeScrollOverflow} from '../shared/scroll';
export type {BaftPivotAggregation, BaftPivotRecord} from '../shared/pivot-table';

@Component({selector: 'baft-pivot-table', standalone: true, imports: [NgTemplateOutlet], changeDetection: ChangeDetectionStrategy.OnPush, template: `
  @let m = model(); <figure class="bf-pivot" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong>@if (m.error === null) {<span>{{m.aggregationLabel}}</span>}</figcaption>
    @if (m.error !== null) {<p role="status">{{m.error}}</p>} @else if (!m.rows.length) {<p>{{m.text.empty}}</p>} @else {
      @if (scrollable()) {<p class="bf-pivot__hint">{{m.text.scroll}}</p>}
      <div #scroll class="bf-pivot__scroll" [attr.tabindex]="scrollable() ? 0 : null"
        [attr.role]="scrollable() ? 'region' : null" [attr.aria-label]="scrollable() ? m.text.region : null">
        <table><caption class="bf-visually-hidden">{{label()}}</caption>
          <thead><tr><th scope="col">{{m.text.row}}</th>@for (column of m.columns; track column) {<th scope="col"><bdi>{{column}}</bdi></th>}
            @if (showTotals()) {<th scope="col">{{m.text.total}}</th>}</tr></thead>
          <tbody>@for (row of m.rows; track row.label) {
            <tr><th scope="row"><bdi>{{row.label}}</bdi></th>@for (value of row.cells; track $index) {<td><ng-container
              *ngTemplateOutlet="cell; context: {$implicit: value, missing: m.text.missing}"/></td>}
              @if (showTotals()) {<td class="bf-pivot__total"><ng-container
                *ngTemplateOutlet="cell; context: {$implicit: row.total, missing: m.text.missing}"/></td>}</tr>
          }</tbody>
          @if (showTotals()) {<tfoot><tr><th scope="row">{{m.text.total}}</th>
            @for (value of m.columnTotals; track $index) {<td><ng-container
              *ngTemplateOutlet="cell; context: {$implicit: value, missing: m.text.missing}"/></td>}
            <td><ng-container *ngTemplateOutlet="cell; context: {$implicit: m.grandTotal, missing: m.text.missing}"/></td></tr></tfoot>}
        </table>
      </div>
      <ng-template #cell let-value let-missing="missing">@if (value === null) {<span aria-hidden="true">—</span>
        <span class="bf-visually-hidden">{{missing}}</span>} @else {<bdi>{{value}}</bdi>}</ng-template>
    }
  </figure>`})
export class BaftPivotTableComponent {
  readonly label = input.required<string>(); readonly records = input.required<readonly BaftPivotRecord[]>();
  readonly aggregation = input<BaftPivotAggregation>('sum'); readonly showTotals = input(true);
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  private readonly scroll = viewChild<ElementRef<HTMLElement>>('scroll');
  protected readonly scrollable = signal(false);
  protected readonly model = computed(() => pivotTableModel(this.records(), this.aggregation(), this.locale()));
  constructor() {
    afterRenderEffect(cleanup => {
      const element = this.scroll()?.nativeElement;
      if (element) cleanup(observeScrollOverflow(element, value => this.scrollable.set(value)));
      else this.scrollable.set(false);
    });
  }
}
