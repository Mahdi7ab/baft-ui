import {useEffect, useRef, useState} from 'react';
import {SmartGuideAssistant, type GuideAction, type GuideStep} from '../../react';
import {normalizeText} from '../../grid/core';
import '../../styles/tokens.css';
import '../../styles/navigation.css';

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

const exampleStyles = `
  [data-example="smart-guide-assistant"] .ui-nav { max-inline-size: 26rem; }
  [data-example="smart-guide-assistant"] .ui-nav > .ui-nav-panel {
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;
    margin-block-start: var(--ui-space-2); box-shadow: none;
  }
  [data-example="smart-guide-assistant"] .ui-nav :is(button, input) { min-block-size: var(--ui-control-touch); }
  [data-example="smart-guide-assistant"] .ui-nav input { flex: 1 1 12rem; }
  [data-example="smart-guide-assistant"] .ui-nav-panel > button { text-align: start; }
`;

export function SmartGuideAssistantDemo() {
  const guide = useRef<HTMLDivElement>(null);
  const moveTourFocus = useRef(false);
  const [open, setOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [stepIndex, setStepIndex] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [command, setCommand] = useState('');

  useEffect(() => {
    if (!moveTourFocus.current) return;
    moveTourFocus.current = false;
    // Starting or ending the tour replaces the focused button. So does the final step.
    const selector = stepIndex === null ? '.ui-nav-panel > button' : '[aria-live="polite"] button';
    guide.current?.querySelector<HTMLButtonElement>(selector)?.focus();
  }, [stepIndex]);

  function focusTrigger() {
    guide.current?.querySelector<HTMLButtonElement>('button[aria-expanded]')?.focus();
  }

  function setGuideOpen(value: boolean) {
    if (value) setShowWelcome(false);
    else focusTrigger();
    setOpen(value);
  }

  function handleAction(action: GuideAction) {
    if (action.id === 'delivery-tour') {
      setMessage('');
      moveTourFocus.current = true;
      setStepIndex(0);
    } else {
      setMessage(trackingMessage);
    }
  }

  function nextStep() {
    if (stepIndex === null || stepIndex >= steps.length - 1) return;
    moveTourFocus.current = stepIndex === steps.length - 2;
    setStepIndex(stepIndex + 1);
  }

  function endTour() {
    setMessage(stepIndex === steps.length - 1 ? 'مرور مراحل هماهنگی ارسال کامل شد.' : 'مرور مراحل متوقف شد.');
    moveTourFocus.current = true;
    setStepIndex(null);
  }

  function sendCommand(value: string) {
    setMessage(['1026', 'وضعیت 1026'].includes(normalizeText(value)) ? trackingMessage :
      'این فرمان در نمونه پشتیبانی نمی‌شود. برای پیگیری، «وضعیت ۱۰۲۶» را وارد کنید.');
    setCommand('');
    // Submitting with the button disables it when the field clears.
    guide.current?.querySelector<HTMLInputElement>('form input')?.focus();
  }

  return (
    <div lang="fa" dir="rtl" data-example="smart-guide-assistant">
      <style>{exampleStyles}</style>
      <p>مراحل هماهنگی ارسال یا وضعیت سفارش را مرور کنید. فرمان «وضعیت ۱۰۲۶» را روی داده‌های نمونه امتحان کنید؛ چیزی به سرور فرستاده نمی‌شود.</p>
      <div ref={guide}>
        <SmartGuideAssistant title="راهنمای ارسال" open={open} message={message} actions={actions}
          welcome={showWelcome ? 'برای هماهنگی ارسال یا پیگیری سفارش ۱۰۲۶، راهنمای ارسال را باز کنید.' : ''}
          step={stepIndex === null ? undefined : steps[stepIndex]} command={command} commandLabel="فرمان دستیار"
          closeLabel="بستن" nextLabel="مرحلهٔ بعد" finishLabel={stepIndex === steps.length - 1 ? 'پایان راهنما' : 'خروج از راهنما'}
          onOpenChange={setGuideOpen} onDismissWelcome={() => { focusTrigger(); setShowWelcome(false); }}
          onAction={handleAction} onNextStep={nextStep} onEndTour={endTour}
          onCommandChange={setCommand} onSendCommand={sendCommand} />
      </div>
    </div>
  );
}
