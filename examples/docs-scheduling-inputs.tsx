import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Weekdays from './docs-editing/weekday-picker';
import WeekdaysReact from './docs-editing/weekday-picker.tsx?raw';
import WeekdaysAngular from './docs-editing/weekday-picker.component.ts?raw';
import WeekdaysEn from './docs-editing/weekday-picker.en';
import WeekdaysReactEn from './docs-editing/weekday-picker.en.tsx?raw';
import WeekdaysAngularEn from './docs-editing/weekday-picker.en.component.ts?raw';
import Duration from './docs-editing/duration-picker';
import DurationReact from './docs-editing/duration-picker.tsx?raw';
import DurationAngular from './docs-editing/duration-picker.component.ts?raw';
import DurationEn from './docs-editing/duration-picker.en';
import DurationReactEn from './docs-editing/duration-picker.en.tsx?raw';
import DurationAngularEn from './docs-editing/duration-picker.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string) => ({
  preview: <div className="ref-docs-editing-example"><Preview/></div>,
  snippets: [{framework: 'React' as const, code: react}, {framework: 'Angular' as const, code: angular}],
});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const common = row('label / locale / dir / name', 'string / string / rtl | ltr / string',
  'عنوان، زبان، جهت و نام فرم را تعیین کنید.', 'Set the label, locale, direction and form name.');
const disabled = row('disabled', 'boolean', 'کنترل را غیرفعال کنید.', 'Disable the control.');
const weekdays = [common, disabled,
  row('weekStartsOn', 'BaftWeekday', 'روز آغاز نمایش با شمارهٔ ISO است. دوشنبه ۱ و یکشنبه ۷ است. پیش‌فرض فارسی شنبه و انگلیسی دوشنبه است.',
    'Set the first displayed ISO weekday. Monday is 1 and Sunday is 7. Persian defaults to Saturday and English to Monday.'),
  row('showActions', 'boolean', 'نمایش دکمه‌های انتخاب همه و پاک کردن را کنترل کنید.', 'Show or hide the select-all and clear actions.'),
];
const durations = [common, disabled,
  row('options', 'readonly number[]', 'مدت‌های یکتا برحسب ثانیه بدهید. صفر هم مجاز است.', 'Provide unique elapsed seconds. Zero is allowed.'),
  row('required', 'boolean', 'انتخاب مدت را در فرم بومی الزامی کنید.', 'Require a selection in the native form.'),
];
export const weekdayPickerGuide: ComponentGuide = {
  usage: 'روزهای تکرار برنامه را انتخاب کنید. مقدار خروجی شمارهٔ روزهای ISO به ترتیب دوشنبه تا یکشنبه است.',
  accessibility: 'هر روز یک چک‌باکس با نام کامل دارد. دکمه‌های اختیاری همهٔ روزها را انتخاب یا پاک می‌کنند.',
  example: {...example(Weekdays, WeekdaysReact, WeekdaysAngular), english: example(WeekdaysEn, WeekdaysReactEn, WeekdaysAngularEn)},
  frameworkApi: {
    React: {component: 'BaftWeekdayPicker', members: [...weekdays, row('value / onValueChange', 'readonly BaftWeekday[] / callback',
      'روزهای انتخاب‌شده را کنترل کنید.', 'Control the selected weekdays.')]},
    Angular: {component: 'BaftWeekdayPickerComponent', selector: 'baft-weekday-picker', members: [...weekdays,
      row('valueChange / formControl', 'output / FormControl', 'روزها را با فرم یا رویداد دریافت کنید.', 'Use Angular forms or the change output.')]},
    Vue: {component: 'BaftWeekdayPicker', members: [...weekdays, row('v-model', 'BaftWeekday[]', 'روزها را با v-model کنترل کنید.', 'Bind the days with v-model.')]},
  },
};
export const durationPickerGuide: ComponentGuide = {
  usage: 'مدت را از فهرست مجاز انتخاب کنید. مقدار فرم تعداد ثانیه‌های سپری‌شده است.',
  accessibility: 'فهرست بومی عنوان قابل مشاهده دارد. وضعیت مقدار ناموجود یا گزینه‌های نامعتبر با متن توضیح داده می‌شود.',
  example: {...example(Duration, DurationReact, DurationAngular), english: example(DurationEn, DurationReactEn, DurationAngularEn)},
  frameworkApi: {
    React: {component: 'BaftDurationPicker', members: [...durations, row('value / onValueChange', 'number | null / callback',
      'مدت را برحسب ثانیه کنترل کنید.', 'Control the duration in seconds.')]},
    Angular: {component: 'BaftDurationPickerComponent', selector: 'baft-duration-picker', members: [...durations,
      row('valueChange / formControl', 'output / FormControl', 'مدت را با فرم یا رویداد دریافت کنید.', 'Use Angular forms or the change output.')]},
    Vue: {component: 'BaftDurationPicker', members: [...durations, row('v-model', 'number | null', 'مدت را با v-model کنترل کنید.', 'Bind the duration with v-model.')]},
  },
};
