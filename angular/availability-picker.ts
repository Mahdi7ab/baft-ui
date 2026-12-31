import {booleanAttribute, ChangeDetectionStrategy, Component, computed, forwardRef, Input, input} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {BaftFieldAccessor} from './fields/accessor';
import {injectBaftId} from './utilities/id';
import {availabilityModel, type BaftAvailabilitySlot} from '../shared/availability-picker';
import type {BaftCalendar} from '../shared/calendar/systems';
export type {BaftAvailabilitySlot} from '../shared/availability-picker';

@Component({selector: 'baft-availability-picker', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftAvailabilityPickerComponent), multi: true}],
  template: `@let m = model(); <fieldset class="bf-availability" [attr.lang]="locale()" [attr.dir]="dir() || null"
    [attr.aria-describedby]="timeZoneLabel() ? generatedName + '-zone' : null" [disabled]="inactive()">
    <legend>{{label()}}</legend>@if (timeZoneLabel()) {<p [id]="generatedName + '-zone'" class="bf-availability__zone">{{m.text.zone}} <bdi>{{timeZoneLabel()}}</bdi></p>}
    @if (m.error !== null) {<p role="status">{{m.error}}</p>} @else {
      @if (m.unavailable) {<p class="bf-availability__warning" role="status">{{m.text.unavailable}}</p>}
      @if (m.noneAvailable) {<p role="status">{{m.text.empty}}</p>}
      @if (!m.groups.length) {<p>{{m.text.empty}}</p>} @else {<div class="bf-availability__days">
        @for (day of m.groups; track day.date) {<div class="bf-availability__day"><p><strong>{{day.label}}</strong></p>
          <div class="bf-availability__slots">@for (slot of day.slots; track slot.id) {<label class="bf-availability__slot">
            <input type="radio" [name]="name() || generatedName" [value]="slot.id" [checked]="m.selected === slot.id"
              [disabled]="slot.disabled" [required]="required()" [attr.aria-label]="slot.accessible" (change)="select(slot.id)"/><bdi>{{slot.label}}</bdi>
          </label>}</div></div>}
      </div>}
    }
  </fieldset>`})
export class BaftAvailabilityPickerComponent extends BaftFieldAccessor<string | null> {
  protected readonly empty = null;
  readonly label = input.required<string>(); readonly slots = input.required<readonly BaftAvailabilitySlot[]>();
  readonly name = input(''); readonly locale = input('fa'); readonly calendar = input<BaftCalendar>(); readonly dir = input<'rtl' | 'ltr'>();
  readonly timeZoneLabel = input(''); readonly required = input(false, {transform: booleanAttribute});
  protected readonly generatedName = injectBaftId('bf-availability-');
  @Input('value') set boundValue(value: string | null) {this.writeValue(value);}
  protected readonly model = computed(() => availabilityModel(this.slots(), this.value(), this.locale(), this.calendar()));
  protected select(id: string) {const m = this.model(); if (m.error === null && m.selected !== id &&
    m.groups.some(day => day.slots.some(slot => slot.id === id && !slot.disabled))) this.commit(id);}
}
