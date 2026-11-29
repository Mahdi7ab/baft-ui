import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {SelectPublicProductDialogComponent, UiButtonComponent, type PublicProduct} from '../../angular';

const products: readonly PublicProduct[] = [
  {id: 1, vendorKey: 'sepid', vendorName: 'کاغذ سپید', categoryName: 'کاغذ چاپ', name: 'کاغذ چاپ آ۴', code: 'P-A4', unitName: 'بسته', priceLabel: '۲۸۰٬۰۰۰ تومان'},
  {id: 2, vendorKey: 'sepid', vendorName: 'کاغذ سپید', categoryName: 'کاغذ چاپ', name: 'کاغذ چاپ آ۳', code: 'P-A3', unitName: 'بسته', priceLabel: '۵۴۰٬۰۰۰ تومان'},
  {id: 3, vendorKey: 'karan', vendorName: 'ملزومات کاران', categoryName: 'بسته‌بندی', name: 'پاکت پستی', code: 'E-20', unitName: 'عدد', canViewPrice: false},
];

// Load styles/tokens.css, styles/pattern-dialog.css and styles/pattern-catalog.css globally in the host application.
@Component({
  selector: 'app-docs-select-public-product-dialog-demo',
  standalone: true,
  imports: [SelectPublicProductDialogComponent, UiButtonComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="select-public-product-dialog">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="select-public-product-dialog" (click)="open.set(true)">
        انتخاب محصول از فهرست عمومی
      </button>
      <p role="status" style="color: var(--ui-text-muted)">
        @if (selected(); as product) {
          محصول انتخاب‌شده: {{ product.name }} از {{ product.vendorName }}.
        } @else { هنوز محصولی انتخاب نشده است. }
      </p>
      @if (open()) {
        <app-select-public-product-dialog [products]="products" title="انتخاب محصول از فهرست عمومی"
          (dismissed)="close()" (selected)="select($event)" />
      }
    </div>
  `,
})
export class SelectPublicProductDialogDemo {
  private readonly injector = inject(Injector);
  private readonly opener = viewChild.required<UiButtonComponent, ElementRef<HTMLButtonElement>>('opener', {read: ElementRef});
  readonly open = signal(false);
  readonly selected = signal<PublicProduct | null>(null);
  readonly products = products;

  close() {
    this.open.set(false);
    // Restore focus after the modal has been removed, not while the opener is inert.
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});
  }

  select(product: PublicProduct) {
    this.selected.set(product);
    this.close();
  }
}
