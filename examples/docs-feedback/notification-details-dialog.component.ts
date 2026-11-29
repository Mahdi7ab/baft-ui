import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {UiButtonComponent, UiNotificationDetailsDialogComponent, type NotificationItem} from '../../angular';

// Load styles/tokens.css and styles/navigation.css globally in the host application.
@Component({
  selector: 'app-docs-notification-details-dialog-demo',
  standalone: true,
  imports: [UiButtonComponent, UiNotificationDetailsDialogComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="notification-details-dialog">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="notification-details-dialog" (click)="open.set(true)">
        مشاهدهٔ جزئیات اعلان
      </button>
      <p role="status" style="color: var(--ui-text-muted)">
        {{ showOrder() ? 'پیش‌نمایش سفارش ۱۰۴۲: سه بسته آمادهٔ ارسال است.' : 'یک اعلان دربارهٔ زمان تحویل سفارش ۱۰۴۲.' }}
      </p>
      @if (open()) {
        <app-notification-details-dialog [item]="notice" targetLabel="مشاهدهٔ سفارش مرتبط"
          (dismiss)="close()" (navigate)="showRelatedOrder()" />
      }
    </div>
  `,
})
export class NotificationDetailsDialogDemo {
  private readonly injector = inject(Injector);
  private readonly opener = viewChild.required<UiButtonComponent, ElementRef<HTMLButtonElement>>('opener', {read: ElementRef});
  readonly open = signal(false);
  readonly showOrder = signal(false);
  readonly notice: NotificationItem = {
    id: 'shipment-1042',
    title: 'زمان تحویل سفارش ۱۰۴۲ مشخص شد',
    message: 'سه بستهٔ کاغذ آمادهٔ ارسال‌اند. پیک در روز کاری بعد، بین ساعت ۱۴ تا ۱۶، سفارش را تحویل می‌دهد.',
    workspaceName: 'ارسال سفارش‌ها',
    time: 'امروز، ساعت ۱۰:۳۰',
    isRead: true,
    targetUrl: '/orders/1042',
  };

  close() {
    this.open.set(false);
    // Restore focus after the modal has been removed, not while the opener is inert.
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});
  }

  showRelatedOrder() {
    // The host handles the intent locally instead of navigating away from the docs.
    this.showOrder.set(true);
    this.close();
  }
}
