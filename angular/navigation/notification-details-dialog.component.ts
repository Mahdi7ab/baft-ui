import { ChangeDetectionStrategy, Component, input, output, afterNextRender, ElementRef, viewChild, DestroyRef, inject } from '@angular/core';
import type { NotificationItem } from './notification-menu.component';
@Component({
  selector: 'app-notification-details-dialog', standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog #dialog class="ui-nav ui-nav-panel ui-nav-dialog" [attr.aria-label]="item().title" (cancel)="dismiss.emit()">
      <h2>{{ item().title }}</h2><small>{{ item().workspaceName }} {{ item().time }}</small>
      <p>{{ item().message }}</p><footer class="ui-nav-row">
        <form method="dialog" (submit)="dismiss.emit()"><button type="submit" autofocus>{{ closeLabel() }}</button></form>
        @if (item().targetUrl) { <button type="button" (click)="navigate.emit(item())">{{ targetLabel() }}</button> }
      </footer>
    </dialog>
  `,
})
export class UiNotificationDetailsDialogComponent {
  readonly item = input.required<NotificationItem>();
  readonly closeLabel = input<string>('بستن');
  readonly targetLabel = input<string>('مشاهده بخش مرتبط');
  readonly dismiss = output<void>();
  readonly navigate = output<NotificationItem>();
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const element = this.dialog().nativeElement;
      element.showModal();
      destroy.onDestroy(() => element.close());
    });
  }
}


