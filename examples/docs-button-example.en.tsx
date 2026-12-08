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

export function ButtonEnglishExample({options = defaultButtonExampleOptions}: {options?: ButtonExampleOptions}) {
  const [count, setCount] = useState(0);

  return (
    <div lang="en" dir="ltr">
      <Button {...options} onClick={() => setCount(count => count + 1)}>Increment counter</Button>
      <span role="status">Count: {count.toLocaleString('en-US')}</span>
    </div>
  );
}
