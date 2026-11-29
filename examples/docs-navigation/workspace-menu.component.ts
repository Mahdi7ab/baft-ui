import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {UiWorkspaceMenuDirective} from '../../angular';

const views = {
  orders: {label: 'سفارش‌ها', summary: 'سفارش‌های منتظر هماهنگی ارسال را مرور کنید.'},
  shipments: {label: 'برنامهٔ ارسال', summary: 'بازه‌های تحویل ثبت‌شده برای انبارها را مرور کنید.'},
  access: {label: 'مدیریت دسترسی‌ها', summary: 'این نمای نمونه فقط برای نقش مدیر فضای کاری نمایش داده می‌شود.'},
} as const;
type WorkspaceView = keyof typeof views;

// Load styles/tokens.css and styles/navigation.css globally in the host application.
@Component({
  selector: 'app-workspace-menu-demo',
  standalone: true,
  imports: [UiWorkspaceMenuDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    .ui-nav { max-inline-size: 26rem; }
    .workspace-role {
      display: flex; align-items: center; gap: var(--ui-space-2);
      min-block-size: var(--ui-control-touch); cursor: pointer;
    }
    .workspace-role input { margin: 0; accent-color: var(--ui-primary); }
    nav { justify-content: flex-start; }
    nav button { min-block-size: var(--ui-control-touch); }
    button[aria-current="true"] {
      border-color: var(--ui-primary); background: var(--ui-surface-muted); font-weight: 600;
    }
  `],
  template: `
    <div lang="fa" dir="rtl" data-example="workspace-menu">
      <p>در فضای کاری «عملیات ارسال»، نقش مدیر فقط در همین نمونه تغییر می‌کند. این نمایش جایگزین کنترل دسترسی نیست.</p>
      <div class="ui-nav">
        <label class="workspace-role">
          <input #role type="checkbox" [checked]="canManage()" (change)="changeRole(role.checked)" />
          نقش مدیر فضای کاری
        </label>
        <nav class="ui-nav-row" aria-label="گزینه‌های فضای کاری عملیات ارسال">
          <button type="button" data-workspace-view="orders" [attr.aria-current]="view() === 'orders' ? 'true' : null"
            (click)="view.set('orders')">{{ views.orders.label }}</button>
          <button type="button" data-workspace-view="shipments" [attr.aria-current]="view() === 'shipments' ? 'true' : null"
            (click)="view.set('shipments')">{{ views.shipments.label }}</button>
          <button type="button" data-workspace-view="access" [appWorkspaceMenu]="canManage()"
            [attr.aria-current]="view() === 'access' ? 'true' : null" (click)="view.set('access')">{{ views.access.label }}</button>
        </nav>
        <p role="status" data-example-status="workspace-view"><strong>{{ views[view()].label }}:</strong> {{ views[view()].summary }}</p>
      </div>
    </div>
  `,
})
export class WorkspaceMenuDemo {
  readonly views = views;
  readonly canManage = signal(false);
  readonly view = signal<WorkspaceView>('orders');

  changeRole(isManager: boolean) {
    this.canManage.set(isManager);
    if (!isManager && this.view() === 'access') this.view.set('orders');
  }
}
