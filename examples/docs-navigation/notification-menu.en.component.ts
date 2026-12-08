import {Component, signal, ViewEncapsulation} from '@angular/core';
import {UiButtonComponent, UiNotificationMenuComponent, type NotificationItem} from '../../angular';

const notifications: readonly NotificationItem[] = [
  {id: 'shipment', title: 'Ready for courier pickup', message: 'Order 1028 is ready for pickup at the Karaj warehouse until 14:00.', workspaceName: 'Shipping', time: '10:30', isRead: false},
  {id: 'inventory', title: 'Packing tape is running low', message: 'Only 8 rolls remain in the central warehouse.', workspaceName: 'Warehouse', time: '09:15', isRead: false},
  {id: 'payment', title: 'Order payment confirmed', message: 'Payment for order 1034 was recorded and the order moved to the packing queue.', workspaceName: 'Sales', time: 'Yesterday', isRead: true},
];

// Load styles/tokens.css and styles/navigation.css globally.
@Component({
  selector: 'app-notification-menu-demo',
  standalone: true,
  imports: [UiButtonComponent, UiNotificationMenuComponent],
  host: {lang: 'en', dir: 'ltr'},
  encapsulation: ViewEncapsulation.None,
  styles: [`
    app-notification-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-notification-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-notification-menu-demo .ui-nav :is(summary, button) { min-block-size: var(--ui-control-touch); }
    app-notification-menu-demo .ui-nav summary { align-content: center; }
  `],
  template: `
    <div #menu>
      <app-notification-menu title="Notifications" markAllLabel="Mark all as read" unreadLabel="Unread"
        emptyLabel="No notifications" loadingLabel="Loading…" [items]="items()" (selectItem)="select($event)" (markAllRead)="markAllRead(menu)" />
    </div>
    <p role="status">{{ status() }}</p>
    <button app-button variant="secondary" (click)="reset()">Reset notifications</button>
  `,
})
export class NotificationMenuDemoComponent {
  readonly items = signal(notifications);
  readonly status = signal('Select a notification to mark it as read in this example.');

  select(item: NotificationItem) {
    this.items.update(current => current.map(notice => notice.id === item.id ? {...notice, isRead: true} : notice));
    this.status.set(`Marked as read: ${item.title}.`);
  }

  markAllRead(menu: HTMLElement) {
    // The mark-all button disappears when the unread count reaches zero.
    menu.querySelector('summary')?.focus();
    this.items.update(current => current.map(item => ({...item, isRead: true})));
    this.status.set('All sample notifications are marked as read.');
  }

  reset() {
    this.items.set(notifications);
    this.status.set('Sample notifications were reset.');
  }
}
