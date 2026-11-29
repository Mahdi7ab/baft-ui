import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {BaftDialogComponent, UiButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.
@Component({
  selector: 'app-docs-dialog-demo',
  standalone: true,
  imports: [BaftDialogComponent, UiButtonComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="dialog">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="dialog" (click)="open.set(true)">
        مشاهدهٔ جزئیات تحویل
      </button>
      @if (open()) {
        <baft-dialog heading="جزئیات تحویل سفارش" (dismissed)="close()">
          <p>سفارش ۱۰۴۲ امروز بین ساعت ۱۴ تا ۱۶ تحویل می‌شود.</p>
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
