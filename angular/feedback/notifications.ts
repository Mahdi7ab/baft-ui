import { bindToastInteractions } from '../../shared/feedback/toast-interactions';
import { afterRenderEffect, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injectable, inject, input, output, signal, viewChild } from '@angular/core';
import { ToastQueue, type ToastMessage } from '../../shared/feedback/toast';

@Injectable({ providedIn: 'root' })
export class ToastService extends ToastQueue {
  constructor() { super(); inject(DestroyRef).onDestroy(() => this.clear()); }
}
@Component({ selector: 'baft-notification', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <div #notice class="bf-notice" [attr.data-variant]="item().variant">
    <div>@if (item().title) { <strong>{{item().title}}</strong> }<span>{{item().message}}</span></div>
    @if (item().action; as action) { <button type="button" (click)="actionRequested.emit()">{{action.label}}</button> }
    <button type="button" [attr.aria-label]="dismissLabel()" (click)="dismissed.emit()">
      <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8m0-8-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg>
    </button>
  </div>` })
export class NotificationComponent {
  readonly queue = input<ToastQueue>();
  private readonly notice = viewChild.required<ElementRef<HTMLElement>>('notice');
  readonly item = input.required<ToastMessage>();
  readonly dismissLabel = input('بستن');
  readonly dismissed = output<void>();
  readonly actionRequested = output<void>();
  constructor() {
    afterRenderEffect(onCleanup => {
      const queue = this.queue();
      if (queue) onCleanup(bindToastInteractions(this.notice().nativeElement, queue, this.item().id));
    });
  }

}
@Component({ selector: 'baft-notification-outlet', standalone: true, imports: [NotificationComponent],
  changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <div class="bf-notice-outlet" aria-live="polite" aria-relevant="additions text">
    @for (item of items(); track item.id) {
      <baft-notification [queue]="queue" [item]="item" [dismissLabel]="dismissLabel()" (actionRequested)="queue.activate(item.id)" (dismissed)="queue.dismiss(item.id)" />
    }
  </div>` })
export class NotificationOutletComponent {
  readonly dismissLabel = input('بستن');
  protected readonly queue = inject(ToastService);
  protected readonly items = signal(this.queue.snapshot());
  constructor() { inject(DestroyRef).onDestroy(this.queue.subscribe(() => this.items.set(this.queue.snapshot()))); }

}
