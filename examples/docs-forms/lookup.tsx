import {useState} from 'react';
import {BaftLookup, type BaftFieldOption} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/fields.css';

interface Destination extends BaftFieldOption {
  province: string;
}

const destinations: readonly Destination[] = [
  {key: 'tehran', label: 'تهران', province: 'تهران'},
  {key: 'rasht', label: 'رشت', province: 'گیلان'},
  {key: 'shiraz', label: 'شیراز', province: 'فارس'},
];

export default function LookupExample() {
  const [destination, setDestination] = useState<Destination | null>(null);

  return (
    <div dir="rtl" lang="fa">
      <p>نام شهر را جست‌وجو کنید و سپس آن را از فهرست انتخاب کنید.</p>
      <BaftLookup
        label="جست‌وجوی مقصد"
        options={destinations}
        value={destination?.key ?? null}
        onChange={(_, entity) => setDestination(entity)}
      />
      <p role="status">
        {destination ? (
          <>مقصد انتخاب‌شده: {destination.label} (استان {destination.province})؛ کلید: <bdi dir="ltr">{destination.key}</bdi></>
        ) : 'مقصدی انتخاب نشده است.'}
      </p>
    </div>
  );
}
