import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {bulletModel, type BaftBulletBand} from '../shared/bullet-chart';
export type {BaftBulletBand, BaftBulletOptions} from '../shared/bullet-chart';

@Component({selector: 'baft-bullet-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-bullet" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <figcaption><strong>{{label()}}</strong>@if (description()) {<span>{{description()}}</span>}</figcaption>
    @if (m.error) {<p class="bf-comparison-empty">{{m.error}}</p>} @else {
      <div class="bf-bullet__track" aria-hidden="true">
        @for (range of m.ranges; track $index) {
          <i class="bf-bullet__band" [attr.data-tone]="range.tone" [style.inset-inline-start]="range.offset + '%'" [style.inline-size]="range.width + '%'"></i>
        }
        <i class="bf-bullet__actual" [style.inline-size]="m.actualPosition + '%'"></i>
        <i class="bf-bullet__target" [style.inset-inline-start]="m.targetPosition + '%'"></i>
      </div>
      <dl class="bf-bullet__values">
        <div><dt>{{m.text.actual}}</dt><dd><bdi>{{m.actual}}</bdi>@if (m.actualStatus) {<span> · {{m.actualStatus}}</span>}</dd></div>
        <div><dt>{{m.text.target}}</dt><dd><bdi>{{m.target}}</bdi>@if (m.targetStatus) {<span> · {{m.targetStatus}}</span>}</dd></div>
        <div><dt>{{m.text.scale}}</dt><dd><bdi>{{m.min}} – {{m.max}}</bdi></dd></div>
      </dl>
      @if (m.ranges?.length) {
        <ul class="bf-bullet__legend" [attr.aria-label]="m.text.bands" role="list">@for (range of m.ranges; track $index) {
          <li><i [attr.data-tone]="range.tone" aria-hidden="true"></i><span><bdi>{{range.label}}</bdi> <bdi>{{range.from}} – {{range.to}}</bdi></span></li>
        }</ul>
      }
    }
  </figure>`})
export class BaftBulletChartComponent {
  readonly label = input.required<string>(); readonly value = input.required<number>(); readonly target = input.required<number>();
  readonly min = input(0); readonly max = input(100); readonly bands = input<readonly BaftBulletBand[]>([]);
  readonly description = input(''); readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => bulletModel({value: this.value(), target: this.target(), min: this.min(),
    max: this.max(), bands: this.bands(), locale: this.locale()}));
}
