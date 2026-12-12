import {useState} from 'react';
import {BaftMultiSelect, type BaftFieldKey, type BaftFieldOption} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/fields.css';

const destinations: readonly BaftFieldOption[] = [
  {key: 'rasht', label: 'Rasht', group: 'North'},
  {key: 'sari', label: 'Sari', group: 'North'},
  {key: 'tehran', label: 'Tehran', group: 'Central'},
  {key: 'isfahan', label: 'Isfahan', group: 'Central'},
  {key: 'qom', label: 'Qom', group: 'Central', disabled: true},
];

export default function MultiSelectExample() {
  const [destinationKeys, setDestinationKeys] = useState<BaftFieldKey[]>([]);

  return (
    <div dir="ltr" lang="en">
      <p>Search by city or region. Qom cannot be selected in this example.</p>
      <BaftMultiSelect
        locale="en"
        label="Shipping destinations"
        options={destinations}
        value={destinationKeys}
        onChange={setDestinationKeys}
      />
      <p role="status">
        Selected destinations: {destinationKeys.length.toLocaleString('en-US')}. Keys:{' '}
        {destinationKeys.length ? <bdi dir="ltr">{destinationKeys.join(', ')}</bdi> : 'None'}
      </p>
    </div>
  );
}
