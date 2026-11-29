import {useState} from 'react';
import {BaftMultiSelect, type BaftFieldKey, type BaftFieldOption} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/fields.css';

const destinations: readonly BaftFieldOption[] = [
  {key: 'rasht', label: 'رشت', group: 'شمال'},
  {key: 'sari', label: 'ساری', group: 'شمال'},
  {key: 'tehran', label: 'تهران', group: 'مرکز'},
  {key: 'isfahan', label: 'اصفهان', group: 'مرکز'},
  {key: 'qom', label: 'قم', group: 'مرکز', disabled: true},
];

export default function MultiSelectExample() {
  const [destinationKeys, setDestinationKeys] = useState<BaftFieldKey[]>([]);

  return (
    <div dir="rtl" lang="fa">
      <p>با نام شهر یا گروه جست‌وجو کنید. مقصد قم در این نمونه قابل انتخاب نیست.</p>
      <BaftMultiSelect
        label="مقصدهای ارسال"
        options={destinations}
        value={destinationKeys}
        onChange={setDestinationKeys}
      />
      <p role="status">
        تعداد انتخاب‌ها: {destinationKeys.length.toLocaleString('fa')}؛ کلیدها:{' '}
        {destinationKeys.length ? <bdi dir="ltr">{destinationKeys.join(', ')}</bdi> : 'هیچ‌کدام'}
      </p>
    </div>
  );
}
