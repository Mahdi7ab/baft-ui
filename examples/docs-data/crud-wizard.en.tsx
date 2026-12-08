import {useEffect, useRef, useState} from 'react';
import {Button, CrudWizard, type CrudField, type CrudValues} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/crud.css';

const fields: readonly CrudField[] = [
  {key: 'orderNumber', header: 'Order number', required: true, hint: 'For example, 1042',
    step: 1, stepTitle: 'Order information'},
  {key: 'recipient', header: 'Recipient name', required: true, step: 1},
  {key: 'shippingMethod', header: 'Shipping method', type: 'select', required: true,
    options: [{label: 'Courier', value: 'courier'}, {label: 'Post', value: 'post'}],
    step: 2, stepTitle: 'Shipping details'},
  {key: 'deliveryAddress', header: 'Delivery address', type: 'textarea', required: true, step: 2},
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
    <div lang="en" dir="ltr" data-example="crud-wizard">
      <p ref={message} tabIndex={-1}>{submitted
        ? 'Shipment values saved in this example'
        : 'Complete the shipment details in two steps. No data is sent to a server.'}</p>
      {submitted ? <>
        <pre dir="ltr" style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', textAlign: 'start'}}>
          <code>{JSON.stringify(submitted, null, 2)}</code>
        </pre>
        <Button variant="secondary" onClick={retry}>Add another shipment</Button>
      </> : (
        <CrudWizard fields={fields} values={values} onValuesChange={setValues} onSave={save} />
      )}
    </div>
  );
}
