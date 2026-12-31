import type {ComponentType} from 'react';
import type {ComponentGuide} from './docs-component-guide';
import {SegmentedControlDemo} from './docs-forms/segmented-control';
import SegmentedControlReact from './docs-forms/segmented-control.tsx?raw';
import SegmentedControlAngular from './docs-forms/segmented-control.component.ts?raw';
import {SegmentedControlDemo as SegmentedControlEnglishDemo} from './docs-forms/segmented-control.en';
import SegmentedControlEnglishReact from './docs-forms/segmented-control.en.tsx?raw';
import SegmentedControlEnglishAngular from './docs-forms/segmented-control.en.component.ts?raw';
import {TagInputDemo} from './docs-forms/tag-input';
import TagInputReact from './docs-forms/tag-input.tsx?raw';
import TagInputAngular from './docs-forms/tag-input.component.ts?raw';
import {TagInputDemo as TagInputEnglishDemo} from './docs-forms/tag-input.en';
import TagInputEnglishReact from './docs-forms/tag-input.en.tsx?raw';
import TagInputEnglishAngular from './docs-forms/tag-input.en.component.ts?raw';
import {TooltipDemo} from './docs-display/tooltip';
import TooltipReact from './docs-display/tooltip.tsx?raw';
import TooltipAngular from './docs-display/tooltip.component.ts?raw';
import {TooltipDemo as TooltipEnglishDemo} from './docs-display/tooltip.en';
import TooltipEnglishReact from './docs-display/tooltip.en.tsx?raw';
import TooltipEnglishAngular from './docs-display/tooltip.en.component.ts?raw';
import {AlertDemo} from './docs-feedback/alert';
import AlertReact from './docs-feedback/alert.tsx?raw';
import AlertAngular from './docs-feedback/alert.component.ts?raw';
import {AlertDemo as AlertEnglishDemo} from './docs-feedback/alert.en';
import AlertEnglishReact from './docs-feedback/alert.en.tsx?raw';
import AlertEnglishAngular from './docs-feedback/alert.en.component.ts?raw';

function example(Preview: ComponentType, react: string, angular: string, className: string) {
  return {preview: <div className={className}><Preview/></div>, snippets: [{framework: 'React' as const, code: react}, {framework: 'Angular' as const, code: angular}]};
}
export const moreGuides = {
  'segmented-control': {usage: "برای انتخاب یک گزینه از چند گزینهٔ کوتاه و هم‌سطح از کنترل قطعه‌ای استفاده کنید.", accessibility: "گزینه‌ها یک گروه رادیویی بومی هستند. با کلیدهای جهت‌دار بین آن‌ها حرکت کنید.",
    example: {...example(SegmentedControlDemo, SegmentedControlReact, SegmentedControlAngular, 'ref-docs-form-example'), english: example(SegmentedControlEnglishDemo, SegmentedControlEnglishReact, SegmentedControlEnglishAngular, 'ref-docs-form-example')},
    api: [
      {name: "label / options / disabled", values: "string / BaftSegmentOption[] / boolean", description: "هر گزینه مقدار یکتا، برچسب و در صورت نیاز وضعیت غیرفعال دارد.", descriptionEn: "Each option has a unique value, label and optional disabled state."},
      {name: "value / onValueChange / valueChange / v-model", values: "string | null", description: "در React مقدار و رویداد را بدهید، در Angular از ورودی یا فرم و در Vue از v-model استفاده کنید.", descriptionEn: "Use value and onValueChange in React, an input or form control in Angular, or v-model in Vue."},
    ],
  },
  'tag-input': {usage: "برای وارد کردن چند برچسب متنی از ورودی برچسب استفاده کنید.", accessibility: "با Enter یا خروج از فیلد برچسب را اضافه کنید. پس از حذف، فوکوس به برچسب کناری می‌رود و خطاها اعلام می‌شوند.",
    example: {...example(TagInputDemo, TagInputReact, TagInputAngular, 'ref-docs-form-example'), english: example(TagInputEnglishDemo, TagInputEnglishReact, TagInputEnglishAngular, 'ref-docs-form-example')},
    api: [
      {name: "label / value / maxTags / locale / disabled", values: "string / string[] / number / string / boolean", description: "فهرست کنترل‌شده را بدهید. سقف پیش‌فرض ۲۰ است و برچسب تکراری پذیرفته نمی‌شود.", descriptionEn: "Provide the controlled list. The default limit is 20 and duplicates are rejected."},
      {name: "commitOnBlur", values: "boolean", description: "پیش‌فرض فعال است و هنگام خروج از فیلد یا ارسال فرم برچسب را اضافه می‌کند.", descriptionEn: "Defaults to true. Add the draft when focus leaves the field or the form is submitted."},
      {name: "onValueChange / valueChange / v-model", values: "string[]", description: "تغییر فهرست را در برنامه ذخیره کنید. Angular از فرم واکنشی هم پشتیبانی می‌کند.", descriptionEn: "Store the updated list in the host. Angular also supports reactive forms."},
    ],
  },
  'tooltip': {usage: "برای توضیح کوتاه و تکمیلی کنار یک کنترل از راهنمای شناور استفاده کنید.", accessibility: "راهنما با فوکوس یا اشاره‌گر نمایش داده می‌شود و Escape آن را می‌بندد. متن ضروری را در صفحه نگه دارید.",
    example: {...example(TooltipDemo, TooltipReact, TooltipAngular, 'ref-docs-display-example'), english: example(TooltipEnglishDemo, TooltipEnglishReact, TooltipEnglishAngular, 'ref-docs-display-example')},
    api: [{name: "label / text / placement", values: "string / string / top | bottom", description: "نام دکمهٔ راهنما، متن و جایگاه را بدهید. جایگاه پیش‌فرض پایین است.", descriptionEn: "Provide the trigger name, text and placement. The default placement is bottom."}],
  },
  'alert': {usage: "برای پیام مرتبط با محتوای همان صفحه از هشدار درون‌صفحه استفاده کنید.", accessibility: "نوع پیام را با متن روشن کنید. فقط پیام فوری را با urgent اعلام کنید. دکمهٔ بستن اختیاری است.",
    example: {...example(AlertDemo, AlertReact, AlertAngular, 'ref-docs-feedback-example'), english: example(AlertEnglishDemo, AlertEnglishReact, AlertEnglishAngular, 'ref-docs-feedback-example')},
    api: [
      {name: "title / message / tone / urgent", values: "string / string / info | success | warning | danger / boolean", description: "عنوان و متن اختیاری و نوع پیام را تنظیم کنید.", descriptionEn: "Set the title, optional message and tone."},
      {name: "onDismiss / dismiss / dismissible / dismissLabel", values: "event / boolean / string", description: "در React رویداد بستن را بدهید. در Angular و Vue گزینهٔ dismissible را فعال کنید.", descriptionEn: "Provide onDismiss in React. Enable dismissible in Angular or Vue and handle the dismiss event."},
    ],
  },
} satisfies Record<'segmented-control' | 'tag-input' | 'tooltip' | 'alert', ComponentGuide>;
