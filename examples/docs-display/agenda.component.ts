import {Component, signal} from '@angular/core';
import {BaftAgendaComponent, type BaftAgendaEvent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-agenda-demo', standalone: true, imports: [BaftAgendaComponent],
  template: `<baft-agenda label="برنامهٔ تیم" locale="fa" dir="rtl" [events]="events" [selectable]="true" [selectedId]="selected()" (eventSelect)="selected.set($event)" />`})
export class AgendaExampleComponent {
  readonly events: readonly BaftAgendaEvent[] = [
  {
    "id": "review",
    "date": "2026-05-18",
    "start": "09:00",
    "end": "10:00",
    "title": "بازبینی طراحی"
  },
  {
    "id": "planning",
    "date": "2026-05-18",
    "start": "11:00",
    "title": "برنامه‌ریزی"
  }
];
  readonly selected = signal('review');
}
