import {useState} from 'react';
import {BaftStepbar, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/presentation.css';

const shipmentSteps = [
  {label: 'بسته‌بندی', description: 'سه بسته کاغذ آماده است و برچسب سفارش ۱۰۴۲ روی هر بسته نصب شده است.'},
  {label: 'هماهنگی پیک', description: 'پیک در بازهٔ ۱۴ تا ۱۶ برای دریافت بسته‌ها به انبار تهران می‌آید.'},
  {label: 'بازبینی', description: 'بسته‌ها و زمان تحویل به پیک را بررسی کنید. تأیید در این نمونه، پیک رزرو نمی‌کند.'},
];

export function StepbarDemo() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const steps = shipmentSteps.map(({label}, index) => ({label, completed: index < completedCount}));
  const currentStep = shipmentSteps[selectedIndex];
  const isLast = selectedIndex === steps.length - 1;
  const done = completedCount === steps.length;

  function confirmStep() {
    if (done) {
      setSelectedIndex(0);
      setCompletedCount(0);
      return;
    }

    setCompletedCount(count => Math.max(count, selectedIndex + 1));
    if (!isLast) setSelectedIndex(selectedIndex + 1);
  }

  return (
    <div lang="fa" dir="rtl" data-example="stepbar">
      <p>برای هماهنگی ارسال سفارش ۱۰۴۲، هر مرحله را تأیید کنید تا مرحلهٔ بعد در دسترس باشد.</p>
      <BaftStepbar label="مراحل هماهنگی ارسال" steps={steps} linear
        selectedIndex={selectedIndex} onSelectedIndexChange={setSelectedIndex} />
      <p role="status">
        مرحلهٔ جاری: {currentStep.label}{done ? '؛ هماهنگی ارسال در نمونه تکمیل شد.' : '.'}
      </p>
      <p>{currentStep.description}</p>
      <Button type="button" onClick={confirmStep}>
        {done ? 'شروع دوباره' : isLast ? 'تأیید نهایی' : 'تأیید و ادامه'}
      </Button>
    </div>
  );
}
