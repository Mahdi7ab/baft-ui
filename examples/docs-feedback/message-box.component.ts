import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {BaftMessageBoxComponent, UiButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.
@Component({
  selector: 'app-docs-message-box-demo',
  standalone: true,
  imports: [BaftMessageBoxComponent, UiButtonComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="message-box">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="message-box" (click)="open.set(true)">
        نمایش پیام ثبت سفارش
      </button>
      <p role="status" style="color: var(--ui-text-muted)">{{ status() }}</p>
      @if (open()) {
        <baft-message-box heading="سفارش ثبت شد" message="شمارهٔ پیگیری سفارش نمونه: ۱۰۴۲."
          (result)="handleResult($event)" />
      }
    </div>
  `,
})
export class MessageBoxDemo {
  private readonly injector = inject(Injector);
  private readonly opener = viewChild.required('opener', {read: ElementRef<HTMLButtonElement>});
  readonly open = signal(false);
  readonly status = signal('هنوز پاسخی ثبت نشده است.');

  handleResult(value: string | null) {
    this.status.set(value === null ? 'پیام بدون تأیید بسته شد.' : 'پیام تأیید شد.');
    this.open.set(false);
    // Restore focus after removing the modal, when the opener is no longer inert.
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});
  }
}
