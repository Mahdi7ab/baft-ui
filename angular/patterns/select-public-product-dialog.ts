import { afterNextRender, ChangeDetectionStrategy, Component, computed, ElementRef, inject, Injector, input, output, signal, viewChild } from '@angular/core';
import { DialogFrameComponent } from './dialog-frame';
import { catalogView, type PublicProduct } from './catalog';
import { feedbackLabels, type FeedbackLocale } from '../../shared/feedback/pattern-labels';
export type { PublicProduct } from './catalog';
@Component({
  selector: 'app-select-public-product-dialog', standalone: true, imports: [DialogFrameComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let l = labels();
    <baft-dialog-frame [heading]="title() ?? l.productTitle" [lang]="locale()" (dismissed)="dismissed.emit()">
      <button type="button" (click)="dismissed.emit()">{{l.close}}</button>
      @if (errorMessage()) { <p role="alert">{{errorMessage()}} <button type="button" [disabled]="isLoading()" (click)="retry.emit()">{{l.retry}}</button></p> }
      @if (isLoading()) { <p role="status">{{l.loading}}</p> }
      @if (!isLoading() || products().length) {
        @if (view().supplier; as supplier) {
          <button type="button" (click)="switchVendor(null)">{{l.back}}</button><h3>{{supplier.name}}</h3>
          <label>{{l.productSearch}} <input #searchField #q type="search" [value]="search()" (input)="search.set(q.value)"></label>
          @for (g of view().groups; track g.key) { <section><h4>{{g.name}} ({{g.products.length}})</h4><div class="baft-catalog-list">
            @for (p of g.products; track p.id) { <button type="button" (click)="selected.emit(p)">
              @if (p.imageUrl) { <img [src]="p.imageUrl" alt=""> } <strong>{{p.name}}</strong> <bdi>{{p.code}}</bdi> {{p.unitName}} @if (p.canViewPrice !== false) { {{p.priceLabel}} }
            </button> }</div></section>
          } @empty { <p role="status">{{l.noProducts}}</p> }
        } @else {
          <h3>{{l.chooseSupplier}}</h3><label>{{l.supplierSearch}} <input #searchField #q type="search" [value]="supplierSearch()" (input)="supplierSearch.set(q.value)"></label>
          <div class="baft-catalog-list">@for (s of view().suppliers; track s.key) { <button type="button" (click)="switchVendor(s.key)">{{s.name}} ({{s.count}})</button> }
          @empty { <p role="status">{{l.noSuppliers}}</p> }</div>
        }
      }
      <footer><small>{{products().length}} {{l.loaded}} @if (hasMore()) { · {{l.incomplete}} }</small>
        @if (hasMore() && !errorMessage()) { <button type="button" [disabled]="isLoading()" (click)="loadMore.emit()">{{l.loadMore}}</button> }</footer>
    </baft-dialog-frame>
  `,
})
export class SelectPublicProductDialogComponent<T extends PublicProduct> {
  readonly products = input.required<readonly T[]>();
  readonly title = input<string>();
  readonly locale = input<FeedbackLocale>('fa');
  protected readonly labels = computed(() => feedbackLabels(this.locale()));
  private readonly injector = inject(Injector);
  private readonly searchField = viewChild<ElementRef<HTMLInputElement>>('searchField');
  readonly isLoading = input(false);
  readonly hasMore = input(false);
  readonly errorMessage = input('');
  readonly selected = output<T>();
  readonly dismissed = output<void>();
  readonly retry = output<void>();
  readonly loadMore = output<void>();
  protected readonly vendor = signal<string|null>(null);
  protected readonly supplierSearch = signal('');
  protected readonly search = signal('');
  protected readonly view = computed(() => catalogView(this.products(),this.vendor(),this.supplierSearch(),this.search()));
  protected switchVendor(key: string | null) {
    this.vendor.set(key);
    if (key !== null) this.search.set('');
    afterNextRender(() => this.searchField()?.nativeElement.focus(), {injector: this.injector});
  }
}
