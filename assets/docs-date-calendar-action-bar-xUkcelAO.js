import{r,j as a}from"./index-DVBAIjbM.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{B as b}from"./password-input-DBkICfjV.js";import{b as f,B as g,a as y}from"./availability-picker-DbZ5QtPZ.js";import"./index-wueXaWri.js";import{B as v}from"./action-bar-DNtJKNzW.js";function C(){const[e,t]=r.useState(""),o=r.useId();return a.jsxs("div",{lang:"fa",dir:"rtl",children:[a.jsx(b,{label:"رمز عبور",locale:"fa",autoComplete:"new-password",describedBy:o,value:e,onValueChange:t}),a.jsx(f,{value:e,policy:{minLength:10,requireNumber:!0},descriptionId:o,locale:"fa"})]})}const B=`import {useId, useState} from 'react';
import {BaftPasswordInput, BaftPasswordRequirements} from '../../react';
import '../../styles/tokens.css';
import '../../styles/entry-controls.css';
import '../../styles/password-requirements.css';

export default function PasswordRequirementsExample() {
  const [password, setPassword] = useState('');
  const id = useId();
  return <div lang="fa" dir="rtl">
    <BaftPasswordInput label="رمز عبور" locale="fa" autoComplete="new-password" describedBy={id}
      value={password} onValueChange={setPassword}/>
    <BaftPasswordRequirements value={password} policy={{minLength: 10, requireNumber: true}} descriptionId={id} locale="fa"/>
  </div>;
}
`,w=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftPasswordInputComponent, BaftPasswordRequirementsComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-password-requirements-example', standalone: true,
  imports: [BaftPasswordInputComponent, BaftPasswordRequirementsComponent, ReactiveFormsModule],
  template: \`<div lang="fa" dir="rtl">
    <baft-password-input fieldId="example-password" label="رمز عبور" locale="fa" autoComplete="new-password"
      describedBy="example-password-policy" [formControl]="control" (valueChange)="password = $event" />
    <baft-password-requirements [value]="password" [policy]="policy" descriptionId="example-password-policy" locale="fa" />
  </div>\`})
export default class PasswordRequirementsExampleComponent {
  readonly control = new FormControl('', {nonNullable: true});
  readonly policy = {minLength: 10, requireNumber: true};
  password = '';
}
`;function x(){const[e,t]=r.useState(""),o=r.useId();return a.jsxs("div",{lang:"en",dir:"ltr",children:[a.jsx(b,{label:"Password",locale:"en",autoComplete:"new-password",describedBy:o,value:e,onValueChange:t}),a.jsx(f,{value:e,policy:{minLength:10,requireNumber:!0},descriptionId:o,locale:"en"})]})}const A=`import {useId, useState} from 'react';
import {BaftPasswordInput, BaftPasswordRequirements} from '../../react';
import '../../styles/tokens.css';
import '../../styles/entry-controls.css';
import '../../styles/password-requirements.css';

export default function PasswordRequirementsExample() {
  const [password, setPassword] = useState('');
  const id = useId();
  return <div lang="en" dir="ltr">
    <BaftPasswordInput label="Password" locale="en" autoComplete="new-password" describedBy={id}
      value={password} onValueChange={setPassword}/>
    <BaftPasswordRequirements value={password} policy={{minLength: 10, requireNumber: true}} descriptionId={id} locale="en"/>
  </div>;
}
`,h=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftPasswordInputComponent, BaftPasswordRequirementsComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-password-requirements-example', standalone: true,
  imports: [BaftPasswordInputComponent, BaftPasswordRequirementsComponent, ReactiveFormsModule],
  template: \`<div lang="en" dir="ltr">
    <baft-password-input fieldId="example-password" label="Password" locale="en" autoComplete="new-password"
      describedBy="example-password-policy" [formControl]="control" (valueChange)="password = $event" />
    <baft-password-requirements [value]="password" [policy]="policy" descriptionId="example-password-policy" locale="en" />
  </div>\`})
export default class PasswordRequirementsExampleComponent {
  readonly control = new FormControl('', {nonNullable: true});
  readonly policy = {minLength: 10, requireNumber: true};
  password = '';
}
`,P=[{id:"morning",date:"2026-04-06",time:"09:00"},{id:"noon",date:"2026-04-06",time:"11:30",disabled:!0},{id:"next",date:"2026-04-07",time:"14:00"}];function D(){const[e,t]=r.useState(null);return a.jsx("div",{lang:"fa",dir:"rtl",children:a.jsx(g,{label:"نوبت‌های آزاد",locale:"fa",timeZoneLabel:"تهران",name:"appointment",slots:P,value:e,onValueChange:t})})}const k=`import {useState} from 'react';
import {BaftAvailabilityPicker, type BaftAvailabilitySlot} from '../../react';
import '../../styles/tokens.css';
import '../../styles/availability-picker.css';

const slots: BaftAvailabilitySlot[] = [
  {id: 'morning', date: '2026-04-06', time: '09:00'},
  {id: 'noon', date: '2026-04-06', time: '11:30', disabled: true},
  {id: 'next', date: '2026-04-07', time: '14:00'},
];
export default function AvailabilityPickerExample() {
  const [value, setValue] = useState<string | null>(null);
  return <div lang="fa" dir="rtl">
    <BaftAvailabilityPicker label="نوبت‌های آزاد" locale="fa" timeZoneLabel="تهران" name="appointment"
      slots={slots} value={value} onValueChange={setValue}/>
  </div>;
}
`,S=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftAvailabilityPickerComponent, type BaftAvailabilitySlot} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-availability-picker-example', standalone: true,
  imports: [BaftAvailabilityPickerComponent, ReactiveFormsModule],
  template: \`<div lang="fa" dir="rtl">
    <baft-availability-picker label="نوبت‌های آزاد" locale="fa" timeZoneLabel="تهران" name="appointment"
      [slots]="slots" [formControl]="control" />
  </div>\`})
export default class AvailabilityPickerExampleComponent {
  readonly control = new FormControl<string | null>(null);
  readonly slots: BaftAvailabilitySlot[] = [
    {id: 'morning', date: '2026-04-06', time: '09:00'},
    {id: 'noon', date: '2026-04-06', time: '11:30', disabled: true},
    {id: 'next', date: '2026-04-07', time: '14:00'},
  ];
}
`,R=[{id:"morning",date:"2026-04-06",time:"09:00"},{id:"noon",date:"2026-04-06",time:"11:30",disabled:!0},{id:"next",date:"2026-04-07",time:"14:00"}];function I(){const[e,t]=r.useState(null);return a.jsx("div",{lang:"en",dir:"ltr",children:a.jsx(g,{label:"Available appointments",locale:"en",timeZoneLabel:"Tehran",name:"appointment",slots:R,value:e,onValueChange:t})})}const q=`import {useState} from 'react';
import {BaftAvailabilityPicker, type BaftAvailabilitySlot} from '../../react';
import '../../styles/tokens.css';
import '../../styles/availability-picker.css';

const slots: BaftAvailabilitySlot[] = [
  {id: 'morning', date: '2026-04-06', time: '09:00'},
  {id: 'noon', date: '2026-04-06', time: '11:30', disabled: true},
  {id: 'next', date: '2026-04-07', time: '14:00'},
];
export default function AvailabilityPickerExample() {
  const [value, setValue] = useState<string | null>(null);
  return <div lang="en" dir="ltr">
    <BaftAvailabilityPicker label="Available appointments" locale="en" timeZoneLabel="Tehran" name="appointment"
      slots={slots} value={value} onValueChange={setValue}/>
  </div>;
}
`,j=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftAvailabilityPickerComponent, type BaftAvailabilitySlot} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-availability-picker-example', standalone: true,
  imports: [BaftAvailabilityPickerComponent, ReactiveFormsModule],
  template: \`<div lang="en" dir="ltr">
    <baft-availability-picker label="Available appointments" locale="en" timeZoneLabel="Tehran" name="appointment"
      [slots]="slots" [formControl]="control" />
  </div>\`})
export default class AvailabilityPickerExampleComponent {
  readonly control = new FormControl<string | null>(null);
  readonly slots: BaftAvailabilitySlot[] = [
    {id: 'morning', date: '2026-04-06', time: '09:00'},
    {id: 'noon', date: '2026-04-06', time: '11:30', disabled: true},
    {id: 'next', date: '2026-04-07', time: '14:00'},
  ];
}
`,i=(e,t,o,s)=>({preview:a.jsx("div",{className:`ref-docs-${s}-example`,children:a.jsx(e,{})}),snippets:[{framework:"React",code:t},{framework:"Angular",code:o}]}),n=(e,t,o,s)=>({name:e,values:t,description:o,descriptionEn:s}),c=[n("value","string","رمز جاری را برای بررسی شرط‌ها بدهید. رمز در متن راهنما نمایش داده نمی‌شود.","Pass the current password to evaluate the requirements. The guide never displays the password."),n("policy","BaftPasswordPolicy","حداقل طول از ۱ تا ۱۲۸ است و پیش‌فرض ۱۲ دارد. شرط‌های حرف، رقم و نماد اختیاری هستند.","Set minLength from 1 to 128 (default 12). Letter, number and symbol requirements are optional. Unicode characters are supported."),n("descriptionId","string","شناسهٔ یکتا را به describedBy ورودی رمز بدهید.","Provide a unique ID and pass it to the password input as describedBy."),n("label / locale / dir","string / string / rtl | ltr","عنوان و زبان و جهت نمایش را تعیین کنید.","Set the title, locale and direction.")],m=[n("slots","readonly BaftAvailabilitySlot[]","هر زمان شناسهٔ یکتا، تاریخ میلادی YYYY-MM-DD و ساعت HH:mm دارد. disabled اختیاری است. حداکثر ۵۰۰ زمان مجاز است.","Each slot has a unique id, Gregorian YYYY-MM-DD date and HH:mm time. disabled is optional. Up to 500 slots are supported."),n("label / timeZoneLabel","string / string","عنوان گروه و منطقهٔ زمانی را مشخص کنید. تبدیل منطقهٔ زمانی بر عهدهٔ برنامه است.","Name the group and its time zone. The host handles time-zone conversion."),n("calendar / locale / dir","jalali | gregorian | islamic-civil / string / rtl | ltr","تقویم نمایشی و زبان و جهت را مشخص کنید. تاریخ ورودی همواره میلادی است.","Set the display calendar, locale and direction. Input dates remain Gregorian."),n("name / required / disabled","string / boolean / boolean","نام فرم و وضعیت الزامی یا غیرفعال را تعیین کنید.","Set the native form name, required state and disabled state.")],ee={usage:"شرط‌های رمز را هنگام ورود نشان دهید. سیاست را در سمت سرور نیز بررسی کنید.",accessibility:"وضعیت هر شرط به‌صورت متن و نشانه نمایش داده می‌شود. با describedBy ورودی را به راهنما متصل کنید.",example:{...i(C,B,w,"form"),english:i(x,A,h,"form")},frameworkApi:{React:{component:"BaftPasswordRequirements",members:c},Angular:{component:"BaftPasswordRequirementsComponent",selector:"baft-password-requirements",members:c},Vue:{component:"BaftPasswordRequirements",members:c}}},ae={usage:"زمان‌های آزاد را بر اساس روز گروه‌بندی کنید و شناسهٔ انتخاب‌شده را در فرم نگه دارید.",accessibility:"گروه زمان‌ها عنوان دارد و گزینه‌ها با کلیدهای جهت‌نما انتخاب می‌شوند. زمان‌های غیرفعال و انتخاب ناموجود مشخص می‌شوند.",example:{...i(D,k,S,"editing"),english:i(I,q,j,"editing")},frameworkApi:{React:{component:"BaftAvailabilityPicker",members:[...m,n("value / onValueChange","string | null / callback","شناسهٔ انتخاب‌شده را کنترل کنید.","Control the selected ID.")]},Angular:{component:"BaftAvailabilityPickerComponent",selector:"baft-availability-picker",members:[...m,n("valueChange / formControl","output / FormControl","از فرم Angular یا رویداد تغییر استفاده کنید.","Use Angular forms or the change output.")]},Vue:{component:"BaftAvailabilityPicker",members:[...m,n("modelValue / update:modelValue","string | null / event","شناسه را با v-model کنترل کنید.","Control the ID with v-model.")]}}};function L(){const[e,t]=r.useState("2025-03-21");return a.jsxs("div",{lang:"fa",dir:"rtl",children:[a.jsx(y,{label:"تاریخ تحویل",value:e,onChange:t,min:"2025-03-01",max:"2025-04-30",clearable:!0}),a.jsxs("p",{role:"status",children:["مقدار مدل ",a.jsx("bdi",{dir:"ltr",children:e??"null"})]})]})}const M=`import {useState} from 'react';
import {BaftDateCalendar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export function DateCalendarDemo() {
  const [date, setDate] = useState<string | null>('2025-03-21');
  return <div lang="fa" dir="rtl"><BaftDateCalendar label="تاریخ تحویل" value={date} onChange={setDate}
    min="2025-03-01" max="2025-04-30" clearable/>
    <p role="status">مقدار مدل <bdi dir="ltr">{date ?? 'null'}</bdi></p></div>;
}
`,F=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateCalendarComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-date-calendar-demo', standalone: true, imports: [BaftDateCalendarComponent, ReactiveFormsModule],
  host: {lang: 'fa', dir: 'rtl'}, template: \`
    <baft-date-calendar label="تاریخ تحویل" min="2025-03-01" max="2025-04-30" [formControl]="date" clearable />
    <p role="status">مقدار مدل <bdi dir="ltr">{{date.value ?? 'null'}}</bdi></p>\`})
export class DateCalendarDemoComponent {
  readonly date = new FormControl<string | null>('2025-03-21');
}
`;function E(){const[e,t]=r.useState("2025-03-21");return a.jsxs("div",{lang:"en",dir:"ltr",children:[a.jsx(y,{label:"Delivery date",locale:"en",calendar:"gregorian",value:e,onChange:t,min:"2025-03-01",max:"2025-04-30",clearable:!0}),a.jsxs("p",{role:"status",children:["Model value ",a.jsx("bdi",{dir:"ltr",children:e??"null"})]})]})}const V=`import {useState} from 'react';
import {BaftDateCalendar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export function DateCalendarDemo() {
  const [date, setDate] = useState<string | null>('2025-03-21');
  return <div lang="en" dir="ltr"><BaftDateCalendar label="Delivery date" locale="en" calendar="gregorian" value={date} onChange={setDate}
    min="2025-03-01" max="2025-04-30" clearable/>
    <p role="status">Model value <bdi dir="ltr">{date ?? 'null'}</bdi></p></div>;
}
`,$=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateCalendarComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-date-calendar-demo', standalone: true, imports: [BaftDateCalendarComponent, ReactiveFormsModule],
  host: {lang: 'en', dir: 'ltr'}, template: \`
    <baft-date-calendar label="Delivery date" locale="en" calendar="gregorian" min="2025-03-01" max="2025-04-30" [formControl]="date" clearable />
    <p role="status">Model value <bdi dir="ltr">{{date.value ?? 'null'}}</bdi></p>\`})
export class DateCalendarDemoComponent {
  readonly date = new FormControl<string | null>('2025-03-21');
}
`,Y=[{id:"save",label:"ذخیره",tone:"primary"},{id:"cancel",label:"انصراف"},{id:"sync",label:"همگام‌سازی",busy:!0}];function N(){const[e,t]=r.useState("");return a.jsxs("div",{lang:"fa",dir:"rtl",children:[a.jsx(v,{actions:Y,label:"عملیات سفارش",onAction:t}),a.jsx("p",{role:"status",children:e&&`عملیات انتخاب‌شده: ${e}`})]})}const G=`import {useState} from 'react';
import {BaftActionBar, type BaftActionBarItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/action-bar.css';

const actions: BaftActionBarItem[] = [
  {id: 'save', label: 'ذخیره', tone: 'primary'}, {id: 'cancel', label: 'انصراف'},
  {id: 'sync', label: 'همگام‌سازی', busy: true},
];
export function ActionBarDemo() {
  const [last, setLast] = useState('');
  return <div lang="fa" dir="rtl"><BaftActionBar actions={actions} label="عملیات سفارش" onAction={setLast}/>
    <p role="status">{last && \`عملیات انتخاب‌شده: \${last}\`}</p></div>;
}
`,T=`import {Component, signal} from '@angular/core';
import {BaftActionBarComponent, type BaftActionBarItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-action-bar-demo', standalone: true, imports: [BaftActionBarComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`
    <baft-action-bar [actions]="actions" label="عملیات سفارش" (action)="last.set($event)" />
    <p role="status">@if (last()) {عملیات انتخاب‌شده: {{last()}}}</p>\`})
export class ActionBarDemoComponent {
  readonly actions: BaftActionBarItem[] = [{id: 'save', label: 'ذخیره', tone: 'primary'},
    {id: 'cancel', label: 'انصراف'}, {id: 'sync', label: 'همگام‌سازی', busy: true}];
  readonly last = signal('');
}
`,Z=[{id:"save",label:"Save",tone:"primary"},{id:"cancel",label:"Cancel"},{id:"sync",label:"Sync",busy:!0}];function H(){const[e,t]=r.useState("");return a.jsxs("div",{lang:"en",dir:"ltr",children:[a.jsx(v,{actions:Z,label:"Order actions",locale:"en",onAction:t}),a.jsx("p",{role:"status",children:e&&`Selected action: ${e}`})]})}const U=`import {useState} from 'react';
import {BaftActionBar, type BaftActionBarItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/action-bar.css';

const actions: BaftActionBarItem[] = [
  {id: 'save', label: 'Save', tone: 'primary'}, {id: 'cancel', label: 'Cancel'},
  {id: 'sync', label: 'Sync', busy: true},
];
export function ActionBarDemo() {
  const [last, setLast] = useState('');
  return <div lang="en" dir="ltr"><BaftActionBar actions={actions} label="Order actions" locale="en" onAction={setLast}/>
    <p role="status">{last && \`Selected action: \${last}\`}</p></div>;
}
`,O=`import {Component, signal} from '@angular/core';
import {BaftActionBarComponent, type BaftActionBarItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-action-bar-demo', standalone: true, imports: [BaftActionBarComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`
    <baft-action-bar [actions]="actions" label="Order actions" locale="en" (action)="last.set($event)" />
    <p role="status">@if (last()) {Selected action: {{last()}}}</p>\`})
export class ActionBarDemoComponent {
  readonly actions: BaftActionBarItem[] = [{id: 'save', label: 'Save', tone: 'primary'},
    {id: 'cancel', label: 'Cancel'}, {id: 'sync', label: 'Sync', busy: true}];
  readonly last = signal('');
}
`;function d(e,t,o,s){return{preview:a.jsx("div",{className:`ref-docs-${s}-example`,children:a.jsx(e,{})}),snippets:[{framework:"React",code:t},{framework:"Angular",code:o}]}}const l=(e,t,o,s)=>({name:e,values:t,description:o,descriptionEn:s}),p=[l("calendar / locale","BaftCalendar / BaftCalendarLocale","تقویم نمایشی و زبان را تعیین کنید. پیش‌فرض شمسی و فارسی است.","Choose the display calendar and language. Defaults are Solar Hijri and Persian."),l("min / max","YYYY-MM-DD","حدود فراگیر را با تاریخ میلادی وارد کنید.","Set inclusive Gregorian date limits."),l("label / disabled / clearable","string / boolean","عنوان، وضعیت غیرفعال و دکمهٔ پاک‌کردن را تنظیم کنید.","Set the label, disabled state and optional clear button.")],te={usage:"برای انتخاب روز در صفحه، تقویم همیشه‌نمایان را به کار ببرید. مقدار و حدود همیشه تاریخ میلادی YYYY-MM-DD هستند.",accessibility:"ماه و سال را از فهرست‌ها انتخاب کنید. با کلیدهای جهت بین روزها حرکت کنید و با Enter روز را برگزینید.",example:{...d(L,M,F,"editing"),english:d(E,V,$,"editing")},frameworkApi:{React:{component:"BaftDateCalendar",members:[l("value / onChange","string | null / callback","تاریخ انتخابی را کنترل کنید. defaultValue برای مقدار اولیه است.","Control the selected date. Use defaultValue for an initial value."),...p]},Angular:{component:"BaftDateCalendarComponent",selector:"baft-date-calendar",members:[l("[formControl] / valueChange","string | null","از فرم واکنشی یا ورودی value و رویداد valueChange استفاده کنید.","Use a reactive form or the value input and valueChange output."),...p]},Vue:{component:"BaftDateCalendar",members:[l("v-model","string | null","تاریخ میلادی انتخابی را نگه دارید.","Store the selected Gregorian date."),...p]}}},u=[l("actions","BaftActionBarItem[]","شناسه و عنوان یکتا و در صورت نیاز tone، busy و disabled را بدهید.","Provide unique IDs, labels and optional tone, busy and disabled states."),l("align / label / locale","'start' | 'end' / string","تراز منطقی، عنوان و زبان را تعیین کنید.","Set logical alignment, the group label and language."),l("disabled","boolean","همهٔ عملیات را غیرفعال کنید.","Disable all actions."),l("keepFocusWhenDisabled","boolean","هنگام غیرفعال‌شدن گروه، فوکوس فعلی را حفظ کنید. دکمه‌های غیرفعال از ترتیب Tab خارج می‌شوند.","Preserve current focus when the group is disabled. Disabled buttons leave the Tab order.")],oe={usage:"عملیات مرتبط را به‌صورت دکمه‌های قابل‌مشاهده نمایش دهید. عملیات در عرض کم به خط بعد می‌روند.",accessibility:"هر دکمه با Tab و Enter یا Space کار می‌کند. عملیات در حال انجام از فعال‌سازی دوباره جلوگیری می‌کنند.",example:{...d(N,G,T,"form"),english:d(H,U,O,"form")},frameworkApi:{React:{component:"BaftActionBar",members:[...u,l("onAction","(id: string) => void","شناسهٔ عملیات انتخاب‌شده را دریافت کنید.","Receive the selected action ID.")]},Angular:{component:"BaftActionBarComponent",selector:"baft-action-bar",members:[...u,l("action","output<string>","شناسهٔ عملیات را دریافت کنید.","Receive the action ID.")]},Vue:{component:"BaftActionBar",members:[...u,l("action","emit(id)","شناسهٔ عملیات را دریافت کنید.","Receive the action ID.")]}}};export{oe as a,ae as b,te as d,ee as p};
