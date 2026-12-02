import {useEffect, useRef, useState} from 'react';
import {Button, CrudSimpleForm, crudFormMessagesFa, type CrudField, type CrudValues} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/crud.css';

const fields: readonly CrudField[] = [
  {key: 'productName', header: 'نام کالا', required: true},
  {key: 'unitPrice', header: 'قیمت واحد (تومان)', type: 'price', required: true, min: 1,
    hint: 'مثلاً ۱۲۰٬۰۰۰ تومان'},
  {key: 'note', header: 'یادداشت کالا', type: 'textarea'},
];

export default function CrudFormExample() {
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
    <div lang="fa" dir="rtl" data-example="crud-form">
      <p ref={message} tabIndex={-1}>{submitted
        ? 'مقادیر ثبت‌شدهٔ کالا در این نمونه'
        : 'اطلاعات یک کالا را وارد کنید. داده‌ای به سرور فرستاده نمی‌شود.'}</p>
      {submitted ? <>
        <pre dir="ltr" style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', textAlign: 'start'}}>
          <code>{JSON.stringify(submitted, null, 2)}</code>
        </pre>
        <Button variant="secondary" onClick={retry}>ثبت کالای دیگر</Button>
      </> : (
        <CrudSimpleForm messages={crudFormMessagesFa} fields={fields} values={values} onValuesChange={setValues} onSave={save} />
      )}
    </div>
  );
}
