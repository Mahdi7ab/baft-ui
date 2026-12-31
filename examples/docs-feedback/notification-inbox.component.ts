import {Component, signal} from '@angular/core';
import {BaftNotificationInboxComponent, type BaftInboxItem} from '../../angular';

@Component({selector: 'app-docs-notification-inbox-fa', standalone: true, imports: [BaftNotificationInboxComponent],
  template: `<div lang="fa" dir="rtl"><baft-notification-inbox label="اعلان‌های اخیر" locale="fa"
    [now]="1774440000000" [items]="items()" (readChange)="update($event)"/></div>`})
export class NotificationInboxDemoComponent {
  readonly items = signal<readonly BaftInboxItem[]>([
  {
    "id": "1",
    "title": "سفارش آماده است",
    "description": "سفارش ۱۰۴۲ آمادهٔ تحویل است.",
    "read": false,
    "createdAt": 1774432800000
  },
  {
    "id": "2",
    "title": "موجودی به‌روز شد",
    "read": false,
    "createdAt": 1774429200000
  },
  {
    "id": "3",
    "title": "گزارش خروجی گرفته شد",
    "read": true,
    "createdAt": 1774425600000
  }
]);
  update({ids, read}: {ids: readonly string[]; read: boolean}) {
    this.items.update(current => current.map(item => ids.includes(item.id) ? {...item, read} : item));
  }
}
