import {useState} from 'react';
import {BaftColorPicker} from '../../react';
import '../../styles/tokens.css';
import '../../styles/entry-controls.css';

export default function ColorPickerExample() {
  const [color, setColor] = useState('#2563EB');
  return <div lang="en" dir="ltr">
    <BaftColorPicker label="Brand color" locale="en" value={color} onValueChange={setColor} />
    <p role="status">Selected color: <bdi dir="ltr">{color}</bdi></p>
  </div>;
}
