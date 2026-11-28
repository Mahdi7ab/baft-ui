import { ChangeDetectionStrategy, Component, DestroyRef, Injectable, inject, input, output, signal } from '@angular/core';
import { ToastQueue, type ToastMessage } from '../../shared/feedback/toast';

@Injectable({ providedIn: 'root' })
export class ToastService extends ToastQueue {
  constructor() { super(); inject(DestroyRef).onDestroy(() => this.clear()); }
}
@Component({ selector: 'baft-notification', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <div class="bf-notice" [attr.data-variant]="item().variant">
    <div>@if (item().title) { <strong>{{item().title}}</strong> }<span>{{item().message}}</span></div>
    @if (item().action; as action) { <button type="button" (click)="actionRequested.emit()">{{action.label}}</button> }
    <button type="button" [attr.aria-label]="dismissLabel()" (click)="dismissed.emit()">×</button>
  </div>` })
export class NotificationComponent {
  readonly item = input.required<ToastMessage>();
  readonly dismissLabel = input('بستن');
  readonly dismissed = output<void>();
  readonly actionRequested = output<void>();

}
@Component({ selector: 'baft-notification-outlet', standalone: true, imports: [NotificationComponent],
  changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <div class="bf-notice-outlet" aria-live="polite" aria-relevant="additions text">
    @for (item of items(); track item.id) {
      <baft-notification [item]="item" [dismissLabel]="dismissLabel()" (actionRequested)="queue.activate(item.id)" (dismissed)="queue.dismiss(item.id)" />
    }
  </div>` })
export class NotificationOutletComponent {
  readonly dismissLabel = input('بستن');
  protected readonly queue = inject(ToastService);
  protected readonly items = signal(this.queue.snapshot());
  constructor() { inject(DestroyRef).onDestroy(this.queue.subscribe(() => this.items.set(this.queue.snapshot()))); }

}
