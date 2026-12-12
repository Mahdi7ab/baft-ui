import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {priceTierMessages, type ReportLocale} from '../../shared/patterns/report-locales';

export interface PriceTier { minQuantity: number; unitPrice: number }
@Component({
  selector: 'app-price-tier-display', standalone: true, imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (tiers().length) {
      <section class="baft-pattern-tiers"><strong>{{messages().title}}</strong><dl>
        @for (t of visible(); track t.minQuantity) {
          <div><dt>{{messages().quantity(t.minQuantity, unitName())}}</dt><dd>{{formatPrice()(t.unitPrice)}}</dd></div>
        }
      </dl>@if (visible().length < tiers().length) { <small>{{messages().more(tiers().length - visible().length)}}</small> }</section>
    }
  `,
})
export class PriceTierDisplayComponent {
  readonly locale = input<ReportLocale>('fa');
  readonly tiers = input<readonly PriceTier[]>([]);
  readonly limit = input(2);
  readonly unitName = input('');
  protected readonly messages = computed(() => priceTierMessages[this.locale()]);
  get number() { return this.messages().number; }
  readonly formatPrice = input<(value: number) => string>(value => this.number.format(value));
  readonly visible = computed(() => this.tiers().slice(0, Math.max(0, this.limit())));
}
