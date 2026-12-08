import {afterNextRender, Component, inject, Injector, signal, ViewEncapsulation} from '@angular/core';
import {BaftNotificationComponent, UiButtonComponent, type BaftToastMessage} from '../../angular';

// Load styles/tokens.css and styles/feedback.css globally in the host application.
@Component({
  selector: 'app-docs-notification-demo',
  standalone: true,
  imports: [BaftNotificationComponent, UiButtonComponent],
  encapsulation: ViewEncapsulation.None,
  styles: `
    [data-example="notification"] {
      display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;
    }
    [data-example="notification"] p { margin: 0; }
    [data-example="notification"] .bf-notice { flex-wrap: wrap; }
    [data-example="notification"] .bf-notice > div { flex: 1 1 13rem; }
    [data-example="notification"] .bf-notice button {
      min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);
      max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;
    }
    [data-example="notification"] .bf-notice button:last-child { margin-inline-start: auto; }
    [data-example="notification"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
    [data-example="notification"] [data-notification-restore] { justify-self: start; }
    [data-example="notification"] [role="status"] { color: var(--ui-text-muted); }
    [data-example="notification"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
  `,
  template: `
    <div #example lang="en" dir="ltr" data-example="notification">
      @if (visible()) {
        <baft-notification dismissLabel="Dismiss" [item]="item" (actionRequested)="item.action?.run()" (dismissed)="dismiss(example)" />
      } @else {
        <button app-button type="button" size="lg" variant="secondary" data-notification-restore
          (click)="restore(example, $event)">Restore notification</button>
      }
      <p role="status" data-notification-result>{{ result() }}</p>
    </div>
  `,
})
export class NotificationDemo {
  private readonly injector = inject(Injector);
  readonly visible = signal(true);
  readonly result = signal('');
  readonly item: BaftToastMessage = {
    id: 1, variant: 'info', title: 'Order draft saved',
    message: 'It has not been sent to the warehouse yet.',
    action: {label: 'View details', run: () => this.result.set('You can edit the draft before sending it.')},
  };

  dismiss(example: HTMLDivElement) {
    const tree = example.getRootNode() as Document | ShadowRoot;
    if (example.querySelector('.bf-notice')?.contains(tree.activeElement)) {
      this.focusAfterRender(example, '[data-notification-restore]');
    }
    this.visible.set(false);
    this.result.set('Notification dismissed.');
  }

  restore(example: HTMLDivElement, event: MouseEvent) {
    const tree = example.getRootNode() as Document | ShadowRoot;
    if (event.currentTarget === tree.activeElement) this.focusAfterRender(example, '.bf-notice button');
    this.visible.set(true);
    this.result.set('Draft notification restored.');
  }

  private focusAfterRender(example: HTMLDivElement, selector: string) {
    afterNextRender({write: () => example.querySelector<HTMLButtonElement>(selector)?.focus()}, {injector: this.injector});
  }
}
