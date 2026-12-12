import {useState} from 'react';
import {BaftLookup, type BaftFieldOption} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/fields.css';

interface Destination extends BaftFieldOption {
  province: string;
}

const destinations: readonly Destination[] = [
  {key: 'tehran', label: 'Tehran', province: 'Tehran'},
  {key: 'rasht', label: 'Rasht', province: 'Gilan'},
  {key: 'shiraz', label: 'Shiraz', province: 'Fars'},
];

export default function LookupExample() {
  const [destination, setDestination] = useState<Destination | null>(null);

  return (
    <div dir="ltr" lang="en">
      <p>Search for a city, then select it from the list.</p>
      <BaftLookup
        locale="en"
        label="Find a destination"
        options={destinations}
        value={destination?.key ?? null}
        onChange={(_, entity) => setDestination(entity)}
      />
      <p role="status">
        {destination ? (
          <>Selected destination: {destination.label} ({destination.province} Province). Key: <bdi dir="ltr">{destination.key}</bdi></>
        ) : 'No destination selected.'}
      </p>
    </div>
  );
}
