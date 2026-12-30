import{r as m,j as e}from"./index-CBL4dCKd.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{l as D,c as R,j as A,b as V,i as I,g as F,a as j,B as L,k as G}from"./copy-button-B1gKxAi9.js";function W(){const[t,a]=m.useState({from:20,to:70});return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(D,{label:"بازهٔ قیمت",value:t,onValueChange:a,step:5}),e.jsxs("p",{role:"status",children:[t.from," – ",t.to]})]})}const N=`import {useState} from 'react';
import {BaftRangeSlider, type BaftRangeSliderValue} from '../../react';
import '../../styles/tokens.css';
import '../../styles/range-slider.css';

export function RangeSliderDemo() {
  const [range, setRange] = useState<BaftRangeSliderValue>({from: 20, to: 70});
  return <div lang="fa" dir="rtl"><BaftRangeSlider label="بازهٔ قیمت" value={range} onValueChange={setRange} step={5}/>
    <p role="status">{range.from} – {range.to}</p></div>;
}
`,$=`import {Component, signal} from '@angular/core';
import {BaftRangeSliderComponent, type BaftRangeSliderValue} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-range-slider-demo', standalone: true, imports: [BaftRangeSliderComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`
    <baft-range-slider label="بازهٔ قیمت" [value]="range()" (valueChange)="range.set($event)" [step]="5" />
    <p role="status">{{range().from}} – {{range().to}}</p>\`})
export class RangeSliderDemoComponent {
  readonly range = signal<BaftRangeSliderValue>({from: 20, to: 70});
}
`;function E(){const[t,a]=m.useState({from:20,to:70});return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx(D,{label:"Price range",locale:"en",value:t,onValueChange:a,step:5}),e.jsxs("p",{role:"status",children:[t.from," – ",t.to]})]})}const M=`import {useState} from 'react';
import {BaftRangeSlider, type BaftRangeSliderValue} from '../../react';
import '../../styles/tokens.css';
import '../../styles/range-slider.css';

export function RangeSliderDemo() {
  const [range, setRange] = useState<BaftRangeSliderValue>({from: 20, to: 70});
  return <div lang="en" dir="ltr"><BaftRangeSlider label="Price range" locale="en" value={range} onValueChange={setRange} step={5}/>
    <p role="status">{range.from} – {range.to}</p></div>;
}
`,z=`import {Component, signal} from '@angular/core';
import {BaftRangeSliderComponent, type BaftRangeSliderValue} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-range-slider-demo', standalone: true, imports: [BaftRangeSliderComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`
    <baft-range-slider label="Price range" locale="en" [value]="range()" (valueChange)="range.set($event)" [step]="5" />
    <p role="status">{{range().from}} – {{range().to}}</p>\`})
export class RangeSliderDemoComponent {
  readonly range = signal<BaftRangeSliderValue>({from: 20, to: 70});
}
`,O=[{label:"موجودی آغاز",value:100,kind:"total"},{label:"دریافت",value:35},{label:"ارسال",value:-20},{label:"موجودی پایان",value:115,kind:"total"}];function q(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(R,{label:"تغییر موجودی",items:O})})}const U=`import {BaftWaterfallChart, type BaftWaterfallItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/waterfall-chart.css';

const items: BaftWaterfallItem[] = [
  {label: 'موجودی آغاز', value: 100, kind: 'total'}, {label: 'دریافت', value: 35},
  {label: 'ارسال', value: -20}, {label: 'موجودی پایان', value: 115, kind: 'total'},
];
export function WaterfallChartDemo() {
  return <div lang="fa" dir="rtl"><BaftWaterfallChart label="تغییر موجودی" items={items}/></div>;
}
`,T=`import {Component} from '@angular/core';
import {BaftWaterfallChartComponent, type BaftWaterfallItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-waterfall-chart-demo', standalone: true, imports: [BaftWaterfallChartComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-waterfall-chart label="تغییر موجودی" [items]="items" />\`})
export class WaterfallChartDemoComponent {
  readonly items: BaftWaterfallItem[] = [
    {label: 'موجودی آغاز', value: 100, kind: 'total'}, {label: 'دریافت', value: 35},
    {label: 'ارسال', value: -20}, {label: 'موجودی پایان', value: 115, kind: 'total'},
  ];
}
`,K=[{label:"Opening stock",value:100,kind:"total"},{label:"Received",value:35},{label:"Shipped",value:-20},{label:"Closing stock",value:115,kind:"total"}];function H(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(R,{label:"Stock changes",locale:"en",items:K})})}const J=`import {BaftWaterfallChart, type BaftWaterfallItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/waterfall-chart.css';

const items: BaftWaterfallItem[] = [
  {label: 'Opening stock', value: 100, kind: 'total'}, {label: 'Received', value: 35},
  {label: 'Shipped', value: -20}, {label: 'Closing stock', value: 115, kind: 'total'},
];
export function WaterfallChartDemo() {
  return <div lang="en" dir="ltr"><BaftWaterfallChart label="Stock changes" locale="en" items={items}/></div>;
}
`,Q=`import {Component} from '@angular/core';
import {BaftWaterfallChartComponent, type BaftWaterfallItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-waterfall-chart-demo', standalone: true, imports: [BaftWaterfallChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-waterfall-chart label="Stock changes" locale="en" [items]="items" />\`})
export class WaterfallChartDemoComponent {
  readonly items: BaftWaterfallItem[] = [
    {label: 'Opening stock', value: 100, kind: 'total'}, {label: 'Received', value: 35},
    {label: 'Shipped', value: -20}, {label: 'Closing stock', value: 115, kind: 'total'},
  ];
}
`,u=(t,a,o,r)=>({preview:e.jsx("div",{className:`ref-docs-${r}-example`,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:o}]}),s=(t,a,o,r)=>({name:t,values:a,description:o,descriptionEn:r}),b=[s("min / max / step","number","حدود و گام مشترک هر دو کنترل را تعیین کنید.","Set the shared bounds and step for both handles."),s("label / fromLabel / toLabel","string","عنوان گروه و نام هر کنترل را تعیین کنید.","Name the group and each handle."),s("disabled / locale / name","boolean / string","وضعیت غیرفعال، زبان و نام فرم را تنظیم کنید.","Set disabled state, language and form name.")],Te={usage:"برای انتخاب حد پایین و بالا از دو کنترل بازه استفاده کنید. هر دو کنترل روی یک گام مشترک حرکت می‌کنند.",accessibility:"هر حد یک کنترل بومی با نام و مقدار مستقل است. کنترل‌ها از یکدیگر عبور نمی‌کنند.",example:{...u(W,N,$,"form"),english:u(E,M,z,"form")},frameworkApi:{React:{component:"BaftRangeSlider",members:[s("value / onValueChange","{from, to} / callback","بازه را کنترل کنید. defaultValue برای مقدار اولیه است.","Control the range, or use defaultValue for an initial value."),...b]},Angular:{component:"BaftRangeSliderComponent",selector:"baft-range-slider",members:[s("[formControl] / valueChange","BaftRangeSliderValue","از فرم واکنشی یا value و valueChange استفاده کنید.","Use a reactive form or value and valueChange."),...b]},Vue:{component:"BaftRangeSlider",members:[s("v-model","{from, to}","حد پایین و بالا را نگه دارید.","Store the lower and upper values."),...b]}}},v=[s("items","BaftWaterfallItem[]","تغییر علامت‌دار یا مقدار مطلق با kind برابر total را وارد کنید.","Provide signed changes or absolute values with kind set to total."),s("label / description / locale / dir","string","عنوان، توضیح، زبان و جهت نمودار را تعیین کنید.","Set the chart title, description, language and direction.")],Ke={usage:"تغییرات تجمعی مانند موجودی آغاز، دریافت و ارسال را نمایش دهید. ردیف total مانده را به مقدار مطلق تنظیم می‌کند.",accessibility:"نام، نوع تغییر، مقدار و مانده برای هر ردیف به‌صورت متن در دسترس هستند. رنگ تنها نشانهٔ تغییر نیست.",example:{...u(q,U,T,"display"),english:u(H,J,Q,"display")},frameworkApi:{React:{component:"BaftWaterfallChart",members:v},Angular:{component:"BaftWaterfallChartComponent",selector:"baft-waterfall-chart",members:v},Vue:{component:"BaftWaterfallChart",members:v}}};function X(){const[t,a]=m.useState("");return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(A,{label:"رمز عبور",hint:"برای نمایش یا پنهان کردن رمز از دکمه استفاده کنید.",locale:"fa",value:t,onValueChange:a,autoComplete:"new-password"})})}const Y=`import {useState} from 'react';
import {BaftPasswordInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/entry-controls.css';

export function PasswordInputDemo() {
  const [value, setValue] = useState('');
  return <div lang="fa" dir="rtl">
    <BaftPasswordInput label="رمز عبور" hint="برای نمایش یا پنهان کردن رمز از دکمه استفاده کنید." locale="fa"
      value={value} onValueChange={setValue} autoComplete="new-password"/>
  </div>;
}
`,Z=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftPasswordInputComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-password-input-demo', standalone: true, imports: [BaftPasswordInputComponent, ReactiveFormsModule],
  host: {lang: 'fa', dir: 'rtl'}, template: \`
    <baft-password-input fieldId="demo-password" label="رمز عبور" hint="برای نمایش یا پنهان کردن رمز از دکمه استفاده کنید." locale="fa"
      autoComplete="new-password" [formControl]="control" />\`})
export class PasswordInputDemoComponent {
  readonly control = new FormControl('', {nonNullable: true});
}
`;function _(){const[t,a]=m.useState("");return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(A,{label:"Password",hint:"Use the button to show or hide your password.",locale:"en",value:t,onValueChange:a,autoComplete:"new-password"})})}const ee=`import {useState} from 'react';
import {BaftPasswordInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/entry-controls.css';

export function PasswordInputDemo() {
  const [value, setValue] = useState('');
  return <div lang="en" dir="ltr">
    <BaftPasswordInput label="Password" hint="Use the button to show or hide your password." locale="en"
      value={value} onValueChange={setValue} autoComplete="new-password"/>
  </div>;
}
`,te=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftPasswordInputComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-password-input-demo', standalone: true, imports: [BaftPasswordInputComponent, ReactiveFormsModule],
  host: {lang: 'en', dir: 'ltr'}, template: \`
    <baft-password-input fieldId="demo-password" label="Password" hint="Use the button to show or hide your password." locale="en"
      autoComplete="new-password" [formControl]="control" />\`})
export class PasswordInputDemoComponent {
  readonly control = new FormControl('', {nonNullable: true});
}
`;function ae(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(V,{label:"تغییرات یادداشت سفارش",locale:"fa",before:`تحویل در نوبت صبح
هنگام رسیدن تماس بگیرید`,after:`تحویل در نوبت عصر
هنگام رسیدن تماس بگیرید`})})}const re=`import {BaftDiffViewer} from '../../react';
import '../../styles/tokens.css';
import '../../styles/diff-viewer.css';

export function DiffViewerDemo() {
  return <div lang="fa" dir="rtl">
    <BaftDiffViewer label="تغییرات یادداشت سفارش" locale="fa"
      before={"تحویل در نوبت صبح\\nهنگام رسیدن تماس بگیرید"} after={"تحویل در نوبت عصر\\nهنگام رسیدن تماس بگیرید"}/>
  </div>;
}
`,oe=`import {Component} from '@angular/core';
import {BaftDiffViewerComponent} from '../../angular';

// Load styles/tokens.css and styles/diff-viewer.css globally.
@Component({selector: 'app-diff-viewer-demo', standalone: true, imports: [BaftDiffViewerComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`
    <baft-diff-viewer label="تغییرات یادداشت سفارش" locale="fa" [before]="before" [after]="after" />\`})
export class DiffViewerDemoComponent {
  readonly before = "تحویل در نوبت صبح\\nهنگام رسیدن تماس بگیرید";
  readonly after = "تحویل در نوبت عصر\\nهنگام رسیدن تماس بگیرید";
}
`;function le(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(V,{label:"Order note changes",locale:"en",before:`Delivery in the morning
Call on arrival`,after:`Delivery in the afternoon
Call on arrival`})})}const ne=`import {BaftDiffViewer} from '../../react';
import '../../styles/tokens.css';
import '../../styles/diff-viewer.css';

export function DiffViewerDemo() {
  return <div lang="en" dir="ltr">
    <BaftDiffViewer label="Order note changes" locale="en"
      before={"Delivery in the morning\\nCall on arrival"} after={"Delivery in the afternoon\\nCall on arrival"}/>
  </div>;
}
`,se=`import {Component} from '@angular/core';
import {BaftDiffViewerComponent} from '../../angular';

// Load styles/tokens.css and styles/diff-viewer.css globally.
@Component({selector: 'app-diff-viewer-demo', standalone: true, imports: [BaftDiffViewerComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`
    <baft-diff-viewer label="Order note changes" locale="en" [before]="before" [after]="after" />\`})
export class DiffViewerDemoComponent {
  readonly before = "Delivery in the morning\\nCall on arrival";
  readonly after = "Delivery in the afternoon\\nCall on arrival";
}
`;function d(t,a,o,r){return{preview:e.jsx("div",{className:`ref-docs-${r}-example`,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:o}]}}const i=(t,a,o,r)=>({name:t,values:a,description:o,descriptionEn:r}),y=[i("label / locale","string / string","عنوان قابل مشاهده و زبان دکمه را مشخص کنید.","Provide a visible label and the button language."),i("autoComplete","current-password | new-password | off","نوع تکمیل خودکار مرورگر را تعیین کنید.","Choose the browser autofill purpose."),i("required / disabled / readOnly / hint / error","boolean / string","وضعیت و پیام‌های مرتبط با ورودی را تنظیم کنید.","Set field states and associated help or error text.")],He={usage:"برای ورود رمز با امکان نمایش موقت آن از این فیلد استفاده کنید. مقدار رمز را در گزارش‌ها یا پیام وضعیت نمایش ندهید.",accessibility:"عنوان ورودی همیشه دیده می‌شود. دکمهٔ نمایش و پنهان کردن نام فیلد را دارد و راهنما و خطا به ورودی متصل‌اند.",example:{...d(X,Y,Z,"form"),english:d(_,ee,te,"form")},frameworkApi:{React:{component:"BaftPasswordInput",members:[...y,i("value / onValueChange","string / callback","مقدار را در فرم کنترل کنید.","Control the value in your form.")]},Angular:{component:"BaftPasswordInputComponent",selector:"baft-password-input",members:[...y,i("fieldId / valueChange","string / output","شناسهٔ یکتا بدهید. از فرم Angular یا رویداد تغییر استفاده کنید.","Provide a unique ID. Use Angular forms or the change output.")]},Vue:{component:"BaftPasswordInput",members:[...y,i("modelValue / update:modelValue","string / event","مقدار را با v-model کنترل کنید.","Control the value with v-model.")]}}},C=[i("before / after","string / string","متن پیشین و جدید را برای مقایسهٔ خط‌به‌خط بدهید.","Provide the original and revised plain text."),i("label / locale / maxLines","string / string / number","عنوان، زبان و سقف خط‌های هر متن را تعیین کنید. پیش‌فرض سقف ۲۰۰۰ خط است.","Set the title, language and line limit per input. The default limit is 2,000 lines.")],Je={usage:"برای بررسی تغییرات متن یا یادداشت، نسخهٔ قبلی و جدید را مقایسه کنید. ورودی‌های بزرگ با پیام محدودیت نمایش داده می‌شوند.",accessibility:"جدول نام دارد و با صفحه‌کلید اسکرول می‌شود. نوع تغییر با متن و نشانه نیز مشخص است.",example:{...d(ae,re,oe,"display"),english:d(le,ne,se,"display")},frameworkApi:{React:{component:"BaftDiffViewer",members:C},Angular:{component:"BaftDiffViewerComponent",selector:"baft-diff-viewer",members:C},Vue:{component:"BaftDiffViewer",members:C}}};function ie(){const[t,a]=m.useState([{id:"1",name:"invoice.pdf",size:245e3,status:"uploading",progress:64},{id:"2",name:"receipt.pdf",size:82e3,status:"error",error:"ارتباط قطع شد."}]);return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(I,{items:t,label:"وضعیت فایل‌ها",removable:!0,retryable:!0,onRemove:o=>a(r=>r.filter(l=>l.id!==o)),onRetry:o=>a(r=>r.map(l=>l.id===o?{...l,status:"uploading",progress:0,error:void 0}:l))})})}const me=`import {useState} from 'react';
import {BaftFileList, type BaftFileListItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/file-list.css';

export function FileListDemo() {
  const [files, setFiles] = useState<BaftFileListItem[]>([
    {id: '1', name: 'invoice.pdf', size: 245000, status: 'uploading', progress: 64},
    {id: '2', name: 'receipt.pdf', size: 82000, status: 'error', error: 'ارتباط قطع شد.'},
  ]);
  return <div lang="fa" dir="rtl"><BaftFileList items={files} label="وضعیت فایل‌ها" removable retryable
    onRemove={id => setFiles(current => current.filter(file => file.id !== id))}
    onRetry={id => setFiles(current => current.map(file => file.id === id ? {...file, status: 'uploading', progress: 0, error: undefined} : file))}/></div>;
}
`,pe=`import {Component, signal} from '@angular/core';
import {BaftFileListComponent, type BaftFileListItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-file-list-demo', standalone: true, imports: [BaftFileListComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`
    <baft-file-list [items]="files()" label="وضعیت فایل‌ها" removable retryable
      (remove)="remove($event)" (retry)="retry($event)" />\`})
export class FileListDemoComponent {
  readonly files = signal<BaftFileListItem[]>([
    {id: '1', name: 'invoice.pdf', size: 245000, status: 'uploading', progress: 64},
    {id: '2', name: 'receipt.pdf', size: 82000, status: 'error', error: 'ارتباط قطع شد.'},
  ]);
  remove(id: string) {this.files.update(files => files.filter(file => file.id !== id));}
  retry(id: string) {this.files.update(files => files.map(file => file.id === id ? {...file, status: 'uploading', progress: 0, error: undefined} : file));}
}
`;function ue(){const[t,a]=m.useState([{id:"1",name:"invoice.pdf",size:245e3,status:"uploading",progress:64},{id:"2",name:"receipt.pdf",size:82e3,status:"error",error:"Connection lost."}]);return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(I,{items:t,label:"File status",locale:"en",removable:!0,retryable:!0,onRemove:o=>a(r=>r.filter(l=>l.id!==o)),onRetry:o=>a(r=>r.map(l=>l.id===o?{...l,status:"uploading",progress:0,error:void 0}:l))})})}const de=`import {useState} from 'react';
import {BaftFileList, type BaftFileListItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/file-list.css';

export function FileListDemo() {
  const [files, setFiles] = useState<BaftFileListItem[]>([
    {id: '1', name: 'invoice.pdf', size: 245000, status: 'uploading', progress: 64},
    {id: '2', name: 'receipt.pdf', size: 82000, status: 'error', error: 'Connection lost.'},
  ]);
  return <div lang="en" dir="ltr"><BaftFileList items={files} label="File status" locale="en" removable retryable
    onRemove={id => setFiles(current => current.filter(file => file.id !== id))}
    onRetry={id => setFiles(current => current.map(file => file.id === id ? {...file, status: 'uploading', progress: 0, error: undefined} : file))}/></div>;
}
`,ce=`import {Component, signal} from '@angular/core';
import {BaftFileListComponent, type BaftFileListItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-file-list-demo', standalone: true, imports: [BaftFileListComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`
    <baft-file-list [items]="files()" label="File status" locale="en" removable retryable
      (remove)="remove($event)" (retry)="retry($event)" />\`})
export class FileListDemoComponent {
  readonly files = signal<BaftFileListItem[]>([
    {id: '1', name: 'invoice.pdf', size: 245000, status: 'uploading', progress: 64},
    {id: '2', name: 'receipt.pdf', size: 82000, status: 'error', error: 'Connection lost.'},
  ]);
  remove(id: string) {this.files.update(files => files.filter(file => file.id !== id));}
  retry(id: string) {this.files.update(files => files.map(file => file.id === id ? {...file, status: 'uploading', progress: 0, error: undefined} : file));}
}
`,fe=[{id:"1",name:"سارا رضایی"},{id:"2",name:"امیر کریمی"},{id:"3",name:"مینا احمدی"},{id:"4",name:"علی نوری"}];function ge(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(F,{members:fe,maxVisible:3,label:"اعضای تیم"})})}const be=`import {BaftAvatarGroup, type BaftAvatarGroupMember} from '../../react';
import '../../styles/tokens.css';
import '../../styles/avatar-group.css';

const members: BaftAvatarGroupMember[] = [
  {id: '1', name: 'سارا رضایی'}, {id: '2', name: 'امیر کریمی'}, {id: '3', name: 'مینا احمدی'}, {id: '4', name: 'علی نوری'},
];
export function AvatarGroupDemo() {
  return <div lang="fa" dir="rtl"><BaftAvatarGroup members={members} maxVisible={3} label="اعضای تیم"/></div>;
}
`,ve=`import {Component} from '@angular/core';
import {BaftAvatarGroupComponent, type BaftAvatarGroupMember} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-avatar-group-demo', standalone: true, imports: [BaftAvatarGroupComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-avatar-group [members]="members" [maxVisible]="3" label="اعضای تیم" />\`})
export class AvatarGroupDemoComponent {
  readonly members: BaftAvatarGroupMember[] = [
    {id: '1', name: 'سارا رضایی'}, {id: '2', name: 'امیر کریمی'}, {id: '3', name: 'مینا احمدی'}, {id: '4', name: 'علی نوری'},
  ];
}
`,ye=[{id:"1",name:"Sara Rezaei"},{id:"2",name:"Amir Karimi"},{id:"3",name:"Mina Ahmadi"},{id:"4",name:"Ali Nouri"}];function Ce(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(F,{members:ye,maxVisible:3,label:"Team members",locale:"en"})})}const he=`import {BaftAvatarGroup, type BaftAvatarGroupMember} from '../../react';
import '../../styles/tokens.css';
import '../../styles/avatar-group.css';

const members: BaftAvatarGroupMember[] = [
  {id: '1', name: 'Sara Rezaei'}, {id: '2', name: 'Amir Karimi'}, {id: '3', name: 'Mina Ahmadi'}, {id: '4', name: 'Ali Nouri'},
];
export function AvatarGroupDemo() {
  return <div lang="en" dir="ltr"><BaftAvatarGroup members={members} maxVisible={3} label="Team members" locale="en"/></div>;
}
`,Be=`import {Component} from '@angular/core';
import {BaftAvatarGroupComponent, type BaftAvatarGroupMember} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-avatar-group-demo', standalone: true, imports: [BaftAvatarGroupComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-avatar-group [members]="members" [maxVisible]="3" label="Team members" locale="en" />\`})
export class AvatarGroupDemoComponent {
  readonly members: BaftAvatarGroupMember[] = [
    {id: '1', name: 'Sara Rezaei'}, {id: '2', name: 'Amir Karimi'}, {id: '3', name: 'Mina Ahmadi'}, {id: '4', name: 'Ali Nouri'},
  ];
}
`;function c(t,a,o,r){return{preview:e.jsx("div",{className:`ref-docs-${r}-example`,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:o}]}}const n=(t,a,o,r)=>({name:t,values:a,description:o,descriptionEn:r}),h=[n("items","BaftFileListItem[]","شناسه، نام، وضعیت و در صورت نیاز اندازه و درصد پیشرفت را بدهید.","Provide unique IDs, names, statuses and optional sizes and progress."),n("removable / retryable / disabled","boolean","نمایش و فعال بودن عملیات را کنترل کنید.","Control which actions are available and whether they are disabled."),n("label / locale","string","عنوان و زبان پیام‌های داخلی را تعیین کنید.","Set the title and language of built-in messages.")],Qe={usage:"وضعیت فایل‌های انتخاب‌شده یا بارگذاری‌شده را نمایش دهید. ارسال فایل و مدیریت عملیات بر عهدهٔ برنامه است.",accessibility:"هر فایل وضعیت متنی دارد. پیشرفت با کنترل بومی و دکمه‌ها با نام فایل مشخص می‌شوند.",example:{...c(ie,me,pe,"form"),english:c(ue,de,ce,"form")},frameworkApi:{React:{component:"BaftFileList",members:[...h,n("onRemove / onRetry","(id: string) => void","درخواست عملیات را در برنامه مدیریت کنید.","Handle action requests in the host.")]},Angular:{component:"BaftFileListComponent",selector:"baft-file-list",members:[...h,n("remove / retry","output<string>","شناسهٔ فایل در رویداد ارسال می‌شود.","Events contain the file ID.")]},Vue:{component:"BaftFileList",members:[...h,n("remove / retry","emit(id)","شناسهٔ فایل در رویداد ارسال می‌شود.","Events contain the file ID.")]}}},B=[n("members","BaftAvatarGroupMember[]","برای هر عضو شناسهٔ یکتا، نام و نشانی اختیاری تصویر را بدهید.","Provide a unique ID, name and optional image URL for each member."),n("maxVisible","number","تعداد آواتارهای نمایان را تعیین کنید. پیش‌فرض ۴ و سقف ۱۲ است.","Set the visible count. The default is 4 and the maximum is 12."),n("label / locale","string","عنوان گروه و زبان کنترل را تعیین کنید.","Set the group name and control language.")],Xe={usage:"برای نمایش گروهی از افراد از آواتارهای هم‌پوشان استفاده کنید. اعضای بیشتر در فهرست بازشونده در دسترس‌اند.",accessibility:"نام هر آواتار در دسترس است و فهرست اعضای بیشتر با صفحه‌کلید باز می‌شود.",example:{...c(ge,be,ve,"display"),english:c(Ce,he,Be,"display")},frameworkApi:{React:{component:"BaftAvatarGroup",members:B},Angular:{component:"BaftAvatarGroupComponent",selector:"baft-avatar-group",members:B},Vue:{component:"BaftAvatarGroup",members:B}}};function xe(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"sparkline",children:e.jsx(j,{label:"بازدید روزانه",locale:"fa",values:[12,16,null,14,21,19,26]})})}const we=`import {BaftSparkline} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function SparklineDemo() {
  return <div lang="fa" dir="rtl" data-example="sparkline">
    <BaftSparkline label="بازدید روزانه" locale="fa" values={[12, 16, null, 14, 21, 19, 26]}/>
  </div>;
}
`,Se=`import {Component} from '@angular/core';
import {BaftSparklineComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-sparkline-demo', standalone: true, imports: [BaftSparklineComponent], template: \`
  <div lang="fa" dir="rtl" data-example="sparkline">
    <baft-sparkline label="بازدید روزانه" locale="fa" [values]="values"/>
  </div>\`})
export class SparklineDemo {
  readonly values = [12, 16, null, 14, 21, 19, 26];
}
`;function ke(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"sparkline",children:e.jsx(j,{label:"Daily visits",locale:"en",values:[12,16,null,14,21,19,26]})})}const De=`import {BaftSparkline} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function SparklineDemo() {
  return <div lang="en" dir="ltr" data-example="sparkline">
    <BaftSparkline label="Daily visits" locale="en" values={[12, 16, null, 14, 21, 19, 26]}/>
  </div>;
}
`,Re=`import {Component} from '@angular/core';
import {BaftSparklineComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-sparkline-demo', standalone: true, imports: [BaftSparklineComponent], template: \`
  <div lang="en" dir="ltr" data-example="sparkline">
    <baft-sparkline label="Daily visits" locale="en" [values]="values"/>
  </div>\`})
export class SparklineDemo {
  readonly values = [12, 16, null, 14, 21, 19, 26];
}
`;function Ae(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"copy-button",children:e.jsx(L,{label:"کپی شناسه",locale:"fa",text:"ORD-1042"})})}const Ve=`import {BaftCopyButton} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function CopyButtonDemo() {
  return <div lang="fa" dir="rtl" data-example="copy-button">
    <BaftCopyButton label="کپی شناسه" locale="fa" text="ORD-1042"/>
  </div>;
}
`,Ie=`import {Component} from '@angular/core';
import {BaftCopyButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-copy-button-demo', standalone: true, imports: [BaftCopyButtonComponent], template: \`
  <div lang="fa" dir="rtl" data-example="copy-button">
    <baft-copy-button label="کپی شناسه" locale="fa" text="ORD-1042"/>
  </div>\`})
export class CopyButtonDemo {}
`;function Fe(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"copy-button",children:e.jsx(L,{label:"Copy ID",locale:"en",text:"ORD-1042"})})}const je=`import {BaftCopyButton} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function CopyButtonDemo() {
  return <div lang="en" dir="ltr" data-example="copy-button">
    <BaftCopyButton label="Copy ID" locale="en" text="ORD-1042"/>
  </div>;
}
`,Le=`import {Component} from '@angular/core';
import {BaftCopyButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-copy-button-demo', standalone: true, imports: [BaftCopyButtonComponent], template: \`
  <div lang="en" dir="ltr" data-example="copy-button">
    <baft-copy-button label="Copy ID" locale="en" text="ORD-1042"/>
  </div>\`})
export class CopyButtonDemo {}
`;function Ge(){const[t,a]=m.useState(3);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"number-stepper",children:e.jsx(G,{label:"تعداد کالا",locale:"fa",value:t,min:0,max:10,onValueChange:a})})}const Pe=`import {useState} from 'react';
import {BaftNumberStepper} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function NumberStepperDemo() {
  const [value, setValue] = useState(3);
  return <div lang="fa" dir="rtl" data-example="number-stepper">
    <BaftNumberStepper label="تعداد کالا" locale="fa" value={value} min={0} max={10} onValueChange={setValue}/>
  </div>;
}
`,We=`import {Component, signal} from '@angular/core';
import {BaftNumberStepperComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-number-stepper-demo', standalone: true, imports: [BaftNumberStepperComponent], template: \`
  <div lang="fa" dir="rtl" data-example="number-stepper">
    <baft-number-stepper label="تعداد کالا" locale="fa" [value]="value()" (valueChange)="value.set($event)" [min]="0" [max]="10"/>
  </div>\`})
export class NumberStepperDemo {
  readonly value = signal(3);
}
`;function Ne(){const[t,a]=m.useState(3);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"number-stepper",children:e.jsx(G,{label:"Item quantity",locale:"en",value:t,min:0,max:10,onValueChange:a})})}const $e=`import {useState} from 'react';
import {BaftNumberStepper} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function NumberStepperDemo() {
  const [value, setValue] = useState(3);
  return <div lang="en" dir="ltr" data-example="number-stepper">
    <BaftNumberStepper label="Item quantity" locale="en" value={value} min={0} max={10} onValueChange={setValue}/>
  </div>;
}
`,Ee=`import {Component, signal} from '@angular/core';
import {BaftNumberStepperComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-number-stepper-demo', standalone: true, imports: [BaftNumberStepperComponent], template: \`
  <div lang="en" dir="ltr" data-example="number-stepper">
    <baft-number-stepper label="Item quantity" locale="en" [value]="value()" (valueChange)="value.set($event)" [min]="0" [max]="10"/>
  </div>\`})
export class NumberStepperDemo {
  readonly value = signal(3);
}
`;function k(t,a,o,r){return{preview:e.jsx("div",{className:r,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:o}]}}function x(t,a,o,r,l,f){const g=t.split("-").map(S=>S[0].toUpperCase()+S.slice(1)).join(""),P="baft-"+t,w=t==="number-stepper"?"ref-docs-form-example":"ref-docs-display-example";return{usage:a,accessibility:o,example:{...k(...l.slice(0,3),w),english:k(...l.slice(3),w)},frameworkApi:{React:{component:"Baft"+g,members:[...r,...f?.React??[]]},Angular:{component:"Baft"+g+"Component",selector:P,members:[...r,...f?.Angular??[]]},Vue:{component:"Baft"+g,members:[...r,...f?.Vue??[]]}}}}const p=(t,a,o,r)=>({name:t,values:a,description:o,descriptionEn:r}),Me=p("value / valueChange","number / output<number>","مقدار را در برنامه نگه دارید و تغییر را دریافت کنید.","Keep the value in your app and handle changes."),Ye={sparkline:x("sparkline","برای نمایش روند کوتاه یک سری عددی در کنار آمار از نمودار کوچک استفاده کنید. مقدارهای خالی خط را قطع می‌کنند.","خلاصهٔ کمینه، بیشینه و جهت روند برای فناوری کمکی خوانده می‌شود.",[p("label / values / locale","string / readonly (number | null | undefined)[] / string","عنوان، داده‌ها به ترتیب زمانی و زبان نمایش عدد را بدهید. مقدارهای نامعتبر به صورت فاصله نمایش داده می‌شوند.","Provide a label, chronological values and a number-format locale. Invalid values appear as gaps.")],[xe,we,Se,ke,De,Re]),"copy-button":x("copy-button","برای کپی یک متن کوتاه به کلیپ‌بورد از دکمهٔ کپی استفاده کنید. مرورگر باید اجازهٔ دسترسی به کلیپ‌بورد بدهد.","دکمه با صفحه‌کلید فعال می‌شود و نتیجهٔ کپی اعلام می‌شود.",[p("text / label / locale / disabled","string / string / string / boolean","متن، برچسب اختیاری، زبان و وضعیت غیرفعال را تعیین کنید.","Set the text, optional button label, locale and disabled state.")],[Ae,Ve,Ie,Fe,je,Le])},Ze={"number-stepper":x("number-stepper","برای تغییر مقدار عددی با گام‌های مشخص از تنظیم‌گر عدد استفاده کنید. مقدار را در برنامه کنترل کنید.","دکمه‌ها نام قابل خواندن دارند و در مرزها غیرفعال می‌شوند. مقدار جدید اعلام می‌شود.",[p("label / min / max / step","string / number / number / number","عنوان، حدود و اندازهٔ گام را تعیین کنید. حد پایین پیش‌فرض صفر و گام پیش‌فرض یک است.","Set the label, bounds and increment. The default minimum is zero and the default step is one."),p("name / locale / disabled","string / string / boolean","نام فیلد فرم، زبان نمایش و وضعیت غیرفعال را تعیین کنید.","Set the optional form field name, number locale and disabled state.")],[Ge,Pe,We,Ne,$e,Ee],{React:[p("value / onValueChange","number / (number) => void","مقدار را کنترل و تغییر را دریافت کنید.","Control the value and handle changes.")],Angular:[Me],Vue:[p("modelValue / update:modelValue","number / event","مقدار را با v-model کنترل کنید.","Control the value with v-model.")]})};export{Ye as a,Xe as b,Ze as c,Je as d,Qe as f,He as p,Te as r,Ke as w};
