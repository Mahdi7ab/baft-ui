import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {durationDisplayModel, type BaftDurationFormat} from '../shared/duration-display';
export type {BaftDurationFormat} from '../shared/duration-display';

@Component({selector: 'baft-duration-display', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <span class="bf-duration-display" [attr.lang]="locale()">
    @if (m.available) {<time [attr.datetime]="m.dateTime">
      @if (format() === 'clock') {<bdi dir="ltr" aria-hidden="true">{{m.clock}}</bdi><span class="bf-display-sr-only">{{m.units}}</span>}
      @else {<ng-container>{{m.units}}</ng-container>}
    </time>} @else {<span aria-hidden="true">—</span><span class="bf-display-sr-only">{{m.units}}</span>}
  </span>`})
export class BaftDurationDisplayComponent {
  readonly seconds = input.required<number | null>(); readonly format = input<BaftDurationFormat>('clock'); readonly locale = input('fa');
  protected readonly model = computed(() => durationDisplayModel(this.seconds(), this.locale()));
}
