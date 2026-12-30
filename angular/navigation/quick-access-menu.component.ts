import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import {dismissNavDisclosure} from '../../shared/navigation/keyboard';
import {NavigationPanelDirective} from './panel-position.directive';
export interface QuickAccessItem { id: string; label: string; icon?: string; href?: string; disabled?: boolean; }
@Component({
  selector: 'app-quick-access-menu', standalone: true, imports: [NavigationPanelDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <details #disclosure baftNavigationPanel class="ui-nav" (keydown)="dismissNavDisclosure($event, disclosure)"><summary>{{ title() }}</summary><div class="ui-nav-panel ui-nav-shortcuts">
      @for (item of items(); track item.id) {
        @if (item.href && !item.disabled) { <a [href]="item.href"><span aria-hidden="true">{{ item.icon }}</span> {{ item.label }}</a> }
        @else { <button type="button" [disabled]="!!item.disabled" (click)="action.emit(item)"><span aria-hidden="true">{{ item.icon }}</span> {{ item.label }}</button> }
      } @empty { <p>{{ emptyLabel() }}</p> }
    </div></details>
  `,
})
export class UiQuickAccessMenuComponent {
  protected readonly dismissNavDisclosure = dismissNavDisclosure;
  readonly items = input<readonly QuickAccessItem[]>([]);
  readonly title = input<string>('دسترسی سریع');
  readonly emptyLabel = input<string>('میان‌بری وجود ندارد');
  readonly action = output<QuickAccessItem>();
}
