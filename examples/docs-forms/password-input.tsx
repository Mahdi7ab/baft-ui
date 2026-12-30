import {useState} from 'react';
import {BaftPasswordInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/entry-controls.css';

export function PasswordInputDemo() {
  const [value, setValue] = useState('');
  return <div lang="fa" dir="rtl">
    <BaftPasswordInput label="رمز عبور" hint="برای نمایش یا پنهان کردن رمز از دکمه استفاده کنید." locale="fa"
      value={value} onValueChange={setValue} autoComplete="new-password"/>
  </div>;
}
