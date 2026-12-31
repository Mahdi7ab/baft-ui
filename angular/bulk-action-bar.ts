import {booleanAttribute, ChangeDetectionStrategy, Component, computed, input, output} from '@angular/core';
import {BaftActionBarComponent} from './action-bar';
import type {BaftActionBarItem} from '../shared/action-bar';
import {bulkActionSummary} from '../shared/bulk-action-bar';

@Component({selector: 'baft-bulk-action-bar', standalone: true, imports: [BaftActionBarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let t = summary();
    <div class="bf-bulk-action-bar" role="group" [attr.aria-label]="label() || t.label" [attr.lang]="locale()">
      <span class="bf-bulk-action-bar__count" role="status" aria-atomic="true">{{t.summary}}</span>
      <button type="button" class="bf-bulk-action-bar__clear" [attr.aria-disabled]="disabled() || !t.count"
        [attr.tabindex]="disabled() || !t.count ? -1 : null"
        (click)="clearSelection()">{{t.clear}}</button>
      <baft-action-bar [actions]="actions()" [locale]="locale()" [label]="label()" [disabled]="disabled() || !t.count"
        keepFocusWhenDisabled (action)="action.emit($event)"/>
    </div>`})
export class BaftBulkActionBarComponent {
  readonly selectedCount = input.required<number>();
  readonly totalCount = input<number>();
  readonly actions = input.required<readonly BaftActionBarItem[]>();
  readonly locale = input('fa');
  readonly label = input('');
  readonly disabled = input(false, {transform: booleanAttribute});
  readonly action = output<string>();
  readonly clear = output<void>();
  protected readonly summary = computed(() => bulkActionSummary(this.selectedCount(), this.totalCount(), this.locale()));
  protected clearSelection() {if (!this.disabled() && this.summary().count) this.clear.emit();}
}
