import {useId, useState} from 'react';
import {BaftTabs, type BaftTabItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/presentation.css';

const tabs: readonly BaftTabItem[] = [
  {label: 'Summary', content: 'Order 1042 contains 3 packs of paper and is ready to ship from the Tehran warehouse.'},
  {label: 'Payment', disabled: true, content: 'Payment information is not available in this example.'},
  {label: 'Shipping', content: 'The courier will pick up the order from the warehouse today between 14:00 and 16:00.'},
  {label: 'Notes', content: 'The recipient asked the courier to call before delivery.'},
];

export function TabsDemo() {
  const idPrefix = useId();
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div lang="en" dir="ltr" data-example="tabs">
      <p>Use the tabs to see details for order 1042. The Payment tab is unavailable in this example.</p>
      <BaftTabs idPrefix={idPrefix} label="Sections for order 1042" tabs={tabs}
        selectedIndex={selectedIndex} onSelectedIndexChange={setSelectedIndex} />
    </div>
  );
}
