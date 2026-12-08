import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {BaftDialogComponent, UiButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.
@Component({
  selector: 'app-docs-dialog-demo',
  standalone: true,
  imports: [BaftDialogComponent, UiButtonComponent],
  template: `
    <div lang="en" dir="ltr" data-example="dialog">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="dialog" (click)="open.set(true)">
        View delivery details
      </button>
      @if (open()) {
        <baft-dialog closeLabel="Close" heading="Order delivery details" (dismissed)="close()">
          <p>Order 1042 will be delivered today between 14:00 and 16:00.</p>
        </baft-dialog>
      }
    </div>
  `,
})
export class DialogDemo {
  private readonly injector = inject(Injector);
  private readonly opener = viewChild.required('opener', {read: ElementRef<HTMLButtonElement>});
  readonly open = signal(false);

  close() {
    this.open.set(false);
    // Restore focus after removing the modal, when the opener is no longer inert.
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});
  }
}
