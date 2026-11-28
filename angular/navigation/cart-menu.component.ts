import { ChangeDetectionStrategy, Component, input, output, computed } from '@angular/core';
export interface CartMenuItem { id: string; name: string; quantity: number; price: string; image?: string; }
@Component({
  selector: 'app-cart-menu', standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <details class="ui-nav"><summary>{{ title() }} ({{ count() }})</summary>
      <div class="ui-nav-panel ui-nav-stack">
        @for (item of items(); track item.id) {
          <div class="ui-nav-row">@if (item.image) { <img [src]="item.image" alt=""> }
            <span>{{ item.name }}<small>{{ item.quantity }} × {{ item.price }}</small></span>
            <button type="button" [attr.aria-label]="removeLabel() + ': ' + item.name" (click)="remove.emit(item.id)">{{ removeLabel() }}</button>
          </div>
        } @empty { <p>{{ emptyLabel() }}</p> }
        @if (items().length) { <footer class="ui-nav-row"><strong>{{ total() }}</strong><button type="button" (click)="checkout.emit()">{{ checkoutLabel() }}</button></footer> }
      </div>
    </details>
  `,
})
export class UiCartMenuComponent {
  readonly items = input<readonly CartMenuItem[]>([]);
  readonly total = input<string>('');
  readonly title = input<string>('سبد خرید');
  readonly emptyLabel = input<string>('سبد خرید خالی است');
  readonly removeLabel = input<string>('حذف');
  readonly checkoutLabel = input<string>('مشاهده سبد خرید');
  readonly remove = output<string>();
  readonly checkout = output<void>();
  readonly count = computed(() => this.items().reduce((n, item) => n + item.quantity, 0));
}
