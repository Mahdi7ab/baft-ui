import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {PasswordInputDemo} from './docs-forms/password-input';
import PasswordReact from './docs-forms/password-input.tsx?raw';
import PasswordAngular from './docs-forms/password-input.component.ts?raw';
import {PasswordInputDemo as PasswordEnglish} from './docs-forms/password-input.en';
import PasswordReactEn from './docs-forms/password-input.en.tsx?raw';
import PasswordAngularEn from './docs-forms/password-input.en.component.ts?raw';
import {DiffViewerDemo} from './docs-display/diff-viewer';
import DiffReact from './docs-display/diff-viewer.tsx?raw';
import DiffAngular from './docs-display/diff-viewer.component.ts?raw';
import {DiffViewerDemo as DiffEnglish} from './docs-display/diff-viewer.en';
import DiffReactEn from './docs-display/diff-viewer.en.tsx?raw';
import DiffAngularEn from './docs-display/diff-viewer.en.component.ts?raw';

function example(Preview: ComponentType, react: string, angular: string, category: 'form' | 'display'): ComponentGuide['example']['english'] {
  return {preview: <div className={`ref-docs-${category}-example`}><Preview/></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]};
}
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});

const passwordMembers = [
  row('label / locale', 'string / string', 'عنوان قابل مشاهده و زبان دکمه را مشخص کنید.', 'Provide a visible label and the button language.'),
  row('autoComplete', 'current-password | new-password | off', 'نوع تکمیل خودکار مرورگر را تعیین کنید.', 'Choose the browser autofill purpose.'),
  row('required / disabled / readOnly / hint / error', 'boolean / string', 'وضعیت و پیام‌های مرتبط با ورودی را تنظیم کنید.', 'Set field states and associated help or error text.'),
  row('describedBy', 'string', 'شناسه‌های راهنمای بیرونی را با فاصله جدا کنید.', 'Provide space-separated IDs of external help text.'),
];
export const passwordInputGuide: ComponentGuide = {
  usage: 'برای ورود رمز با امکان نمایش موقت آن از این فیلد استفاده کنید. مقدار رمز را در گزارش‌ها یا پیام وضعیت نمایش ندهید.',
  accessibility: 'عنوان ورودی همیشه دیده می‌شود. دکمهٔ نمایش و پنهان کردن نام فیلد را دارد و راهنما و خطا به ورودی متصل‌اند.',
  example: {...example(PasswordInputDemo, PasswordReact, PasswordAngular, 'form'), english: example(PasswordEnglish, PasswordReactEn, PasswordAngularEn, 'form')},
  frameworkApi: {
    React: {component: 'BaftPasswordInput', members: [...passwordMembers, row('value / onValueChange', 'string / callback', 'مقدار را در فرم کنترل کنید.', 'Control the value in your form.')]},
    Angular: {component: 'BaftPasswordInputComponent', selector: 'baft-password-input', members: [...passwordMembers, row('fieldId / valueChange', 'string / output', 'شناسهٔ یکتا بدهید. از فرم Angular یا رویداد تغییر استفاده کنید.', 'Provide a unique ID. Use Angular forms or the change output.')]},
    Vue: {component: 'BaftPasswordInput', members: [...passwordMembers, row('modelValue / update:modelValue', 'string / event', 'مقدار را با v-model کنترل کنید.', 'Control the value with v-model.')]},
  },
};

const diffMembers = [
  row('before / after', 'string / string', 'متن پیشین و جدید را برای مقایسهٔ خط‌به‌خط بدهید.', 'Provide the original and revised plain text.'),
  row('label / locale / maxLines', 'string / string / number', 'عنوان، زبان و سقف خط‌های هر متن را تعیین کنید. پیش‌فرض سقف ۲۰۰۰ خط است.', 'Set the title, language and line limit per input. The default limit is 2,000 lines.'),
];
export const diffViewerGuide: ComponentGuide = {
  usage: 'برای بررسی تغییرات متن یا یادداشت، نسخهٔ قبلی و جدید را مقایسه کنید. ورودی‌های بزرگ با پیام محدودیت نمایش داده می‌شوند.',
  accessibility: 'جدول نام دارد و با صفحه‌کلید اسکرول می‌شود. نوع تغییر با متن و نشانه نیز مشخص است.',
  example: {...example(DiffViewerDemo, DiffReact, DiffAngular, 'display'), english: example(DiffEnglish, DiffReactEn, DiffAngularEn, 'display')},
  frameworkApi: {
    React: {component: 'BaftDiffViewer', members: diffMembers},
    Angular: {component: 'BaftDiffViewerComponent', selector: 'baft-diff-viewer', members: diffMembers},
    Vue: {component: 'BaftDiffViewer', members: diffMembers},
  },
};
