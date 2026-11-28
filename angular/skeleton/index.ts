import {ChangeDetectionStrategy, Component, computed, input, numberAttribute} from '@angular/core';
import {skeletonLines} from '../../shared/skeleton';

@Component({selector: 'baft-skeleton', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  host: {class: 'bf-skeleton', 'aria-hidden': 'true'},
  template: `@for (line of rows(); track line) { <span></span> }`,
})
export class BaftSkeletonComponent {
  readonly lines = input(3, {transform: numberAttribute});
  protected readonly rows = computed(() => skeletonLines(this.lines()));
}
