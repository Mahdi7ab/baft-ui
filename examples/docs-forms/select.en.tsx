import {useId, useState} from 'react';
import {Select} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

export default function SelectExample() {
  const id = useId();
  const [method, setMethod] = useState('normal');

  return (
    <div lang="en" dir="ltr">
      <label htmlFor={id}>Shipping method</label>
      <Select id={id} value={method} onChange={event => setMethod(event.currentTarget.value)}>
        <option value="normal">Standard shipping</option>
        <option value="express">Express shipping</option>
      </Select>
      <p role="status">Selected method: {method === 'express' ? 'Express shipping' : 'Standard shipping'}</p>
    </div>
  );
}
