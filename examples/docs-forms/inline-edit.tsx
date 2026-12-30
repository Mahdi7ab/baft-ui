import {useState} from 'react';
import {BaftInlineEdit} from '../../react';
import '../../styles/tokens.css';
import '../../styles/inline-edit.css';

export function InlineEditDemo() {
  const [value, setValue] = useState("انبار مرکزی");
  return <div lang="fa" dir="rtl">
    <BaftInlineEdit label="نام انبار" locale="fa" value={value} onSave={setValue} required maxLength={80}/>
  </div>;
}
