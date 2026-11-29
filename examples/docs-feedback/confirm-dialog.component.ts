import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {ConfirmDialogComponent, UiButtonComponent, type ConfirmDialogData} from '../../angular';

// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.
@Component({
  selector: 'app-docs-confirm-dialog-demo',
  standalone: true,
  imports: [ConfirmDialogComponent, UiButtonComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="confirm-dialog">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="confirm-dialog" (click)="open.set(true)">
        درخواست حذف پیش‌نویس
      </button>
      <p role="status" style="color: var(--ui-text-muted)">{{ status() }}</p>
      @if (open()) {
        <app-confirm-dialog [data]="data" (result)="handleResult($event)" />
      }
    </div>
  `,
})
export class ConfirmDialogDemo {
  private readonly injector = inject(Injector);
  private readonly opener = viewChild.required('opener', {read: ElementRef<HTMLButtonElement>});
  readonly open = signal(false);
  readonly status = signal('هنوز تصمیمی گرفته نشده است.');
  readonly data: ConfirmDialogData = {
    title: 'حذف پیش‌نویس سفارش',
    message: 'پیش‌نویس سفارش ۱۰۴۲ حذف شود؟ این نمونه داده‌ای را تغییر نمی‌دهد.',
    cancelLabel: 'انصراف',
    confirmLabel: 'حذف پیش‌نویس',
  };

  handleResult(confirmed: boolean) {
    this.status.set(confirmed ? 'حذف پیش‌نویس تأیید شد.' : 'حذف پیش‌نویس لغو شد.');
    this.open.set(false);
    // Restore focus after removing the modal, when the opener is no longer inert.
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});
  }
}
