import {useRef, useState} from 'react';
import {Button, Input, Select} from '../react/primitives';
import inventory from '../docs/design-tokens.json';
import {tokenFamilies, tokenFamily} from './token-families';
import {TokenPreview} from './token-preview';
import '../styles/typography.css';
import './docs-tokens.css';

type Definition = {selector: string; value: string};
// Keep declarations in stylesheet order, separately from the live preview.
const definitions = new Map<string, Definition[]>();
for (const scope of inventory.scopes) for (const [name, value] of Object.entries(scope.tokens)) {
  const rows = definitions.get(name) ?? [];
  rows.push({selector: scope.selector, value});
  definitions.set(name, rows);
}
const entries = [...definitions].sort(([a], [b]) => a.localeCompare(b, 'en', {numeric: true}))
  .map(([name, rows]) => ({name, rows, family: tokenFamily(name)}));
const families = tokenFamilies.filter(({id}) => entries.some(entry => entry.family === id));
const format = new Intl.NumberFormat('fa');

function TokenDetails({name, rows}: {name: string; rows: Definition[]}) {
  const [open, setOpen] = useState(false);
  return <details onToggle={event => setOpen(event.currentTarget.open)}>
    <summary><code dir="ltr">{name}</code></summary>
    {open && <TokenPreview name={name} />}
    <p className="ref-token-usage">استفاده در CSS: <code dir="ltr">var({name})</code></p>
    <dl aria-label="تعریف‌های توکن در منبع">{rows.map(({selector, value}, index) => <div key={index}>
      <dt><code dir="ltr">{selector}</code></dt>
      <dd>{tokenFamily(name) === 'color' && /^#[\da-f]{3,8}$/i.test(value) &&
          <span className="ref-token-swatch" aria-hidden="true" style={{backgroundColor: value}} />}
          <code dir="ltr">{value}</code></dd>
    </div>)}</dl>
  </details>;
}

const typeClasses = ['bf-type-title', 'bf-type-heading', 'bf-type-body', 'bf-type-caption', 'bf-type-numeric', 'bf-reading-measure'];

function TypographySpecimen() {
  return <section className="ref-type-specimen">
    <h2 className="bf-type-title">نمونهٔ نوشتار فارسی</h2>
    <h3 className="bf-type-heading">گزارش ارسال سفارش‌ها</h3>
    <p className="bf-type-body bf-reading-measure">سفارش <bdi dir="ltr" className="bf-type-numeric">BF-2048</bdi> از انبار تهران ارسال شد. پس از تحویل بسته، زمان دریافت در گزارش ثبت می‌شود.</p>
    <p className="bf-type-caption">آخرین به‌روزرسانی: ساعت <bdi dir="ltr" className="bf-type-numeric">۱۴:۳۰</bdi></p>
    <div className="ref-type-classes">کلاس‌ها:
      {typeClasses.map(name => <code key={name} dir="ltr">.{name}</code>)}
    </div>
  </section>;
}

export default function DocsTokens() {
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState('');
  const term = query.trim().toLowerCase();
  const matches = entries.filter(entry => (!family || entry.family === family) && entry.name.includes(term));
  return <div className="ref-token-index">
    <TypographySpecimen />
    <div className="ref-guide ref-token-list">
      <h2>فهرست توکن‌ها</h2>
      <p className="ref-lead">یک توکن را باز کنید تا کاربرد آن را در ظاهر فعلی سایت ببینید. زیر هر نمونه، مقدارهای تعریف‌شده در فایل CSS به تفکیک تم و پالت آمده‌اند.</p>
      <div className="ref-token-filters">
        <label htmlFor="token-family">خانوادهٔ توکن
          <Select id="token-family" name="token-family" value={family} onChange={event => setFamily(event.target.value)}>
            <option value="">همهٔ خانواده‌ها</option>
            {families.map(({id, label}) => <option key={id} value={id}>{label}</option>)}
          </Select>
        </label>
        <label htmlFor="token-search">جست‌وجو در نام توکن‌ها
          <Input ref={input} id="token-search" type="search" dir="ltr" value={query} placeholder="--ui-primary" onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      <p role="status">{matches.length ? `${format.format(matches.length)} توکن` : 'توکنی با این فیلترها پیدا نشد.'}</p>
      {!matches.length && <Button variant="secondary" onClick={() => {setQuery(''); setFamily(''); input.current?.focus();}}>پاک‌کردن فیلترها</Button>}
      {matches.map(({name, rows}) => <TokenDetails key={name} name={name} rows={rows} />)}
    </div>
  </div>;
}
