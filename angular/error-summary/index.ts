import {
  afterRenderEffect, booleanAttribute, ChangeDetectionStrategy, Component, computed, ElementRef, input, viewChild,
} from '@angular/core';
import {
  defaultErrorSummaryHeading, errorSummaryAnnouncement, focusErrorField, type BaftErrorSummaryItem,
} from '../../shared/error-summary';

export type { BaftErrorSummaryItem } from '../../shared/error-summary';

@Component({
  selector: 'baft-error-summary',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bf-error-summary__status" role="status">{{ announcement() }}</div>
    @if (errors().length) {
      <section #panel class="bf-error-summary" [attr.aria-label]="heading()" tabindex="-1">
        <h2 class="bf-error-summary__heading">{{ heading() }}</h2>
        <ul class="bf-error-summary__list">
          @for (error of errors(); track $index) {
            <li>
              @if (error.fieldId?.trim()) {
                <button #action class="bf-error-summary__action" type="button"
                  (click)="focusField(action, error.fieldId)">{{ error.message }}</button>
              } @else {
                {{ error.message }}
              }
            </li>
          }
        </ul>
      </section>
    }
  `,
})
export class BaftErrorSummaryComponent {
  readonly errors = input<readonly BaftErrorSummaryItem[]>([]);
  readonly heading = input(defaultErrorSummaryHeading);
  /** Focus when the summary appears or when this input switches on while visible. */
  readonly autoFocus = input(false, { transform: booleanAttribute });

  protected readonly announcement = computed(() => errorSummaryAnnouncement(this.heading(), this.errors()));
  protected readonly focusField = focusErrorField;
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');

  constructor() {
    afterRenderEffect({ write: () => {
      if (this.autoFocus()) this.panel()?.nativeElement.focus();
    } });
  }
}
