import {booleanAttribute, ChangeDetectionStrategy, Component, computed, input, output} from '@angular/core';
import {syncStatusModel, syncStatusMark, type BaftSyncState} from '../shared/sync-status';
import type {BaftTimeValue} from '../shared/text-display';
export type {BaftSyncState} from '../shared/sync-status';

@Component({selector: 'baft-sync-status', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <div class="bf-sync-status" [attr.lang]="locale()" [attr.data-state]="m.status">
    <div class="bf-sync-status__heading" [attr.role]="announce() ? 'status' : null" [attr.aria-atomic]="announce() ? 'true' : null">
      <strong><bdi>{{label()}}</bdi></strong><span class="bf-sync-status__badge">
        <span aria-hidden="true">{{marks[m.status]}}</span> {{m.label}}
      </span>
    </div>
    @if (m.showTime) {<p class="bf-sync-status__time">{{m.text.last}}
      @if (m.time; as time) {
        <time [attr.datetime]="time.iso" [attr.title]="time.absolute">{{time.relative}}</time>
        <span class="bf-visually-hidden"> · {{time.absolute}}</span>
      } @else { {{m.text.unavailable}} }
    </p>}
    @if (retryable()) {
      <button type="button" class="bf-sync-status__retry" [attr.aria-label]="m.text.retry + ' · ' + label()"
        [attr.aria-disabled]="m.canRetry ? null : 'true'" [tabIndex]="m.canRetry ? 0 : -1" (click)="requestRetry()">{{m.text.retry}}</button>
    }
  </div>`})
export class BaftSyncStatusComponent {
  readonly label = input.required<string>(); readonly state = input.required<BaftSyncState>(); readonly now = input.required<number>();
  readonly lastSyncedAt = input<BaftTimeValue>(); readonly staleAfterMs = input<number>();
  readonly locale = input('fa'); readonly announce = input(false, {transform: booleanAttribute});
  readonly retryable = input(false, {transform: booleanAttribute}); readonly retry = output<void>();
  protected readonly marks = syncStatusMark;
  protected readonly model = computed(() => syncStatusModel(this.state(), this.lastSyncedAt(), this.now(), this.staleAfterMs(), this.locale()));
  protected requestRetry() {if (this.model().canRetry) this.retry.emit();}
}
