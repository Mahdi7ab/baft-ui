import {Component, signal} from '@angular/core';
import {PriceTierDisplayComponent, UiButtonComponent, type PriceTier} from '../../angular';

const number = new Intl.NumberFormat('en');

// Load styles/tokens.css and styles/pattern-price-tier.css globally in the host application.
@Component({
  selector: 'app-docs-price-tier-example',
  standalone: true,
  imports: [PriceTierDisplayComponent, UiButtonComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: `
    <p>Sample price per pack of paper by order quantity</p>
    <app-price-tier-display locale="en" [tiers]="tiers" unitName="pk."
      [limit]="showAll() ? tiers.length : 2" [formatPrice]="formatPrice" />
    <button app-button variant="secondary" [attr.aria-pressed]="showAll()" (click)="showAll.set(!showAll())">
      Show all tiers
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
  readonly formatPrice = (value: number) => `${number.format(value)} tomans`;
}
