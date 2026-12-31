import {ChangeDetectionStrategy, Component, computed, ElementRef, input, output, signal, viewChild} from '@angular/core';
import {inboxModel, type BaftInboxFilter, type BaftInboxItem} from '../shared/notification-inbox';
export type {BaftInboxFilter, BaftInboxItem} from '../shared/notification-inbox';

@Component({selector: 'baft-notification-inbox', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <section class="bf-inbox" [attr.lang]="locale()" [attr.dir]="direction()" [attr.aria-label]="label()">
    <header class="bf-inbox__header"><h2>{{label()}}</h2></header>
    @if (m.error !== null) {<p class="bf-inbox__empty">{{m.error}}</p>} @else {
      <div class="bf-inbox__tools"><div class="bf-inbox__filters" role="group" [attr.aria-label]="m.text.filters">
        <button type="button" [attr.aria-pressed]="filter() === 'all'" (click)="filter.set('all')">{{m.text.all}}</button>
        <button #unread type="button" [attr.aria-pressed]="filter() === 'unread'" (click)="filter.set('unread')">{{m.text.unread}}</button>
      </div><span class="bf-inbox__count" role="status">{{m.text.unread}} <bdi>{{m.unreadCount}}</bdi></span>
      <button type="button" [attr.aria-disabled]="m.unreadIds.length ? null : 'true'" [tabIndex]="m.unreadIds.length ? 0 : -1"
        (click)="markAll()">{{m.text.markAll}}</button></div>
      @if (m.rows.length) {<ul class="bf-inbox__list">@for (row of m.rows; track row.id) {
        <li [attr.data-read]="row.read"><div class="bf-inbox__item-heading"><strong><bdi>{{row.title}}</bdi></strong>
          <span class="bf-inbox__badge">{{row.read ? m.text.read : m.text.unread}}</span></div>
          @if (row.description) {<p><bdi>{{row.description}}</bdi></p>}
          @if (row.createdAt != null) {<p class="bf-inbox__time">@if (row.time; as time) {
            <time [attr.datetime]="time.iso" [attr.title]="time.absolute">{{time.relative}}</time>
          } @else { {{m.text.time}} }</p>}
          <button type="button" [attr.aria-label]="(row.read ? m.text.markUnread : m.text.markRead) + ' · ' + row.title"
            (click)="change(row.id, !row.read)">{{row.read ? m.text.markUnread : m.text.markRead}}</button>
        </li>
      }</ul>} @else {<p class="bf-inbox__empty">{{filter() === 'unread' ? m.text.noUnread : m.text.empty}}</p>}
    }
  </section>`})
export class BaftNotificationInboxComponent {
  readonly label = input.required<string>(); readonly items = input.required<readonly BaftInboxItem[]>();
  readonly now = input.required<number>(); readonly locale = input('fa');
  readonly readChange = output<{ids: readonly string[]; read: boolean}>();
  protected readonly filter = signal<BaftInboxFilter>('all');
  protected readonly direction = computed(() => this.locale().toLowerCase().startsWith('fa') ? 'rtl' : 'ltr');
  protected readonly model = computed(() => inboxModel(this.items(), this.filter(), this.now(), this.locale()));
  private readonly unread = viewChild<ElementRef<HTMLButtonElement>>('unread');
  protected change(id: string, read: boolean) {
    if (this.filter() === 'unread' && read) this.unread()?.nativeElement.focus();
    this.readChange.emit({ids: [id], read});
  }
  protected markAll() {
    const m = this.model();
    if (m.error === null && m.unreadIds.length) this.readChange.emit({ids: m.unreadIds, read: true});
  }
}
