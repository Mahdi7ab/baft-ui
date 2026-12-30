import {useState} from 'react';
import {BaftPopover} from '../../react';
import '../../styles/tokens.css';
import '../../styles/popover.css';

export function PopoverDemo() {
  const [reviewed, setReviewed] = useState(false);
  return <div lang="en" dir="ltr">
    <BaftPopover triggerLabel="Shipping information" title="Delivery window" locale="en">
      <p>Delivery is available from 9 AM to noon.</p>
      <button type="button" className="bf-popover__close" onClick={() => setReviewed(true)}>Mark as reviewed</button>
      {reviewed && <p role="status">Reviewed.</p>}
    </BaftPopover>
  </div>;
}
