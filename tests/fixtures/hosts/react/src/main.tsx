import {useLayoutEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ConfirmDialog, CrudSimpleForm, type CrudField, type CrudValues} from '../baft/react';

const fields: readonly CrudField[] = [
  {key: 'reference', header: 'Order reference', required: true},
  {key: 'quantity', header: 'Quantity', type: 'number', required: true, min: 1},
];

function DraftConfirmation() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('');
  const opener = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (!open && status) opener.current?.focus();
  }, [open, status]);

  return (
    <section data-host-confirmation>
      <button ref={opener} type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}>Delete draft</button>
      <p role="status">{status}</p>
      {open && <ConfirmDialog data={{title: 'Delete order draft', message: 'Delete draft SMOKE-42?',
        cancelLabel: 'Cancel', confirmLabel: 'Delete', thresholdPercent: 0}} onResult={confirmed => {
        setStatus(confirmed ? 'Draft deleted.' : 'Draft kept.');
        setOpen(false);
      }} />}
    </section>
  );
}

function App() {
  const [values, setValues] = useState<CrudValues>({});
  const [saved, setSaved] = useState<CrudValues | null>(null);

  return (
    <main>
      <h1>Edit order</h1>
      <CrudSimpleForm fields={fields} values={values} onValuesChange={setValues}
        onSave={setSaved} onCancel={() => setValues(saved ?? {})} />
      <p role="status">{saved && `Saved order ${saved.reference} (quantity: ${saved.quantity})`}</p>
      <DraftConfirmation />
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
