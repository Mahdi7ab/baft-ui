import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {UiButtonComponent, UiNotificationDetailsDialogComponent, type NotificationItem} from '../../angular';

// Load styles/tokens.css and styles/navigation.css globally in the host application.
@Component({
  selector: 'app-docs-notification-details-dialog-demo',
  standalone: true,
  imports: [UiButtonComponent, UiNotificationDetailsDialogComponent],
  template: `
    <div lang="en" dir="ltr" data-example="notification-details-dialog">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="notification-details-dialog" (click)="open.set(true)">
        View notification details
      </button>
      <p role="status" style="color: var(--ui-text-muted)">
        {{ showOrder() ? 'Order 1042 preview: Three packages are ready to ship.' : 'A notification about delivery for order 1042.' }}
      </p>
      @if (open()) {
        <app-notification-details-dialog closeLabel="Close" [item]="notice" targetLabel="View related order"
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
    title: 'Delivery scheduled for order 1042',
    message: 'Three packs of paper are ready to ship. The courier will deliver the order on the next business day between 14:00 and 16:00.',
    workspaceName: 'Order shipping',
    time: 'Today at 10:30',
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
