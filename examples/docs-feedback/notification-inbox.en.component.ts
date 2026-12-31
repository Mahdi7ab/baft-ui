import {Component, signal} from '@angular/core';
import {BaftNotificationInboxComponent, type BaftInboxItem} from '../../angular';

@Component({selector: 'app-docs-notification-inbox-en', standalone: true, imports: [BaftNotificationInboxComponent],
  template: `<div lang="en" dir="ltr"><baft-notification-inbox label="Recent notifications" locale="en"
    [now]="1774440000000" [items]="items()" (readChange)="update($event)"/></div>`})
export class NotificationInboxDemoComponent {
  readonly items = signal<readonly BaftInboxItem[]>([
  {
    "id": "1",
    "title": "Order ready",
    "description": "Order 1042 is ready for pickup.",
    "read": false,
    "createdAt": 1774432800000
  },
  {
    "id": "2",
    "title": "Stock updated",
    "read": false,
    "createdAt": 1774429200000
  },
  {
    "id": "3",
    "title": "Report exported",
    "read": true,
    "createdAt": 1774425600000
  }
]);
  update({ids, read}: {ids: readonly string[]; read: boolean}) {
    this.items.update(current => current.map(item => ids.includes(item.id) ? {...item, read} : item));
  }
}
