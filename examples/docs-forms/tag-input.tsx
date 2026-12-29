import {useState} from 'react';
import {BaftTagInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function TagInputDemo() {
  const [value, setValue] = useState<string[]>(["ارسال"]);
  return <div lang="fa" dir="rtl" data-example="tag-input">{<BaftTagInput label="کلیدواژه‌ها" locale="fa" value={value} onValueChange={setValue}/>}</div>;
}
