import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Password from './docs-forms/password-requirements';
import PasswordReact from './docs-forms/password-requirements.tsx?raw';
import PasswordAngular from './docs-forms/password-requirements.component.ts?raw';
import PasswordEn from './docs-forms/password-requirements.en';
import PasswordReactEn from './docs-forms/password-requirements.en.tsx?raw';
import PasswordAngularEn from './docs-forms/password-requirements.en.component.ts?raw';
import Availability from './docs-editing/availability-picker';
import AvailabilityReact from './docs-editing/availability-picker.tsx?raw';
import AvailabilityAngular from './docs-editing/availability-picker.component.ts?raw';
import AvailabilityEn from './docs-editing/availability-picker.en';
import AvailabilityReactEn from './docs-editing/availability-picker.en.tsx?raw';
import AvailabilityAngularEn from './docs-editing/availability-picker.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string, category: string) => ({
  preview: <div className={`ref-docs-${category}-example`}><Preview/></div>,
  snippets: [{framework: 'React' as const, code: react}, {framework: 'Angular' as const, code: angular}],
});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const passwordMembers = [
  row('value', 'string', 'رمز جاری را برای بررسی شرط‌ها بدهید. رمز در متن راهنما نمایش داده نمی‌شود.', 'Pass the current password to evaluate the requirements. The guide never displays the password.'),
  row('policy', 'BaftPasswordPolicy', 'حداقل طول از ۱ تا ۱۲۸ است و پیش‌فرض ۱۲ دارد. شرط‌های حرف، رقم و نماد اختیاری هستند.', 'Set minLength from 1 to 128 (default 12). Letter, number and symbol requirements are optional. Unicode characters are supported.'),
  row('descriptionId', 'string', 'شناسهٔ یکتا را به describedBy ورودی رمز بدهید.', 'Provide a unique ID and pass it to the password input as describedBy.'),
  row('label / locale / dir', 'string / string / rtl | ltr', 'عنوان و زبان و جهت نمایش را تعیین کنید.', 'Set the title, locale and direction.'),
];
const availabilityMembers = [
  row('slots', 'readonly BaftAvailabilitySlot[]', 'هر زمان شناسهٔ یکتا، تاریخ میلادی YYYY-MM-DD و ساعت HH:mm دارد. disabled اختیاری است. حداکثر ۵۰۰ زمان مجاز است.', 'Each slot has a unique id, Gregorian YYYY-MM-DD date and HH:mm time. disabled is optional. Up to 500 slots are supported.'),
  row('label / timeZoneLabel', 'string / string', 'عنوان گروه و منطقهٔ زمانی را مشخص کنید. تبدیل منطقهٔ زمانی بر عهدهٔ برنامه است.', 'Name the group and its time zone. The host handles time-zone conversion.'),
  row('calendar / locale / dir', 'jalali | gregorian | islamic-civil / string / rtl | ltr', 'تقویم نمایشی و زبان و جهت را مشخص کنید. تاریخ ورودی همواره میلادی است.', 'Set the display calendar, locale and direction. Input dates remain Gregorian.'),
  row('name / required / disabled', 'string / boolean / boolean', 'نام فرم و وضعیت الزامی یا غیرفعال را تعیین کنید.', 'Set the native form name, required state and disabled state.'),
];
export const passwordRequirementsGuide: ComponentGuide = {
  usage: 'شرط‌های رمز را هنگام ورود نشان دهید. سیاست را در سمت سرور نیز بررسی کنید.',
  accessibility: 'وضعیت هر شرط به‌صورت متن و نشانه نمایش داده می‌شود. با describedBy ورودی را به راهنما متصل کنید.',
  example: {...example(Password, PasswordReact, PasswordAngular, 'form'), english: example(PasswordEn, PasswordReactEn, PasswordAngularEn, 'form')},
  frameworkApi: {
    React: {component: 'BaftPasswordRequirements', members: passwordMembers},
    Angular: {component: 'BaftPasswordRequirementsComponent', selector: 'baft-password-requirements', members: passwordMembers},
    Vue: {component: 'BaftPasswordRequirements', members: passwordMembers},
  },
};
export const availabilityGuide: ComponentGuide = {
  usage: 'زمان‌های آزاد را بر اساس روز گروه‌بندی کنید و شناسهٔ انتخاب‌شده را در فرم نگه دارید.',
  accessibility: 'گروه زمان‌ها عنوان دارد و گزینه‌ها با کلیدهای جهت‌نما انتخاب می‌شوند. زمان‌های غیرفعال و انتخاب ناموجود مشخص می‌شوند.',
  example: {...example(Availability, AvailabilityReact, AvailabilityAngular, 'editing'), english: example(AvailabilityEn, AvailabilityReactEn, AvailabilityAngularEn, 'editing')},
  frameworkApi: {
    React: {component: 'BaftAvailabilityPicker', members: [...availabilityMembers, row('value / onValueChange', 'string | null / callback', 'شناسهٔ انتخاب‌شده را کنترل کنید.', 'Control the selected ID.')]},
    Angular: {component: 'BaftAvailabilityPickerComponent', selector: 'baft-availability-picker', members: [...availabilityMembers, row('valueChange / formControl', 'output / FormControl', 'از فرم Angular یا رویداد تغییر استفاده کنید.', 'Use Angular forms or the change output.')]},
    Vue: {component: 'BaftAvailabilityPicker', members: [...availabilityMembers, row('modelValue / update:modelValue', 'string | null / event', 'شناسه را با v-model کنترل کنید.', 'Control the ID with v-model.')]},
  },
};
