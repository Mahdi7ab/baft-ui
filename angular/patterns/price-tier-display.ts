import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
export interface PriceTier { minQuantity: number; unitPrice: number }
@Component({
  selector: 'app-price-tier-display', standalone: true, imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (tiers().length) {
      <section class="baft-pattern-tiers" dir="rtl"><strong>فروش پلکانی</strong><dl>
        @for (t of visible(); track t.minQuantity) {
          <div><dt>از {{number.format(t.minQuantity)}} {{unitName() || 'واحد'}}</dt><dd>{{formatPrice()(t.unitPrice)}}</dd></div>
        }
      </dl>@if (visible().length < tiers().length) { <small>{{number.format(tiers().length-visible().length)}} قیمت دیگر در جزئیات محصول</small> }</section>
    }
  `,
})
export class PriceTierDisplayComponent {
  readonly tiers = input<readonly PriceTier[]>([]);
  readonly limit = input(2);
  readonly unitName = input('');
  readonly number = new Intl.NumberFormat('fa-IR');
  readonly formatPrice = input<(value: number) => string>(this.number.format);
  readonly visible = computed(() => this.tiers().slice(0, Math.max(0, this.limit())));
}
