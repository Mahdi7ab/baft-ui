import {booleanAttribute, ChangeDetectionStrategy, Component, computed, input, output} from '@angular/core';
import {actionBarItems, actionBarText, type BaftActionBarAlign, type BaftActionBarItem} from '../shared/action-bar';
export type {BaftActionBarAlign, BaftActionBarItem, BaftActionBarTone} from '../shared/action-bar';

@Component({selector: 'baft-action-bar', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@if (items().length) {<div class="bf-action-bar" role="group" [attr.aria-label]="label() || text().title"
    [attr.lang]="locale()" [attr.data-align]="align()">
    @if (label()) {<span class="bf-action-bar__label">{{label()}}</span>}
    <div class="bf-action-bar__actions">@for (item of items(); track item.id) {
      <button type="button" [attr.data-tone]="item.tone || 'default'" [disabled]="disabled() || !!item.disabled"
        [attr.aria-disabled]="item.busy ? 'true' : null" [attr.aria-busy]="item.busy ? 'true' : null"
        (click)="activate(item)">
        @if (item.busy) {<span class="bf-action-bar__busy" aria-hidden="true"></span>}
        <span>{{item.label}}</span>@if (item.busy) {<small>{{text().busy}}</small>}
      </button>
    }</div>
  </div>}`})
export class BaftActionBarComponent {
  readonly actions = input.required<readonly BaftActionBarItem[]>();
  readonly label = input('');
  readonly locale = input('fa');
  readonly align = input<BaftActionBarAlign>('start');
  readonly disabled = input(false, {transform: booleanAttribute});
  readonly action = output<string>();
  protected readonly items = computed(() => actionBarItems(this.actions()));
  protected readonly text = computed(() => actionBarText(this.locale()));
  protected activate(item: BaftActionBarItem) {if (!this.disabled() && !item.disabled && !item.busy) this.action.emit(item.id);}
}
