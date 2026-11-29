import {useState} from 'react';
import {Button} from '../react';
import '../styles/tokens.css';
import '../styles/react.css';

export function ButtonExample() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Button onClick={() => setCount(count => count + 1)}>افزایش شمارنده</Button>
      <span role="status">تعداد: {count.toLocaleString('fa')}</span>
    </div>
  );
}
