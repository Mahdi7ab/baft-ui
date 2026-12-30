import {ChangeDetectionStrategy, Component, computed, input, output, signal} from '@angular/core';
import {BaftAgendaComponent} from './agenda';
import {scheduleCalendarModel, moveScheduleFocus} from '../shared/schedule-calendar';
import type {BaftAgendaEvent} from '../shared/agenda';
import type {BaftCalendar, BaftCalendarLocale} from '../shared/calendar/systems';

@Component({selector: 'baft-schedule-calendar', standalone: true, imports: [BaftAgendaComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <section class="bf-schedule" [attr.lang]="locale()" [attr.dir]="dir() || null" [attr.aria-label]="label()">
    <strong class="bf-schedule__title">{{label()}}</strong>
    @if (m.error !== null) {<p>{{m.error}}</p>} @else {
      <header class="bf-schedule__header">
        <button type="button" [disabled]="!m.previous" (click)="m.previous && monthChange.emit(m.previous)">{{m.text.previous}}</button>
        <strong aria-live="polite">{{m.title}}</strong>
        <button type="button" [disabled]="!m.next" (click)="m.next && monthChange.emit(m.next)">{{m.text.next}}</button>
      </header>
      <table class="bf-schedule__grid" [attr.aria-label]="m.title">
        <thead><tr>@for (day of m.weekdays; track day.name) {<th scope="col" [attr.abbr]="day.name"><span aria-hidden="true">{{day.short}}</span><span class="bf-visually-hidden">{{day.name}}</span></th>}</tr></thead>
        <tbody>@for (row of m.rows; track $index) {<tr>@for (cell of row; track $index) {<td>@if (cell) {
          <button type="button" [attr.data-date]="cell.iso" [attr.data-column]="$index" [tabIndex]="tabDate(m) === cell.iso ? 0 : -1"
            [attr.aria-label]="cell.accessible" [attr.aria-pressed]="m.selected === cell.iso" (focus)="focused.set(cell.iso)"
            (keydown)="move($event, m.dates)" (click)="dateSelect.emit(cell.iso)"><span>{{cell.number}}</span></button>
          @if (cell.count) {<small aria-hidden="true">{{cell.countLabel}}</small>}
        }</td>}</tr>}</tbody>
      </table>
      @if (m.hasEvents) {<small class="bf-schedule__legend">{{m.text.legend}}</small>}
      @if (m.selectedLabel) {<baft-agenda [label]="m.selectedLabel" [events]="m.selectedEvents" [locale]="locale()"
        [selectable]="selectableEvents()" [selectedId]="selectedId()" (eventSelect)="eventSelect.emit($event)"/>}
      @else {<p>{{m.text.select}}</p>}
    }
  </section>`})
export class BaftScheduleCalendarComponent {
  readonly label = input.required<string>(); readonly month = input.required<string>(); readonly events = input.required<readonly BaftAgendaEvent[]>();
  readonly selectedDate = input<string>(); readonly calendar = input<BaftCalendar>('jalali');
  readonly locale = input<BaftCalendarLocale>('fa'); readonly dir = input<'rtl' | 'ltr'>();
  readonly selectableEvents = input(false); readonly selectedId = input<string>();
  readonly monthChange = output<string>(); readonly dateSelect = output<string>(); readonly eventSelect = output<string>();
  protected readonly focused = signal<string | null>(null);
  protected readonly model = computed(() => scheduleCalendarModel(this.month(), this.events(), this.selectedDate(), this.calendar(), this.locale()));
  protected tabDate(m: Extract<ReturnType<typeof scheduleCalendarModel>, {error: null}>) {
    const focus = this.focused(); return focus && m.dates.includes(focus) ? focus : m.selected ?? m.dates[0];
  }
  protected move = moveScheduleFocus;
}
