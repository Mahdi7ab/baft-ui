import {Component, computed, signal, ViewEncapsulation} from '@angular/core';
import {UiButtonComponent, UiCartMenuComponent} from '../../angular';

type Product = {id: string; name: string; quantity: number; unitPrice: number};
const products: readonly Product[] = [
  {id: 'box', name: 'Medium cardboard box', quantity: 2, unitPrice: 85_000},
  {id: 'tape', name: 'Packing tape', quantity: 1, unitPrice: 60_000},
];
const number = new Intl.NumberFormat('en');
const price = (value: number) => `${number.format(value)} tomans`;

// Load styles/tokens.css and styles/navigation.css globally.
@Component({
  selector: 'app-cart-menu-demo',
  standalone: true,
  imports: [UiButtonComponent, UiCartMenuComponent],
  host: {lang: 'en', dir: 'ltr'},
  encapsulation: ViewEncapsulation.None,
  styles: [`
    app-cart-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-cart-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-cart-menu-demo .ui-nav :is(summary, button) { min-block-size: var(--ui-control-touch); }
    app-cart-menu-demo .ui-nav summary { align-content: center; }
  `],
  template: `
    <div #menu>
      <app-cart-menu title="Cart" emptyLabel="Your cart is empty" removeLabel="Remove" checkoutLabel="View cart" [items]="items()" [total]="totalLabel()"
        (remove)="remove($event, menu)" (checkout)="checkout()" />
    </div>
    <p role="status">{{ status() }}</p>
    <button app-button variant="secondary" (click)="reset()">Reset cart</button>
  `,
})
export class CartMenuDemoComponent {
  private readonly cart = signal(products);
  private readonly total = computed(() => this.cart().reduce((sum, product) => sum + product.unitPrice * product.quantity, 0));
  readonly items = computed(() => this.cart().map(product => ({...product, price: price(product.unitPrice)})));
  readonly totalLabel = computed(() => `Cart total: ${price(this.total())}`);
  readonly status = signal('Open the cart to see the sample order items.');

  remove(id: string, menu: HTMLElement) {
    const product = this.cart().find(item => item.id === id);
    if (!product) return;
    // Removing a row can remove the focused button; the disclosure remains available.
    menu.querySelector('summary')?.focus();
    this.cart.update(items => items.filter(item => item.id !== id));
    this.status.set(`${product.name} was removed from the cart.`);
  }

  checkout() {
    this.status.set(`The sample cart total is ${price(this.total())}. No purchase was made.`);
  }

  reset() {
    this.cart.set(products);
    this.status.set('The original items are back in the sample cart.');
  }
}
