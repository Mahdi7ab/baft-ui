import {useState} from 'react';
import {BaftSlider} from '../../react';
import '../../styles/tokens.css';
import '../../styles/controls-extra.css';

export function SliderDemo() {
  const [value, setValue] = useState(35);
  return <div lang="en" dir="ltr" data-example="slider">
    <BaftSlider label="Brightness" locale="en" value={value} min={0} max={100} step={5} onValueChange={setValue}/>

  </div>;
}
