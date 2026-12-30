import {Component, signal} from '@angular/core';
import {BaftChecklistComponent, type BaftChecklistItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-checklist-demo', standalone: true, imports: [BaftChecklistComponent],
  template: `<baft-checklist label="آماده‌سازی سفارش" locale="fa" dir="rtl" [items]="items" [checkedIds]="checkedIds()" (checkedIdsChange)="checkedIds.set($event)" />`})
export class ChecklistExampleComponent {
  readonly items: readonly BaftChecklistItem[] = [
  {
    "id": "address",
    "label": "بررسی نشانی"
  },
  {
    "id": "pack",
    "label": "بسته‌بندی کالاها"
  },
  {
    "id": "ship",
    "label": "ارسال"
  }
];
  readonly checkedIds = signal<string[]>(['address']);
}
