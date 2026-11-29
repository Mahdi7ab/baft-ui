import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {SetupPrerequisiteDialogComponent, UiButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.
@Component({
  selector: 'app-docs-setup-prerequisite-dialog-demo',
  standalone: true,
  imports: [SetupPrerequisiteDialogComponent, UiButtonComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="setup-prerequisite-dialog">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="setup-prerequisite-dialog" (click)="open.set(true)">
        آماده‌سازی ارسال سفارش
      </button>
      <p role="status" style="color: var(--ui-text-muted)">
        {{ nextStep() ? 'مرحلهٔ بعد در این نمونه: ' + nextStep() + '.' : 'انبار ارسال هنوز انتخاب نشده است.' }}
      </p>
      @if (open()) {
        <app-setup-prerequisite-dialog
          title="ابتدا انبار ارسال را انتخاب کنید"
          detail="برای آماده‌سازی سفارش ۱۰۴۲، باید مشخص کنید بسته‌ها از کدام انبار ارسال شوند."
          requiredStep="انتخاب انبار ارسال"
          (dismissed)="close()" (setup)="startSetup($event)" />
      }
    </div>
  `,
})
export class SetupPrerequisiteDialogDemo {
  private readonly injector = inject(Injector);
  private readonly opener = viewChild.required<UiButtonComponent, ElementRef<HTMLButtonElement>>('opener', {read: ElementRef});
  readonly open = signal(false);
  readonly nextStep = signal('');

  close() {
    this.open.set(false);
    // Restore focus after the modal has been removed, not while the opener is inert.
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});
  }

  startSetup(step: string) {
    this.nextStep.set(step);
    this.close();
  }
}
