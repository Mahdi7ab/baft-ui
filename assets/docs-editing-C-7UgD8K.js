import{r as n,j as e,Q as y,P as C,F as T,S as D,O as P,N as R,L as j,K as B,Y as f,Z as h}from"./index-CiUkMM5x.js";import{b as w,d as M}from"./docs-date-calendar-action-bar-CE-0kUyk.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{a as E,B as F}from"./time-zone-picker-Bz_to362.js";import{r as S}from"./time-zone-picker-BYmkm7r6.js";import{D as m}from"./docs-component-guide-DvjPqJMg.js";import"./password-input-DFr2KAT3.js";import"./password-input-Bqn8O4Le.js";import"./control-locale-BDvF_iUQ.js";import"./action-bar-kCe-KgWq.js";import"./availability-picker-CXPmdro0.js";import"./tabs-BlaHRODz.js";import"./tabs-DDIEm6ar.js";function A(){const[r,a]=n.useState("last-7-days"),t=r&&S(r,"2026-04-06","jalali");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(E,{label:"بازهٔ گزارش",today:"2026-04-06",calendar:"jalali",locale:"fa",value:r,onValueChange:a}),e.jsx("p",{role:"status",children:t&&e.jsxs("bdi",{dir:"ltr",children:[t.from," – ",t.to]})})]})}const Y=`import {useState} from 'react';
import {BaftDateRangePresets, resolveDateRangePreset, type BaftDateRangePreset} from '../../react';
import '../../styles/tokens.css';
import '../../styles/date-range-presets.css';

export default function DateRangePresetsExample() {
  const [preset, setPreset] = useState<BaftDateRangePreset | null>('last-7-days');
  const range = preset && resolveDateRangePreset(preset, '2026-04-06', 'jalali');
  return <div lang="fa" dir="rtl">
    <BaftDateRangePresets label="بازهٔ گزارش" today="2026-04-06" calendar="jalali" locale="fa"
      value={preset} onValueChange={setPreset}/>
    <p role="status">{range && <bdi dir="ltr">{range.from} – {range.to}</bdi>}</p>
  </div>;
}
`,Z=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateRangePresetsComponent, resolveDateRangePreset, type BaftDateRangePreset} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-date-range-presets-example', standalone: true, imports: [BaftDateRangePresetsComponent, ReactiveFormsModule],
  template: \`<div lang="fa" dir="rtl">
    <baft-date-range-presets label="بازهٔ گزارش" today="2026-04-06" calendar="jalali" locale="fa" [formControl]="preset" />
    <p role="status">@if (range; as current) {<bdi dir="ltr">{{current.from}} – {{current.to}}</bdi>}</p>
  </div>\`})
export default class DateRangePresetsExampleComponent {
  readonly preset = new FormControl<BaftDateRangePreset | null>('last-7-days');
  get range() {return this.preset.value && resolveDateRangePreset(this.preset.value, '2026-04-06', 'jalali');}
}
`;function U(){const[r,a]=n.useState("last-7-days"),t=r&&S(r,"2026-04-06","gregorian");return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx(E,{label:"Reporting period",today:"2026-04-06",calendar:"gregorian",locale:"en",value:r,onValueChange:a}),e.jsx("p",{role:"status",children:t&&e.jsxs("bdi",{dir:"ltr",children:[t.from," – ",t.to]})})]})}const H=`import {useState} from 'react';
import {BaftDateRangePresets, resolveDateRangePreset, type BaftDateRangePreset} from '../../react';
import '../../styles/tokens.css';
import '../../styles/date-range-presets.css';

export default function DateRangePresetsExample() {
  const [preset, setPreset] = useState<BaftDateRangePreset | null>('last-7-days');
  const range = preset && resolveDateRangePreset(preset, '2026-04-06', 'gregorian');
  return <div lang="en" dir="ltr">
    <BaftDateRangePresets label="Reporting period" today="2026-04-06" calendar="gregorian" locale="en"
      value={preset} onValueChange={setPreset}/>
    <p role="status">{range && <bdi dir="ltr">{range.from} – {range.to}</bdi>}</p>
  </div>;
}
`,z=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateRangePresetsComponent, resolveDateRangePreset, type BaftDateRangePreset} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-date-range-presets-example', standalone: true, imports: [BaftDateRangePresetsComponent, ReactiveFormsModule],
  template: \`<div lang="en" dir="ltr">
    <baft-date-range-presets label="Reporting period" today="2026-04-06" calendar="gregorian" locale="en" [formControl]="preset" />
    <p role="status">@if (range; as current) {<bdi dir="ltr">{{current.from}} – {{current.to}}</bdi>}</p>
  </div>\`})
export default class DateRangePresetsExampleComponent {
  readonly preset = new FormControl<BaftDateRangePreset | null>('last-7-days');
  get range() {return this.preset.value && resolveDateRangePreset(this.preset.value, '2026-04-06', 'gregorian');}
}
`,N=["UTC","Asia/Tehran","Europe/London","America/New_York"],G=Date.UTC(2026,3,6,9);function L(){const[r,a]=n.useState("Asia/Tehran");return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(F,{label:"منطقهٔ زمانی",locale:"fa",timeZones:N,referenceTime:G,value:r,onValueChange:a})})}const I=`import {useState} from 'react';
import {BaftTimeZonePicker} from '../../react';
import '../../styles/tokens.css';
import '../../styles/time-zone-picker.css';

const timeZones = ['UTC', 'Asia/Tehran', 'Europe/London', 'America/New_York'];
const referenceTime = Date.UTC(2026, 3, 6, 9);
export default function TimeZonePickerExample() {
  const [zone, setZone] = useState<string | null>('Asia/Tehran');
  return <div lang="fa" dir="rtl">
    <BaftTimeZonePicker label="منطقهٔ زمانی" locale="fa" timeZones={timeZones} referenceTime={referenceTime}
      value={zone} onValueChange={setZone}/>
  </div>;
}
`,V=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTimeZonePickerComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-time-zone-picker-example', standalone: true, imports: [BaftTimeZonePickerComponent, ReactiveFormsModule],
  template: \`<div lang="fa" dir="rtl">
    <baft-time-zone-picker label="منطقهٔ زمانی" locale="fa" [timeZones]="timeZones" [referenceTime]="referenceTime" [formControl]="zone" />
  </div>\`})
export default class TimeZonePickerExampleComponent {
  readonly zone = new FormControl<string | null>('Asia/Tehran');
  readonly timeZones = ['UTC', 'Asia/Tehran', 'Europe/London', 'America/New_York'];
  readonly referenceTime = Date.UTC(2026, 3, 6, 9);
}
`,$=["UTC","Asia/Tehran","Europe/London","America/New_York"],O=Date.UTC(2026,3,6,9);function _(){const[r,a]=n.useState("Asia/Tehran");return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(F,{label:"Time zone",locale:"en",timeZones:$,referenceTime:O,value:r,onValueChange:a})})}const q=`import {useState} from 'react';
import {BaftTimeZonePicker} from '../../react';
import '../../styles/tokens.css';
import '../../styles/time-zone-picker.css';

const timeZones = ['UTC', 'Asia/Tehran', 'Europe/London', 'America/New_York'];
const referenceTime = Date.UTC(2026, 3, 6, 9);
export default function TimeZonePickerExample() {
  const [zone, setZone] = useState<string | null>('Asia/Tehran');
  return <div lang="en" dir="ltr">
    <BaftTimeZonePicker label="Time zone" locale="en" timeZones={timeZones} referenceTime={referenceTime}
      value={zone} onValueChange={setZone}/>
  </div>;
}
`,W=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTimeZonePickerComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-time-zone-picker-example', standalone: true, imports: [BaftTimeZonePickerComponent, ReactiveFormsModule],
  template: \`<div lang="en" dir="ltr">
    <baft-time-zone-picker label="Time zone" locale="en" [timeZones]="timeZones" [referenceTime]="referenceTime" [formControl]="zone" />
  </div>\`})
export default class TimeZonePickerExampleComponent {
  readonly zone = new FormControl<string | null>('Asia/Tehran');
  readonly timeZones = ['UTC', 'Asia/Tehran', 'Europe/London', 'America/New_York'];
  readonly referenceTime = Date.UTC(2026, 3, 6, 9);
}
`,p=(r,a,t)=>({preview:e.jsx("div",{className:"ref-docs-editing-example",children:e.jsx(r,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:t}]}),l=(r,a,t,i)=>({name:r,values:a,description:t,descriptionEn:i}),u=[l("today","YYYY-MM-DD","تاریخ مدنی امروز را در منطقهٔ زمانی برنامه بدهید.","Provide today’s Gregorian civil date in the host time zone."),l("presets / calendar","BaftDateRangePreset[] / BaftCalendar","گزینه‌ها و تقویم محاسبه را تعیین کنید. پیش‌فرض تقویم تابع زبان است.","Choose the presets and calculation calendar. The default calendar follows the locale."),l("min / max","YYYY-MM-DD","حدود فراگیر را تعیین کنید. گزینه‌های بیرون از محدوده غیرفعال‌اند.","Set inclusive bounds. Presets outside the bounds are disabled."),l("label / locale / dir / name","string / string / rtl | ltr / string","عنوان، زبان، جهت و نام فرم را تعیین کنید.","Set the label, locale, direction and form name.")],g=[l("timeZones","readonly string[]","شناسه‌های مجاز IANA یا UTC را بدهید. تابع supportedTimeZones فهرست محیط را برمی‌گرداند.","Provide allowed IANA IDs or UTC. supportedTimeZones returns the runtime list."),l("referenceTime","number · Unix milliseconds","زمان مرجع اختیاری برای نمایش اختلاف UTC است. اختلاف به تغییر ساعت فصلی وابسته است.","Optional Unix milliseconds for displaying UTC offsets. Offsets depend on daylight saving time."),l("label / locale / dir / name","string / string / rtl | ltr / string","عنوان، زبان، جهت و نام فرم را تعیین کنید.","Set the label, locale, direction and form name."),l("required / disabled","boolean","وضعیت الزامی یا غیرفعال را تعیین کنید.","Set required or disabled state.")],K={usage:"بازهٔ پیشنهادی را انتخاب کنید و شناسه یا بازهٔ میلادی حاصل را در گزارش به کار ببرید.",accessibility:"هر گزینه تاریخ‌های فراگیر را نشان می‌دهد. گزینه‌های خارج از محدوده با متن مشخص و با کلیدهای جهت‌نما پیمایش می‌شوند.",example:{...p(A,Y,Z),english:p(U,H,z)},frameworkApi:{React:{component:"BaftDateRangePresets",members:[...u,l("value / onValueChange","BaftDateRangePreset | null / callback(id, range)","شناسه و بازه را از رویداد بگیرید.","Receive the preset ID and inclusive range in the callback.")]},Angular:{component:"BaftDateRangePresetsComponent",selector:"baft-date-range-presets",members:[...u,l("valueChange / rangeChange","output / output","از فرم Angular یا رویداد بازه استفاده کنید.","Use Angular forms or the range output.")]},Vue:{component:"BaftDateRangePresets",members:[...u,l("v-model / range-change","BaftDateRangePreset | null / event","شناسه را با v-model و بازه را با رویداد بگیرید.","Bind the ID with v-model and receive the range through the event.")]}}},Q={usage:"منطقهٔ زمانی را از فهرست مجاز انتخاب کنید. شناسهٔ منطقه در فرم ذخیره می‌شود.",accessibility:"فهرست با گروه‌های جغرافیایی و کنترل بومی ارائه می‌شود. اختلاف ساعت با زمان مرجع توضیح داده می‌شود.",example:{...p(L,I,V),english:p(_,q,W)},frameworkApi:{React:{component:"BaftTimeZonePicker",members:[...g,l("value / onValueChange","string | null / callback","شناسه را در فرم کنترل کنید.","Control the ID in your form.")]},Angular:{component:"BaftTimeZonePickerComponent",selector:"baft-time-zone-picker",members:[...g,l("valueChange / formControl","output / FormControl","از فرم یا رویداد تغییر استفاده کنید.","Use Angular forms or the change output.")]},Vue:{component:"BaftTimeZonePicker",members:[...g,l("v-model","string | null","شناسه را با v-model کنترل کنید.","Control the ID with v-model.")]}}};function J(){const[r,a]=n.useState("2025-03-21");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("p",{children:"تاریخ تحویل را به شمسی انتخاب کنید. مدل، تاریخ کامل را به میلادی نگه می‌دارد. برای پاک‌کردن تاریخ، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید."}),e.jsx(y,{label:"تاریخ تحویل",value:r,onChange:a}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["تاریخ کاملی ثبت نشده است (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["مقدار مدل: ",e.jsx("bdi",{dir:"ltr",children:r})]})})]})}const X=`import {useState} from 'react';\r
import {BaftDatePicker} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/calendar.css';\r
\r
export default function DatePickerExample() {\r
  const [date, setDate] = useState<string | null>('2025-03-21');\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <p>تاریخ تحویل را به شمسی انتخاب کنید. مدل، تاریخ کامل را به میلادی نگه می‌دارد. برای پاک‌کردن تاریخ، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>\r
      <BaftDatePicker label="تاریخ تحویل" value={date} onChange={setDate} />\r
      <p role="status">\r
        {date === null ? <>تاریخ کاملی ثبت نشده است (<code dir="ltr">null</code>).</> : (\r
          <>مقدار مدل: <bdi dir="ltr">{date}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,ee=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftDatePicker, UiSelectDirective, type BaftCalendar, type BaftDatePickerPresentation} from '../../angular';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-date-picker-example',\r
  standalone: true,\r
  imports: [BaftDatePicker, ReactiveFormsModule, UiSelectDirective],\r
  template: \`\r
    <div lang="fa" dir="rtl">\r
      <p>تاریخ تحویل را انتخاب کنید. تغییر تقویم نمایشی، تاریخ میلادی ثبت‌شده را عوض نمی‌کند.</p>\r
      <div class="ref-docs-calendar-setting">\r
        <label>تقویم نمایشی\r
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">\r
            <option value="jalali">هجری شمسی</option>\r
            <option value="gregorian">میلادی</option>\r
            <option value="islamic-civil">هجری قمری (محاسباتی)</option>\r
          </select>\r
        </label>\r
        <label>نحوهٔ باز شدن تقویم\r
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">\r
            <option value="responsive">واکنش‌گرا</option>\r
            <option value="dropdown">بازشو کنار فیلد</option>\r
            <option value="modal">مودال</option>\r
            <option value="inline">داخل صفحه</option>\r
          </select>\r
        </label>\r
      </div>\r
      <baft-date-picker [presentation]="presentation()" label="تاریخ تحویل" clearable [calendar]="calendar()" [formControl]="date" />\r
      <p role="status">\r
        @if (date.value; as value) {\r
          مقدار مدل: <bdi dir="ltr">{{ value }}</bdi>\r
        } @else {\r
          تاریخ کاملی ثبت نشده است (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class DatePickerExampleComponent {\r
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');\r
\r
  setPresentation(value: string) {\r
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);\r
  }\r
\r
  readonly calendar = signal<BaftCalendar>('jalali');\r
\r
  setCalendar(value: string) {\r
    if (value === 'jalali' || value === 'gregorian' || value === 'islamic-civil') this.calendar.set(value);\r
  }\r
\r
  readonly date = new FormControl<string | null>('2025-03-21');\r
}\r
`;function re(){const[r,a]=n.useState("2025-03-21");return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("p",{children:"Choose a delivery date in the Solar Hijri calendar. The model stores the complete date in Gregorian format. To clear it, select the blank option in any list."}),e.jsx(y,{locale:"en",label:"Delivery date",value:r,onChange:a}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["No complete date selected (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["Model value: ",e.jsx("bdi",{dir:"ltr",children:r})]})})]})}const ae=`import {useState} from 'react';\r
import {BaftDatePicker} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/calendar.css';\r
\r
export default function DatePickerExample() {\r
  const [date, setDate] = useState<string | null>('2025-03-21');\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <p>Choose a delivery date in the Solar Hijri calendar. The model stores the complete date in Gregorian format. To clear it, select the blank option in any list.</p>\r
      <BaftDatePicker locale="en" label="Delivery date" value={date} onChange={setDate} />\r
      <p role="status">\r
        {date === null ? <>No complete date selected (<code dir="ltr">null</code>).</> : (\r
          <>Model value: <bdi dir="ltr">{date}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,te=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftDatePicker, UiSelectDirective, type BaftCalendar, type BaftDatePickerPresentation} from '../../angular';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-date-picker-example-en',\r
  standalone: true,\r
  imports: [BaftDatePicker, ReactiveFormsModule, UiSelectDirective],\r
  template: \`\r
    <div lang="en" dir="ltr">\r
      <p>Choose a delivery date. Switching the display calendar keeps the selected Gregorian date.</p>\r
      <div class="ref-docs-calendar-setting">\r
        <label>Display calendar\r
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">\r
            <option value="jalali">Solar Hijri</option>\r
            <option value="gregorian">Gregorian</option>\r
            <option value="islamic-civil">Islamic (civil)</option>\r
          </select>\r
        </label>\r
        <label>Calendar presentation\r
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">\r
            <option value="responsive">Responsive</option>\r
            <option value="dropdown">Dropdown</option>\r
            <option value="modal">Modal</option>\r
            <option value="inline">Inline</option>\r
          </select>\r
        </label>\r
      </div>\r
      <baft-date-picker [presentation]="presentation()" label="Delivery date" locale="en" clearable [calendar]="calendar()" [formControl]="date" />\r
      <p role="status">\r
        @if (date.value; as value) {\r
          Model value: <bdi dir="ltr">{{ value }}</bdi>\r
        } @else {\r
          No complete date selected (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class DatePickerEnglishExampleComponent {\r
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');\r
\r
  setPresentation(value: string) {\r
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);\r
  }\r
\r
  readonly calendar = signal<BaftCalendar>('jalali');\r
\r
  setCalendar(value: string) {\r
    if (value === 'jalali' || value === 'gregorian' || value === 'islamic-civil') this.calendar.set(value);\r
  }\r
\r
  readonly date = new FormControl<string | null>('2025-03-21');\r
}\r
`;function ne(){const[r,a]=n.useState("09:30");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("p",{children:"ساعت و دقیقهٔ تحویل را در قالب ۲۴ ساعته انتخاب کنید. برای پاک‌کردن، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید."}),e.jsx(C,{label:"ساعت تحویل",value:r,onChange:a}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["ساعتی انتخاب نشده است (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["مقدار مدل: ",e.jsx("bdi",{dir:"ltr",children:r})]})})]})}const le=`import {useState} from 'react';\r
import {BaftTimePicker} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/calendar.css';\r
\r
export default function TimePickerExample() {\r
  const [time, setTime] = useState<string | null>('09:30');\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <p>ساعت و دقیقهٔ تحویل را در قالب ۲۴ ساعته انتخاب کنید. برای پاک‌کردن، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>\r
      <BaftTimePicker label="ساعت تحویل" value={time} onChange={setTime} />\r
      <p role="status">\r
        {time === null ? <>ساعتی انتخاب نشده است (<code dir="ltr">null</code>).</> : (\r
          <>مقدار مدل: <bdi dir="ltr">{time}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,ie=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftTimePicker, UiSelectDirective, type BaftDatePickerPresentation} from '../../angular';\r
\r
// Load styles/tokens.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-time-picker-example',\r
  standalone: true,\r
  imports: [BaftTimePicker, ReactiveFormsModule, UiSelectDirective],\r
  template: \`\r
    <div lang="fa" dir="rtl">\r
      <p>ساعت و دقیقه را انتخاب کنید و تأیید را بزنید.</p>\r
      <div class="ref-docs-calendar-setting">\r
        <label>نحوهٔ باز شدن\r
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">\r
            <option value="responsive">واکنش‌گرا</option>\r
            <option value="dropdown">بازشو کنار فیلد</option>\r
            <option value="modal">مودال</option>\r
            <option value="inline">داخل صفحه</option>\r
          </select>\r
        </label>\r
      </div>\r
      <baft-time-picker clearable [presentation]="presentation()" label="ساعت تحویل" [formControl]="time" />\r
      <p role="status">\r
        @if (time.value; as value) {\r
          مقدار مدل: <bdi dir="ltr">{{ value }}</bdi>\r
        } @else {\r
          ساعتی انتخاب نشده است (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class TimePickerExampleComponent {\r
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');\r
\r
  setPresentation(value: string) {\r
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);\r
  }\r
\r
  readonly time = new FormControl<string | null>('09:30');\r
}\r
`;function oe(){const[r,a]=n.useState("09:30");return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("p",{children:"Choose the delivery hour and minute in 24-hour format. To clear the time, select the blank option in either list."}),e.jsx(C,{locale:"en",label:"Delivery time",value:r,onChange:a}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["No time selected (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["Model value: ",e.jsx("bdi",{dir:"ltr",children:r})]})})]})}const se=`import {useState} from 'react';\r
import {BaftTimePicker} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/calendar.css';\r
\r
export default function TimePickerExample() {\r
  const [time, setTime] = useState<string | null>('09:30');\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <p>Choose the delivery hour and minute in 24-hour format. To clear the time, select the blank option in either list.</p>\r
      <BaftTimePicker locale="en" label="Delivery time" value={time} onChange={setTime} />\r
      <p role="status">\r
        {time === null ? <>No time selected (<code dir="ltr">null</code>).</> : (\r
          <>Model value: <bdi dir="ltr">{time}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,ce=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftTimePicker, UiSelectDirective, type BaftDatePickerPresentation} from '../../angular';\r
\r
// Load styles/tokens.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-time-picker-example-en',\r
  standalone: true,\r
  imports: [BaftTimePicker, ReactiveFormsModule, UiSelectDirective],\r
  template: \`\r
    <div lang="en" dir="ltr">\r
      <p>Choose the hour and minute, then select Apply.</p>\r
      <div class="ref-docs-calendar-setting">\r
        <label>Calendar presentation\r
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">\r
            <option value="responsive">Responsive</option>\r
            <option value="dropdown">Dropdown</option>\r
            <option value="modal">Modal</option>\r
            <option value="inline">Inline</option>\r
          </select>\r
        </label>\r
      </div>\r
      <baft-time-picker clearable [presentation]="presentation()" locale="en" label="Delivery time" [formControl]="time" />\r
      <p role="status">\r
        @if (time.value; as value) {\r
          Model value: <bdi dir="ltr">{{ value }}</bdi>\r
        } @else {\r
          No time selected (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class TimePickerEnglishExampleComponent {\r
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');\r
\r
  setPresentation(value: string) {\r
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);\r
  }\r
\r
  readonly time = new FormControl<string | null>('09:30');\r
}\r
`;function de(){const[r,a]=n.useState("jalali"),[t,i]=n.useState("2025-03-21T09:30");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("div",{className:"ref-docs-calendar-setting",children:e.jsx(T,{label:"تقویم نمایشی",children:({id:o})=>e.jsxs(D,{id:o,value:r,onChange:c=>a(c.target.value),children:[e.jsx("option",{value:"jalali",children:"هجری شمسی"}),e.jsx("option",{value:"gregorian",children:"میلادی"}),e.jsx("option",{value:"islamic-civil",children:"هجری قمری (محاسباتی)"})]})})}),e.jsx(P,{clearable:!0,label:"تاریخ و ساعت تحویل",calendar:r,value:t,onChange:i}),e.jsx("p",{role:"status",children:t===null?e.jsxs(e.Fragment,{children:["تاریخ و ساعتی انتخاب نشده است (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["مقدار مدل: ",e.jsx("bdi",{dir:"ltr",children:t})]})})]})}const me=`import {useState} from 'react';\r
import {BaftDateTimePicker, FormField, Select, type BaftCalendar} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/calendar.css';\r
\r
export default function DateTimePickerExample() {\r
  const [calendar, setCalendar] = useState<BaftCalendar>('jalali');\r
  const [dateTime, setDateTime] = useState<string | null>('2025-03-21T09:30');\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <div className="ref-docs-calendar-setting">\r
        <FormField label="تقویم نمایشی">\r
          {({id}) => <Select id={id} value={calendar} onChange={event => setCalendar(event.target.value as BaftCalendar)}>\r
            <option value="jalali">هجری شمسی</option>\r
            <option value="gregorian">میلادی</option>\r
            <option value="islamic-civil">هجری قمری (محاسباتی)</option>\r
          </Select>}\r
        </FormField>\r
      </div>\r
      <BaftDateTimePicker clearable label="تاریخ و ساعت تحویل" calendar={calendar} value={dateTime} onChange={setDateTime} />\r
      <p role="status">\r
        {dateTime === null ? <>تاریخ و ساعتی انتخاب نشده است (<code dir="ltr">null</code>).</> : (\r
          <>مقدار مدل: <bdi dir="ltr">{dateTime}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,pe=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftDateTimePicker, UiSelectDirective, type BaftCalendar, type BaftDatePickerPresentation} from '../../angular';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally.\r
@Component({\r
  selector: 'app-date-time-picker-example',\r
  standalone: true,\r
  imports: [BaftDateTimePicker, ReactiveFormsModule, UiSelectDirective],\r
  template: \`\r
    <div lang="fa" dir="rtl">\r
      <div class="ref-docs-calendar-setting">\r
        <label>تقویم نمایشی\r
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">\r
            <option value="jalali">هجری شمسی</option>\r
            <option value="gregorian">میلادی</option>\r
            <option value="islamic-civil">هجری قمری (محاسباتی)</option>\r
          </select>\r
        </label>\r
        <label>نحوهٔ باز شدن\r
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">\r
            <option value="responsive">واکنش‌گرا</option>\r
            <option value="dropdown">بازشو کنار فیلد</option>\r
            <option value="modal">مودال</option>\r
            <option value="inline">داخل صفحه</option>\r
          </select>\r
        </label>\r
      </div>\r
      <baft-date-time-picker [presentation]="presentation()" [clearable]="true" label="تاریخ و ساعت تحویل" [calendar]="calendar()" [formControl]="dateTime" />\r
      <p role="status">\r
        @if (dateTime.value; as value) {\r
          مقدار مدل: <bdi dir="ltr">{{ value }}</bdi>\r
        } @else {\r
          تاریخ و ساعتی انتخاب نشده است (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class DateTimePickerExampleComponent {\r
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');\r
\r
  setPresentation(value: string) {\r
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);\r
  }\r
\r
  readonly calendar = signal<BaftCalendar>('jalali');\r
  readonly dateTime = new FormControl<string | null>('2025-03-21T09:30');\r
\r
  setCalendar(value: string) {\r
    if (value === 'jalali' || value === 'gregorian' || value === 'islamic-civil') this.calendar.set(value);\r
  }\r
}\r
`;function ue(){const[r,a]=n.useState("jalali"),[t,i]=n.useState("2025-03-21T09:30");return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("div",{className:"ref-docs-calendar-setting",children:e.jsx(T,{label:"Display calendar",children:({id:o})=>e.jsxs(D,{id:o,value:r,onChange:c=>a(c.target.value),children:[e.jsx("option",{value:"jalali",children:"Solar Hijri"}),e.jsx("option",{value:"gregorian",children:"Gregorian"}),e.jsx("option",{value:"islamic-civil",children:"Islamic (civil)"})]})})}),e.jsx(P,{locale:"en",clearable:!0,label:"Delivery date and time",calendar:r,value:t,onChange:i}),e.jsx("p",{role:"status",children:t===null?e.jsxs(e.Fragment,{children:["No date and time selected (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["Model value: ",e.jsx("bdi",{dir:"ltr",children:t})]})})]})}const ge=`import {useState} from 'react';\r
import {BaftDateTimePicker, FormField, Select, type BaftCalendar} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/calendar.css';\r
\r
export default function DateTimePickerExample() {\r
  const [calendar, setCalendar] = useState<BaftCalendar>('jalali');\r
  const [dateTime, setDateTime] = useState<string | null>('2025-03-21T09:30');\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <div className="ref-docs-calendar-setting">\r
        <FormField label="Display calendar">\r
          {({id}) => <Select id={id} value={calendar} onChange={event => setCalendar(event.target.value as BaftCalendar)}>\r
            <option value="jalali">Solar Hijri</option>\r
            <option value="gregorian">Gregorian</option>\r
            <option value="islamic-civil">Islamic (civil)</option>\r
          </Select>}\r
        </FormField>\r
      </div>\r
      <BaftDateTimePicker locale="en" clearable label="Delivery date and time" calendar={calendar} value={dateTime} onChange={setDateTime} />\r
      <p role="status">\r
        {dateTime === null ? <>No date and time selected (<code dir="ltr">null</code>).</> : (\r
          <>Model value: <bdi dir="ltr">{dateTime}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,ve=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftDateTimePicker, UiSelectDirective, type BaftCalendar, type BaftDatePickerPresentation} from '../../angular';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally.\r
@Component({\r
  selector: 'app-date-time-picker-example-en',\r
  standalone: true,\r
  imports: [BaftDateTimePicker, ReactiveFormsModule, UiSelectDirective],\r
  template: \`\r
    <div lang="en" dir="ltr">\r
      <div class="ref-docs-calendar-setting">\r
        <label>Display calendar\r
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">\r
            <option value="jalali">Solar Hijri</option>\r
            <option value="gregorian">Gregorian</option>\r
            <option value="islamic-civil">Islamic (civil)</option>\r
          </select>\r
        </label>\r
        <label>Calendar presentation\r
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">\r
            <option value="responsive">Responsive</option>\r
            <option value="dropdown">Dropdown</option>\r
            <option value="modal">Modal</option>\r
            <option value="inline">Inline</option>\r
          </select>\r
        </label>\r
      </div>\r
      <baft-date-time-picker [presentation]="presentation()" locale="en" [clearable]="true" label="Delivery date and time" [calendar]="calendar()" [formControl]="dateTime" />\r
      <p role="status">\r
        @if (dateTime.value; as value) {\r
          Model value: <bdi dir="ltr">{{ value }}</bdi>\r
        } @else {\r
          No date and time selected (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class DateTimePickerEnglishExampleComponent {\r
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');\r
\r
  setPresentation(value: string) {\r
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);\r
  }\r
\r
  readonly calendar = signal<BaftCalendar>('jalali');\r
  readonly dateTime = new FormControl<string | null>('2025-03-21T09:30');\r
\r
  setCalendar(value: string) {\r
    if (value === 'jalali' || value === 'gregorian' || value === 'islamic-civil') this.calendar.set(value);\r
  }\r
}\r
`;function fe(){const[r,a]=n.useState({from:"2025-03-21",to:"2025-03-25"});return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("p",{children:"تاریخ آغاز و پایان گزارش را به شمسی انتخاب کنید. تا هر دو تاریخ کامل نشوند، مدل تغییر نمی‌کند. برای پاک‌کردن بازه، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید."}),e.jsx(R,{label:"بازهٔ تاریخ گزارش",value:r,onChange:a}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["بازهٔ کاملی ثبت نشده است (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["مقدار مدل: آغاز ",e.jsx("bdi",{dir:"ltr",children:r.from}),"؛ پایان ",e.jsx("bdi",{dir:"ltr",children:r.to})]})})]})}const he=`import {useState} from 'react';\r
import {BaftDateRangePicker, type BaftDateRange} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/calendar.css';\r
\r
export default function DateRangePickerExample() {\r
  const [range, setRange] = useState<BaftDateRange | null>({from: '2025-03-21', to: '2025-03-25'});\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <p>تاریخ آغاز و پایان گزارش را به شمسی انتخاب کنید. تا هر دو تاریخ کامل نشوند، مدل تغییر نمی‌کند. برای پاک‌کردن بازه، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>\r
      <BaftDateRangePicker label="بازهٔ تاریخ گزارش" value={range} onChange={setRange} />\r
      <p role="status">\r
        {range === null ? <>بازهٔ کاملی ثبت نشده است (<code dir="ltr">null</code>).</> : (\r
          <>مقدار مدل: آغاز <bdi dir="ltr">{range.from}</bdi>؛ پایان <bdi dir="ltr">{range.to}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,be=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftDateRangePicker, UiButtonComponent, UiSelectDirective, type BaftCalendar, type BaftDatePickerPresentation, type BaftDateRange} from '../../angular';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-date-range-picker-example',\r
  standalone: true,\r
  imports: [BaftDateRangePicker, ReactiveFormsModule, UiButtonComponent, UiSelectDirective],\r
  styles: \`.range-example-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }\`,\r
  template: \`\r
    <div lang="fa" dir="rtl">\r
      <p>تقویم آغاز یا پایان گزارش را باز کنید. با کلیدهای جهت‌نما بین روزها جابه‌جا شوید و با Enter روز را انتخاب کنید. تا هر دو تاریخ کامل نشوند، مدل تغییر نمی‌کند.</p>\r
      <div class="ref-docs-calendar-setting">\r
        <label>تقویم نمایشی\r
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">\r
            <option value="jalali">هجری شمسی</option>\r
            <option value="gregorian">میلادی</option>\r
            <option value="islamic-civil">هجری قمری (محاسباتی)</option>\r
          </select>\r
        </label>\r
        <label>نحوهٔ باز شدن تقویم\r
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">\r
            <option value="responsive">واکنش‌گرا</option>\r
            <option value="dropdown">بازشو کنار فیلد</option>\r
            <option value="modal">مودال</option>\r
            <option value="inline">داخل صفحه</option>\r
          </select>\r
        </label>\r
      </div>\r
      <div class="range-example-actions">\r
        <button app-button type="button" variant="secondary" size="lg" (click)="loadInvalidRange()">بارگذاری نمونهٔ نامعتبر</button>\r
        <button app-button type="button" variant="secondary" size="lg" (click)="range.reset()">بازنشانی بازه</button>\r
      </div>\r
      <baft-date-range-picker label="بازهٔ تاریخ گزارش" firstControlId="report-range-start" showCalendar clearable [formControl]="range"\r
        [calendar]="calendar()" [presentation]="presentation()"\r
        [error]="range.hasError('dateRange') ? 'هر دو تاریخ باید معتبر باشند و تاریخ آغاز نباید بعد از تاریخ پایان باشد.' : undefined" />\r
      <p role="status">\r
        @if (range.hasError('dateRange')) {\r
          بازهٔ نامعتبری بارگذاری شد.\r
        } @else if (range.value; as value) {\r
          مقدار مدل: آغاز <bdi dir="ltr">{{ value.from }}</bdi>؛ پایان <bdi dir="ltr">{{ value.to }}</bdi>\r
        } @else {\r
          بازهٔ کاملی ثبت نشده است (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class DateRangePickerExampleComponent {\r
  readonly range = new FormControl<BaftDateRange | null>({from: '2025-03-21', to: '2025-03-25'});\r
  readonly calendar = signal<BaftCalendar>('jalali');\r
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');\r
\r
  setCalendar(value: string) {\r
    if (value === 'jalali' || value === 'gregorian' || value === 'islamic-civil') this.calendar.set(value);\r
  }\r
\r
  setPresentation(value: string) {\r
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);\r
  }\r
\r
  loadInvalidRange() {\r
    this.range.setValue({from: '2025-03-25', to: '2025-03-21'});\r
  }\r
}\r
`;function ke(){const[r,a]=n.useState({from:"2025-03-21",to:"2025-03-25"});return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("p",{children:"Choose a report start and end date in the Solar Hijri calendar. The model updates once both dates are complete. To clear the range, select the blank option in any list."}),e.jsx(R,{locale:"en",label:"Report date range",value:r,onChange:a}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["No complete range selected (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["Model value: From ",e.jsx("bdi",{dir:"ltr",children:r.from})," to ",e.jsx("bdi",{dir:"ltr",children:r.to})]})})]})}const xe=`import {useState} from 'react';\r
import {BaftDateRangePicker, type BaftDateRange} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/calendar.css';\r
\r
export default function DateRangePickerExample() {\r
  const [range, setRange] = useState<BaftDateRange | null>({from: '2025-03-21', to: '2025-03-25'});\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <p>Choose a report start and end date in the Solar Hijri calendar. The model updates once both dates are complete. To clear the range, select the blank option in any list.</p>\r
      <BaftDateRangePicker locale="en" label="Report date range" value={range} onChange={setRange} />\r
      <p role="status">\r
        {range === null ? <>No complete range selected (<code dir="ltr">null</code>).</> : (\r
          <>Model value: From <bdi dir="ltr">{range.from}</bdi> to <bdi dir="ltr">{range.to}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,ye=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftDateRangePicker, UiButtonComponent, UiSelectDirective, type BaftCalendar, type BaftDatePickerPresentation, type BaftDateRange} from '../../angular';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-date-range-picker-example-en',\r
  standalone: true,\r
  imports: [BaftDateRangePicker, ReactiveFormsModule, UiButtonComponent, UiSelectDirective],\r
  styles: \`.range-example-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }\`,\r
  template: \`\r
    <div lang="en" dir="ltr">\r
      <p>Open the start or end calendar. Use the arrow keys to move between days and Enter to select a day. The model updates once both dates are complete.</p>\r
      <div class="ref-docs-calendar-setting">\r
        <label>Display calendar\r
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">\r
            <option value="jalali">Solar Hijri</option>\r
            <option value="gregorian">Gregorian</option>\r
            <option value="islamic-civil">Islamic (civil)</option>\r
          </select>\r
        </label>\r
        <label>Calendar presentation\r
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">\r
            <option value="responsive">Responsive</option>\r
            <option value="dropdown">Dropdown</option>\r
            <option value="modal">Modal</option>\r
            <option value="inline">Inline</option>\r
          </select>\r
        </label>\r
      </div>\r
      <div class="range-example-actions">\r
        <button app-button type="button" variant="secondary" size="lg" (click)="loadInvalidRange()">Load invalid example</button>\r
        <button app-button type="button" variant="secondary" size="lg" (click)="range.reset()">Reset range</button>\r
      </div>\r
      <baft-date-range-picker locale="en" label="Report date range" firstControlId="report-range-start" showCalendar clearable [formControl]="range"\r
        [calendar]="calendar()" [presentation]="presentation()"\r
        [error]="range.hasError('dateRange') ? 'Enter two valid dates. The start date must be on or before the end date.' : undefined" />\r
      <p role="status">\r
        @if (range.hasError('dateRange')) {\r
          An invalid range was loaded.\r
        } @else if (range.value; as value) {\r
          Model value: From <bdi dir="ltr">{{ value.from }}</bdi> to <bdi dir="ltr">{{ value.to }}</bdi>\r
        } @else {\r
          No complete range selected (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class DateRangePickerEnglishExampleComponent {\r
  readonly range = new FormControl<BaftDateRange | null>({from: '2025-03-21', to: '2025-03-25'});\r
  readonly calendar = signal<BaftCalendar>('jalali');\r
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');\r
\r
  setCalendar(value: string) {\r
    if (value === 'jalali' || value === 'gregorian' || value === 'islamic-civil') this.calendar.set(value);\r
  }\r
\r
  setPresentation(value: string) {\r
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);\r
  }\r
\r
  loadInvalidRange() {\r
    this.range.setValue({from: '2025-03-25', to: '2025-03-21'});\r
  }\r
}\r
`;function Ce(){const[r,a]=n.useState({from:"09:00",to:"17:00"});return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(j,{label:"بازهٔ کاری",clearable:!0,min:"08:00",max:"20:00",value:r,onChange:a}),e.jsx("p",{role:"status",children:r?e.jsxs(e.Fragment,{children:[e.jsx("bdi",{dir:"ltr",children:r.from})," – ",e.jsx("bdi",{dir:"ltr",children:r.to})]}):e.jsx("code",{dir:"ltr",children:"null"})})]})}const Te=`import {useState} from 'react';
import {BaftTimeRangePicker, type BaftTimeRange} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export default function TimeRangePickerExample() {
  const [range, setRange] = useState<BaftTimeRange | null>({from: '09:00',to: '17:00'});
  return <div lang="fa" dir="rtl">
    <BaftTimeRangePicker label="بازهٔ کاری" clearable
      min="08:00" max="20:00" value={range} onChange={setRange} />
    <p role="status">{range ? <><bdi dir="ltr">{range.from}</bdi> – <bdi dir="ltr">{range.to}</bdi></> : <code dir="ltr">null</code>}</p>
  </div>;
}
`,De=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTimeRangePicker, type BaftTimeRange} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally.
@Component({
  selector: 'app-time-range-picker-example', standalone: true,
  imports: [BaftTimeRangePicker, ReactiveFormsModule],
  template: \`
    <div lang="fa" dir="rtl">
      <baft-time-range-picker label="بازهٔ کاری" clearable
        min="08:00" max="20:00" [formControl]="range" />
      <p role="status">
        @if (range.value; as value) {
          <bdi dir="ltr">{{ value.from }}</bdi> – <bdi dir="ltr">{{ value.to }}</bdi>
        } @else {
          <code dir="ltr">null</code>
        }
      </p>
    </div>
  \`,
})
export class TimeRangePickerExampleComponent {
  readonly range = new FormControl<BaftTimeRange | null>({from: '09:00',to: '17:00'});
}
`;function Pe(){const[r,a]=n.useState({from:"09:00",to:"17:00"});return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx(j,{locale:"en",label:"Working hours",clearable:!0,min:"08:00",max:"20:00",value:r,onChange:a}),e.jsx("p",{role:"status",children:r?e.jsxs(e.Fragment,{children:[e.jsx("bdi",{dir:"ltr",children:r.from})," – ",e.jsx("bdi",{dir:"ltr",children:r.to})]}):e.jsx("code",{dir:"ltr",children:"null"})})]})}const Re=`import {useState} from 'react';
import {BaftTimeRangePicker, type BaftTimeRange} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export default function TimeRangePickerExample() {
  const [range, setRange] = useState<BaftTimeRange | null>({from: '09:00',to: '17:00'});
  return <div lang="en" dir="ltr">
    <BaftTimeRangePicker locale="en" label="Working hours" clearable
      min="08:00" max="20:00" value={range} onChange={setRange} />
    <p role="status">{range ? <><bdi dir="ltr">{range.from}</bdi> – <bdi dir="ltr">{range.to}</bdi></> : <code dir="ltr">null</code>}</p>
  </div>;
}
`,je=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTimeRangePicker, type BaftTimeRange} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally.
@Component({
  selector: 'app-time-range-picker-example-en', standalone: true,
  imports: [BaftTimeRangePicker, ReactiveFormsModule],
  template: \`
    <div lang="en" dir="ltr">
      <baft-time-range-picker locale="en" label="Working hours" clearable
        min="08:00" max="20:00" [formControl]="range" />
      <p role="status">
        @if (range.value; as value) {
          <bdi dir="ltr">{{ value.from }}</bdi> – <bdi dir="ltr">{{ value.to }}</bdi>
        } @else {
          <code dir="ltr">null</code>
        }
      </p>
    </div>
  \`,
})
export class TimeRangePickerExampleEnglishComponent {
  readonly range = new FormControl<BaftTimeRange | null>({from: '09:00',to: '17:00'});
}
`;function Be(){const[r,a]=n.useState({from:"2025-03-21T09:00",to:"2025-03-21T17:00"});return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(B,{label:"بازهٔ رزرو",showCalendar:!0,clearable:!0,min:"2025-03-20",max:"2025-03-26",value:r,onChange:a}),e.jsx("p",{role:"status",children:r?e.jsxs(e.Fragment,{children:[e.jsx("bdi",{dir:"ltr",children:r.from})," – ",e.jsx("bdi",{dir:"ltr",children:r.to})]}):e.jsx("code",{dir:"ltr",children:"null"})})]})}const Ee=`import {useState} from 'react';
import {BaftDateTimeRangePicker, type BaftDateTimeRange} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export default function DateTimeRangePickerExample() {
  const [range, setRange] = useState<BaftDateTimeRange | null>({from: '2025-03-21T09:00',to: '2025-03-21T17:00'});
  return <div lang="fa" dir="rtl">
    <BaftDateTimeRangePicker label="بازهٔ رزرو" showCalendar clearable
      min="2025-03-20" max="2025-03-26" value={range} onChange={setRange} />
    <p role="status">{range ? <><bdi dir="ltr">{range.from}</bdi> – <bdi dir="ltr">{range.to}</bdi></> : <code dir="ltr">null</code>}</p>
  </div>;
}
`,Fe=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateTimeRangePicker, type BaftDateTimeRange} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally.
@Component({
  selector: 'app-date-time-range-picker-example', standalone: true,
  imports: [BaftDateTimeRangePicker, ReactiveFormsModule],
  template: \`
    <div lang="fa" dir="rtl">
      <baft-date-time-range-picker label="بازهٔ رزرو" calendar="gregorian" clearable
        min="2025-03-20" max="2025-03-26" [formControl]="range" />
      <p role="status">
        @if (range.value; as value) {
          <bdi dir="ltr">{{ value.from }}</bdi> – <bdi dir="ltr">{{ value.to }}</bdi>
        } @else {
          <code dir="ltr">null</code>
        }
      </p>
    </div>
  \`,
})
export class DateTimeRangePickerExampleComponent {
  readonly range = new FormControl<BaftDateTimeRange | null>({from: '2025-03-21T09:00',to: '2025-03-21T17:00'});
}
`;function Se(){const[r,a]=n.useState({from:"2025-03-21T09:00",to:"2025-03-21T17:00"});return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx(B,{locale:"en",label:"Booking window",calendar:"gregorian",showCalendar:!0,clearable:!0,min:"2025-03-20",max:"2025-03-26",value:r,onChange:a}),e.jsx("p",{role:"status",children:r?e.jsxs(e.Fragment,{children:[e.jsx("bdi",{dir:"ltr",children:r.from})," – ",e.jsx("bdi",{dir:"ltr",children:r.to})]}):e.jsx("code",{dir:"ltr",children:"null"})})]})}const we=`import {useState} from 'react';
import {BaftDateTimeRangePicker, type BaftDateTimeRange} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export default function DateTimeRangePickerExample() {
  const [range, setRange] = useState<BaftDateTimeRange | null>({from: '2025-03-21T09:00',to: '2025-03-21T17:00'});
  return <div lang="en" dir="ltr">
    <BaftDateTimeRangePicker locale="en" label="Booking window" calendar="gregorian" showCalendar clearable
      min="2025-03-20" max="2025-03-26" value={range} onChange={setRange} />
    <p role="status">{range ? <><bdi dir="ltr">{range.from}</bdi> – <bdi dir="ltr">{range.to}</bdi></> : <code dir="ltr">null</code>}</p>
  </div>;
}
`,Me=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateTimeRangePicker, type BaftDateTimeRange} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally.
@Component({
  selector: 'app-date-time-range-picker-example-en', standalone: true,
  imports: [BaftDateTimeRangePicker, ReactiveFormsModule],
  template: \`
    <div lang="en" dir="ltr">
      <baft-date-time-range-picker locale="en" label="Booking window" calendar="gregorian" clearable
        min="2025-03-20" max="2025-03-26" [formControl]="range" />
      <p role="status">
        @if (range.value; as value) {
          <bdi dir="ltr">{{ value.from }}</bdi> – <bdi dir="ltr">{{ value.to }}</bdi>
        } @else {
          <code dir="ltr">null</code>
        }
      </p>
    </div>
  \`,
})
export class DateTimeRangePickerExampleEnglishComponent {
  readonly range = new FormControl<BaftDateTimeRange | null>({from: '2025-03-21T09:00',to: '2025-03-21T17:00'});
}
`;function b([r,a,t]){return{preview:e.jsx("div",{className:"ref-docs-editing-example",children:e.jsx(r,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:t}]}}function d(r,a){return{...b(r),english:b(a)}}function Ae(){const{framework:r}=f(),a=h();return r==="Angular"?a?"Label the field by purpose. Open the calendar with Enter or Space, move between days with the arrow keys, and press Escape to return to the date button without changing the value.":"برچسب فیلد را بر اساس کاربرد تاریخ انتخاب کنید. با Enter یا Space تقویم را باز کنید، با کلیدهای جهت بین روزها حرکت کنید و با Escape بدون تغییر مقدار به دکمهٔ تاریخ برگردید.":a?"Label the group by purpose. Use Tab to move between the year, month and day fields; day options appear after selecting a year and month.":"برچسب گروه را بر اساس کاربرد تاریخ انتخاب کنید. با Tab بین سال، ماه و روز حرکت کنید؛ گزینه‌های روز پس از انتخاب سال و ماه در دسترس‌اند."}function k({combined:r=!1}){const{framework:a}=f(),t=h();return a==="Angular"?t?r?"Choose a day and enter the time, then select Apply. Escape discards unapplied changes.":"Enter an hour and minute, then select Apply. Escape discards unapplied changes.":r?"روز و ساعت را انتخاب کنید و تأیید را بزنید. Escape تغییرات تأییدنشده را کنار می‌گذارد.":"ساعت و دقیقه را انتخاب کنید و تأیید را بزنید. Escape تغییرات تأییدنشده را کنار می‌گذارد.":t?"Give the group a label that explains what the field is for. Move between fields with Tab.":"هدف فیلد را در برچسب گروه مشخص کنید و با Tab بین فیلدها حرکت کنید."}function v(){const{framework:r}=f(),a=h();return r==="Angular"?a?"Open the start or end calendar with Enter or Space. Use the arrow keys to move and Enter to choose the day. Escape closes an open overlay without picking a date. Both dates are required.":"با Enter یا Space تقویم آغاز یا پایان را باز کنید. با کلیدهای جهت حرکت کنید و با Enter روز را انتخاب کنید. Escape پنجره را بدون انتخاب روز می‌بندد. برای ثبت بازه هر دو تاریخ لازم است.":a?"Use Tab to move through the start and end fields. Give each set a distinct label and explain that both dates are required.":"برچسب‌های فهرست‌ها مشخص می‌کنند هر گزینه مربوط به آغاز است یا پایان. کنار کنترل توضیح دهید که برای ساختن بازه، هر دو تاریخ لازم‌اند."}const Ye=[{name:"locale",values:"'fa' | 'en'",description:'زبان برچسب‌ها و گزینه‌های داخلی در React، Angular و Vue؛ پیش‌فرض فارسی است. انگلیسی را با locale="en" فعال کنید. زبان، تقویم نمایشی یا قالب مقدار را تغییر نمی‌دهد.',descriptionEn:"Choose the language of internal labels and options. The default is Persian. This does not change the calendar or model format."},{name:"clearable",values:"boolean (default: false)",description:"دکمه‌ای با برچسب محلی برای پاک کردن کل انتخاب نمایش می‌دهد که مقدار null را برمی‌گرداند.",descriptionEn:"Adds a localized button that clears the entire value and returns null."}],Ze={"date-picker":{usage:e.jsxs(e.Fragment,{children:["تاریخ را در تقویم شمسی یا تقویم نمایشی دلخواه انتخاب کنید. نمونه، تاریخ میلادی متناظر را به شکل"," ",e.jsx("code",{dir:"ltr",children:"YYYY-MM-DD"})," نشان می‌دهد؛ این مقدار یک تاریخ است، نه یک زمان."]}),example:d([J,X,ee],[re,ae,te]),api:[{name:"value / onChange",values:"string | null / callback",description:"با کامل شدن انتخاب، تاریخ میلادی را دریافت می‌کنید. پاک کردن انتخاب مقدار null می‌دهد.",descriptionEn:"Completing the date sets a Gregorian YYYY-MM-DD string. Clearing it sets null."},{name:"calendar",values:"'jalali' | 'gregorian' | 'islamic-civil'",description:"تقویم نمایشی؛ پیش‌فرض شمسی است. قالب مقدار و مرزها همیشه میلادی می‌ماند.",descriptionEn:"Selects the display calendar. The default is Solar Hijri. Model values and limits always use Gregorian dates."},{name:"min / max",values:"YYYY-MM-DD",description:"ابتدا و انتهای مجاز را با قالب میلادی مدل تعیین کنید، نه با تاریخی که در تقویم نمایشی نشان داده می‌شود.",descriptionEn:"Set the inclusive limits as Gregorian dates, even if the display calendar is different."}],accessibility:e.jsx(Ae,{})},"time-picker":{usage:e.jsxs(e.Fragment,{children:["برای ساعتی که به تاریخ وابسته نیست، مثل ساعت آغاز کار، از انتخاب ساعت استفاده کنید. نمونه ساعت و دقیقهٔ انتخابی را در قالب ۲۴ساعتهٔ ",e.jsx("code",{dir:"ltr",children:"HH:mm"})," نمایش می‌دهد."]}),example:d([ne,le,ie],[oe,se,ce]),api:[{name:"value / onChange",values:"string | null / callback",description:"ساعت کامل را بدون ثانیه و منطقهٔ زمانی می‌دهد. با پاک کردن یکی از بخش‌ها، مقدار null است.",descriptionEn:"A local time in HH:mm format, with no seconds or time zone. Clear the selection to set null."},{name:"min / max",values:"HH:mm",description:"در صورت نیاز، بازهٔ ساعت مجاز را با همین قالب ۲۴ساعته محدود کنید.",descriptionEn:"Set the earliest and latest times in the same 24-hour format."}],accessibility:e.jsx(k,{})},"date-time-picker":{usage:e.jsxs(e.Fragment,{children:["تاریخ و ساعت را با تقویم شمسی، میلادی یا قمری محاسباتی انتخاب کنید. با عوض کردن تقویم، تاریخِ انتخاب‌شده و ساعت ثابت می‌مانند؛ فقط نمایش عوض می‌شود. مقدار مدل همیشه میلادی و در قالب ",e.jsx("bdi",{dir:"ltr",children:e.jsx("code",{className:"ref-docs-calendar-format",children:"YYYY-MM-DDTHH:mm"})})," است، بدون ثانیه یا منطقهٔ زمانی. برای پاک کردن تاریخ و ساعت با هم، دکمهٔ پاک‌کردن را امتحان کنید."]}),example:d([de,me,pe],[ue,ge,ve]),api:[{name:"calendar",values:"'jalali' | 'gregorian' | 'islamic-civil'",description:"تقویم نمایشی؛ پیش‌فرض شمسی است. تغییر تقویم رویداد تغییر مقدار نمی‌دهد و انتخاب ناقص را کنار می‌گذارد. هر سه حالت بازهٔ سال‌های ۱۲۰۰ تا ۱۵۹۹ شمسی را نمایش می‌دهند. حالت قمری محاسباتی است، نه ام‌القری یا رؤیت هلال.",descriptionEn:"Defaults to Solar Hijri. Switching calendars discards incomplete edits without emitting a new value. The supported span is Solar Hijri years 1200–1599. Islamic civil dates use calculation, not moon sightings."},{name:"value / onChange",values:"string | null / callback",description:"پس از انتخاب کامل، تاریخ میلادی و ساعت ۲۴ساعته را در یک رشته می‌دهد. انتخاب ناقص مقدار تازه‌ای منتشر نمی‌کند و ارسال بومی فرم فقط از مقدار ثبت‌شده استفاده می‌کند.",descriptionEn:"A Gregorian date and local 24-hour time. Incomplete edits do not emit a value. Native form submission uses the last committed selection."},{name:"min / max",values:"YYYY-MM-DD | YYYY-MM-DDTHH:mm",description:"مرز را با تاریخ میلادی یا تاریخ و ساعت محلی مشخص کنید. مرزِ فقط تاریخ، کل آن روز را در بازه نگه می‌دارد.",descriptionEn:"Specify Gregorian dates or local date-times. A date without a time includes that entire day."}],accessibility:e.jsx(k,{combined:!0})},"date-range-picker":{usage:e.jsxs(e.Fragment,{children:["برای فیلتر کردن گزارش‌ها بر اساس تاریخ، آغاز و پایان بازه را جداگانه انتخاب کنید. نمونه هر دو تاریخ را از فیلدهای"," ",e.jsx("code",{dir:"ltr",children:"from"})," و ",e.jsx("code",{dir:"ltr",children:"to"})," می‌خواند."]}),example:d([fe,he,be],[ke,xe,ye]),api:[{name:"value / onChange",values:"BaftDateRange | null / callback",description:"هر دو سر بازه رشتهٔ میلادی YYYY-MM-DD هستند. با انتخاب یک سر، هنوز بازه‌ای منتشر نمی‌شود؛ پاک کردن انتخاب مقدار null می‌دهد.",descriptionEn:"The from and to values are Gregorian YYYY-MM-DD strings. A single endpoint does not emit a range. Clearing the range sets null."},{name:"calendar",values:"'jalali' | 'gregorian' | 'islamic-civil'",description:"تقویم نمایشی هر دو سر بازه؛ پیش‌فرض شمسی است. قالب خروجی میلادی می‌ماند.",descriptionEn:"Both dates use this display calendar, Solar Hijri by default. The model stays Gregorian."},{name:"min / max",values:"YYYY-MM-DD",description:"حدود کل بازه را تعیین می‌کند. تاریخ پایان نمی‌تواند قبل از تاریخ آغاز باشد.",descriptionEn:"Limit both endpoints. The end date cannot be earlier than the start date."}],accessibility:e.jsx(v,{})},"time-range-picker":{usage:e.jsx(e.Fragment,{children:"برای انتخاب ساعت آغاز و پایان در یک روز، هر دو زمان را با قالب ۲۴ساعته وارد کنید. بازه از نیمه‌شب عبور نمی‌کند."}),example:d([Ce,Te,De],[Pe,Re,je]),api:[{name:"value / onChange",values:"BaftTimeRange | null / callback",description:"آغاز و پایان با قالب HH:mm و بدون منطقهٔ زمانی هستند. پایان نباید پیش از آغاز باشد.",descriptionEn:"Start and end use HH:mm without a time zone. The end must be at or after the start."},{name:"min / max",values:"HH:mm",description:"حدود مجاز هر دو زمان را به‌صورت فراگیر تعیین می‌کند.",descriptionEn:"Inclusive limits for both times."}],accessibility:e.jsx(v,{})},"date-time-range-picker":{usage:e.jsxs(e.Fragment,{children:["برای رزرو یا گزارش، تاریخ و ساعت آغاز و پایان را انتخاب کنید. هر سر بازه یک تاریخ و ساعت محلی با قالب"," ",e.jsx("code",{dir:"ltr",children:"YYYY-MM-DDTHH:mm"})," است."]}),example:d([Be,Ee,Fe],[Se,we,Me]),api:[{name:"value / onChange",values:"BaftDateTimeRange | null / callback",description:"هر دو سر بازه میلادی و بدون منطقهٔ زمانی هستند. تا کامل‌شدن هر دو سر، مقدار جدید منتشر نمی‌شود.",descriptionEn:"Both endpoints are Gregorian local date-times without a time zone. A new range is emitted when both are complete."},{name:"calendar",values:"'jalali' | 'gregorian' | 'islamic-civil'",description:"تقویم نمایشی هر دو سر بازه را تعیین می‌کند. خروجی همواره میلادی است.",descriptionEn:"Sets the display calendar for both endpoints. The model stays Gregorian."},{name:"min / max",values:"YYYY-MM-DD | YYYY-MM-DDTHH:mm",description:"حدود فراگیر بازه را با تاریخ یا تاریخ و ساعت محلی میلادی تعیین کنید.",descriptionEn:"Set inclusive Gregorian date or local date-time limits."}],accessibility:e.jsx(v,{})}},Ue={"date-picker":"BaftDatePicker","time-picker":"BaftTimePicker","date-time-picker":"BaftDateTimePicker","date-range-picker":"BaftDateRangePicker","time-range-picker":"BaftTimeRangePicker","date-time-range-picker":"BaftDateTimeRangePicker"},He={name:"presentation",values:"'responsive' | 'dropdown' | 'modal' | 'inline'",description:"حالت پیش‌فرض واکنش‌گراست: تا عرض ۶۰۰ پیکسل CSS به‌صورت مودال و در عرض بیشتر کنار فیلد باز می‌شود. برای رفتار ثابت از dropdown، modal یا inline استفاده کنید.",descriptionEn:"Responsive (default) opens a modal at 600 CSS pixels or less and a dropdown on wider viewports. Set dropdown, modal, or inline to pin the behavior."},ze={name:"showCalendar",values:"boolean (default: false)",description:"برای انتخاب روز آغاز و پایان با دو تقویم فعال کنید. بدون این ورودی، فهرست‌های سال، ماه و روز حفظ می‌شوند. presentation روی تقویم‌ها اعمال می‌شود.",descriptionEn:"Enable separate start and end calendars. Without this input the year, month and day lists are retained. The presentation setting applies to the calendars."},x={name:"showCalendar",values:"boolean (default: false)",description:"در React و Vue تقویم بازشوندهٔ داخل صفحه را جایگزین فهرست‌های تاریخ می‌کند. ساعت با فهرست ساعت و دقیقه انتخاب می‌شود.",descriptionEn:"In React and Vue, show inline calendar disclosures for dates. Time fields remain hour and minute lists."};function Ne(r,a){const t=Ue[r],i=r==="date-range-picker"?"BaftDateRange | null":r==="time-range-picker"?"BaftTimeRange | null":r==="date-time-range-picker"?"BaftDateTimeRange | null":"string | null",o=[...a,...Ye],c=r!=="time-picker"&&r!=="time-range-picker";return{React:{component:t,members:[...o,...c?[x]:[]]},Angular:{component:t,selector:`baft-${r}`,members:[...o.map(s=>s.name==="value / onChange"?{...s,name:"[formControl]",values:`FormControl<${i}>`}:s),...r==="date-range-picker"?[ze]:[],He]},Vue:{component:t,members:[...o.map(s=>s.name==="value / onChange"?{...s,name:"v-model",values:i}:s),...c?[x]:[]]}}}function rr({id:r}){if(r==="date-range-presets")return e.jsx(m,{guide:K});if(r==="time-zone-picker")return e.jsx(m,{guide:Q});if(r==="availability-picker")return e.jsx(m,{guide:w});if(r==="date-calendar")return e.jsx(m,{guide:M});const{api:a,...t}=Ze[r];return e.jsx(m,{guide:{...t,accessibilityEn:t.accessibility,frameworkApi:Ne(r,a)}})}export{rr as default};
