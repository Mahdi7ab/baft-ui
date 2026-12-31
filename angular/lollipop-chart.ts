import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {lollipopModel, type BaftLollipopPoint} from '../shared/lollipop-chart';
export type {BaftLollipopPoint} from '../shared/lollipop-chart';

@Component({selector: 'baft-lollipop-chart', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <figure class="bf-lollipop" [attr.lang]="locale()" [attr.dir]="dir()">
    <figcaption>{{label()}}</figcaption>
    @if (m.error) {<p class="bf-lollipop__message">{{m.error}}</p>} @else {
      <ul class="bf-lollipop__rows" role="list">
        @for (row of m.rows; track $index) {
          <li class="bf-lollipop__row">
            <span class="bf-lollipop__label"><bdi>{{row.label}}</bdi></span>
            <span class="bf-lollipop__track" aria-hidden="true">
              <i class="bf-lollipop__zero" [style.inset-inline-start.%]="m.zero"></i>
              <i class="bf-lollipop__stem" [style.inset-inline-start.%]="row.start" [style.inline-size.%]="row.width"></i>
              <i class="bf-lollipop__dot" [style.inset-inline-start.%]="row.end"></i>
            </span>
            <strong class="bf-lollipop__value"><bdi>{{row.value}}</bdi></strong>
          </li>
        }
      </ul>
      <p class="bf-lollipop__scale">{{m.text.scale}} <bdi>{{m.min}} – {{m.max}}</bdi> · {{m.text.zero}} <bdi>{{m.zeroLabel}}</bdi></p>
    }
  </figure>`})
export class BaftLollipopChartComponent {
  readonly label = input.required<string>(); readonly points = input.required<readonly BaftLollipopPoint[]>();
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr' | undefined>();
  protected readonly model = computed(() => lollipopModel(this.points(), this.locale()));
}
