import {ChangeDetectionStrategy, Component, computed, input, numberAttribute} from '@angular/core';
import {skeletonPlaceholder, type BaftSkeletonVariant} from '../../shared/skeleton';
export type {BaftSkeletonVariant} from '../../shared/skeleton';

@Component({selector: 'baft-skeleton', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  host: {class: 'bf-skeleton', 'aria-hidden': 'true', '[attr.data-variant]': 'placeholder().shape'},
  template: `@for (line of placeholder().rows; track line) { <span></span> }`,
})
export class BaftSkeletonComponent {
  readonly lines = input(3, {transform: numberAttribute});
  readonly variant = input<BaftSkeletonVariant>('text');
  protected readonly placeholder = computed(() => skeletonPlaceholder(this.variant(), this.lines()));
}
