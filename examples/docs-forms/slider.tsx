import {useState} from 'react';
import {BaftSlider} from '../../react';
import '../../styles/tokens.css';
import '../../styles/controls-extra.css';

export function SliderDemo() {
  const [value, setValue] = useState(35);
  return <div lang="fa" dir="rtl" data-example="slider">
    <BaftSlider label="درصد روشنایی" value={value} min={0} max={100} step={5} onValueChange={setValue}/>

  </div>;
}
