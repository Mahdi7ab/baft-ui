import {Component} from '@angular/core';
import {BaftPageOutlineComponent, type BaftOutlineItem, type BaftOutlineNavigation} from '../../angular';

@Component({selector: 'app-docs-page-outline-en', standalone: true, imports: [BaftPageOutlineComponent],
  template: `<div lang="en" dir="ltr">
    <baft-page-outline label="On this page" locale="en" [items]="items" [activeId]="activeId" (navigate)="follow($event)"/>
    @for (item of items; track item.id) {<section><h3 [id]="item.id" tabindex="-1">{{item.label}}</h3><p>Selected section content.</p></section>}
  </div>`})
export class PageOutlineDemoComponent {
  readonly items: readonly BaftOutlineItem[] = [
  {
    "id": "docs-outline-en-0",
    "label": "Overview",
    "depth": 0
  },
  {
    "id": "docs-outline-en-1",
    "label": "Setup",
    "depth": 0
  },
  {
    "id": "docs-outline-en-2",
    "label": "Configuration",
    "depth": 1
  },
  {
    "id": "docs-outline-en-3",
    "label": "Examples",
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
