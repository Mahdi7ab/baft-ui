import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {UiWorkspaceMenuDirective} from '../../angular';

const views = {
  orders: {label: 'Orders', summary: 'Review orders awaiting dispatch planning.'},
  shipments: {label: 'Dispatch schedule', summary: 'Review the delivery windows scheduled for the warehouses.'},
  access: {label: 'Manage access', summary: 'Only users in the workspace manager role can see this sample view.'},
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
    <div lang="en" dir="ltr" data-example="workspace-menu">
      <p>Switching roles in the Shipping Operations workspace affects this example only. It does not enforce access control.</p>
      <div class="ui-nav">
        <label class="workspace-role">
          <input #role type="checkbox" [checked]="canManage()" (change)="changeRole(role.checked)" />
          Workspace manager role
        </label>
        <nav class="ui-nav-row" aria-label="Shipping Operations workspace options">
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
