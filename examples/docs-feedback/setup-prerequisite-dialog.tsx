import {useEffect, useRef, useState} from 'react';
import {Button, SetupPrerequisiteDialog} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/pattern-dialog.css';

export function SetupPrerequisiteDialogDemo() {
  const [open, setOpen] = useState(false);
  const [nextStep, setNextStep] = useState<string>();
  const opener = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) {
      // Restore focus after the modal has been removed, not while the opener is inert.
      opener.current?.focus();
      opener.current = null;
    }
  }, [open]);

  return (
    <div lang="fa" dir="rtl" data-example="setup-prerequisite-dialog">
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="setup-prerequisite-dialog"
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>
        آماده‌سازی ارسال سفارش
      </Button>
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>
        {nextStep ? `مرحلهٔ بعد در این نمونه: ${nextStep}.` : 'انبار ارسال هنوز انتخاب نشده است.'}
      </p>
      {open && <SetupPrerequisiteDialog
        title="ابتدا انبار ارسال را انتخاب کنید"
        detail="برای آماده‌سازی سفارش ۱۰۴۲، باید مشخص کنید بسته‌ها از کدام انبار ارسال شوند."
        requiredStep="انتخاب انبار ارسال"
        onDismiss={() => setOpen(false)}
        onSetup={step => { setNextStep(step); setOpen(false); }}
      />}
    </div>
  );
}
