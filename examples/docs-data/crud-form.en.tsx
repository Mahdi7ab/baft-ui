import {useEffect, useRef, useState} from 'react';
import {Button, CrudSimpleForm, type CrudField, type CrudValues} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/crud.css';

const fields: readonly CrudField[] = [
  {key: 'productName', header: 'Product name', required: true},
  {key: 'unitPrice', header: 'Unit price (tomans)', type: 'price', required: true, min: 1,
    hint: 'For example, 120,000 tomans'},
  {key: 'note', header: 'Product note', type: 'textarea'},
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
    <div lang="en" dir="ltr" data-example="crud-form">
      <p ref={message} tabIndex={-1}>{submitted
        ? 'Product values saved in this example'
        : 'Enter the details for one product. No data is sent to a server.'}</p>
      {submitted ? <>
        <pre dir="ltr" style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', textAlign: 'start'}}>
          <code>{JSON.stringify(submitted, null, 2)}</code>
        </pre>
        <Button variant="secondary" onClick={retry}>Add another product</Button>
      </> : (
        <CrudSimpleForm fields={fields} values={values} onValuesChange={setValues} onSave={save} />
      )}
    </div>
  );
}
