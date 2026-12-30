import {useState} from 'react';
import {BaftInlineEdit} from '../../react';
import '../../styles/tokens.css';
import '../../styles/inline-edit.css';

export function InlineEditDemo() {
  const [value, setValue] = useState("Central warehouse");
  return <div lang="en" dir="ltr">
    <BaftInlineEdit label="Warehouse name" locale="en" value={value} onSave={setValue} required maxLength={80}/>
  </div>;
}
