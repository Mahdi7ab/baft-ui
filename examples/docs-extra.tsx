import type {ComponentType} from 'react';
import type {ComponentGuide} from './docs-component-guide';
import {SwitchDemo} from './docs-forms/switch';
import SwitchReact from './docs-forms/switch.tsx?raw';
import SwitchAngular from './docs-forms/switch.component.ts?raw';
import {SwitchDemo as SwitchEnglishDemo} from './docs-forms/switch.en';
import SwitchEnglishReact from './docs-forms/switch.en.tsx?raw';
import SwitchEnglishAngular from './docs-forms/switch.en.component.ts?raw';
import {SliderDemo} from './docs-forms/slider';
import SliderReact from './docs-forms/slider.tsx?raw';
import SliderAngular from './docs-forms/slider.component.ts?raw';
import {SliderDemo as SliderEnglishDemo} from './docs-forms/slider.en';
import SliderEnglishReact from './docs-forms/slider.en.tsx?raw';
import SliderEnglishAngular from './docs-forms/slider.en.component.ts?raw';
import {PaginationDemo} from './docs-navigation/pagination';
import PaginationReact from './docs-navigation/pagination.tsx?raw';
import PaginationAngular from './docs-navigation/pagination.component.ts?raw';
import {PaginationDemo as PaginationEnglishDemo} from './docs-navigation/pagination.en';
import PaginationEnglishReact from './docs-navigation/pagination.en.tsx?raw';
import PaginationEnglishAngular from './docs-navigation/pagination.en.component.ts?raw';
import {ProgressRingDemo} from './docs-feedback/progress-ring';
import ProgressRingReact from './docs-feedback/progress-ring.tsx?raw';
import ProgressRingAngular from './docs-feedback/progress-ring.component.ts?raw';
import {ProgressRingDemo as ProgressRingEnglishDemo} from './docs-feedback/progress-ring.en';
import ProgressRingEnglishReact from './docs-feedback/progress-ring.en.tsx?raw';
import ProgressRingEnglishAngular from './docs-feedback/progress-ring.en.component.ts?raw';

type ExtraComponentId = 'switch' | 'slider' | 'pagination' | 'progress-ring';

function example(Preview: ComponentType, react: string, angular: string, className: string, english = false) {
  return {preview: <div className={className} lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}><Preview/></div>,
    snippets: [{framework: 'React' as const, code: react}, {framework: 'Angular' as const, code: angular}]};
}
export const extraGuides = {
  'switch': {usage: "برای روشن یا خاموش کردن فوری یک تنظیم از سوییچ استفاده کنید.", accessibility: "نام تنظیم را روشن بنویسید. کلید Space وضعیت سوییچ را تغییر می‌دهد.",
    example: {...example(SwitchDemo, SwitchReact, SwitchAngular, 'ref-docs-form-example'), english: example(SwitchEnglishDemo, SwitchEnglishReact, SwitchEnglishAngular, 'ref-docs-form-example', true)},
    api: [
      {name: 'label / description / disabled / name', values: 'string / string / boolean / string', description: 'برچسب، توضیح اختیاری و وضعیت غیرفعال را تنظیم کنید.', descriptionEn: 'Set the label, optional description, disabled state and form name.'},
      {name: 'checked / modelValue / formControl', values: 'boolean', description: 'وضعیت را در React با checked، در Vue با v-model و در Angular با checked یا فرم کنترل کنید.', descriptionEn: 'Control the state with checked in React, v-model in Vue, or checked or a form control in Angular.'},
      {name: 'onCheckedChange / checkedChange / update:modelValue', values: 'boolean', description: 'تغییر کاربر را در وضعیت برنامه ذخیره کنید.', descriptionEn: 'Store user changes in the host state.'},
    ],
  },
  'slider': {usage: "برای انتخاب یک مقدار عددی در یک بازه از اسلایدر استفاده کنید.", accessibility: "برچسب و مقدار را نمایش دهید. کلیدهای جهت‌دار مقدار را به اندازهٔ گام تغییر می‌دهند.",
    example: {...example(SliderDemo, SliderReact, SliderAngular, 'ref-docs-form-example'), english: example(SliderEnglishDemo, SliderEnglishReact, SliderEnglishAngular, 'ref-docs-form-example', true)},
    api: [
      {name: 'label / value / min / max / step', values: 'string / number / number / number / number', description: 'بازه، گام و مقدار کنترل‌شده را تنظیم کنید.', descriptionEn: 'Set the range, step and controlled value.'},
      {name: 'locale / showValue / disabled', values: 'string / boolean / boolean', description: 'زبان عدد، نمایش مقدار و غیرفعال‌سازی را تنظیم کنید.', descriptionEn: 'Configure number formatting, the visible value and disabled state.'},
      {name: 'onValueChange / valueChange / update:modelValue', values: 'number', description: 'مقدار جدید را در برنامه ذخیره کنید. Angular از فرم واکنشی هم پشتیبانی می‌کند.', descriptionEn: 'Store the new value in the host. Angular also supports reactive forms.'},
    ],
  },
  'pagination': {usage: "برای جابه‌جایی بین صفحه‌های نتایج، شمارهٔ صفحه و تعداد کل صفحه‌ها را بدهید.", accessibility: "صفحهٔ فعلی با aria-current مشخص است. با Tab بین دکمه‌ها حرکت کنید و با Enter صفحه را انتخاب کنید.",
    example: {...example(PaginationDemo, PaginationReact, PaginationAngular, 'ref-docs-navigation-example'), english: example(PaginationEnglishDemo, PaginationEnglishReact, PaginationEnglishAngular, 'ref-docs-navigation-example', true)},
    api: [
      {name: 'page / totalPages / siblings / disabled', values: 'number / number / number / boolean', description: 'شماره‌ها از یک شروع می‌شوند. تعداد همسایه‌ها از صفر تا دو است.', descriptionEn: 'Pages start at one. Sibling count ranges from zero to two.'},
      {name: 'label / locale', values: 'string / string', description: 'نام ناحیه و زبان برچسب‌های صفحه را تعیین کنید.', descriptionEn: 'Set the navigation name and the locale for page labels.'},
      {name: 'onPageChange / pageChange / page-change', values: 'number', description: 'شمارهٔ صفحهٔ انتخاب‌شده را دریافت کنید.', descriptionEn: 'Receive the selected page number.'},
    ],
  },
  'progress-ring': {usage: "برای نمایش پیشرفت فشرده از حلقه استفاده کنید. مقدار null حالت نامعین را نشان می‌دهد.", accessibility: "نام کار و مقدار پیشرفت به فناوری کمکی داده می‌شود. کاهش حرکت سیستم رعایت می‌شود.",
    example: {...example(ProgressRingDemo, ProgressRingReact, ProgressRingAngular, 'ref-docs-feedback-example'), english: example(ProgressRingEnglishDemo, ProgressRingEnglishReact, ProgressRingEnglishAngular, 'ref-docs-feedback-example', true)},
    api: [
      {name: 'label / value / max / locale', values: 'string / number | null / number / string', description: 'نام کار، مقدار و سقف را بدهید. سقف پیش‌فرض ۱۰۰ است.', descriptionEn: 'Provide the task name, value and maximum. The default maximum is 100.'},
      {name: 'value', values: 'null | number', description: 'برای پیشرفت نامعین مقدار را خالی بگذارید یا null بدهید.', descriptionEn: 'Omit the value or pass null for indeterminate progress.'},
    ],
  },
} satisfies Record<ExtraComponentId, ComponentGuide>;
