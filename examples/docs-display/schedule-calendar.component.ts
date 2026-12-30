import {Component, signal} from '@angular/core';
import {BaftScheduleCalendarComponent, type BaftAgendaEvent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-schedule-calendar-example', standalone: true, imports: [BaftScheduleCalendarComponent],
  template: `<baft-schedule-calendar label="برنامهٔ تیم" locale="fa" dir="rtl" calendar="jalali"
    [month]="month()" [selectedDate]="date()" [events]="events" [selectableEvents]="true" [selectedId]="selected()"
    (monthChange)="changeMonth($event)" (dateSelect)="date.set($event)" (eventSelect)="selected.set($event)" />`})
export class ScheduleCalendarExampleComponent {
  readonly month = signal('2026-05-18'); readonly date = signal('2026-05-18'); readonly selected = signal('review');
  readonly events: readonly BaftAgendaEvent[] = [
    {
      "id": "review",
      "date": "2026-05-18",
      "start": "09:00",
      "end": "10:00",
      "title": "بازبینی طراحی"
    },
    {
      "id": "plan",
      "date": "2026-05-19",
      "start": "11:00",
      "title": "برنامه‌ریزی"
    }
  ];
  changeMonth(next: string) {this.month.set(next); this.date.set(next);}
}
