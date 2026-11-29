import {useState, type ComponentProps} from 'react';
import {Button} from '../react';
import '../styles/tokens.css';
import '../styles/react.css';

export type ButtonExampleOptions = Required<Pick<ComponentProps<typeof Button>,
  'variant' | 'size' | 'disabled' | 'loading' | 'fullWidth'>>;

export const defaultButtonExampleOptions: ButtonExampleOptions = {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  fullWidth: false,
};

export function ButtonExample({options = defaultButtonExampleOptions}: {options?: ButtonExampleOptions}) {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Button {...options} onClick={() => setCount(count => count + 1)}>افزایش شمارنده</Button>
      <span role="status">تعداد: {count.toLocaleString('fa')}</span>
    </div>
  );
}
