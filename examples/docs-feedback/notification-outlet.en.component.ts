import {afterNextRender, Component, DestroyRef, inject, Renderer2, signal, ViewEncapsulation, viewChild, ElementRef} from '@angular/core';
import {BaftNotificationOutletComponent, BaftToastService, UiButtonComponent} from '../../angular';

type NoticeKind = 'success' | 'warning';

// Load styles/tokens.css and styles/feedback.css globally in the host application.
@Component({
  selector: 'app-docs-notification-outlet-demo',
  standalone: true,
  imports: [BaftNotificationOutletComponent, UiButtonComponent],
  providers: [BaftToastService], // Each demo outlet gets its own queue, not the app's queue.
  encapsulation: ViewEncapsulation.None,
  styles: `
    [data-example="notification-outlet"] {
      display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;
    }
    [data-example="notification-outlet"] p { margin: 0; }
    [data-example="notification-outlet"] .demo-notification-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
    /* Keep the demo outlet in flow instead of overlaying its host page. */
    [data-example="notification-outlet"] .bf-notice-outlet {
      position: static; z-index: auto; inline-size: 100%; max-block-size: none; overflow: visible; pointer-events: auto;
    }
    [data-example="notification-outlet"] .bf-notice-outlet:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
    [data-example="notification-outlet"] .bf-notice { flex-wrap: wrap; }
    [data-example="notification-outlet"] .bf-notice > div { flex: 1 1 13rem; }
    [data-example="notification-outlet"] .bf-notice button {
      min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);
      max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;
    }
    [data-example="notification-outlet"] .bf-notice button:last-child { margin-inline-start: auto; }
    [data-example="notification-outlet"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
    [data-example="notification-outlet"] [role="status"] { color: var(--ui-text-muted); }
    [data-example="notification-outlet"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
  `,
  template: `
    <div lang="en" dir="ltr" data-example="notification-outlet">
      <p>Save and sync messages appear only in this outlet.</p>
      <div class="demo-notification-actions">
        <button #successButton app-button type="button" variant="secondary" size="lg" data-notification-push="success"
          (click)="push('success')">Add success message</button>
        <button #warningButton app-button type="button" variant="secondary" size="lg" data-notification-push="warning"
          (click)="push('warning')">Add warning message</button>
      </div>
      <div #outlet>
        <baft-notification-outlet dismissLabel="Dismiss" />
      </div>
      <p role="status" data-notification-result>{{ result() }}</p>
    </div>
  `,
})
export class NotificationOutletDemo {
  private readonly queue = inject(BaftToastService);
  private readonly outlet = viewChild.required<ElementRef<HTMLDivElement>>('outlet');
  private readonly successButton = viewChild.required('successButton', {read: ElementRef<HTMLButtonElement>});
  private readonly warningButton = viewChild.required('warningButton', {read: ElementRef<HTMLButtonElement>});
  readonly result = signal('');

  constructor() {
    const renderer = inject(Renderer2);
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const outlet = this.outlet().nativeElement;
      // Run before the outlet's action or dismissal can remove the focused control.
      destroy.onDestroy(renderer.listen(outlet, 'click', (event: MouseEvent) => {
        const button = event.target instanceof Element ? event.target.closest('button') : null;
        const notice = button?.closest<HTMLElement>('.bf-notice');
        const root = outlet.getRootNode() as Document | ShadowRoot;
        if (notice?.contains(root.activeElement)) {
          (notice.dataset.variant === 'warning' ? this.warningButton : this.successButton)().nativeElement.focus();
        }
      }, {capture: true}));
    });
  }

  push(kind: NoticeKind) {
    this.result.set('');
    if (kind === 'success') {
      this.queue.notify('The delivery address on the order was updated.', {variant: kind, title: 'Changes saved', duration: 0});
    } else {
      this.queue.notify('Try again to send the changes to the warehouse.', {
        variant: kind, title: 'Sync failed', duration: 0,
        action: {label: 'Retry', run: () => this.result.set('The order synced on the second attempt.')},
      });
    }
  }
}
