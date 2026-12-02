import {useState, type CSSProperties} from 'react';
import {Select} from '../react/primitives';
import '../styles/layout.css';
import './docs-layout.css';

type Pattern = 'stack' | 'cluster' | 'switcher' | 'auto-grid' | 'sidebar-layout';
type Item = {tag: 'p' | 'span' | 'article' | 'aside' | 'section'; text: string};
const patterns: Record<Pattern, {label: string; hint: string; items: Item[]}> = {
  stack: {label: 'پشتهٔ عمودی', hint: 'مراحل سفارش زیر هم قرار می‌گیرند و فاصلهٔ بین آن‌ها یکسان می‌ماند.', items: [
    {tag: 'p', text: '۱. ثبت سفارش'}, {tag: 'p', text: '۲. آماده‌سازی بسته'}, {tag: 'p', text: '۳. تحویل به پیک'},
  ]},
  cluster: {label: 'گروه سطری', hint: 'برچسب‌ها به اندازهٔ متن خود جا می‌گیرند و اگر عرض کافی نباشد، به سطر بعد می‌روند.', items: [
    {tag: 'span', text: 'ارسال فوری'}, {tag: 'span', text: 'پرداخت در محل'}, {tag: 'span', text: 'بسته‌بندی هدیه'},
  ]},
  switcher: {label: 'ردیف یا ستون', hint: 'اگر عرض ظرف از آستانه کمتر شود، هر سه بخش سفارش با هم از یک ردیف به یک ستون می‌روند. اگر می‌خواهید در عرض میانی دو بخش کنار هم بمانند، شبکهٔ خودکار را انتخاب کنید.', items: [
    {tag: 'span', text: 'روش ارسال: پیک'}, {tag: 'span', text: 'زمان تحویل: فردا'}, {tag: 'span', text: 'هزینهٔ ارسال: رایگان'},
  ]},
  'auto-grid': {label: 'شبکهٔ خودکار', hint: 'با تغییر عرض ظرف، تعداد ستون‌های شعبه‌ها تغییر می‌کند؛ ترتیب شعبه‌ها ثابت می‌ماند.', items: [
    {tag: 'article', text: 'شعبهٔ ولیعصر'}, {tag: 'article', text: 'شعبهٔ تجریش'}, {tag: 'article', text: 'شعبهٔ انقلاب'},
  ]},
  'sidebar-layout': {label: 'چیدمان با نوار کناری', hint: 'نوار کناری اولین فرزند است. گزارش در فضای باقی‌مانده قرار می‌گیرد و در عرض کم زیر نوار می‌آید.', items: [
    {tag: 'aside', text: 'بازهٔ گزارش: این هفته'}, {tag: 'section', text: 'گزارش فروش: این هفته ۲۴ سفارش تحویل داده شد.'},
  ]},
};

export default function DocsLayout() {
  const [pattern, setPattern] = useState<Pattern>('stack');
  const [dir, setDir] = useState<'rtl' | 'ltr'>('rtl');
  const [width, setWidth] = useState<'wide' | 'compact'>('wide');
  const {hint, items} = patterns[pattern];
  const layoutClass = `bf-${pattern}`;
  const properties: Record<string, string> = {'max-inline-size': width === 'compact' ? '16rem' : '48rem'};
  if (pattern === 'switcher') properties['--bf-switch-at'] = '28rem';
  if (pattern === 'auto-grid') properties['--bf-grid-min'] = '12rem';
  if (pattern === 'sidebar-layout') properties['--bf-sidebar-size'] = '12rem';
  const {['max-inline-size']: maxInlineSize, ...customProperties} = properties;
  const style = {maxInlineSize, ...customProperties} as CSSProperties;
  const css = Object.entries(properties).map(([key, value]) => `${key}: ${value};`).join(' ');
  const source = [`<div class="${layoutClass}" dir="${dir}" style="${css}">`,
    ...items.map(({tag, text}) => `  <${tag}>${text}</${tag}>`), '</div>'].join('\n');

  return <div className="ref-guide ref-layout-guide">
    <p className="ref-lead">یک الگو انتخاب کنید و ببینید با تغییر جهت و عرض ظرف، محتوا چگونه کنار هم قرار می‌گیرد.</p>
    <fieldset className="ref-layout-controls"><legend>تنظیمات پیش‌نمایش</legend>
      <label>الگوی چیدمان<Select name="layout-pattern" value={pattern} onChange={event => setPattern(event.target.value as Pattern)}>
        {Object.entries(patterns).map(([id, {label}]) => <option key={id} value={id}>{label}</option>)}
      </Select></label>
      <label>جهت پیش‌نمایش<Select name="layout-direction" value={dir} onChange={event => setDir(event.target.value as typeof dir)}>
        <option value="rtl">راست به چپ</option><option value="ltr">چپ به راست</option>
      </Select></label>
      <label>عرض ظرف<Select name="layout-width" value={width} onChange={event => setWidth(event.target.value as typeof width)}>
        <option value="wide">گسترده</option><option value="compact">فشرده</option>
      </Select></label>
    </fieldset>
    <figure className="ref-layout-preview"><figcaption>پیش‌نمایش <code dir="ltr">.{layoutClass}</code></figcaption>
      <p>{hint}</p>
      <div className={layoutClass} dir={dir} style={style}>
        {items.map(({tag: Tag, text}) => <Tag key={text}>{text}</Tag>)}
      </div>
    </figure>
    <label className="ref-layout-source">کد HTML همین چیدمان
      <textarea name="layout-source" readOnly dir="ltr" spellCheck={false} rows={7} value={source} />
    </label>
  </div>;
}
