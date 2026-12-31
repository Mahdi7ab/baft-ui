import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {ImageCompareDemo} from './docs-display/image-compare';
import CompareReact from './docs-display/image-compare.tsx?raw';
import CompareAngular from './docs-display/image-compare.component.ts?raw';
import {ImageCompareDemo as CompareEn} from './docs-display/image-compare.en';
import CompareReactEn from './docs-display/image-compare.en.tsx?raw';
import CompareAngularEn from './docs-display/image-compare.en.component.ts?raw';
import {CopyFieldDemo} from './docs-forms/copy-field';
import CopyReact from './docs-forms/copy-field.tsx?raw';
import CopyAngular from './docs-forms/copy-field.component.ts?raw';
import {CopyFieldDemo as CopyEn} from './docs-forms/copy-field.en';
import CopyReactEn from './docs-forms/copy-field.en.tsx?raw';
import CopyAngularEn from './docs-forms/copy-field.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string, className: string) => ({
  preview: <div className={className}><Preview/></div>,
  snippets: [{framework: 'React' as const, code: react}, {framework: 'Angular' as const, code: angular}],
});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const compareRows = [
  row('label / before / after', 'string / BaftCompareImage / BaftCompareImage', 'عنوان و دو تصویر با نشانی، متن جایگزین و برچسب بدهید. تصاویر را با قاب یکسان آماده کنید.', 'Provide a title and two images with a URL, alternative text and label. Use matching image framing.'),
  row('value / defaultValue', 'number', 'درصد تصویر اول را از صفر تا صد کنترل کنید. مقدار پیش‌فرض ۵۰ است.', 'Set the first image percentage from 0 to 100. The default is 50.'),
  row('locale / disabled', 'string / boolean', 'زبان و غیرفعال‌بودن کنترل را تعیین کنید.', 'Set the language or disable the control.'),
];
const copyRows = [
  row('label / value', 'string / string', 'برچسب و مقدار فقط‌خواندنی را بدهید. در صورت شکست کپی، متن انتخاب می‌شود.', 'Provide a label and a read-only value. Failed clipboard access selects the text for manual copying.'),
  row('locale / copyLabel', 'string / string', 'زبان پیام و عنوان دلخواه دکمهٔ کپی را تعیین کنید.', 'Set the message language or a custom copy button label.'),
];
const display = 'ref-docs-display-example', form = 'ref-docs-form-example';
export const imageCompareGuide: ComponentGuide = {
  usage: 'دو تصویر هم‌قاب را با حرکت مرز روی تصویر یا با کنترل بازه مقایسه کنید. مقدار نشان‌دهندهٔ درصد تصویر اول است.',
  accessibility: 'هر دو تصویر متن جایگزین دارند. کنترل بومی با کیبورد کار می‌کند و درصد تصویر اول را اعلام می‌کند.',
  example: {...example(ImageCompareDemo, CompareReact, CompareAngular, display), english: example(CompareEn, CompareReactEn, CompareAngularEn, display)},
  frameworkApi: {
    React: {component: 'BaftImageCompare', members: [...compareRows, row('onValueChange', 'callback', 'تغییر درصد را دریافت کنید.', 'Receive percentage changes.')]},
    Angular: {component: 'BaftImageCompareComponent', selector: 'baft-image-compare', members: [...compareRows, row('valueChange', 'output', 'تغییر درصد را دریافت کنید.', 'Receive percentage changes.')]},
    Vue: {component: 'BaftImageCompare', members: [...compareRows, row('v-model:value', 'number', 'درصد را با v-model کنترل کنید.', 'Bind the percentage with v-model:value.')]},
  },
};
export const copyFieldGuide: ComponentGuide = {
  usage: 'مقداری فقط‌خواندنی را همراه با دکمهٔ کپی نمایش دهید. در صورت شکست دسترسی به کلیپ‌بورد، متن برای کپی دستی انتخاب می‌شود.',
  accessibility: 'فیلد برچسب قابل‌مشاهده دارد. نتیجهٔ کپی در ناحیهٔ وضعیت اعلام می‌شود و متن را می‌توان دستی کپی کرد.',
  example: {...example(CopyFieldDemo, CopyReact, CopyAngular, form), english: example(CopyEn, CopyReactEn, CopyAngularEn, form)},
  frameworkApi: {
    React: {component: 'BaftCopyField', members: copyRows},
    Angular: {component: 'BaftCopyFieldComponent', selector: 'baft-copy-field', members: copyRows},
    Vue: {component: 'BaftCopyField', members: copyRows},
  },
};
