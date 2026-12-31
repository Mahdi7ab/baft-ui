import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Pin from './docs-forms/pin-input';
import PinReact from './docs-forms/pin-input.tsx?raw';
import PinAngular from './docs-forms/pin-input.component.ts?raw';
import PinEn from './docs-forms/pin-input.en';
import PinReactEn from './docs-forms/pin-input.en.tsx?raw';
import PinAngularEn from './docs-forms/pin-input.en.component.ts?raw';
import Color from './docs-forms/color-picker';
import ColorReact from './docs-forms/color-picker.tsx?raw';
import ColorAngular from './docs-forms/color-picker.component.ts?raw';
import ColorEn from './docs-forms/color-picker.en';
import ColorReactEn from './docs-forms/color-picker.en.tsx?raw';
import ColorAngularEn from './docs-forms/color-picker.en.component.ts?raw';

function example(Preview: ComponentType, react: string, angular: string): ComponentGuide['example']['english'] {
  return {preview: <div className="ref-docs-form-example"><Preview/></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]};
}
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
function api(component: string, selector: string, members: DocsApiRows, extra: DocsApiRows) {
  return {
    React: {component, members: [...members, ...extra, row('value / onValueChange', 'string / callback', 'مقدار را در برنامه نگه دارید.', 'Control the value in your app.')]},
    Angular: {component: component + 'Component', selector, members: [...members, ...extra, row('FormControl / valueChange', 'string / output<string>', 'از فرم Angular یا رویداد تغییر استفاده کنید.', 'Use Angular forms or the value change output.')]},
    Vue: {component, members: [...members, ...extra, row('modelValue / update:modelValue', 'string / event', 'مقدار را با v-model کنترل کنید.', 'Control the value with v-model.')]},
  };
}
const common = [row('label / locale / disabled / name', 'string / string / boolean / string',
  'عنوان، زبان، وضعیت غیرفعال و نام فیلد فرم را تعیین کنید.', 'Set the label, language, disabled state and optional form field name.')];

export const entryFormGuides: Record<'pin-input' | 'color-picker', ComponentGuide> = {
  'pin-input': {
    usage: 'برای وارد کردن کد عددی یک‌بارمصرف از این ورودی استفاده کنید. صفرهای آغازین حفظ می‌شوند و رقم‌های فارسی و عربی به رقم لاتین تبدیل می‌شوند.',
    accessibility: 'ورودی بومی با برچسب و راهنمای تعداد رقم کار می‌کند. مرورگر می‌تواند کد یک‌بارمصرف را تکمیل کند.',
    example: {...example(Pin, PinReact, PinAngular), english: example(PinEn, PinReactEn, PinAngularEn)},
    frameworkApi: api('BaftPinInput', 'baft-pin-input', common, [
      row('length / required', 'number / boolean', 'تعداد رقم را بین ۴ تا ۸ تعیین کنید. پیش‌فرض ۶ است.', 'Set the code length from 4 to 8. The default is 6.'),
      row('onComplete / complete', 'callback / output / event', 'در React از onComplete و در Angular و Vue از complete استفاده کنید. فرم خودکار ارسال نمی‌شود.', 'Use onComplete in React or complete in Angular and Vue. The form does not submit automatically.'),
    ]),
  },
  'color-picker': {
    usage: 'برای انتخاب رنگ برند از پالت آماده یا انتخاب‌گر رنگ مرورگر استفاده کنید. مقدار با قالب #RRGGBB برگردانده می‌شود.',
    accessibility: 'کد هگز هر رنگ روی گزینه نمایش داده می‌شود و نام متنی و وضعیت انتخاب برای صفحه‌خوان در دسترس است.',
    example: {...example(Color, ColorReact, ColorAngular), english: example(ColorEn, ColorReactEn, ColorAngularEn)},
    frameworkApi: api('BaftColorPicker', 'baft-color-picker', common, [
      row('palette', 'readonly string[]', 'فهرست اختیاری رنگ‌های هگز را بدهید. رنگ‌های نامعتبر و تکراری حذف می‌شوند.', 'Provide optional hex colors. Invalid and duplicate entries are ignored.'),
    ]),
  },
};
