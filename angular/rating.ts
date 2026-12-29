import {ChangeDetectionStrategy, Component, computed, input, output} from '@angular/core';
import {ratingModel, ratingStarPath} from '../shared/rating';

let nextRatingId = 0;

@Component({
  selector: 'baft-rating', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let m = model();
    @if (readOnly()) {
      <div class="bf-rating" role="img" [attr.aria-label]="label() + ': ' + m.describe(m.current)">
        <span class="bf-rating-label" aria-hidden="true">{{label()}}</span>
        <span class="bf-rating-stars" aria-hidden="true">
          @for (n of m.stars; track n) { <span><svg viewBox="0 0 24 24" [attr.data-filled]="n <= m.current || null"><path [attr.d]="starPath"/></svg></span> }
        </span><span aria-hidden="true">{{m.describe(m.current)}}</span>
      </div>
    } @else {
      <fieldset class="bf-rating" [disabled]="disabled()">
        <legend>{{label()}}</legend>
        <div class="bf-rating-stars">
          @for (n of m.stars; track n) {
            <label class="bf-rating-option">
              <input type="radio" [name]="name() || generatedName" [value]="n" [checked]="n === m.current" [attr.aria-label]="m.describe(n)" (change)="valueChange.emit(n)"/>
              <svg viewBox="0 0 24 24" aria-hidden="true" [attr.data-filled]="n <= m.current || null"><path [attr.d]="starPath"/></svg>
            </label>
          }
        </div><span class="bf-rating-value" aria-hidden="true">{{m.describe(m.current)}}</span>
      </fieldset>
    }
  `,
})
export class BaftRatingComponent {
  readonly label = input.required<string>();
  readonly value = input(0);
  readonly max = input(5);
  readonly locale = input('fa');
  readonly name = input('');
  readonly readOnly = input(false);
  readonly disabled = input(false);
  readonly valueChange = output<number>();
  protected readonly generatedName = `baft-rating-${nextRatingId++}`;
  protected readonly starPath = ratingStarPath;
  protected readonly model = computed(() => ratingModel(this.value(), this.max(), this.locale()));
}
