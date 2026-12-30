import {useState} from 'react';
import {BaftColorPicker} from '../../react';
import '../../styles/tokens.css';
import '../../styles/entry-controls.css';

export default function ColorPickerExample() {
  const [color, setColor] = useState('#2563EB');
  return <div lang="fa" dir="rtl">
    <BaftColorPicker label="رنگ برند" locale="fa" value={color} onValueChange={setColor} />
    <p role="status">رنگ انتخاب‌شده: <bdi dir="ltr">{color}</bdi></p>
  </div>;
}
