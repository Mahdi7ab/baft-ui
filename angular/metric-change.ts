import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {metricChangeModel, type BaftMetricChangeFormat, type BaftMetricBetter} from '../shared/metric-change';
export type {BaftMetricChangeFormat, BaftMetricBetter} from '../shared/metric-change';

@Component({selector: 'baft-metric-change', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <span class="bf-metric-change" [attr.data-tone]="m.tone" [attr.data-direction]="m.direction" [attr.lang]="locale()">
    <span class="bf-metric-change__badge">
      @if (m.direction !== 'unknown') {<span aria-hidden="true">{{m.direction === 'up' ? '↑' : m.direction === 'down' ? '↓' : '→'}}</span>}
      @if (m.tone !== 'neutral') {<span aria-hidden="true">{{m.tone === 'positive' ? '✓' : '!'}}</span>}
      <span class="bf-display-sr-only">{{m.description}}</span><bdi>{{m.display}}</bdi>
    </span>@if (caption()) {<span class="bf-metric-change__caption">{{caption()}}</span>}
  </span>`})
export class BaftMetricChangeComponent {
  readonly value = input.required<number | null>(); readonly previous = input.required<number | null>();
  readonly format = input<BaftMetricChangeFormat>('percent'); readonly better = input<BaftMetricBetter>('higher');
  readonly locale = input('fa'); readonly caption = input('');
  protected readonly model = computed(() => metricChangeModel(this.value(), this.previous(), this.format(), this.better(), this.locale()));
}
