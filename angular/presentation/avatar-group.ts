import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {BaftAvatarComponent} from './display';
import {avatarGroupLimit, avatarGroupText, type BaftAvatarGroupMember} from '../../shared/record-views/avatar-group';
export type {BaftAvatarGroupMember} from '../../shared/record-views/avatar-group';

@Component({selector: 'baft-avatar-group', standalone: true, imports: [BaftAvatarComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="bf-avatar-group" [attr.lang]="locale()" [attr.aria-label]="label() || text().title">
    @if (members().length) {<div class="bf-avatar-group__row">
      <ul class="bf-avatar-group__faces">@for (member of visible(); track member.id) {
        <li [attr.title]="member.name"><baft-avatar [name]="member.name" [imageUrl]="member.imageUrl || ''" /></li>
      }</ul>
      @if (remaining().length) {<details class="bf-avatar-group__more">
        <summary [attr.aria-label]="text().more(remaining().length)"><bdi>{{text().count(remaining().length)}}</bdi></summary>
        <ul>@for (member of remaining(); track member.id) {<li><bdi>{{member.name}}</bdi></li>}</ul>
      </details>}
    </div>} @else {<p class="bf-avatar-group__empty">{{text().empty}}</p>}
  </section>`})
export class BaftAvatarGroupComponent {
  readonly members = input.required<readonly BaftAvatarGroupMember[]>();
  readonly maxVisible = input(4);
  readonly label = input('');
  readonly locale = input('fa');
  protected readonly text = computed(() => avatarGroupText(this.locale()));
  protected readonly visible = computed(() => this.members().slice(0, avatarGroupLimit(this.maxVisible())));
  protected readonly remaining = computed(() => this.members().slice(avatarGroupLimit(this.maxVisible())));
}
