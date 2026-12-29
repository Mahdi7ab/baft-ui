import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {ConfirmDialogComponent, UiButtonComponent, type ConfirmDialogData} from '../../angular';

// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.
@Component({
  selector: 'app-docs-confirm-dialog-demo',
  standalone: true,
  imports: [ConfirmDialogComponent, UiButtonComponent],
  template: `
    <div lang="en" dir="ltr" data-example="confirm-dialog">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="confirm-dialog" (click)="open.set(true)">
        Request draft deletion
      </button>
      <p role="status" style="color: var(--ui-text-muted)">{{ status() }}</p>
      @if (open()) {
        <app-confirm-dialog locale="en" [data]="data" (result)="handleResult($event)" />
      }
    </div>
  `,
})
export class ConfirmDialogDemo {
  private readonly injector = inject(Injector);
  private readonly opener = viewChild.required('opener', {read: ElementRef<HTMLButtonElement>});
  readonly open = signal(false);
  readonly status = signal('No decision yet.');
  readonly data: ConfirmDialogData = {
    title: 'Delete order draft',
    message: 'Delete the draft for order 1042? This example does not change any data.',
    cancelLabel: 'Cancel',
    confirmLabel: 'Delete draft',
  };

  handleResult(confirmed: boolean) {
    this.status.set(confirmed ? 'Draft deletion confirmed.' : 'Draft deletion canceled.');
    this.open.set(false);
    // Restore focus after removing the modal, when the opener is no longer inert.
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});
  }
}
