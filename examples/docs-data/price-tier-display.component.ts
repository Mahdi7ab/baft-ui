import {Component, signal} from '@angular/core';
import {PriceTierDisplayComponent, UiButtonComponent, type PriceTier} from '../../angular';

const number = new Intl.NumberFormat('fa-IR');

// Load styles/tokens.css and styles/pattern-price-tier.css globally in the host application.
@Component({
  selector: 'app-docs-price-tier-example',
  standalone: true,
  imports: [PriceTierDisplayComponent, UiButtonComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: `
    <p>قیمت نمونهٔ هر بسته کاغذ، بر اساس تعداد سفارش</p>
    <app-price-tier-display [tiers]="tiers" unitName="بسته"
      [limit]="showAll() ? tiers.length : 2" [formatPrice]="formatPrice" />
    <button app-button variant="secondary" [attr.aria-pressed]="showAll()" (click)="showAll.set(!showAll())">
      نمایش همهٔ پله‌ها
    </button>
  `,
})
export class PriceTierExampleComponent {
  readonly showAll = signal(false);
  readonly tiers: readonly PriceTier[] = [
    {minQuantity: 1, unitPrice: 120_000},
    {minQuantity: 10, unitPrice: 110_000},
    {minQuantity: 50, unitPrice: 98_000},
  ];
  readonly formatPrice = (value: number) => `${number.format(value)} تومان`;
}
