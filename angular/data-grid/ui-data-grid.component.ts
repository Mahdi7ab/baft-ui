import { ChangeDetectionStrategy, Component, computed, contentChild, contentChildren, effect, input, model } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { UiGridColumnDirective, UiGridDetailRowDirective } from './ui-grid-templates.directive';

export interface UiGridColumn<T> {
  field: string;
  header: string;
  /** Pixel baseline, or omit for intrinsic size. */
  width?: number;
  fixed?: boolean;
  value?: (row: T) => unknown;
}

@Component({
  selector: 'app-data-grid', standalone: true, imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../../styles/data-grid.css',
  template: `<div class="ui-data-grid"><table role="table" [attr.aria-label]="label()" [attr.aria-busy]="loading()" [style.grid-template-columns]="tracks()">
    <thead role="rowgroup"><tr role="row">
      @if (detail()) { <th role="columnheader" scope="col" aria-label="جزئیات"></th> }
      @for (c of resolved(); track c.field) { <th role="columnheader" scope="col">{{ c.header }}</th> }
    </tr></thead>
    <tbody role="rowgroup">
      @if (state() !== null) {
        <tr role="row"><td role="cell" class="ui-grid-span" [attr.colspan]="span()"><div [attr.role]="loadError() ? 'alert' : 'status'">{{ state() }}</div></td></tr>
      } @else {
        @for (row of rows(); track rowKey()(row)) {
          <tr role="row">
            @if (detail()) { <td role="cell" class="ui-grid-toggle-cell">
              @if (!detailRowDisabled()?.(row)) {
                <button type="button" [attr.aria-expanded]="expandedRow() === row" [attr.aria-controls]="expandedRow() === row ? detailId : null"
                  [attr.aria-label]="(expandedRow() === row ? 'بستن جزئیات ' : 'باز کردن جزئیات ') + (detailRowLabel()?.(row) ?? rowKey()(row))"
                  (click)="expandedRow.set(expandedRow() === row ? null : row)"><span aria-hidden="true">{{ expandedRow() === row ? '−' : '+' }}</span></button>
              }
            </td> }
            @for (c of resolved(); track c.field) {
              <td role="cell">@if (c.template) {
                <ng-container [ngTemplateOutlet]="c.template" [ngTemplateOutletContext]="{ $implicit: row }" />
              } @else { {{ cell(row, c) }} }</td>
            }
          </tr>
          @if (detail(); as d) { @if (expandedRow() === row && !detailRowDisabled()?.(row)) {
            <tr role="row"><td role="cell" class="ui-grid-span ui-grid-detail" [attr.colspan]="span()" [id]="detailId">
              <ng-container [ngTemplateOutlet]="d.template" [ngTemplateOutletContext]="{ $implicit: row }" />
            </td></tr>
          } }
        }
      }
    </tbody>
  </table></div>`,
})
export class UiDataGridComponent<T extends object> {
  private static nextId = 0;
  readonly detailId = `baft-grid-detail-${UiDataGridComponent.nextId++}`;
  readonly rows = input.required<readonly T[]>();
  readonly rowKey = input.required<(row: T) => string | number>();
  readonly columns = input<readonly UiGridColumn<T>[]>([]);
  readonly label = input('جدول داده‌ها');
  readonly loading = input(false);
  readonly loadError = input<string | null>(null);
  readonly loadingText = input('در حال دریافت اطلاعات');
  readonly emptyText = input('هنوز اطلاعاتی وجود ندارد');
  readonly expandedRow = model<T | null>(null);
  readonly detailRowDisabled = input<(row: T) => boolean>();
  readonly detailRowLabel = input<(row: T) => string>();
  readonly detail = contentChild<UiGridDetailRowDirective<T>>(UiGridDetailRowDirective);
  private readonly projected = contentChildren<UiGridColumnDirective<T>>(UiGridColumnDirective);
  protected readonly resolved = computed(() => [
    ...this.columns().map(c => ({...c, template: null})),
    ...this.projected().map(c => ({ field: c.uiGridColumn(), header: c.header(), width: c.width(), fixed: c.fixed(), template: c.template })),
  ]);
  protected readonly tracks = computed(() => {
    const columns = this.resolved();
    const widths = columns.map(c => Number.isFinite(c.width) && c.width! > 0 ? c.width : undefined);
    const hasAuto = widths.includes(undefined);
    const tracks = columns.map((c, i) => widths[i] === undefined ? 'minmax(max-content, auto)' : !hasAuto && !c.fixed ? `minmax(${widths[i]}px, auto)` : `${widths[i]}px`);
    if (this.detail()) tracks.unshift('3rem');
    return tracks.join(' ');
  });
  protected readonly span = computed(() => Math.max(1, this.resolved().length + Number(!!this.detail())));
  protected readonly state = computed(() => this.loadError() || (this.loading() ? this.loadingText() : !this.rows().length ? this.emptyText() : null));
  protected cell(row: T, column: UiGridColumn<T>) {
    return column.value ? column.value(row) : (row as Record<string, unknown>)[column.field];
  }
  constructor() {
    effect(() => {
      const row = this.expandedRow();
      if (row !== null && (!this.detail() || this.state() !== null || !this.rows().includes(row) || this.detailRowDisabled()?.(row))) this.expandedRow.set(null);
    });
  }
}
