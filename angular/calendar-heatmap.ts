import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {calendarHeatmapModel, type BaftCalendarHeatmapValue, type BaftWeekStart} from '../shared/calendar-heatmap';
export type {BaftCalendarHeatmapValue, BaftWeekStart} from '../shared/calendar-heatmap';

@Component({selector: 'baft-calendar-heatmap', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-calendar-heatmap" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong>@if (m.error === null) {<span>{{m.text.year}} <bdi>{{m.yearLabel}}</bdi></span>}</figcaption>
    @if (m.error !== null) {<p class="bf-chart-empty">{{m.error}}</p>} @else {
      <div class="bf-calendar-heatmap__scroll" role="region" [attr.aria-label]="label()" tabindex="0">
        <div class="bf-calendar-heatmap__grid" aria-hidden="true">
          <div class="bf-calendar-heatmap__week"><span class="bf-calendar-heatmap__month"></span>
            @for (day of m.weekdays; track $index) {<span class="bf-calendar-heatmap__weekday">{{day}}</span>}</div>
          @for (week of m.weeks; track $index) {<div class="bf-calendar-heatmap__week">
            <span class="bf-calendar-heatmap__month">{{week.month}}</span>
            @for (day of week.dates; track $index) {<span class="bf-calendar-heatmap__day" [attr.data-level]="day?.level ?? null"
              [attr.title]="day ? day.dateLabel + ': ' + (day.valueLabel ?? m.text.none) : null"></span>}
          </div>}
        </div>
      </div>
      <div class="bf-calendar-heatmap__legend"><span>{{m.text.none}}</span><i data-level="missing"></i>
        @if (m.levels.length) {
          <span>{{m.text.scale}}</span><span>{{m.levels.length > 1 ? m.text.low + ' ' : ''}}<bdi>{{m.zero}}</bdi></span>
          @for (level of m.levels; track level) {<i [attr.data-level]="level"></i>}
          @if (m.levels.length > 1) {<span>{{m.text.high}} <bdi>{{m.max}}</bdi></span>}
        }</div>
      <p class="bf-calendar-heatmap__hint">{{m.text.scroll}}</p>
      <details class="bf-calendar-heatmap__data"><summary>{{m.text.details}}</summary>
        @if (m.rows.length) {<div class="bf-calendar-heatmap__table"><table>
          <thead><tr><th scope="col">{{m.text.date}}</th><th scope="col">{{m.text.value}}</th></tr></thead>
          <tbody>@for (row of m.rows; track row.iso) {<tr><th scope="row"><time [attr.datetime]="row.iso">{{row.dateLabel}}</time></th>
            <td><bdi>{{row.value}}</bdi></td></tr>}</tbody>
        </table></div>} @else {<p>{{m.text.none}}</p>}
      </details>
    }
  </figure>`})
export class BaftCalendarHeatmapComponent {
  readonly label = input.required<string>(); readonly year = input.required<number>();
  readonly values = input.required<readonly BaftCalendarHeatmapValue[]>(); readonly weekStartsOn = input<BaftWeekStart>();
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => calendarHeatmapModel(this.year(), this.values(), this.locale(), this.weekStartsOn()));
}
