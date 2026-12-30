import {booleanAttribute, ChangeDetectionStrategy, Component, computed, input, output} from '@angular/core';
import {fileListText, fileProgress, focusAfterFileRemoval, focusAfterFileRetry, type BaftFileListItem} from '../../shared/fields/file-list';
export type {BaftFileListItem, BaftFileStatus} from '../../shared/fields/file-list';

@Component({selector: 'baft-file-list', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="bf-file-status-list" tabindex="-1" [attr.lang]="locale()" [attr.aria-label]="label() || text().title">
    <strong class="bf-file-status-list__title">{{label() || text().title}}</strong>
    @if (items().length) {<ul>@for (item of items(); track item.id) {
      <li tabindex="-1"><div class="bf-file-status-list__body">
        <bdi class="bf-file-status-list__name">{{item.name}}</bdi>
        <div class="bf-file-status-list__meta"><span role="status" [attr.data-status]="item.status">
          <span class="bf-visually-hidden">{{item.name}}: </span>{{text().status[item.status]}}</span>
          @if (text().size(item.size); as size) {<span>{{size}}</span>}</div>
        @if (item.status === 'uploading') {@let percent = progress(item.progress);
          <div class="bf-file-status-list__progress"><progress max="100" [attr.value]="percent ?? null" [attr.aria-label]="text().progressName(item.name)"></progress>
            @if (percent !== undefined) {<span aria-hidden="true">{{text().percent(percent)}}</span>}</div>}
        @if (item.status === 'error' && item.error) {<p class="bf-file-status-list__error">{{item.error}}</p>}
      </div>
      @if (removable() || (retryable() && item.status === 'error')) {<div class="bf-file-status-list__actions">
        @if (retryable() && item.status === 'error') {<button type="button" data-action="retry" [disabled]="disabled()" [attr.aria-label]="text().retryName(item.name)" (click)="requestRetry(item.id, $event)">{{text().retry}}</button>}
        @if (removable()) {<button type="button" data-action="remove" [disabled]="disabled()" [attr.aria-label]="text().removeName(item.name)" (click)="requestRemove(item.id, $event)">{{text().remove}}</button>}
      </div>}</li>
    }</ul>} @else {<p class="bf-file-status-list__empty">{{text().empty}}</p>}
  </section>`})
export class BaftFileListComponent {
  readonly items = input.required<readonly BaftFileListItem[]>();
  readonly label = input('');
  readonly locale = input('fa');
  readonly removable = input(false, {transform: booleanAttribute});
  readonly retryable = input(false, {transform: booleanAttribute});
  readonly disabled = input(false, {transform: booleanAttribute});
  readonly remove = output<string>();
  readonly retry = output<string>();
  protected readonly text = computed(() => fileListText(this.locale()));
  protected readonly progress = fileProgress;
  protected requestRemove(id: string, event: MouseEvent) {
    if (!this.disabled()) {focusAfterFileRemoval(event.currentTarget as HTMLButtonElement); this.remove.emit(id);}
  }
  protected requestRetry(id: string, event: MouseEvent) {
    if (!this.disabled()) {focusAfterFileRetry(event.currentTarget as HTMLButtonElement); this.retry.emit(id);}
  }
}
