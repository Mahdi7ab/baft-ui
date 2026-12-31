import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Presets from './docs-editing/date-range-presets';
import PresetsReact from './docs-editing/date-range-presets.tsx?raw';
import PresetsAngular from './docs-editing/date-range-presets.component.ts?raw';
import PresetsEn from './docs-editing/date-range-presets.en';
import PresetsReactEn from './docs-editing/date-range-presets.en.tsx?raw';
import PresetsAngularEn from './docs-editing/date-range-presets.en.component.ts?raw';
import Zone from './docs-editing/time-zone-picker';
import ZoneReact from './docs-editing/time-zone-picker.tsx?raw';
import ZoneAngular from './docs-editing/time-zone-picker.component.ts?raw';
import ZoneEn from './docs-editing/time-zone-picker.en';
import ZoneReactEn from './docs-editing/time-zone-picker.en.tsx?raw';
import ZoneAngularEn from './docs-editing/time-zone-picker.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string) => ({
  preview: <div className="ref-docs-editing-example"><Preview/></div>,
  snippets: [{framework: 'React' as const, code: react}, {framework: 'Angular' as const, code: angular}],
});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const presetMembers = [
  row('today', 'YYYY-MM-DD', 'تاریخ مدنی امروز را در منطقهٔ زمانی برنامه بدهید.', 'Provide today’s Gregorian civil date in the host time zone.'),
  row('presets / calendar', 'BaftDateRangePreset[] / BaftCalendar', 'گزینه‌ها و تقویم محاسبه را تعیین کنید. پیش‌فرض تقویم تابع زبان است.', 'Choose the presets and calculation calendar. The default calendar follows the locale.'),
  row('min / max', 'YYYY-MM-DD', 'حدود فراگیر را تعیین کنید. گزینه‌های بیرون از محدوده غیرفعال‌اند.', 'Set inclusive bounds. Presets outside the bounds are disabled.'),
  row('label / locale / dir / name', 'string / string / rtl | ltr / string', 'عنوان، زبان، جهت و نام فرم را تعیین کنید.', 'Set the label, locale, direction and form name.'),
];
const zoneMembers = [
  row('timeZones', 'readonly string[]', 'شناسه‌های مجاز IANA یا UTC را بدهید. تابع supportedTimeZones فهرست محیط را برمی‌گرداند.', 'Provide allowed IANA IDs or UTC. supportedTimeZones returns the runtime list.'),
  row('referenceTime', 'number · Unix milliseconds', 'زمان مرجع اختیاری برای نمایش اختلاف UTC است. اختلاف به تغییر ساعت فصلی وابسته است.', 'Optional Unix milliseconds for displaying UTC offsets. Offsets depend on daylight saving time.'),
  row('label / locale / dir / name', 'string / string / rtl | ltr / string', 'عنوان، زبان، جهت و نام فرم را تعیین کنید.', 'Set the label, locale, direction and form name.'),
  row('required / disabled', 'boolean', 'وضعیت الزامی یا غیرفعال را تعیین کنید.', 'Set required or disabled state.'),
];
export const dateRangePresetsGuide: ComponentGuide = {
  usage: 'بازهٔ پیشنهادی را انتخاب کنید و شناسه یا بازهٔ میلادی حاصل را در گزارش به کار ببرید.',
  accessibility: 'هر گزینه تاریخ‌های فراگیر را نشان می‌دهد. گزینه‌های خارج از محدوده با متن مشخص و با کلیدهای جهت‌نما پیمایش می‌شوند.',
  example: {...example(Presets, PresetsReact, PresetsAngular), english: example(PresetsEn, PresetsReactEn, PresetsAngularEn)},
  frameworkApi: {
    React: {component: 'BaftDateRangePresets', members: [...presetMembers, row('value / onValueChange', 'BaftDateRangePreset | null / callback(id, range)', 'شناسه و بازه را از رویداد بگیرید.', 'Receive the preset ID and inclusive range in the callback.')]},
    Angular: {component: 'BaftDateRangePresetsComponent', selector: 'baft-date-range-presets', members: [...presetMembers, row('valueChange / rangeChange', 'output / output', 'از فرم Angular یا رویداد بازه استفاده کنید.', 'Use Angular forms or the range output.')]},
    Vue: {component: 'BaftDateRangePresets', members: [...presetMembers, row('v-model / range-change', 'BaftDateRangePreset | null / event', 'شناسه را با v-model و بازه را با رویداد بگیرید.', 'Bind the ID with v-model and receive the range through the event.')]},
  },
};
export const timeZonePickerGuide: ComponentGuide = {
  usage: 'منطقهٔ زمانی را از فهرست مجاز انتخاب کنید. شناسهٔ منطقه در فرم ذخیره می‌شود.',
  accessibility: 'فهرست با گروه‌های جغرافیایی و کنترل بومی ارائه می‌شود. اختلاف ساعت با زمان مرجع توضیح داده می‌شود.',
  example: {...example(Zone, ZoneReact, ZoneAngular), english: example(ZoneEn, ZoneReactEn, ZoneAngularEn)},
  frameworkApi: {
    React: {component: 'BaftTimeZonePicker', members: [...zoneMembers, row('value / onValueChange', 'string | null / callback', 'شناسه را در فرم کنترل کنید.', 'Control the ID in your form.')]},
    Angular: {component: 'BaftTimeZonePickerComponent', selector: 'baft-time-zone-picker', members: [...zoneMembers, row('valueChange / formControl', 'output / FormControl', 'از فرم یا رویداد تغییر استفاده کنید.', 'Use Angular forms or the change output.')]},
    Vue: {component: 'BaftTimeZonePicker', members: [...zoneMembers, row('v-model', 'string | null', 'شناسه را با v-model کنترل کنید.', 'Control the ID with v-model.')]},
  },
};
