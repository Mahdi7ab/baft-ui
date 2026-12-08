import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {BaftMessageBoxComponent, UiButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.
@Component({
  selector: 'app-docs-message-box-demo',
  standalone: true,
  imports: [BaftMessageBoxComponent, UiButtonComponent],
  template: `
    <div lang="en" dir="ltr" data-example="message-box">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="message-box" (click)="open.set(true)">
        Show order confirmation
      </button>
      <p role="status" style="color: var(--ui-text-muted)">{{ status() }}</p>
      @if (open()) {
        <baft-message-box heading="Order placed" message="Sample order tracking number: 1042."
          [actions]="actions" (result)="handleResult($event)" />
      }
    </div>
  `,
})
export class MessageBoxDemo {
  private readonly injector = inject(Injector);
  private readonly opener = viewChild.required('opener', {read: ElementRef<HTMLButtonElement>});
  readonly open = signal(false);
  readonly actions = [{value: 'ok', label: 'OK'}];
  readonly status = signal('No response yet.');

  handleResult(value: string | null) {
    this.status.set(value === null ? 'Message closed without acknowledgment.' : 'Message acknowledged.');
    this.open.set(false);
    // Restore focus after removing the modal, when the opener is no longer inert.
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});
  }
}
