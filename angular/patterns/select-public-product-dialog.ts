import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { DialogFrameComponent } from './dialog-frame';
import { catalogView, type PublicProduct } from './catalog';
export type { PublicProduct } from './catalog';
@Component({
  selector: 'app-select-public-product-dialog', standalone: true, imports: [DialogFrameComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <baft-dialog-frame [heading]="title()" (dismissed)="dismissed.emit()">
      <button type="button" (click)="dismissed.emit()">بستن</button>
      @if (errorMessage()) { <p role="alert">{{errorMessage()}} <button type="button" [disabled]="isLoading()" (click)="retry.emit()">تلاش دوباره</button></p> }
      @if (isLoading()) { <p role="status">در حال دریافت محصولات…</p> }
      @if (!isLoading() || products().length) {
        @if (view().supplier; as supplier) {
          <button type="button" (click)="vendor.set(null)">بازگشت به تأمین‌کنندگان</button><h3>{{supplier.name}}</h3>
          <label>جست‌وجوی محصول <input #q type="search" [value]="search()" (input)="search.set(q.value)"></label>
          @for (g of view().groups; track g.key) { <section><h4>{{g.name}} ({{g.products.length}})</h4><div class="baft-catalog-list">
            @for (p of g.products; track p.id) { <button type="button" (click)="selected.emit(p)">
              @if (p.imageUrl) { <img [src]="p.imageUrl" alt=""> } <strong>{{p.name}}</strong> <bdi>{{p.code}}</bdi> {{p.unitName}} @if (p.canViewPrice !== false) { {{p.priceLabel}} }
            </button> }</div></section>
          } @empty { <p role="status">محصولی پیدا نشد.</p> }
        } @else {
          <h3>ابتدا تأمین‌کننده را انتخاب کنید</h3><label>جست‌وجوی تأمین‌کننده <input #q type="search" [value]="supplierSearch()" (input)="supplierSearch.set(q.value)"></label>
          <div class="baft-catalog-list">@for (s of view().suppliers; track s.key) { <button type="button" (click)="vendor.set(s.key); search.set('')">{{s.name}} ({{s.count}})</button> }
          @empty { <p role="status">تأمین‌کننده‌ای پیدا نشد.</p> }</div>
        }
      }
      <footer><small>{{products().length}} محصول دریافت‌شده @if (hasMore()) { · جستجو و شمارش هنوز کامل نیست }</small>
        @if (hasMore() && !errorMessage()) { <button type="button" [disabled]="isLoading()" (click)="loadMore.emit()">دریافت محصولات بیشتر</button> }</footer>
    </baft-dialog-frame>
  `,
})
export class SelectPublicProductDialogComponent<T extends PublicProduct> {
  readonly products = input.required<readonly T[]>();
  readonly title = input('انتخاب محصول');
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
}
