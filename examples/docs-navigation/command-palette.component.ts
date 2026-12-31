import {Component, signal} from '@angular/core';
import {BaftCommandPaletteComponent, UiButtonComponent, type BaftCommand} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-command-palette-example', standalone: true, imports: [BaftCommandPaletteComponent, UiButtonComponent],
  template: `<button app-button aria-haspopup="dialog" [attr.aria-expanded]="open()" (click)="open.set(true)">باز کردن فرمان‌ها</button>
    <baft-command-palette label="فرمان‌ها" locale="fa" dir="rtl" [commands]="commands" [open]="open()"
      (openChange)="open.set($event)" (commandSelect)="last.set($event)" />
    @if (last()) {<p role="status">{{last()}}</p>}`})
export class CommandPaletteExampleComponent {
  readonly open = signal(false); readonly last = signal('');
  readonly commands: readonly BaftCommand[] = [
    {
      "id": "new",
      "label": "سفارش جدید",
      "group": "سفارش‌ها"
    },
    {
      "id": "history",
      "label": "سابقه سفارش",
      "group": "سفارش‌ها"
    }
  ];
}
