import {ChangeDetectionStrategy, Component, computed, input, output} from '@angular/core';
import {NgTemplateOutlet} from '@angular/common';
import {agendaModel, type BaftAgendaEvent} from '../shared/agenda';
export type {BaftAgendaEvent} from '../shared/agenda';

@Component({selector: 'baft-agenda', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <section class="bf-agenda" [attr.aria-label]="label()" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <strong class="bf-agenda__title">{{label()}}</strong>
    @if (m.error !== null) {<p>{{m.error}}</p>} @else if (!m.groups.length) {<p>{{m.text.empty}}</p>} @else {
      @for (group of m.groups; track group.date) {
        <div class="bf-agenda__day"><h3><time [attr.datetime]="group.date">{{group.label}}</time></h3>
          <ul>@for (event of group.events; track event.id) {
            <li>
              <ng-template #content><span class="bf-agenda__time">@if (event.startLabel) {
                <time [attr.datetime]="event.date + 'T' + event.start">{{event.startLabel}}</time>
                @if (event.endLabel) { – <time [attr.datetime]="event.date + 'T' + event.end">{{event.endLabel}}</time>}
              } @else { {{m.text.allDay}} }</span>
              <span class="bf-agenda__name">{{event.title}}</span>
              @if (event.location) {<span class="bf-agenda__detail">{{event.location}}</span>}
              @if (event.description) {<span class="bf-agenda__detail">{{event.description}}</span>}</ng-template>
              @if (selectable()) {<button type="button" class="bf-agenda__event" [disabled]="!!event.disabled"
                [attr.aria-pressed]="selectedId() === event.id" (click)="eventSelect.emit(event.id)">
                <ng-container [ngTemplateOutlet]="content"/></button>}
              @else {<div class="bf-agenda__event"><ng-container [ngTemplateOutlet]="content"/></div>}
            </li>
          }</ul>
        </div>
      }
    }
  </section>`, imports: [NgTemplateOutlet]})
export class BaftAgendaComponent {
  readonly label = input.required<string>(); readonly events = input.required<readonly BaftAgendaEvent[]>();
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>(); readonly selectable = input(false);
  readonly selectedId = input<string>(); readonly eventSelect = output<string>();
  protected readonly model = computed(() => agendaModel(this.events(), this.locale()));
}
