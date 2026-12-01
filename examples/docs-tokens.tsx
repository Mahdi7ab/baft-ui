import {useRef, useState} from 'react';
import {Button, Input} from '../react/primitives';
import inventory from '../docs/design-tokens.json';
import './docs-tokens.css';

// Keep declarations in stylesheet order. These are source values, not the result of the browser cascade.
const definitions = new Map<string, {selector: string; value: string}[]>();
for (const scope of inventory.scopes) for (const [name, value] of Object.entries(scope.tokens)) {
  const rows = definitions.get(name) ?? [];
  rows.push({selector: scope.selector, value});
  definitions.set(name, rows);
}
const entries = [...definitions].sort(([a], [b]) => a.localeCompare(b, 'en', {numeric: true}));
const format = new Intl.NumberFormat('fa');

export default function DocsTokens() {
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const matches = entries.filter(([name]) => name.includes(term));
  return <div className="ref-guide ref-token-index">
    <p className="ref-lead">نام یک توکن را پیدا کنید و باز کنید تا مقدار تعریف‌شدهٔ آن را برای هر تم یا پالت ببینید. مقادیر از فایل سبک‌های بافت می‌آیند؛ تنظیمات برنامهٔ میزبان ممکن است آن‌ها را تغییر دهند.</p>
    <label htmlFor="token-search">جست‌وجو در نام توکن‌ها</label>
    <Input ref={input} id="token-search" type="search" dir="ltr" value={query} placeholder="--ui-primary" onChange={event => setQuery(event.target.value)} />
    <p role="status">{matches.length ? `${format.format(matches.length)} توکن` : 'توکنی با این نام پیدا نشد.'}</p>
    {!matches.length && <Button variant="secondary" onClick={() => {setQuery(''); input.current?.focus();}}>پاک‌کردن جست‌وجو</Button>}
    {matches.map(([name, rows]) => <details key={name}>
      <summary><code dir="ltr">{name}</code></summary>
      <dl>{rows.map(({selector, value}, index) => <div key={index}>
        <dt><code dir="ltr">{selector}</code></dt>
        <dd><code dir="ltr">{value}</code></dd>
      </div>)}</dl>
    </details>)}
  </div>;
}
