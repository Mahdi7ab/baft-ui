import {Component, signal, ViewEncapsulation} from '@angular/core';
import {UiButtonComponent, UiNotificationMenuComponent, type NotificationItem} from '../../angular';

const notifications: readonly NotificationItem[] = [
  {id: 'shipment', title: 'آمادهٔ تحویل به پیک', message: 'سفارش ۱۰۲۸ تا ساعت ۱۴ در انبار کرج آمادهٔ تحویل است.', workspaceName: 'ارسال', time: '۱۰:۳۰', isRead: false},
  {id: 'inventory', title: 'موجودی چسب بسته‌بندی کم است', message: 'تنها ۸ حلقه در انبار مرکزی باقی مانده است.', workspaceName: 'انبار', time: '۰۹:۱۵', isRead: false},
  {id: 'payment', title: 'پرداخت سفارش تأیید شد', message: 'پرداخت سفارش ۱۰۳۴ ثبت شد و سفارش به صف بسته‌بندی رفت.', workspaceName: 'فروش', time: 'دیروز', isRead: true},
];

// Load styles/tokens.css and styles/navigation.css globally.
@Component({
  selector: 'app-notification-menu-demo',
  standalone: true,
  imports: [UiButtonComponent, UiNotificationMenuComponent],
  host: {lang: 'fa', dir: 'rtl'},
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
      <app-notification-menu [items]="items()" (selectItem)="select($event)" (markAllRead)="markAllRead(menu)" />
    </div>
    <p role="status">{{ status() }}</p>
    <button app-button variant="secondary" (click)="reset()">بازنشانی اعلان‌ها</button>
  `,
})
export class NotificationMenuDemoComponent {
  readonly items = signal(notifications);
  readonly status = signal('انتخاب هر اعلان، همان اعلان را در این نمونه خوانده‌شده می‌کند.');

  select(item: NotificationItem) {
    this.items.update(current => current.map(notice => notice.id === item.id ? {...notice, isRead: true} : notice));
    this.status.set(`اعلان «${item.title}» خوانده شد.`);
  }

  markAllRead(menu: HTMLElement) {
    // The mark-all button disappears when the unread count reaches zero.
    menu.querySelector('summary')?.focus();
    this.items.update(current => current.map(item => ({...item, isRead: true})));
    this.status.set('همهٔ اعلان‌های نمونه خوانده شدند.');
  }

  reset() {
    this.items.set(notifications);
    this.status.set('وضعیت اولیهٔ اعلان‌های نمونه برگشت.');
  }
}
