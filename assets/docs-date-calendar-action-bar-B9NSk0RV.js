import{r as l,j as a}from"./index-BYrlZbPZ.js";import"./report-locales-CEI7TTaw.js";import{B as d,a as m}from"./action-bar-BU5VmIqB.js";import"./toolbar-DfyMbQAm.js";function u(){const[e,n]=l.useState("2025-03-21");return a.jsxs("div",{lang:"fa",dir:"rtl",children:[a.jsx(d,{label:"تاریخ تحویل",value:e,onChange:n,min:"2025-03-01",max:"2025-04-30",clearable:!0}),a.jsxs("p",{role:"status",children:["مقدار مدل ",a.jsx("bdi",{dir:"ltr",children:e??"null"})]})]})}const p=`import {useState} from 'react';
import {BaftDateCalendar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export function DateCalendarDemo() {
  const [date, setDate] = useState<string | null>('2025-03-21');
  return <div lang="fa" dir="rtl"><BaftDateCalendar label="تاریخ تحویل" value={date} onChange={setDate}
    min="2025-03-01" max="2025-04-30" clearable/>
    <p role="status">مقدار مدل <bdi dir="ltr">{date ?? 'null'}</bdi></p></div>;
}
`,b=`import {Component} from '@angular/core';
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
`;function f(){const[e,n]=l.useState("2025-03-21");return a.jsxs("div",{lang:"en",dir:"ltr",children:[a.jsx(d,{label:"Delivery date",locale:"en",calendar:"gregorian",value:e,onChange:n,min:"2025-03-01",max:"2025-04-30",clearable:!0}),a.jsxs("p",{role:"status",children:["Model value ",a.jsx("bdi",{dir:"ltr",children:e??"null"})]})]})}const g=`import {useState} from 'react';
import {BaftDateCalendar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export function DateCalendarDemo() {
  const [date, setDate] = useState<string | null>('2025-03-21');
  return <div lang="en" dir="ltr"><BaftDateCalendar label="Delivery date" locale="en" calendar="gregorian" value={date} onChange={setDate}
    min="2025-03-01" max="2025-04-30" clearable/>
    <p role="status">Model value <bdi dir="ltr">{date ?? 'null'}</bdi></p></div>;
}
`,C=`import {Component} from '@angular/core';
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
`,B=[{id:"save",label:"ذخیره",tone:"primary"},{id:"cancel",label:"انصراف"},{id:"sync",label:"همگام‌سازی",busy:!0}];function y(){const[e,n]=l.useState("");return a.jsxs("div",{lang:"fa",dir:"rtl",children:[a.jsx(m,{actions:B,label:"عملیات سفارش",onAction:n}),a.jsx("p",{role:"status",children:e&&`عملیات انتخاب‌شده: ${e}`})]})}const v=`import {useState} from 'react';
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
`,D=`import {Component, signal} from '@angular/core';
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
`,A=[{id:"save",label:"Save",tone:"primary"},{id:"cancel",label:"Cancel"},{id:"sync",label:"Sync",busy:!0}];function x(){const[e,n]=l.useState("");return a.jsxs("div",{lang:"en",dir:"ltr",children:[a.jsx(m,{actions:A,label:"Order actions",locale:"en",onAction:n}),a.jsx("p",{role:"status",children:e&&`Selected action: ${e}`})]})}const h=`import {useState} from 'react';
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
`,S=`import {Component, signal} from '@angular/core';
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
`;function o(e,n,r,s){return{preview:a.jsx("div",{className:`ref-docs-${s}-example`,children:a.jsx(e,{})}),snippets:[{framework:"React",code:n},{framework:"Angular",code:r}]}}const t=(e,n,r,s)=>({name:e,values:n,description:r,descriptionEn:s}),i=[t("calendar / locale","BaftCalendar / BaftCalendarLocale","تقویم نمایشی و زبان را تعیین کنید. پیش‌فرض شمسی و فارسی است.","Choose the display calendar and language. Defaults are Solar Hijri and Persian."),t("min / max","YYYY-MM-DD","حدود فراگیر را با تاریخ میلادی وارد کنید.","Set inclusive Gregorian date limits."),t("label / disabled / clearable","string / boolean","عنوان، وضعیت غیرفعال و دکمهٔ پاک‌کردن را تنظیم کنید.","Set the label, disabled state and optional clear button.")],M={usage:"برای انتخاب روز در صفحه، تقویم همیشه‌نمایان را به کار ببرید. مقدار و حدود همیشه تاریخ میلادی YYYY-MM-DD هستند.",accessibility:"ماه و سال را از فهرست‌ها انتخاب کنید. با کلیدهای جهت بین روزها حرکت کنید و با Enter روز را برگزینید.",example:{...o(u,p,b,"editing"),english:o(f,g,C,"editing")},frameworkApi:{React:{component:"BaftDateCalendar",members:[t("value / onChange","string | null / callback","تاریخ انتخابی را کنترل کنید. defaultValue برای مقدار اولیه است.","Control the selected date. Use defaultValue for an initial value."),...i]},Angular:{component:"BaftDateCalendarComponent",selector:"baft-date-calendar",members:[t("[formControl] / valueChange","string | null","از فرم واکنشی یا ورودی value و رویداد valueChange استفاده کنید.","Use a reactive form or the value input and valueChange output."),...i]},Vue:{component:"BaftDateCalendar",members:[t("v-model","string | null","تاریخ میلادی انتخابی را نگه دارید.","Store the selected Gregorian date."),...i]}}},c=[t("actions","BaftActionBarItem[]","شناسه و عنوان یکتا و در صورت نیاز tone، busy و disabled را بدهید.","Provide unique IDs, labels and optional tone, busy and disabled states."),t("align / label / locale","'start' | 'end' / string","تراز منطقی، عنوان و زبان را تعیین کنید.","Set logical alignment, the group label and language."),t("disabled","boolean","همهٔ عملیات را غیرفعال کنید.","Disable all actions.")],L={usage:"عملیات مرتبط را به‌صورت دکمه‌های قابل‌مشاهده نمایش دهید. عملیات در عرض کم به خط بعد می‌روند.",accessibility:"هر دکمه با Tab و Enter یا Space کار می‌کند. عملیات در حال انجام از فعال‌سازی دوباره جلوگیری می‌کنند.",example:{...o(y,v,D,"form"),english:o(x,h,S,"form")},frameworkApi:{React:{component:"BaftActionBar",members:[...c,t("onAction","(id: string) => void","شناسهٔ عملیات انتخاب‌شده را دریافت کنید.","Receive the selected action ID.")]},Angular:{component:"BaftActionBarComponent",selector:"baft-action-bar",members:[...c,t("action","output<string>","شناسهٔ عملیات را دریافت کنید.","Receive the action ID.")]},Vue:{component:"BaftActionBar",members:[...c,t("action","emit(id)","شناسهٔ عملیات را دریافت کنید.","Receive the action ID.")]}}};export{L as a,M as d};
