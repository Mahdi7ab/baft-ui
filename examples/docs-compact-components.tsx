import {type ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {SparklineDemo} from './docs-display/sparkline';
import SparklineReact from './docs-display/sparkline.tsx?raw';
import SparklineAngular from './docs-display/sparkline.component.ts?raw';
import {SparklineDemo as SparklineEn} from './docs-display/sparkline.en';
import SparklineReactEn from './docs-display/sparkline.en.tsx?raw';
import SparklineAngularEn from './docs-display/sparkline.en.component.ts?raw';
import {CopyButtonDemo} from './docs-display/copy-button';
import CopyButtonReact from './docs-display/copy-button.tsx?raw';
import CopyButtonAngular from './docs-display/copy-button.component.ts?raw';
import {CopyButtonDemo as CopyButtonEn} from './docs-display/copy-button.en';
import CopyButtonReactEn from './docs-display/copy-button.en.tsx?raw';
import CopyButtonAngularEn from './docs-display/copy-button.en.component.ts?raw';
import {NumberStepperDemo} from './docs-forms/number-stepper';
import NumberStepperReact from './docs-forms/number-stepper.tsx?raw';
import NumberStepperAngular from './docs-forms/number-stepper.component.ts?raw';
import {NumberStepperDemo as NumberStepperEn} from './docs-forms/number-stepper.en';
import NumberStepperReactEn from './docs-forms/number-stepper.en.tsx?raw';
import NumberStepperAngularEn from './docs-forms/number-stepper.en.component.ts?raw';

function example(Preview: ComponentType, react: string, angular: string, className: string): ComponentGuide['example']['english'] {
  return {preview: <div className={className}><Preview/></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]};
}

function guide(id: string, usage: string, accessibility: string, members: DocsApiRows,
  previews: [ComponentType, string, string, ComponentType, string, string], extra?: Record<'React' | 'Angular' | 'Vue', DocsApiRows>): ComponentGuide {
  const component = id.split('-').map(part => part[0].toUpperCase() + part.slice(1)).join('');
  const selector = 'baft-' + id;
  const className = id === 'number-stepper' ? 'ref-docs-form-example' : 'ref-docs-display-example';
  return {usage, accessibility, example: {...example(...previews.slice(0, 3) as [ComponentType, string, string], className),
    english: example(...previews.slice(3) as [ComponentType, string, string], className)},
    frameworkApi: {
      React: {component: 'Baft' + component, members: [...members, ...(extra?.React ?? [])]},
      Angular: {component: 'Baft' + component + 'Component', selector, members: [...members, ...(extra?.Angular ?? [])]},
      Vue: {component: 'Baft' + component, members: [...members, ...(extra?.Vue ?? [])]},
    }};
}

const row = (name: string, values: string, description: string, descriptionEn: string) => ({name, values, description, descriptionEn});
const quantityBinding = row('value / valueChange', 'number / output<number>', 'مقدار را در برنامه نگه دارید و تغییر را دریافت کنید.', 'Keep the value in your app and handle changes.');

export const compactDisplayGuides = {
  sparkline: guide('sparkline', 'برای نمایش روند کوتاه یک سری عددی در کنار آمار از نمودار کوچک استفاده کنید. مقدارهای خالی خط را قطع می‌کنند.',
    'خلاصهٔ کمینه، بیشینه و جهت روند برای فناوری کمکی خوانده می‌شود.', [
      row('label / values / locale', 'string / readonly (number | null | undefined)[] / string',
        'عنوان، داده‌ها به ترتیب زمانی و زبان نمایش عدد را بدهید. مقدارهای نامعتبر به صورت فاصله نمایش داده می‌شوند.',
        'Provide a label, chronological values and a number-format locale. Invalid values appear as gaps.'),
    ], [SparklineDemo, SparklineReact, SparklineAngular, SparklineEn, SparklineReactEn, SparklineAngularEn]),
  'copy-button': guide('copy-button', 'برای کپی یک متن کوتاه به کلیپ‌بورد از دکمهٔ کپی استفاده کنید. مرورگر باید اجازهٔ دسترسی به کلیپ‌بورد بدهد.',
    'دکمه با صفحه‌کلید فعال می‌شود و نتیجهٔ کپی اعلام می‌شود. در صورت خطا، متن برای کپی دستی قابل انتخاب است.', [
      row('text / label / locale / disabled', 'string / string / string / boolean',
        'متن، برچسب اختیاری، زبان و وضعیت غیرفعال را تعیین کنید.', 'Set the text, optional button label, locale and disabled state.'),
    ], [CopyButtonDemo, CopyButtonReact, CopyButtonAngular, CopyButtonEn, CopyButtonReactEn, CopyButtonAngularEn]),
};

export const compactFormGuides = {
  'number-stepper': guide('number-stepper', 'برای تغییر مقدار عددی با گام‌های مشخص از تنظیم‌گر عدد استفاده کنید. مقدار را در برنامه کنترل کنید.',
    'دکمه‌ها نام قابل خواندن دارند و در مرزها غیرفعال می‌شوند. مقدار جدید اعلام می‌شود.', [
      row('label / min / max / step', 'string / number / number / number', 'عنوان، حدود و اندازهٔ گام را تعیین کنید. حد پایین پیش‌فرض صفر و گام پیش‌فرض یک است.',
        'Set the label, bounds and increment. The default minimum is zero and the default step is one.'),
      row('name / locale / disabled', 'string / string / boolean', 'نام فیلد فرم، زبان نمایش و وضعیت غیرفعال را تعیین کنید.',
        'Set the optional form field name, number locale and disabled state.'),
    ], [NumberStepperDemo, NumberStepperReact, NumberStepperAngular, NumberStepperEn, NumberStepperReactEn, NumberStepperAngularEn], {
      React: [row('value / onValueChange', 'number / (number) => void', 'مقدار را کنترل و تغییر را دریافت کنید.', 'Control the value and handle changes.')],
      Angular: [quantityBinding],
      Vue: [row('modelValue / update:modelValue', 'number / event', 'مقدار را با v-model کنترل کنید.', 'Control the value with v-model.')],
    }),
};
