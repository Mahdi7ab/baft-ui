import {Component} from '@angular/core';
import {BaftPageOutlineComponent, type BaftOutlineItem, type BaftOutlineNavigation} from '../../angular';

@Component({selector: 'app-docs-page-outline-fa', standalone: true, imports: [BaftPageOutlineComponent],
  template: `<div lang="fa" dir="rtl">
    <baft-page-outline label="در این صفحه" locale="fa" [items]="items" [activeId]="activeId" (navigate)="follow($event)"/>
    @for (item of items; track item.id) {<section><h3 [id]="item.id" tabindex="-1">{{item.label}}</h3><p>محتوای بخش انتخاب‌شده.</p></section>}
  </div>`})
export class PageOutlineDemoComponent {
  readonly items: readonly BaftOutlineItem[] = [
  {
    "id": "docs-outline-fa-0",
    "label": "نمای کلی",
    "depth": 0
  },
  {
    "id": "docs-outline-fa-1",
    "label": "راه‌اندازی",
    "depth": 0
  },
  {
    "id": "docs-outline-fa-2",
    "label": "پیکربندی",
    "depth": 1
  },
  {
    "id": "docs-outline-fa-3",
    "label": "مثال‌ها",
    "depth": 0
  }
];
  activeId = this.items[0].id;
  follow({id, event}: BaftOutlineNavigation) {
    event.preventDefault();
    this.activeId = id;
    document.getElementById(id)?.focus();
  }
}
