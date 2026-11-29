import {Component} from '@angular/core';
import {BaftMenuComponent, type BaftMenuGroup} from '../../angular';

// Load styles/tokens.css and styles/menu.css in the host application.
@Component({
  selector: 'app-menu-demo',
  standalone: true,
  imports: [BaftMenuComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: `<nav baftMenu label="نمونهٔ ناوبری" currentHref="#/docs/components/menu" [groups]="groups"></nav>`,
})
export class MenuDemoComponent {
  readonly groups: readonly BaftMenuGroup[] = [
    {label: 'راهنماها', links: [
      {label: 'منوی ناوبری', href: '#/docs/components/menu'},
      {label: 'پوستهٔ برنامه', href: '#/docs/components/app-shell'},
    ]},
    {label: 'منابع', defaultOpen: false, links: [
      {label: 'آیکن‌ها', href: '#/docs/icons'},
      {label: 'گالری', href: '#/gallery'},
    ]},
  ];
}
