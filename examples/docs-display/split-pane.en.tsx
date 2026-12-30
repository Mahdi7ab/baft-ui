import {useState} from 'react';
import {BaftSplitPane} from '../../react';
import '../../styles/tokens.css';
import '../../styles/split-pane.css';

export function SplitPaneDemo() {
  const [size, setSize] = useState(40);
  return <div lang="en" dir="ltr" data-example="split-pane">
    <BaftSplitPane label="Resize panels" value={size} onValueChange={setSize}
      primary={<p style={{padding: '1rem'}}>Order list</p>}
      secondary={<p style={{padding: '1rem'}}>Order 1042 details</p>}/>
  </div>;
}
