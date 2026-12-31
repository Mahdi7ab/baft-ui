import {Component, signal} from '@angular/core';
import {BaftCommandPaletteComponent, UiButtonComponent, type BaftCommand} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-command-palette-example', standalone: true, imports: [BaftCommandPaletteComponent, UiButtonComponent],
  template: `<button app-button aria-haspopup="dialog" [attr.aria-expanded]="open()" (click)="open.set(true)">Open commands</button>
    <baft-command-palette label="Commands" locale="en" dir="ltr" [commands]="commands" [open]="open()"
      (openChange)="open.set($event)" (commandSelect)="last.set($event)" />
    @if (last()) {<p role="status">{{last()}}</p>}`})
export class CommandPaletteExampleComponent {
  readonly open = signal(false); readonly last = signal('');
  readonly commands: readonly BaftCommand[] = [
    {
      "id": "new",
      "label": "New order",
      "group": "Orders"
    },
    {
      "id": "history",
      "label": "Order history",
      "group": "Orders"
    }
  ];
}
