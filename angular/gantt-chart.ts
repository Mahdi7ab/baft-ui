import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {ganttModel, type BaftGanttTask} from '../shared/gantt-chart';
export type {BaftGanttTask} from '../shared/gantt-chart';

@Component({selector: 'baft-gantt-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-gantt" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong></figcaption>
    @if (m.error) {<p class="bf-chart-empty">{{m.error}}</p>} @else {
      <div class="bf-gantt__axis" aria-hidden="true"><span>{{m.text.schedule}}</span><div><bdi>{{m.firstLabel}}</bdi>@if (m.first !== m.last) {<bdi>{{m.lastLabel}}</bdi>}</div></div>
      <ol class="bf-gantt__tasks" role="list">
        @for (row of m.rows; track row.id) {<li class="bf-gantt__task">
          <div class="bf-gantt__info"><strong><bdi>{{row.label}}</bdi></strong>
            <span><time [attr.datetime]="row.start">{{row.startLabel}}</time>@if (row.start !== row.end) { {{m.text.to}} <time [attr.datetime]="row.end">{{row.endLabel}}</time>}</span>
            @if (row.progressLabel != null) {<span>{{m.text.progress}} <bdi>{{row.progressLabel}}</bdi></span>}
          </div>
          <div class="bf-gantt__track" aria-hidden="true"><div class="bf-gantt__bar" [style.margin-inline-start]="row.offset + '%'" [style.inline-size]="row.width + '%'">
            @if (row.progress != null) {<span [style.inline-size]="row.progress + '%'"></span>}
          </div></div>
        </li>}
      </ol>
      @if (m.hasProgress) {<div class="bf-gantt__legend"><span><i class="bf-gantt__key-planned"></i>{{m.text.planned}}</span>
        <span><i class="bf-gantt__key-completed"></i>{{m.text.completed}}</span></div>}
    }
  </figure>`})
export class BaftGanttChartComponent {
  readonly label = input.required<string>(); readonly tasks = input.required<readonly BaftGanttTask[]>();
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => ganttModel(this.tasks(), this.locale()));
}
