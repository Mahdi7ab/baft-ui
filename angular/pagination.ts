import {Component, computed, input, output} from '@angular/core';
import {paginationLabels, paginationModel} from '../shared/pagination';

@Component({selector: 'baft-pagination', standalone: true, template: `
  @let m = model(); @let t = labels();
  <nav class="bf-pagination" [attr.aria-label]="label() || t.navigation">
    <button type="button" [disabled]="disabled()" [attr.aria-disabled]="!m.previous ? 'true' : null" [attr.tabindex]="m.previous ? null : -1"
      [attr.aria-label]="t.previous" (click)="m.previous && pageChange.emit(m.current - 1)">
      <svg class="bf-page-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span class="bf-page-label">{{t.previous}}</span></button>
    @for (entry of m.layoutItems; track entry.key) { @let item = entry.item;
      @if (isPage(item)) { <button type="button" [disabled]="disabled()" [attr.aria-label]="item === m.current ? t.current(item, m.total) : t.page(item)"
        [attr.data-page-layout]="entry.layout || null" [attr.data-page-edge]="entry.edge || null"
        [attr.data-page-total]="item === m.current ? t.format.format(m.total) : null"
        [attr.aria-current]="item === m.current ? 'page' : null" (click)="select(item, m.current)">{{t.format.format(item)}}</button> }
      @else { <span class="bf-page-gap" [attr.data-page-layout]="entry.layout" aria-hidden="true">…</span> }
    }
    <button type="button" [disabled]="disabled()" [attr.aria-disabled]="!m.next ? 'true' : null" [attr.tabindex]="m.next ? null : -1"
      [attr.aria-label]="t.next" (click)="m.next && pageChange.emit(m.current + 1)">
      <span class="bf-page-label">{{t.next}}</span><svg class="bf-page-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
    @if (m.total > 0) {<span class="bf-page-position" aria-hidden="true">{{t.current(m.current, m.total)}}</span>}
  </nav>`})
export class BaftPaginationComponent {
  readonly page = input(1); readonly totalPages = input.required<number>(); readonly siblings = input(1);
  readonly locale = input('fa'); readonly label = input(''); readonly disabled = input(false);
  readonly pageChange = output<number>();
  protected readonly model = computed(() => paginationModel(this.page(), this.totalPages(), this.siblings()));
  protected readonly labels = computed(() => paginationLabels(this.locale()));
  protected isPage(item: number | string): item is number { return typeof item === 'number'; }
  protected select(page: number, current: number) { if (page !== current) this.pageChange.emit(page); }
}
