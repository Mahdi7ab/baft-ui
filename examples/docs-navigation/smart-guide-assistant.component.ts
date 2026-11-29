import {afterNextRender, ChangeDetectionStrategy, Component, ElementRef, inject, Injector, signal, viewChild, ViewEncapsulation} from '@angular/core';
import {UiSmartGuideAssistantComponent, type GuideAction, type GuideStep} from '../../angular';
import {normalizeText} from '../../grid/core';

const actions: readonly GuideAction[] = [
  {id: 'delivery-tour', label: 'راهنمای هماهنگی ارسال', description: 'مرور سه مرحلهٔ ثبت زمان تحویل'},
  {id: 'track-order', label: 'پیگیری سفارش ۱۰۲۶', description: 'نمایش آخرین وضعیت ثبت‌شده'},
];

const steps: readonly GuideStep[] = [
  {position: 1, total: 3, title: 'سفارش را پیدا کنید', description: 'در فهرست سفارش‌ها، شمارهٔ ۱۰۲۴ را جست‌وجو کنید و سفارش فروشگاه آبان را باز کنید.'},
  {position: 2, total: 3, title: 'مقصد و زمان تحویل را تعیین کنید', description: 'انبار غرب را به‌عنوان مقصد انتخاب کنید و بازهٔ تحویل را با مسئول انبار هماهنگ کنید.'},
  {position: 3, total: 3, title: 'برنامهٔ ارسال را بازبینی کنید', description: 'پیش از ثبت، مقصد و بازهٔ تحویل را بررسی کنید. پس از ثبت، سفارش در فهرست آمادهٔ ارسال دیده می‌شود.'},
];

const trackingMessage = 'سفارش ۱۰۲۶ آمادهٔ ارسال به انبار غرب است.';

// Load styles/tokens.css and styles/navigation.css globally in the host application.
@Component({
  selector: 'app-smart-guide-assistant-demo',
  standalone: true,
  imports: [UiSmartGuideAssistantComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styles: [`
    [data-example="smart-guide-assistant"] .ui-nav { max-inline-size: 26rem; }
    [data-example="smart-guide-assistant"] .ui-nav > .ui-nav-panel {
      position: static; inline-size: 100%; max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    [data-example="smart-guide-assistant"] .ui-nav :is(button, input) { min-block-size: var(--ui-control-touch); }
    [data-example="smart-guide-assistant"] .ui-nav input { flex: 1 1 12rem; }
    [data-example="smart-guide-assistant"] .ui-nav-panel > button { text-align: start; }
  `],
  template: `
    <div lang="fa" dir="rtl" data-example="smart-guide-assistant">
      <p>مراحل هماهنگی ارسال یا وضعیت سفارش را مرور کنید. فرمان «وضعیت ۱۰۲۶» را روی داده‌های نمونه امتحان کنید؛ چیزی به سرور فرستاده نمی‌شود.</p>
      <div #guide>
        <app-smart-guide-assistant title="راهنمای ارسال" [open]="open()" [message]="message()" [actions]="actions"
          [welcome]="showWelcome() ? 'برای هماهنگی ارسال یا پیگیری سفارش ۱۰۲۶، راهنمای ارسال را باز کنید.' : ''"
          [step]="steps[stepIndex() ?? -1]" [command]="command()" commandLabel="فرمان دستیار"
          closeLabel="بستن" nextLabel="مرحلهٔ بعد" [finishLabel]="stepIndex() === steps.length - 1 ? 'پایان راهنما' : 'خروج از راهنما'"
          (openChange)="setGuideOpen($event)" (dismissWelcome)="dismissWelcome()"
          (action)="handleAction($event)" (nextStep)="nextStep()" (endTour)="endTour()"
          (commandChange)="command.set($event)" (sendCommand)="sendCommand($event)" />
      </div>
    </div>
  `,
})
export class SmartGuideAssistantDemo {
  private readonly guide = viewChild.required<ElementRef<HTMLDivElement>>('guide');
  private readonly injector = inject(Injector);
  readonly actions = actions;
  readonly steps = steps;
  readonly open = signal(false);
  readonly showWelcome = signal(true);
  readonly stepIndex = signal<number | null>(null);
  readonly message = signal('');
  readonly command = signal('');

  setGuideOpen(value: boolean) {
    if (value) this.showWelcome.set(false);
    else this.focusControl('button[aria-expanded]');
    this.open.set(value);
  }

  dismissWelcome() {
    this.focusControl('button[aria-expanded]');
    this.showWelcome.set(false);
  }

  handleAction(action: GuideAction) {
    if (action.id === 'delivery-tour') {
      this.message.set('');
      this.stepIndex.set(0);
      this.focusAfterRender('[aria-live="polite"] button');
    } else {
      this.message.set(trackingMessage);
    }
  }

  nextStep() {
    const stepIndex = this.stepIndex();
    if (stepIndex === null || stepIndex >= steps.length - 1) return;
    this.stepIndex.set(stepIndex + 1);
    if (stepIndex === steps.length - 2) this.focusAfterRender('[aria-live="polite"] button');
  }

  endTour() {
    this.message.set(this.stepIndex() === steps.length - 1 ? 'مرور مراحل هماهنگی ارسال کامل شد.' : 'مرور مراحل متوقف شد.');
    this.stepIndex.set(null);
    this.focusAfterRender('.ui-nav-panel > button');
  }

  sendCommand(value: string) {
    this.message.set(['1026', 'وضعیت 1026'].includes(normalizeText(value)) ? trackingMessage :
      'این فرمان در نمونه پشتیبانی نمی‌شود. برای پیگیری، «وضعیت ۱۰۲۶» را وارد کنید.');
    this.command.set('');
    this.focusControl('form input');
  }

  private focusAfterRender(selector: string) {
    // The focused button was removed. Find its replacement in the rendered guide.
    afterNextRender({write: () => this.focusControl(selector)}, {injector: this.injector});
  }

  private focusControl(selector: string) {
    this.guide().nativeElement.querySelector<HTMLElement>(selector)?.focus();
  }
}
