import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {gaugeModel} from '../shared/gauge-chart';
export type {BaftGaugeOptions} from '../shared/gauge-chart';

@Component({selector: 'baft-gauge-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-gauge" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong>@if (description()) {<span>{{description()}}</span>}</figcaption>
    @if (m.error !== null) {<p>{{m.error}}</p>} @else {
      <svg class="bf-gauge__dial" viewBox="0 0 220 125" aria-hidden="true" focusable="false">
        <path class="bf-gauge__track" d="M20 110 A90 90 0 0 1 200 110" pathLength="100"/>
        <path class="bf-gauge__fill" d="M20 110 A90 90 0 0 1 200 110" pathLength="100" [attr.stroke-dasharray]="m.percent + ' 100'"/>
        <circle class="bf-gauge__end" [attr.cx]="m.end.x" [attr.cy]="m.end.y" r="4"/>
        @if (m.targetInner && m.targetOuter) {<line class="bf-gauge__target" [attr.x1]="m.targetInner.x"
          [attr.y1]="m.targetInner.y" [attr.x2]="m.targetOuter.x" [attr.y2]="m.targetOuter.y"/>}
      </svg>
      <dl class="bf-gauge__values">
        <div><dt>{{m.text.value}}</dt><dd><bdi>{{m.value}}</bdi></dd></div>
        @if (m.target) {<div><dt>{{m.text.target}}</dt><dd><bdi>{{m.target}}</bdi></dd></div>}
        <div><dt>{{m.text.scale}}</dt><dd><bdi>{{m.min}} – {{m.max}}</bdi></dd></div>
      </dl>
    }
  </figure>`})
export class BaftGaugeChartComponent {
  readonly label = input.required<string>(); readonly value = input.required<number>();
  readonly min = input(0); readonly max = input(100); readonly target = input<number>();
  readonly unit = input(''); readonly description = input(''); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => gaugeModel({value: this.value(), min: this.min(), max: this.max(),
    target: this.target(), unit: this.unit(), locale: this.locale()}));
}
