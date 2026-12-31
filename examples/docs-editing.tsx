import type {ComponentType} from 'react';
import type {CatalogComponent} from './component-catalog';
import {dateCalendarGuide} from './docs-date-calendar-action-bar';
import {availabilityGuide} from './docs-availability-password';
import {dateRangePresetsGuide, timeZonePickerGuide} from './docs-date-presets-zone';
import {weekdayPickerGuide, durationPickerGuide} from './docs-scheduling-inputs';
import {useDocsFramework} from './docs-framework';
import {useDocsExampleEnglish} from './docs-example-language';
import {DocsComponentGuide, type ComponentGuide, type DocsApiRows, type DocsFrameworkApi} from './docs-component-guide';
import DatePicker from './docs-editing/date-picker';
import DatePickerReact from './docs-editing/date-picker.tsx?raw';
import DatePickerAngular from './docs-editing/date-picker.component.ts?raw';
import DatePickerEnglish from './docs-editing/date-picker.en';
import DatePickerEnglishReact from './docs-editing/date-picker.en.tsx?raw';
import DatePickerEnglishAngular from './docs-editing/date-picker.en.component.ts?raw';
import TimePicker from './docs-editing/time-picker';
import TimePickerReact from './docs-editing/time-picker.tsx?raw';
import TimePickerAngular from './docs-editing/time-picker.component.ts?raw';
import TimePickerEnglish from './docs-editing/time-picker.en';
import TimePickerEnglishReact from './docs-editing/time-picker.en.tsx?raw';
import TimePickerEnglishAngular from './docs-editing/time-picker.en.component.ts?raw';
import DateTimePicker from './docs-editing/date-time-picker';
import DateTimePickerReact from './docs-editing/date-time-picker.tsx?raw';
import DateTimePickerAngular from './docs-editing/date-time-picker.component.ts?raw';
import DateTimePickerEnglish from './docs-editing/date-time-picker.en';
import DateTimePickerEnglishReact from './docs-editing/date-time-picker.en.tsx?raw';
import DateTimePickerEnglishAngular from './docs-editing/date-time-picker.en.component.ts?raw';
import DateRangePicker from './docs-editing/date-range-picker';
import DateRangePickerReact from './docs-editing/date-range-picker.tsx?raw';
import DateRangePickerAngular from './docs-editing/date-range-picker.component.ts?raw';
import DateRangePickerEnglish from './docs-editing/date-range-picker.en';
import DateRangePickerEnglishReact from './docs-editing/date-range-picker.en.tsx?raw';
import DateRangePickerEnglishAngular from './docs-editing/date-range-picker.en.component.ts?raw';
import TimeRangePicker from './docs-editing/time-range-picker';
import TimeRangePickerReact from './docs-editing/time-range-picker.tsx?raw';
import TimeRangePickerAngular from './docs-editing/time-range-picker.component.ts?raw';
import TimeRangePickerEnglish from './docs-editing/time-range-picker.en';
import TimeRangePickerEnglishReact from './docs-editing/time-range-picker.en.tsx?raw';
import TimeRangePickerEnglishAngular from './docs-editing/time-range-picker.en.component.ts?raw';
import DateTimeRangePicker from './docs-editing/date-time-range-picker';
import DateTimeRangePickerReact from './docs-editing/date-time-range-picker.tsx?raw';
import DateTimeRangePickerAngular from './docs-editing/date-time-range-picker.component.ts?raw';
import DateTimeRangePickerEnglish from './docs-editing/date-time-range-picker.en';
import DateTimeRangePickerEnglishReact from './docs-editing/date-time-range-picker.en.tsx?raw';
import DateTimeRangePickerEnglishAngular from './docs-editing/date-time-range-picker.en.component.ts?raw';

type PickerGuideId = Exclude<Extract<CatalogComponent, {category: 'editing'}>['id'], 'text-editor' | 'date-calendar' | 'availability-picker' | 'date-range-presets' | 'time-zone-picker' | 'weekday-picker' | 'duration-picker'>;

type Example = readonly [Preview: ComponentType, react: string, angular: string];

function localizedExample([Preview, react, angular]: Example): NonNullable<ComponentGuide['example']['english']> {
  return {
    preview: <div className="ref-docs-editing-example"><Preview /></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}],
  };
}

function example(persian: Example, english: Example): ComponentGuide['example'] {
  return {...localizedExample(persian), english: localizedExample(english)};
}

function DatePickerAccessibility() {
  const {framework} = useDocsFramework();
  const english = useDocsExampleEnglish();
  if (framework === 'Angular') return english
    ? 'Label the field by purpose. Open the calendar with Enter or Space, move between days with the arrow keys, and press Escape to return to the date button without changing the value.'
    : 'برچسب فیلد را بر اساس کاربرد تاریخ انتخاب کنید. با Enter یا Space تقویم را باز کنید، با کلیدهای جهت بین روزها حرکت کنید و با Escape بدون تغییر مقدار به دکمهٔ تاریخ برگردید.';
  return english
    ? 'Label the group by purpose. Use Tab to move between the year, month and day fields; day options appear after selecting a year and month.'
    : 'برچسب گروه را بر اساس کاربرد تاریخ انتخاب کنید. با Tab بین سال، ماه و روز حرکت کنید؛ گزینه‌های روز پس از انتخاب سال و ماه در دسترس‌اند.';
}

function TimePickerAccessibility({combined = false}: {combined?: boolean}) {
  const {framework} = useDocsFramework();
  const english = useDocsExampleEnglish();
  if (framework === 'Angular') return english
    ? (combined ? 'Choose a day and enter the time, then select Apply. Escape discards unapplied changes.' : 'Enter an hour and minute, then select Apply. Escape discards unapplied changes.')
    : (combined ? 'روز و ساعت را انتخاب کنید و تأیید را بزنید. Escape تغییرات تأییدنشده را کنار می‌گذارد.' : 'ساعت و دقیقه را انتخاب کنید و تأیید را بزنید. Escape تغییرات تأییدنشده را کنار می‌گذارد.');
  return english ? 'Give the group a label that explains what the field is for. Move between fields with Tab.' : 'هدف فیلد را در برچسب گروه مشخص کنید و با Tab بین فیلدها حرکت کنید.';
}

function RangePickerAccessibility() {
  const {framework} = useDocsFramework();
  const english = useDocsExampleEnglish();
  if (framework === 'Angular') return english
    ? 'Open the start or end calendar with Enter or Space. Use the arrow keys to move and Enter to choose the day. Escape closes an open overlay without picking a date. Both dates are required.'
    : 'با Enter یا Space تقویم آغاز یا پایان را باز کنید. با کلیدهای جهت حرکت کنید و با Enter روز را انتخاب کنید. Escape پنجره را بدون انتخاب روز می‌بندد. برای ثبت بازه هر دو تاریخ لازم است.';
  return english
    ? 'Use Tab to move through the start and end fields. Give each set a distinct label and explain that both dates are required.'
    : 'برچسب‌های فهرست‌ها مشخص می‌کنند هر گزینه مربوط به آغاز است یا پایان. کنار کنترل توضیح دهید که برای ساختن بازه، هر دو تاریخ لازم‌اند.';
}

const commonOptions: DocsApiRows = [
  {name: 'locale', values: "'fa' | 'en'",
    description: 'زبان برچسب‌ها و گزینه‌های داخلی در React، Angular و Vue؛ پیش‌فرض فارسی است. انگلیسی را با locale="en" فعال کنید. زبان، تقویم نمایشی یا قالب مقدار را تغییر نمی‌دهد.',
    descriptionEn: 'Choose the language of internal labels and options. The default is Persian. This does not change the calendar or model format.'},
  {name: 'clearable', values: 'boolean (default: false)',
    description: 'دکمه‌ای با برچسب محلی برای پاک کردن کل انتخاب نمایش می‌دهد که مقدار null را برمی‌گرداند.',
    descriptionEn: 'Adds a localized button that clears the entire value and returns null.'},
];

const guides = {
  'date-picker': {
    usage: <>تاریخ را در تقویم شمسی یا تقویم نمایشی دلخواه انتخاب کنید. نمونه، تاریخ میلادی متناظر را به شکل
      {' '}<code dir="ltr">YYYY-MM-DD</code> نشان می‌دهد؛ این مقدار یک تاریخ است، نه یک زمان.</>,
    example: example([DatePicker, DatePickerReact, DatePickerAngular], [DatePickerEnglish, DatePickerEnglishReact, DatePickerEnglishAngular]),
    api: [
      {name: 'value / onChange', values: 'string | null / callback',
        description: 'با کامل شدن انتخاب، تاریخ میلادی را دریافت می‌کنید. پاک کردن انتخاب مقدار null می‌دهد.',
        descriptionEn: 'Completing the date sets a Gregorian YYYY-MM-DD string. Clearing it sets null.'},
      {name: 'calendar', values: "'jalali' | 'gregorian' | 'islamic-civil'",
        description: 'تقویم نمایشی؛ پیش‌فرض شمسی است. قالب مقدار و مرزها همیشه میلادی می‌ماند.',
        descriptionEn: 'Selects the display calendar. The default is Solar Hijri. Model values and limits always use Gregorian dates.'},
      {name: 'min / max', values: 'YYYY-MM-DD',
        description: 'ابتدا و انتهای مجاز را با قالب میلادی مدل تعیین کنید، نه با تاریخی که در تقویم نمایشی نشان داده می‌شود.',
        descriptionEn: 'Set the inclusive limits as Gregorian dates, even if the display calendar is different.'},
    ],
    accessibility: <DatePickerAccessibility />,
  },
  'time-picker': {
    usage: <>برای ساعتی که به تاریخ وابسته نیست، مثل ساعت آغاز کار، از انتخاب ساعت استفاده کنید. نمونه ساعت و دقیقهٔ انتخابی را
      در قالب ۲۴ساعتهٔ <code dir="ltr">HH:mm</code> نمایش می‌دهد.</>,
    example: example([TimePicker, TimePickerReact, TimePickerAngular], [TimePickerEnglish, TimePickerEnglishReact, TimePickerEnglishAngular]),
    api: [
      {name: 'value / onChange', values: 'string | null / callback',
        description: 'ساعت کامل را بدون ثانیه و منطقهٔ زمانی می‌دهد. با پاک کردن یکی از بخش‌ها، مقدار null است.',
        descriptionEn: 'A local time in HH:mm format, with no seconds or time zone. Clear the selection to set null.'},
      {name: 'min / max', values: 'HH:mm',
        description: 'در صورت نیاز، بازهٔ ساعت مجاز را با همین قالب ۲۴ساعته محدود کنید.',
        descriptionEn: 'Set the earliest and latest times in the same 24-hour format.'},
    ],
    accessibility: <TimePickerAccessibility />,
  },
  'date-time-picker': {
    usage: <>تاریخ و ساعت را با تقویم شمسی، میلادی یا قمری محاسباتی انتخاب کنید. با عوض کردن تقویم، تاریخِ انتخاب‌شده و ساعت ثابت می‌مانند؛ فقط نمایش عوض می‌شود.
      مقدار مدل همیشه میلادی و در قالب <bdi dir="ltr"><code className="ref-docs-calendar-format">YYYY-MM-DDTHH:mm</code></bdi> است، بدون ثانیه یا منطقهٔ زمانی. برای پاک کردن تاریخ و ساعت با هم، دکمهٔ پاک‌کردن را امتحان کنید.</>,
    example: example([DateTimePicker, DateTimePickerReact, DateTimePickerAngular], [DateTimePickerEnglish, DateTimePickerEnglishReact, DateTimePickerEnglishAngular]),
    api: [
      {name: 'calendar', values: "'jalali' | 'gregorian' | 'islamic-civil'",
        description: 'تقویم نمایشی؛ پیش‌فرض شمسی است. تغییر تقویم رویداد تغییر مقدار نمی‌دهد و انتخاب ناقص را کنار می‌گذارد. هر سه حالت بازهٔ سال‌های ۱۲۰۰ تا ۱۵۹۹ شمسی را نمایش می‌دهند. حالت قمری محاسباتی است، نه ام‌القری یا رؤیت هلال.',
        descriptionEn: 'Defaults to Solar Hijri. Switching calendars discards incomplete edits without emitting a new value. The supported span is Solar Hijri years 1200–1599. Islamic civil dates use calculation, not moon sightings.'},
      {name: 'value / onChange', values: 'string | null / callback',
        description: 'پس از انتخاب کامل، تاریخ میلادی و ساعت ۲۴ساعته را در یک رشته می‌دهد. انتخاب ناقص مقدار تازه‌ای منتشر نمی‌کند و ارسال بومی فرم فقط از مقدار ثبت‌شده استفاده می‌کند.',
        descriptionEn: 'A Gregorian date and local 24-hour time. Incomplete edits do not emit a value. Native form submission uses the last committed selection.'},
      {name: 'min / max', values: 'YYYY-MM-DD | YYYY-MM-DDTHH:mm',
        description: 'مرز را با تاریخ میلادی یا تاریخ و ساعت محلی مشخص کنید. مرزِ فقط تاریخ، کل آن روز را در بازه نگه می‌دارد.',
        descriptionEn: 'Specify Gregorian dates or local date-times. A date without a time includes that entire day.'},
    ],
    accessibility: <TimePickerAccessibility combined />,
  },
  'date-range-picker': {
    usage: <>برای فیلتر کردن گزارش‌ها بر اساس تاریخ، آغاز و پایان بازه را جداگانه انتخاب کنید. نمونه هر دو تاریخ را از فیلدهای
      {' '}<code dir="ltr">from</code> و <code dir="ltr">to</code> می‌خواند.</>,
    example: example([DateRangePicker, DateRangePickerReact, DateRangePickerAngular], [DateRangePickerEnglish, DateRangePickerEnglishReact, DateRangePickerEnglishAngular]),
    api: [
      {name: 'value / onChange', values: 'BaftDateRange | null / callback',
        description: 'هر دو سر بازه رشتهٔ میلادی YYYY-MM-DD هستند. با انتخاب یک سر، هنوز بازه‌ای منتشر نمی‌شود؛ پاک کردن انتخاب مقدار null می‌دهد.',
        descriptionEn: 'The from and to values are Gregorian YYYY-MM-DD strings. A single endpoint does not emit a range. Clearing the range sets null.'},
      {name: 'calendar', values: "'jalali' | 'gregorian' | 'islamic-civil'",
        description: 'تقویم نمایشی هر دو سر بازه؛ پیش‌فرض شمسی است. قالب خروجی میلادی می‌ماند.',
        descriptionEn: 'Both dates use this display calendar, Solar Hijri by default. The model stays Gregorian.'},
      {name: 'min / max', values: 'YYYY-MM-DD',
        description: 'حدود کل بازه را تعیین می‌کند. تاریخ پایان نمی‌تواند قبل از تاریخ آغاز باشد.',
        descriptionEn: 'Limit both endpoints. The end date cannot be earlier than the start date.'},
    ],
    accessibility: <RangePickerAccessibility />,
  },
  'time-range-picker': {
    usage: <>برای انتخاب ساعت آغاز و پایان در یک روز، هر دو زمان را با قالب ۲۴ساعته وارد کنید. بازه از نیمه‌شب عبور نمی‌کند.</>,
    example: example([TimeRangePicker, TimeRangePickerReact, TimeRangePickerAngular], [TimeRangePickerEnglish, TimeRangePickerEnglishReact, TimeRangePickerEnglishAngular]),
    api: [
      {name: 'value / onChange', values: 'BaftTimeRange | null / callback',
        description: 'آغاز و پایان با قالب HH:mm و بدون منطقهٔ زمانی هستند. پایان نباید پیش از آغاز باشد.',
        descriptionEn: 'Start and end use HH:mm without a time zone. The end must be at or after the start.'},
      {name: 'min / max', values: 'HH:mm',
        description: 'حدود مجاز هر دو زمان را به‌صورت فراگیر تعیین می‌کند.',
        descriptionEn: 'Inclusive limits for both times.'},
    ],
    accessibility: <RangePickerAccessibility />,
  },
  'date-time-range-picker': {
    usage: <>برای رزرو یا گزارش، تاریخ و ساعت آغاز و پایان را انتخاب کنید. هر سر بازه یک تاریخ و ساعت محلی با قالب
      {' '}<code dir="ltr">YYYY-MM-DDTHH:mm</code> است.</>,
    example: example([DateTimeRangePicker, DateTimeRangePickerReact, DateTimeRangePickerAngular], [DateTimeRangePickerEnglish, DateTimeRangePickerEnglishReact, DateTimeRangePickerEnglishAngular]),
    api: [
      {name: 'value / onChange', values: 'BaftDateTimeRange | null / callback',
        description: 'هر دو سر بازه میلادی و بدون منطقهٔ زمانی هستند. تا کامل‌شدن هر دو سر، مقدار جدید منتشر نمی‌شود.',
        descriptionEn: 'Both endpoints are Gregorian local date-times without a time zone. A new range is emitted when both are complete.'},
      {name: 'calendar', values: "'jalali' | 'gregorian' | 'islamic-civil'",
        description: 'تقویم نمایشی هر دو سر بازه را تعیین می‌کند. خروجی همواره میلادی است.',
        descriptionEn: 'Sets the display calendar for both endpoints. The model stays Gregorian.'},
      {name: 'min / max', values: 'YYYY-MM-DD | YYYY-MM-DDTHH:mm',
        description: 'حدود فراگیر بازه را با تاریخ یا تاریخ و ساعت محلی میلادی تعیین کنید.',
        descriptionEn: 'Set inclusive Gregorian date or local date-time limits.'},
    ],
    accessibility: <RangePickerAccessibility />,
  },
} satisfies Record<PickerGuideId, ComponentGuide>;

const pickerNames = {
  'date-picker': 'BaftDatePicker',
  'time-picker': 'BaftTimePicker',
  'date-time-picker': 'BaftDateTimePicker',
  'date-range-picker': 'BaftDateRangePicker',
  'time-range-picker': 'BaftTimeRangePicker',
  'date-time-range-picker': 'BaftDateTimeRangePicker',
} satisfies Record<PickerGuideId, string>;

const presentationApi = {
  name: 'presentation', values: "'responsive' | 'dropdown' | 'modal' | 'inline'",
  description: 'حالت پیش‌فرض واکنش‌گراست: تا عرض ۶۰۰ پیکسل CSS به‌صورت مودال و در عرض بیشتر کنار فیلد باز می‌شود. برای رفتار ثابت از dropdown، modal یا inline استفاده کنید.',
  descriptionEn: 'Responsive (default) opens a modal at 600 CSS pixels or less and a dropdown on wider viewports. Set dropdown, modal, or inline to pin the behavior.',
};

const rangeCalendarApi = {
  name: 'showCalendar', values: 'boolean (default: false)',
  description: 'برای انتخاب روز آغاز و پایان با دو تقویم فعال کنید. بدون این ورودی، فهرست‌های سال، ماه و روز حفظ می‌شوند. presentation روی تقویم‌ها اعمال می‌شود.',
  descriptionEn: 'Enable separate start and end calendars. Without this input the year, month and day lists are retained. The presentation setting applies to the calendars.',
};
const inlineCalendarApi = {
  name: 'showCalendar', values: 'boolean (default: false)',
  description: 'در React و Vue تقویم بازشوندهٔ داخل صفحه را جایگزین فهرست‌های تاریخ می‌کند. ساعت با فهرست ساعت و دقیقه انتخاب می‌شود.',
  descriptionEn: 'In React and Vue, show inline calendar disclosures for dates. Time fields remain hour and minute lists.',
};

function pickerApi(id: PickerGuideId, api: DocsApiRows): DocsFrameworkApi {
  const component = pickerNames[id];
  const binding = id === 'date-range-picker' ? 'BaftDateRange | null' : id === 'time-range-picker' ? 'BaftTimeRange | null'
    : id === 'date-time-range-picker' ? 'BaftDateTimeRange | null' : 'string | null';
  const members = [...api, ...commonOptions];
  const dateFields = id !== 'time-picker' && id !== 'time-range-picker';
  return {
    React: {component, members: [...members, ...(dateFields ? [inlineCalendarApi] : [])]},
    Angular: {component, selector: `baft-${id}`, members: [...members.map(row => row.name === 'value / onChange'
      ? {...row, name: '[formControl]', values: `FormControl<${binding}>`} : row), ...(id === 'date-range-picker' ? [rangeCalendarApi] : []), presentationApi]},
    Vue: {component, members: [...members.map(row => row.name === 'value / onChange'
      ? {...row, name: 'v-model', values: binding} : row), ...(dateFields ? [inlineCalendarApi] : [])]},
  };
}

export default function PickerGuide({id}: {id: PickerGuideId | 'date-calendar' | 'availability-picker' | 'date-range-presets' | 'time-zone-picker' | 'weekday-picker' | 'duration-picker'}) {
  if (id === 'weekday-picker') return <DocsComponentGuide guide={weekdayPickerGuide}/>;
  if (id === 'duration-picker') return <DocsComponentGuide guide={durationPickerGuide}/>;
  if (id === 'date-range-presets') return <DocsComponentGuide guide={dateRangePresetsGuide}/>;
  if (id === 'time-zone-picker') return <DocsComponentGuide guide={timeZonePickerGuide}/>;
  if (id === 'availability-picker') return <DocsComponentGuide guide={availabilityGuide}/>;
  if (id === 'date-calendar') return <DocsComponentGuide guide={dateCalendarGuide}/>;
  const {api, ...guide} = guides[id];
  return <DocsComponentGuide guide={{...guide, accessibilityEn: guide.accessibility, frameworkApi: pickerApi(id, api)}} />;
}
