import {ChangeDetectionStrategy, Component, computed, input, output} from '@angular/core';
import {NgTemplateOutlet} from '@angular/common';
import {ratingDistributionModel} from '../shared/rating-distribution';

@Component({selector: 'baft-rating-distribution', standalone: true, imports: [NgTemplateOutlet], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <section class="bf-rating-distribution" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <strong class="bf-rating-distribution__title">{{label()}}</strong>
    @if (m.error) {<p class="bf-rating-distribution__empty">{{m.error}}</p>} @else {
      <p class="bf-rating-distribution__summary"><bdi>{{m.average}} / {{m.max}}</bdi><span>{{m.totalLabel}}</span></p>
      <ul role="list" class="bf-rating-distribution__list">@for (row of m.rows; track row.rating) {
        <li>@if (selectable()) {<button type="button" class="bf-rating-distribution__row"
          [attr.aria-pressed]="selectedRating() === row.rating" (click)="select(row.rating)"><ng-container *ngTemplateOutlet="content; context: {$implicit: row}" /></button>}
          @else {<div class="bf-rating-distribution__row"><ng-container *ngTemplateOutlet="content; context: {$implicit: row}" /></div>}</li>
      }</ul>
    }
    <ng-template #content let-row><span class="bf-rating-distribution__label">{{row.label}}@if (selectable() && selectedRating() === row.rating) {<span aria-hidden="true"> ✓</span>}</span>
      <span class="bf-rating-distribution__track" aria-hidden="true"><span [style.inline-size]="row.width + '%' "></span></span>
      <span class="bf-rating-distribution__values"><bdi>{{row.countText}}<span class="bf-visually-hidden"> {{row.countUnit}}</span></bdi><bdi>{{row.percentText}}</bdi></span>
    </ng-template>
  </section>`})
export class BaftRatingDistributionComponent {
  readonly label = input.required<string>(); readonly counts = input.required<readonly number[]>(); readonly locale = input('fa');
  readonly selectable = input(false); readonly selectedRating = input<number | null>(null); readonly selectedRatingChange = output<number | null>();
  readonly dir = input<'rtl' | 'ltr'>();
  protected readonly model = computed(() => ratingDistributionModel(this.counts(), this.locale()));
  protected select(rating: number) {this.selectedRatingChange.emit(this.selectedRating() === rating ? null : rating);}
}
