import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {RelativeTimeDemo} from './docs-display/relative-time';
import RelativeReact from './docs-display/relative-time.tsx?raw';
import RelativeAngular from './docs-display/relative-time.component.ts?raw';
import {RelativeTimeDemo as RelativeEn} from './docs-display/relative-time.en';
import RelativeReactEn from './docs-display/relative-time.en.tsx?raw';
import RelativeAngularEn from './docs-display/relative-time.en.component.ts?raw';
import {ExpandableTextDemo} from './docs-display/expandable-text';
import ExpandableReact from './docs-display/expandable-text.tsx?raw';
import ExpandableAngular from './docs-display/expandable-text.component.ts?raw';
import {ExpandableTextDemo as ExpandableEn} from './docs-display/expandable-text.en';
import ExpandableReactEn from './docs-display/expandable-text.en.tsx?raw';
import ExpandableAngularEn from './docs-display/expandable-text.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string) => ({
  preview: <div className="ref-docs-display-example"><Preview/></div>,
  snippets: [{framework: 'React' as const, code: react}, {framework: 'Angular' as const, code: angular}],
});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const relative = [
  row('value / now', 'Date | number | ISO string / number', 'زمان رویداد و زمان مرجع برحسب میلی‌ثانیه را بدهید. رشته باید منطقهٔ زمانی صریح داشته باشد.', 'Provide the event instant and reference time in milliseconds. ISO strings must include an offset.'),
  row('locale / timeZone / showAbsolute', 'string / string / boolean', 'زبان، منطقهٔ زمانی و نمایش تاریخ دقیق را تعیین کنید. پیش‌فرض‌ها fa و UTC هستند.', 'Set the locale, time zone and whether to show the exact date. Defaults are fa and UTC.'),
];
const expandable = [
  row('text / maxWords', 'string / number', 'متن ساده و تعداد واژه‌های پیش‌نمایش را بدهید. پیش‌فرض ۳۵ واژه است.', 'Provide plain text and the preview word limit. The default is 35 words.'),
  row('locale / moreLabel / lessLabel', 'string', 'زبان یا عنوان دلخواه دکمه‌های باز و بسته شدن را تعیین کنید.', 'Set the language or customize the expand and collapse button labels.'),
  row('defaultExpanded', 'boolean', 'وضعیت آغازین در حالت کنترل‌نشده را تعیین کنید.', 'Set the initial state in uncontrolled mode.'),
];
export const relativeTimeGuide: ComponentGuide = {
  usage: 'زمان نسبی رویداد را همراه با زمان دقیق نمایش دهید. برای رندر یکسان در سرور و مرورگر، now را از برنامه بگیرید و هنگام نیاز به‌روز کنید.',
  accessibility: 'عنصر time زمان ISO را دارد. تاریخ دقیق حتی در حالت پنهان‌بودن از نظر بصری برای فناوری کمکی در دسترس است.',
  example: {...example(RelativeTimeDemo, RelativeReact, RelativeAngular), english: example(RelativeEn, RelativeReactEn, RelativeAngularEn)},
  frameworkApi: {
    React: {component: 'BaftRelativeTime', members: relative},
    Angular: {component: 'BaftRelativeTimeComponent', selector: 'baft-relative-time', members: relative},
    Vue: {component: 'BaftRelativeTime', members: relative},
  },
};
export const expandableTextGuide: ComponentGuide = {
  usage: 'متن طولانی را با پیش‌نمایش کوتاه نشان دهید. کاربر می‌تواند متن را باز و دوباره جمع کند. متن به‌صورت ساده و بدون HTML رندر می‌شود.',
  accessibility: 'دکمهٔ بومی وضعیت بازشدن و شناسهٔ محتوای مرتبط را اعلام می‌کند. پس از تغییر وضعیت، تمرکز روی دکمه می‌ماند.',
  example: {...example(ExpandableTextDemo, ExpandableReact, ExpandableAngular), english: example(ExpandableEn, ExpandableReactEn, ExpandableAngularEn)},
  frameworkApi: {
    React: {component: 'BaftExpandableText', members: [...expandable, row('expanded / onExpandedChange', 'boolean / callback', 'برای کنترل وضعیت از برنامه استفاده کنید.', 'Control the expanded state from the host.')]},
    Angular: {component: 'BaftExpandableTextComponent', selector: 'baft-expandable-text', members: [...expandable, row('expanded / expandedChange', 'boolean / output', 'وضعیت را با ورودی و خروجی کنترل کنید.', 'Control the state with the input and output.')]},
    Vue: {component: 'BaftExpandableText', members: [...expandable, row('v-model:expanded', 'boolean', 'وضعیت را با v-model کنترل کنید.', 'Bind the state with v-model:expanded.')]},
  },
};
