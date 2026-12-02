import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {CrudSimpleForm, type CrudField, type CrudValues} from '../baft/react';

const fields: readonly CrudField[] = [
  {key: 'reference', header: 'Order reference', required: true},
  {key: 'quantity', header: 'Quantity', type: 'number', required: true, min: 1},
];

function App() {
  const [values, setValues] = useState<CrudValues>({});
  const [saved, setSaved] = useState<CrudValues | null>(null);

  return (
    <main>
      <h1>Edit order</h1>
      <CrudSimpleForm fields={fields} values={values} onValuesChange={setValues}
        onSave={setSaved} onCancel={() => setValues(saved ?? {})} />
      <p role="status">{saved && `Saved order ${saved.reference} (quantity: ${saved.quantity})`}</p>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
