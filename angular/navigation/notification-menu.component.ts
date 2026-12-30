import { ChangeDetectionStrategy, Component, input, output, computed } from '@angular/core';
import {dismissNavDisclosure, focusNavDisclosure} from '../../shared/navigation/keyboard';
import {NavigationPanelDirective} from './panel-position.directive';
export interface NotificationItem {
  id: string; title: string; message: string; isRead: boolean;
  workspaceName?: string; time?: string; targetUrl?: string;
}
@Component({
  selector: 'app-notification-menu', standalone: true, imports: [NavigationPanelDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <details #disclosure baftNavigationPanel class="ui-nav" (keydown)="dismissNavDisclosure($event, disclosure)"><summary>{{ title() }} @if (count() > 0) { <strong>{{ count() > 99 ? '۹۹+' : count() }}</strong> }</summary>
      <div class="ui-nav-panel ui-nav-stack">
        @if (count() > 0) { <button type="button" (click)="focusNavDisclosure($event.currentTarget); markAllRead.emit()">{{ markAllLabel() }}</button> }
        @if (loading()) { <p role="status">{{ loadingLabel() }}</p> } @else {
          @for (item of items(); track item.id) {
            <button type="button" class="ui-nav-notice" (click)="selectItem.emit(item)">
              <small>{{ item.workspaceName }} {{ item.time }}</small><strong>{{ item.title }}</strong>
              @if (!item.isRead) { <small>{{ unreadLabel() }}</small> }<span>{{ item.message }}</span>
            </button>
          } @empty { <p>{{ emptyLabel() }}</p> }
        }
      </div>
    </details>
  `,
})
export class UiNotificationMenuComponent {
  protected readonly dismissNavDisclosure = dismissNavDisclosure;
  protected readonly focusNavDisclosure = focusNavDisclosure;
  readonly items = input<readonly NotificationItem[]>([]);
  readonly unreadCount = input<number>();
  readonly loading = input<boolean>(false);
  readonly title = input<string>('اعلان‌ها');
  readonly markAllLabel = input<string>('خواندن همه');
  readonly unreadLabel = input<string>('خوانده نشده');
  readonly emptyLabel = input<string>('اعلانی وجود ندارد');
  readonly loadingLabel = input<string>('در حال بارگذاری…');
  readonly selectItem = output<NotificationItem>();
  readonly markAllRead = output<void>();
  readonly count = computed(() => this.unreadCount() ?? this.items().filter(item => !item.isRead).length);
}

