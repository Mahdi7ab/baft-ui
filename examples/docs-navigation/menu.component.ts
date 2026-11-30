import {Component, signal} from '@angular/core';
import {BaftMenuComponent, UiSelectDirective, baftMenuIcons as icons, type BaftMenuGroup, type BaftMenuMode} from '../../angular';

import {injectBaftId} from '../../angular/utilities/id';

// Load styles/tokens.css, styles/angular-controls.css and styles/menu.css globally.
@Component({
  selector: 'app-menu-demo',
  standalone: true,
  imports: [BaftMenuComponent, UiSelectDirective],
  host: {lang: 'fa', dir: 'rtl'},
  template: `
    <label [for]="id + '-mode'">نمایش منو</label>
    <select #display app-select [id]="id + '-mode'" [attr.aria-controls]="id" [value]="mode()"
      style="max-inline-size:20rem" (change)="setMode(display.value)">
      <option value="open">باز (آیکن و متن)</option>
      <option value="icons">فقط آیکن</option>
      <option value="closed">بسته</option>
    </select>
    <nav baftMenu [id]="id" label="نمونهٔ ناوبری" currentHref="#/docs/components/menu" [mode]="mode()" [groups]="groups"
      style="margin-block-start:var(--ui-space-3)" [style.max-inline-size]="mode() === 'icons' ? 'var(--ui-control-touch)' : '20rem'"></nav>
  `,
})
export class MenuDemoComponent {
  readonly id = injectBaftId('bf-menu-demo-');
  readonly mode = signal<BaftMenuMode>('open');
  readonly groups: readonly BaftMenuGroup[] = [
    {
      label: 'راهنماها', icon: icons.book, links: [],
      groups: [
        {label: 'ناوبری و پوسته', icon: icons.panel, defaultOpen: false, links: [
          {label: 'منوی ناوبری', href: '#/docs/components/menu', icon: icons.menu},
          {label: 'پوستهٔ برنامه', href: '#/docs/components/app-shell', icon: icons.panel},
        ]},
      ],
    },
    {label: 'منابع', icon: icons.folder, defaultOpen: false, links: [
      {label: 'آیکن‌ها', href: '#/docs/icons', icon: icons.shapes},
      {label: 'گالری', href: '#/gallery', icon: icons.grid},
    ]},
  ];

  setMode(value: string) {
    if (value === 'open' || value === 'icons' || value === 'closed') this.mode.set(value);
  }
}
