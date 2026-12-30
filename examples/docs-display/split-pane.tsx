import {useState} from 'react';
import {BaftSplitPane} from '../../react';
import '../../styles/tokens.css';
import '../../styles/split-pane.css';

export function SplitPaneDemo() {
  const [size, setSize] = useState(40);
  return <div lang="fa" dir="rtl" data-example="split-pane">
    <BaftSplitPane label="تغییر اندازهٔ بخش‌ها" value={size} onValueChange={setSize}
      primary={<p style={{padding: '1rem'}}>فهرست سفارش‌ها</p>}
      secondary={<p style={{padding: '1rem'}}>جزئیات سفارش ۱۰۴۲</p>}/>
  </div>;
}
