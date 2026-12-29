import {useState} from 'react';
import {BaftTagInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function TagInputDemo() {
  const [value, setValue] = useState<string[]>(["Shipping"]);
  return <div lang="en" dir="ltr" data-example="tag-input">{<BaftTagInput label="Keywords" locale="en" value={value} onValueChange={setValue}/>}</div>;
}
