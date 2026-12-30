import {useState} from 'react';
import {BaftRangeSlider, type BaftRangeSliderValue} from '../../react';
import '../../styles/tokens.css';
import '../../styles/range-slider.css';

export function RangeSliderDemo() {
  const [range, setRange] = useState<BaftRangeSliderValue>({from: 20, to: 70});
  return <div lang="en" dir="ltr"><BaftRangeSlider label="Price range" locale="en" value={range} onValueChange={setRange} step={5}/>
    <p role="status">{range.from} – {range.to}</p></div>;
}
