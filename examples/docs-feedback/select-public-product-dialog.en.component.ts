import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {SelectPublicProductDialogComponent, UiButtonComponent, type PublicProduct} from '../../angular';

const products: readonly PublicProduct[] = [
  {id: 1, vendorKey: 'sepid', vendorName: 'Sepid Paper', categoryName: 'Printer paper', name: 'A4 printer paper', code: 'P-A4', unitName: 'Closed', priceLabel: '280,000 tomans'},
  {id: 2, vendorKey: 'sepid', vendorName: 'Sepid Paper', categoryName: 'Printer paper', name: 'A3 printer paper', code: 'P-A3', unitName: 'Closed', priceLabel: '540,000 tomans'},
  {id: 3, vendorKey: 'karan', vendorName: 'Karan Supplies', categoryName: 'Packing', name: 'Mailing envelope', code: 'E-20', unitName: 'item', canViewPrice: false},
];

// Load styles/tokens.css, styles/pattern-dialog.css and styles/pattern-catalog.css globally in the host application.
@Component({
  selector: 'app-docs-select-public-product-dialog-demo',
  standalone: true,
  imports: [SelectPublicProductDialogComponent, UiButtonComponent],
  template: `
    <div lang="en" dir="ltr" data-example="select-public-product-dialog">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="select-public-product-dialog" (click)="open.set(true)">
        Choose a product from the public catalog
      </button>
      <p role="status" style="color: var(--ui-text-muted)">
        @if (selected(); as product) {
          Selected product: {{ product.name }} from {{ product.vendorName }}.
        } @else { No product selected yet. }
      </p>
      @if (open()) {
        <app-select-public-product-dialog locale="en" [products]="products" title="Choose a product from the public catalog"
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
