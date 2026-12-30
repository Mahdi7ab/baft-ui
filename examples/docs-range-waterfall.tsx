import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {RangeSliderDemo} from './docs-forms/range-slider';
import RangeReact from './docs-forms/range-slider.tsx?raw';
import RangeAngular from './docs-forms/range-slider.component.ts?raw';
import {RangeSliderDemo as RangeEnglish} from './docs-forms/range-slider.en';
import RangeReactEn from './docs-forms/range-slider.en.tsx?raw';
import RangeAngularEn from './docs-forms/range-slider.en.component.ts?raw';
import {WaterfallChartDemo} from './docs-display/waterfall-chart';
import WaterfallReact from './docs-display/waterfall-chart.tsx?raw';
import WaterfallAngular from './docs-display/waterfall-chart.component.ts?raw';
import {WaterfallChartDemo as WaterfallEnglish} from './docs-display/waterfall-chart.en';
import WaterfallReactEn from './docs-display/waterfall-chart.en.tsx?raw';
import WaterfallAngularEn from './docs-display/waterfall-chart.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string, category: 'form' | 'display'): ComponentGuide['example']['english'] =>
  ({preview: <div className={`ref-docs-${category}-example`}><Preview/></div>, snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] => ({name, values, description, descriptionEn});
const rangeMembers = [
  row('min / max / step', 'number', 'حدود و گام مشترک هر دو کنترل را تعیین کنید.', 'Set the shared bounds and step for both handles.'),
  row('label / fromLabel / toLabel', 'string', 'عنوان گروه و نام هر کنترل را تعیین کنید.', 'Name the group and each handle.'),
  row('disabled / locale / name', 'boolean / string', 'وضعیت غیرفعال، زبان و نام فرم را تنظیم کنید.', 'Set disabled state, language and form name.'),
];
export const rangeSliderGuide: ComponentGuide = {
  usage: 'برای انتخاب حد پایین و بالا از دو کنترل بازه استفاده کنید. هر دو کنترل روی یک گام مشترک حرکت می‌کنند.',
  accessibility: 'هر حد یک کنترل بومی با نام و مقدار مستقل است. کنترل‌ها از یکدیگر عبور نمی‌کنند.',
  example: {...example(RangeSliderDemo, RangeReact, RangeAngular, 'form'), english: example(RangeEnglish, RangeReactEn, RangeAngularEn, 'form')},
  frameworkApi: {
    React: {component: 'BaftRangeSlider', members: [row('value / onValueChange', '{from, to} / callback', 'بازه را کنترل کنید. defaultValue برای مقدار اولیه است.', 'Control the range, or use defaultValue for an initial value.'), ...rangeMembers]},
    Angular: {component: 'BaftRangeSliderComponent', selector: 'baft-range-slider', members: [row('[formControl] / valueChange', 'BaftRangeSliderValue', 'از فرم واکنشی یا value و valueChange استفاده کنید.', 'Use a reactive form or value and valueChange.'), ...rangeMembers]},
    Vue: {component: 'BaftRangeSlider', members: [row('v-model', '{from, to}', 'حد پایین و بالا را نگه دارید.', 'Store the lower and upper values.'), ...rangeMembers]},
  },
};
const waterfallMembers = [
  row('items', 'BaftWaterfallItem[]', 'تغییر علامت‌دار یا مقدار مطلق با kind برابر total را وارد کنید.', 'Provide signed changes or absolute values with kind set to total.'),
  row('label / description / locale / dir', 'string', 'عنوان، توضیح، زبان و جهت نمودار را تعیین کنید.', 'Set the chart title, description, language and direction.'),
];
export const waterfallChartGuide: ComponentGuide = {
  usage: 'تغییرات تجمعی مانند موجودی آغاز، دریافت و ارسال را نمایش دهید. ردیف total مانده را به مقدار مطلق تنظیم می‌کند.',
  accessibility: 'نام، نوع تغییر، مقدار و مانده برای هر ردیف به‌صورت متن در دسترس هستند. رنگ تنها نشانهٔ تغییر نیست.',
  example: {...example(WaterfallChartDemo, WaterfallReact, WaterfallAngular, 'display'), english: example(WaterfallEnglish, WaterfallReactEn, WaterfallAngularEn, 'display')},
  frameworkApi: {React: {component: 'BaftWaterfallChart', members: waterfallMembers},
    Angular: {component: 'BaftWaterfallChartComponent', selector: 'baft-waterfall-chart', members: waterfallMembers},
    Vue: {component: 'BaftWaterfallChart', members: waterfallMembers}},
};
