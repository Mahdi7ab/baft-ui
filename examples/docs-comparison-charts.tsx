import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {FunnelChartDemo} from './docs-display/funnel-chart';
import {FunnelChartDemo as FunnelEnglish} from './docs-display/funnel-chart.en';
import FunnelReact from './docs-display/funnel-chart.tsx?raw';
import FunnelReactEn from './docs-display/funnel-chart.en.tsx?raw';
import FunnelAngular from './docs-display/funnel-chart.component.ts?raw';
import FunnelAngularEn from './docs-display/funnel-chart.en.component.ts?raw';
import {BulletChartDemo} from './docs-display/bullet-chart';
import {BulletChartDemo as BulletEnglish} from './docs-display/bullet-chart.en';
import BulletReact from './docs-display/bullet-chart.tsx?raw';
import BulletReactEn from './docs-display/bullet-chart.en.tsx?raw';
import BulletAngular from './docs-display/bullet-chart.component.ts?raw';
import BulletAngularEn from './docs-display/bullet-chart.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string): ComponentGuide['example']['english'] =>
  ({preview: <div className="ref-docs-display-example"><Preview/></div>, snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] => ({name, values, description, descriptionEn});
const common = [row('label / description / locale / dir', 'string', 'عنوان، توضیح، زبان و جهت نمودار را تعیین کنید.', 'Set the title, description, language and direction.')];
const funnel = [row('stages', 'BaftFunnelStage[]', 'مراحل را با مقدارهای نامنفی و نزولی وارد کنید.', 'Provide stages with non-negative, non-increasing values.'), ...common];
const bullet = [
  row('value / target / min / max', 'number', 'مقدار واقعی، هدف و حدود مقیاس را تعیین کنید.', 'Set the actual value, target and scale bounds.'),
  row('bands', 'BaftBulletBand[]', 'بازه‌های اختیاری را با حد پایان صعودی و tone مشخص کنید.', 'Provide optional bands with ascending end values and a tone of low, medium or high.'), ...common,
];
export const funnelChartGuide: ComponentGuide = {
  usage: 'برای مقایسهٔ مراحل تبدیل، تعداد اعضای هر مرحله را به‌ترتیب وارد کنید. مقدارها باید نامنفی و غیرصعودی باشند.',
  accessibility: 'نام، مقدار، سهم از مرحلهٔ آغاز و نرخ تبدیل از مرحلهٔ قبل به‌صورت متن نمایش داده می‌شوند.',
  example: {...example(FunnelChartDemo, FunnelReact, FunnelAngular), english: example(FunnelEnglish, FunnelReactEn, FunnelAngularEn)},
  frameworkApi: {React: {component: 'BaftFunnelChart', members: funnel},
    Angular: {component: 'BaftFunnelChartComponent', selector: 'baft-funnel-chart', members: funnel},
    Vue: {component: 'BaftFunnelChart', members: funnel}},
};
export const bulletChartGuide: ComponentGuide = {
  usage: 'مقدار واقعی را با یک هدف روی مقیاس مشترک مقایسه کنید. مقدارهای خارج از مقیاس در نمودار محدود و با متن مشخص می‌شوند.',
  accessibility: 'مقدار واقعی، هدف، حدود مقیاس و بازه‌های کیفیت به‌صورت متن در دسترس هستند.',
  example: {...example(BulletChartDemo, BulletReact, BulletAngular), english: example(BulletEnglish, BulletReactEn, BulletAngularEn)},
  frameworkApi: {React: {component: 'BaftBulletChart', members: bullet},
    Angular: {component: 'BaftBulletChartComponent', selector: 'baft-bullet-chart', members: bullet},
    Vue: {component: 'BaftBulletChart', members: bullet}},
};
