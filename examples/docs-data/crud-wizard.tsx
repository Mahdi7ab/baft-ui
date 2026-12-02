import {useEffect, useRef, useState} from 'react';
import {Button, CrudWizard, crudFormMessagesFa, type CrudField, type CrudValues} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/crud.css';

const fields: readonly CrudField[] = [
  {key: 'orderNumber', header: 'شمارهٔ سفارش', required: true, hint: 'مثلاً ۱۰۴۲',
    step: 1, stepTitle: 'مشخصات سفارش'},
  {key: 'recipient', header: 'نام گیرنده', required: true, step: 1},
  {key: 'shippingMethod', header: 'شیوهٔ ارسال', type: 'select', required: true,
    options: [{label: 'پیک', value: 'courier'}, {label: 'پست', value: 'post'}],
    step: 2, stepTitle: 'جزئیات ارسال'},
  {key: 'deliveryAddress', header: 'نشانی تحویل', type: 'textarea', required: true, step: 2},
];

export default function CrudWizardExample() {
  const [values, setValues] = useState<CrudValues>({});
  const [submitted, setSubmitted] = useState<CrudValues | null>(null);
  const message = useRef<HTMLParagraphElement>(null);
  const hasSubmitted = useRef(false);

  useEffect(() => {
    if (hasSubmitted.current) message.current?.focus();
  }, [submitted]);

  function save(record: CrudValues) {
    hasSubmitted.current = true;
    setSubmitted(record);
  }

  function retry() {
    setValues({});
    setSubmitted(null);
  }

  return (
    <div lang="fa" dir="rtl" data-example="crud-wizard">
      <p ref={message} tabIndex={-1}>{submitted
        ? 'مقادیر ثبت‌شدهٔ ارسال در این نمونه'
        : 'جزئیات ارسال سفارش را در دو مرحله تکمیل کنید. داده‌ای به سرور فرستاده نمی‌شود.'}</p>
      {submitted ? <>
        <pre dir="ltr" style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', textAlign: 'start'}}>
          <code>{JSON.stringify(submitted, null, 2)}</code>
        </pre>
        <Button variant="secondary" onClick={retry}>ثبت ارسال دیگر</Button>
      </> : (
        <CrudWizard messages={crudFormMessagesFa} fields={fields} values={values} onValuesChange={setValues} onSave={save} />
      )}
    </div>
  );
}
