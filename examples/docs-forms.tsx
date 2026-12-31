import type {ComponentType} from 'react';
import {checklistGuide} from './docs-checklist-gauge';
import {rangeSliderGuide} from './docs-range-waterfall';
import {comboboxGuide} from './docs-combobox-popover';
import {transferListGuide} from './docs-transfer-filter';
import {inlineEditGuide} from './docs-action-inline';
import {passwordInputGuide} from './docs-password-diff';
import {passwordRequirementsGuide} from './docs-availability-password';
import {fileListGuide} from './docs-file-list-avatar-group';
import {actionBarGuide} from './docs-date-calendar-action-bar';
import {extraGuides} from './docs-extra';
import {moreGuides} from './docs-more';
import {compactFormGuides} from './docs-compact-components';
import {entryFormGuides} from './docs-entry-controls';
import {searchInputGuide} from './docs-search-ratings';
import {copyFieldGuide} from './docs-interaction-fields';
import type {CatalogComponent} from './component-catalog';
import {DocsComponentGuide, type ComponentGuide} from './docs-component-guide';

import Input from './docs-forms/input';
import InputReact from './docs-forms/input.tsx?raw';
import InputAngular from './docs-forms/input.component.ts?raw';
import InputEnglish from './docs-forms/input.en';
import InputEnglishReact from './docs-forms/input.en.tsx?raw';
import InputEnglishAngular from './docs-forms/input.en.component.ts?raw';
import Textarea from './docs-forms/textarea';
import TextareaReact from './docs-forms/textarea.tsx?raw';
import TextareaAngular from './docs-forms/textarea.component.ts?raw';
import TextareaEnglish from './docs-forms/textarea.en';
import TextareaEnglishReact from './docs-forms/textarea.en.tsx?raw';
import TextareaEnglishAngular from './docs-forms/textarea.en.component.ts?raw';
import Select from './docs-forms/select';
import SelectReact from './docs-forms/select.tsx?raw';
import SelectAngular from './docs-forms/select.component.ts?raw';
import SelectEnglish from './docs-forms/select.en';
import SelectEnglishReact from './docs-forms/select.en.tsx?raw';
import SelectEnglishAngular from './docs-forms/select.en.component.ts?raw';
import Choice from './docs-forms/choice';
import ChoiceReact from './docs-forms/choice.tsx?raw';
import ChoiceAngular from './docs-forms/choice.component.ts?raw';
import ChoiceEnglish from './docs-forms/choice.en';
import ChoiceEnglishReact from './docs-forms/choice.en.tsx?raw';
import ChoiceEnglishAngular from './docs-forms/choice.en.component.ts?raw';
import FormField from './docs-forms/form-field';
import FormFieldReact from './docs-forms/form-field.tsx?raw';
import FormFieldAngular from './docs-forms/form-field.component.ts?raw';
import FormFieldEnglish from './docs-forms/form-field.en';
import FormFieldEnglishReact from './docs-forms/form-field.en.tsx?raw';
import FormFieldEnglishAngular from './docs-forms/form-field.en.component.ts?raw';
import MaskedInput from './docs-forms/masked-input';
import MaskedInputReact from './docs-forms/masked-input.tsx?raw';
import MaskedInputAngular from './docs-forms/masked-input.component.ts?raw';
import MaskedInputEnglish from './docs-forms/masked-input.en';
import MaskedInputEnglishReact from './docs-forms/masked-input.en.tsx?raw';
import MaskedInputEnglishAngular from './docs-forms/masked-input.en.component.ts?raw';
import PriceInput from './docs-forms/price-input';
import PriceInputReact from './docs-forms/price-input.tsx?raw';
import PriceInputAngular from './docs-forms/price-input.component.ts?raw';
import PriceInputEnglish from './docs-forms/price-input.en';
import PriceInputEnglishReact from './docs-forms/price-input.en.tsx?raw';
import PriceInputEnglishAngular from './docs-forms/price-input.en.component.ts?raw';
import GroupedNumberInput from './docs-forms/grouped-number-input';
import GroupedNumberInputReact from './docs-forms/grouped-number-input.tsx?raw';
import GroupedNumberInputAngular from './docs-forms/grouped-number-input.component.ts?raw';
import GroupedNumberInputEnglish from './docs-forms/grouped-number-input.en';
import GroupedNumberInputEnglishReact from './docs-forms/grouped-number-input.en.tsx?raw';
import GroupedNumberInputEnglishAngular from './docs-forms/grouped-number-input.en.component.ts?raw';
import FileUpload from './docs-forms/file-upload';
import FileUploadReact from './docs-forms/file-upload.tsx?raw';
import FileUploadAngular from './docs-forms/file-upload.component.ts?raw';
import FileUploadEnglish from './docs-forms/file-upload.en';
import FileUploadEnglishReact from './docs-forms/file-upload.en.tsx?raw';
import FileUploadEnglishAngular from './docs-forms/file-upload.en.component.ts?raw';
import MultiSelect from './docs-forms/multi-select';
import MultiSelectReact from './docs-forms/multi-select.tsx?raw';
import MultiSelectAngular from './docs-forms/multi-select.component.ts?raw';
import MultiSelectEnglish from './docs-forms/multi-select.en';
import MultiSelectEnglishReact from './docs-forms/multi-select.en.tsx?raw';
import MultiSelectEnglishAngular from './docs-forms/multi-select.en.component.ts?raw';
import Lookup from './docs-forms/lookup';
import LookupReact from './docs-forms/lookup.tsx?raw';
import LookupAngular from './docs-forms/lookup.component.ts?raw';
import LookupEnglish from './docs-forms/lookup.en';
import LookupEnglishReact from './docs-forms/lookup.en.tsx?raw';
import LookupEnglishAngular from './docs-forms/lookup.en.component.ts?raw';

type FormGuideId = Exclude<Extract<CatalogComponent, {category: 'forms'}>['id'], 'button'>;

type Example = readonly [Preview: ComponentType, react: string, angular: string];

function localizedExample([Preview, react, angular]: Example): NonNullable<ComponentGuide['example']['english']> {
  return {
    preview: <div className="ref-docs-form-example"><Preview /></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}],
  };
}

function example(persian: Example, english: Example): ComponentGuide['example'] {
  return {...localizedExample(persian), english: localizedExample(english)};
}

// Keep the catalog and the available examples in sync at compile time.
const guides = {
  'search-input': searchInputGuide,
  'copy-field': copyFieldGuide,
  'action-bar': actionBarGuide,
  'file-list': fileListGuide,
  'password-input': passwordInputGuide,
  'password-requirements': passwordRequirementsGuide,
  combobox: comboboxGuide,
  'transfer-list': transferListGuide,
  'inline-edit': inlineEditGuide,
  ...compactFormGuides,
  ...entryFormGuides,
  switch: extraGuides.switch, slider: extraGuides.slider, 'range-slider': rangeSliderGuide,
  'segmented-control': moreGuides['segmented-control'], 'tag-input': moreGuides['tag-input'],
  'input': {
    usage: 'برای دادهٔ تک‌خطی مثل نام گیرنده از ورودی متن استفاده کنید. در این نمونه، نام واردشده را بلافاصله زیر ورودی می‌بینید.',
    example: example([Input, InputReact, InputAngular], [InputEnglish, InputEnglishReact, InputEnglishAngular]),
    api: [
      {name: 'value / onChange', values: 'string / event handler',
        description: 'در ورودی کنترل‌شده، متن را از رویداد تغییر بخوانید و در وضعیت فرم نگه دارید.',
        descriptionEn: 'For a controlled input, read the text from the change event and store it in form state.'},
      {name: 'controlSize', values: 'sm | md | lg',
        description: 'ارتفاع و فاصلهٔ داخلی ورودی را تنظیم می‌کند.',
        descriptionEn: 'Sets the height and padding of the input.'},
    ],
    accessibility: 'برچسب «نام گیرنده» حتی پس از تایپ دیده می‌شود. متن جای‌نگهدار جای برچسب را نمی‌گیرد.',
  },
  'textarea': {
    usage: 'برای یادداشت یا توضیحی که ممکن است چند خط شود از ورودی چندخطی استفاده کنید. این نمونه شمارنده و حد طول متن دارد.',
    example: example([Textarea, TextareaReact, TextareaAngular], [TextareaEnglish, TextareaEnglishReact, TextareaEnglishAngular]),
    api: [
      {name: 'rows / maxLength', values: 'number',
        description: 'تعداد سطرهای اولیه و حداکثر طول ورودی را تعیین می‌کند.',
        descriptionEn: 'Set the initial number of visible lines and the maximum input length.'},
      {name: 'value / onChange', values: 'string / event handler',
        description: 'متن فعلی را بخوانید؛ برای شمارنده نیازی به ارسال فرم نیست.',
        descriptionEn: 'Read the current text to update a character count without submitting the form.'},
    ],
    accessibility: 'حد طول متن را کنار ورودی بنویسید. کاربر باید بتواند بدون از دست دادن برچسب یا راهنما، روی چند خط تایپ کند.',
  },
  'select': {
    usage: 'وقتی یک گزینه از فهرستی کوتاه لازم است، از فهرست انتخاب بومی استفاده کنید. اینجا روش ارسال را تغییر دهید.',
    example: example([Select, SelectReact, SelectAngular], [SelectEnglish, SelectEnglishReact, SelectEnglishAngular]),
    api: [
      {name: 'value / onChange', values: 'string / event handler',
        description: 'شناسهٔ گزینهٔ فعلی را نگه می‌دارد و پس از تغییر آن را در اختیار فرم می‌گذارد.',
        descriptionEn: 'Keep the selected option ID in form state and update it when the selection changes.'},
      {name: 'children', values: '<option> | <optgroup>',
        description: 'عنوان نمایشی را از مقدار ارسالی هر گزینه جدا کنید.',
        descriptionEn: 'Keep the display label of each option separate from its submitted value.'},
    ],
    accessibility: 'با کلیدهای جهت در گزینه‌های فهرست حرکت کنید. برای هر گزینه عنوان قابل فهم بنویسید، نه صرفاً شناسهٔ آن.',
  },
  'choice': {
    usage: 'برای یک انتخاب مستقل مثل دریافت اعلان از چک‌باکس استفاده کنید. برای انتخاب دقیقاً یک گزینه از یک گروه، دکمه‌های رادیویی با نام مشترک مناسب‌اند.',
    example: example([Choice, ChoiceReact, ChoiceAngular], [ChoiceEnglish, ChoiceEnglishReact, ChoiceEnglishAngular]),
    api: [
      {name: 'type', values: 'checkbox | radio',
        description: 'پیش‌فرض چک‌باکس است. نوع رادیویی را برای گزینه‌های انحصاری به کار ببرید.',
        descriptionEn: 'Defaults to a checkbox. Use radio buttons for mutually exclusive choices.'},
      {name: 'checked / onChange', values: 'boolean / event handler',
        description: 'وضعیت انتخاب را تعیین می‌کند؛ مقدار بولی را از checked بخوانید.',
        descriptionEn: 'Set the selection state and read the boolean value from checked.'},
    ],
    accessibility: 'برچسبِ متصل به ورودی، سطح کلیک را بزرگ‌تر می‌کند. چک‌باکسِ دارای فوکوس با کلید فاصله تغییر می‌کند.',
  },
  'form-field': {
    usage: 'برچسب، راهنما و خطای یک ورودی را با فیلد فرم کنار هم قرار دهید. برای دیدن خطا نمونه را با کد خالی ثبت کنید.',
    example: example([FormField, FormFieldReact, FormFieldAngular], [FormFieldEnglish, FormFieldEnglishReact, FormFieldEnglishAngular]),
    api: [
      {name: 'label / hint / error', values: 'string',
        description: 'عنوان، راهنمای کوتاه و پیام مشخصِ اصلاح ورودی را نمایش می‌دهد.',
        descriptionEn: 'Show a label, a short hint and a specific message explaining how to correct the input.'},
      {name: 'children', values: 'render function',
        description: 'ویژگی‌های دریافتی را به ورودی منتقل کنید تا شناسه، توضیح و وضعیت نامعتبر به آن متصل شوند.',
        descriptionEn: 'Pass the supplied attributes to the input to associate it with its ID, description and invalid state.'},
    ],
    accessibility: 'راهنما و خطا باید به همان ورودی مرتبط باشند. هنگام خطا علاوه بر رنگ، پیام متنی نمایش دهید.',
  },
  'masked-input': {
    usage: 'برای داده‌ای با شکل مشخص، مثل شمارهٔ همراه، از ورودی قالب‌دار استفاده کنید. رقم‌های فارسی را امتحان کنید و مقدار خام را ببینید.',
    example: example([MaskedInput, MaskedInputReact, MaskedInputAngular], [MaskedInputEnglish, MaskedInputEnglishReact, MaskedInputEnglishAngular]),
    api: [
      {name: 'mask', values: 'mobile | integer | grouped',
        description: 'قالب نمایش و محدودیت رقم‌ها را مشخص می‌کند.',
        descriptionEn: 'Sets the display format and digit limits.'},
      {name: 'value / onValueChange', values: 'string / callback',
        description: 'رقم‌های خام به‌صورت رشته خوانده می‌شوند تا صفرِ اول شماره از بین نرود.',
        descriptionEn: 'Read the raw digits as a string to preserve leading zeros.'},
    ],
    accessibility: 'ورودی شماره را چپ‌به‌راست و کنار برچسب فارسی نمایش دهید. قالب فقط شکل ورودی را محدود می‌کند؛ اعتبار شماره را جداگانه بررسی کنید.',
  },
  'price-input': {
    usage: 'برای مبلغ غیرمنفی از ورودی قیمت استفاده کنید. نمایش رقم‌ها گروه‌بندی می‌شود اما مقدار فرم یک عدد است.',
    example: example([PriceInput, PriceInputReact, PriceInputAngular], [PriceInputEnglish, PriceInputEnglishReact, PriceInputEnglishAngular]),
    api: [
      {name: 'value / onValueChange', values: 'number | null / callback',
        description: 'مبلغ را بدون جداکننده می‌دهد؛ در حالت خالی مقدار null است.',
        descriptionEn: 'Returns the amount without grouping separators, or null when the input is empty.'},
    ],
    accessibility: 'واحد مبلغ را در برچسب یا راهنمای قابل مشاهده مشخص کنید. مبلغ صفر با ورودی خالی یکسان نیست.',
  },
  'grouped-number-input': {
    usage: 'برای عددی که می‌تواند مثبت یا منفی باشد، مثل تغییر موجودی انبار، از ورودی عدد با جداکننده استفاده کنید.',
    example: example([GroupedNumberInput, GroupedNumberInputReact, GroupedNumberInputAngular], [GroupedNumberInputEnglish, GroupedNumberInputEnglishReact, GroupedNumberInputEnglishAngular]),
    api: [
      {name: 'value / onValueChange', values: 'number | null / callback',
        description: 'عدد علامت‌دار بدون جداکننده را برمی‌گرداند؛ ورودی خالی null است.',
        descriptionEn: 'Returns the signed number without grouping separators, or null when the input is empty.'},
    ],
    accessibility: 'واحد و معنی علامت منفی را توضیح دهید. علامت نباید با تغییر راستای صفحه جابه‌جا یا مبهم شود.',
  },
  'file-upload': {
    usage: 'برای افزودن پیوست به یک فرم، ابتدا فایل‌ها را محلی انتخاب و بررسی کنید. این نمونه انتخاب، پیش‌نمایش و حذف تصویر را بدون ارسال به سرور نشان می‌دهد.',
    example: example([FileUpload, FileUploadReact, FileUploadAngular], [FileUploadEnglish, FileUploadEnglishReact, FileUploadEnglishAngular]),
    api: [
      {name: 'value / onChange', values: 'File[] / callback',
        description: 'به فهرست فایل‌های محلی دسترسی می‌دهد. ساخت FormData و ارسال بر عهدهٔ برنامه است.',
        descriptionEn: 'Provides the list of local files. Your app builds the FormData and uploads it.'},
      {name: 'allowedTypes / accept', values: 'string[] / string',
        description: 'اولی نوع فایل را در کامپوننت بررسی می‌کند؛ دومی صرفاً راهنمای پنجرهٔ انتخاب است.',
        descriptionEn: 'The component checks file types against allowedTypes. The accept attribute only guides the file picker.'},
      {name: 'maxFiles / maxBytes', values: 'number',
        description: 'سقف تعداد و حجم مجموع فایل‌ها را تعیین می‌کند. در سرور نیز فایل‌ها را اعتبارسنجی کنید.',
        descriptionEn: 'Limit the number of files and their combined size in bytes. Validate files on the server as well.'},
    ],
    accessibility: 'پیش از انتخاب، محدودیت‌ها را به کاربر بگویید. هر فایل دکمهٔ حذف نام‌دار دارد و خطاهای انتخاب به‌صورت متنی اعلام می‌شوند.',
  },
  'checklist': checklistGuide,
  'multi-select': {
    usage: 'برای انتخاب چند گزینه از یک فهرستِ جست‌وجوشدنی استفاده کنید. جست‌وجو فقط موارد قابل مشاهده را تغییر می‌دهد، نه انتخاب‌های قبلی را.',
    example: example([MultiSelect, MultiSelectReact, MultiSelectAngular], [MultiSelectEnglish, MultiSelectEnglishReact, MultiSelectEnglishAngular]),
    api: [
      {name: 'options', values: 'BaftFieldOption[]',
        description: 'گزینه‌ها کلید یکتا دارند و می‌توانند گروه یا وضعیت غیرفعال داشته باشند.',
        descriptionEn: 'Give each option a unique key. Options can belong to a group or be disabled.'},
      {name: 'value / onChange', values: 'BaftFieldKey[] / callback',
        description: 'آرایه‌ای از کلیدهای انتخاب‌شده را نگه می‌دارد.',
        descriptionEn: 'Stores the selected keys as an array.'},
    ],
    accessibility: 'با کلید فاصله وضعیت هر چک‌باکس را عوض کنید. گزینهٔ غیرفعال در انتخاب گروهی هم انتخاب نمی‌شود.',
  },
  'lookup': {
    usage: 'برای پیدا کردن و انتخاب یک موجودیت، مثل مقصد ارسال، جست‌وجو و انتخاب را کنار هم قرار دهید. این نمونه با دادهٔ محلی کار می‌کند.',
    example: example([Lookup, LookupReact, LookupAngular], [LookupEnglish, LookupEnglishReact, LookupEnglishAngular]),
    api: [
      {name: 'options', values: 'BaftFieldOption[]',
        description: 'فهرست موجودیت‌ها را با کلید یکتا و عنوان نمایشی می‌گیرد.',
        descriptionEn: 'Provide a list of entities, each with a unique key and a display label.'},
      {name: 'value / onChange', values: 'BaftFieldKey | null / callback',
        description: 'کلید انتخاب‌شده و شیء متناظر را می‌دهد؛ پاک کردن انتخاب مقدار null می‌دهد.',
        descriptionEn: 'Returns the selected key and the corresponding object. Clearing the selection returns null.'},
      {name: 'onSearch', values: 'callback',
        description: 'در صورت نیاز، متن جست‌وجو را برای جست‌وجوی سمت برنامه دریافت کنید.',
        descriptionEn: 'Receive the search text if you want to run the search in your app.'},
    ],
    accessibility: 'کادر جست‌وجو و فهرست انتخاب کنترل‌هایی جدا با برچسب‌اند. انتخاب موجود با تغییر متن جست‌وجو حذف نمی‌شود.',
  },
} satisfies Record<FormGuideId, ComponentGuide>;

export default function FormGuide({id}: {id: FormGuideId}) {
  return <DocsComponentGuide guide={guides[id]} />;
}
