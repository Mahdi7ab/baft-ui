import{r as m,j as e}from"./index-BYrlZbPZ.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{i as B,b as w,h as D,f as k,a as A,B as S,j as V}from"./copy-button-CGGwOx2v.js";function R(){const[t,a]=m.useState("");return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(B,{label:"رمز عبور",hint:"برای نمایش یا پنهان کردن رمز از دکمه استفاده کنید.",locale:"fa",value:t,onValueChange:a,autoComplete:"new-password"})})}const L=`import {useState} from 'react';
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
`,I=`import {Component} from '@angular/core';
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
`;function j(){const[t,a]=m.useState("");return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(B,{label:"Password",hint:"Use the button to show or hide your password.",locale:"en",value:t,onValueChange:a,autoComplete:"new-password"})})}const G=`import {useState} from 'react';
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
`,P=`import {Component} from '@angular/core';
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
`;function N(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(w,{label:"تغییرات یادداشت سفارش",locale:"fa",before:`تحویل در نوبت صبح
هنگام رسیدن تماس بگیرید`,after:`تحویل در نوبت عصر
هنگام رسیدن تماس بگیرید`})})}const M=`import {BaftDiffViewer} from '../../react';
import '../../styles/tokens.css';
import '../../styles/diff-viewer.css';

export function DiffViewerDemo() {
  return <div lang="fa" dir="rtl">
    <BaftDiffViewer label="تغییرات یادداشت سفارش" locale="fa"
      before={"تحویل در نوبت صبح\\nهنگام رسیدن تماس بگیرید"} after={"تحویل در نوبت عصر\\nهنگام رسیدن تماس بگیرید"}/>
  </div>;
}
`,$=`import {Component} from '@angular/core';
import {BaftDiffViewerComponent} from '../../angular';

// Load styles/tokens.css and styles/diff-viewer.css globally.
@Component({selector: 'app-diff-viewer-demo', standalone: true, imports: [BaftDiffViewerComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`
    <baft-diff-viewer label="تغییرات یادداشت سفارش" locale="fa" [before]="before" [after]="after" />\`})
export class DiffViewerDemoComponent {
  readonly before = "تحویل در نوبت صبح\\nهنگام رسیدن تماس بگیرید";
  readonly after = "تحویل در نوبت عصر\\nهنگام رسیدن تماس بگیرید";
}
`;function E(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(w,{label:"Order note changes",locale:"en",before:`Delivery in the morning
Call on arrival`,after:`Delivery in the afternoon
Call on arrival`})})}const z=`import {BaftDiffViewer} from '../../react';
import '../../styles/tokens.css';
import '../../styles/diff-viewer.css';

export function DiffViewerDemo() {
  return <div lang="en" dir="ltr">
    <BaftDiffViewer label="Order note changes" locale="en"
      before={"Delivery in the morning\\nCall on arrival"} after={"Delivery in the afternoon\\nCall on arrival"}/>
  </div>;
}
`,O=`import {Component} from '@angular/core';
import {BaftDiffViewerComponent} from '../../angular';

// Load styles/tokens.css and styles/diff-viewer.css globally.
@Component({selector: 'app-diff-viewer-demo', standalone: true, imports: [BaftDiffViewerComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`
    <baft-diff-viewer label="Order note changes" locale="en" [before]="before" [after]="after" />\`})
export class DiffViewerDemoComponent {
  readonly before = "Delivery in the morning\\nCall on arrival";
  readonly after = "Delivery in the afternoon\\nCall on arrival";
}
`;function p(t,a,r,o){return{preview:e.jsx("div",{className:`ref-docs-${o}-example`,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}}const l=(t,a,r,o)=>({name:t,values:a,description:r,descriptionEn:o}),f=[l("label / locale","string / string","عنوان قابل مشاهده و زبان دکمه را مشخص کنید.","Provide a visible label and the button language."),l("autoComplete","current-password | new-password | off","نوع تکمیل خودکار مرورگر را تعیین کنید.","Choose the browser autofill purpose."),l("required / disabled / readOnly / hint / error","boolean / string","وضعیت و پیام‌های مرتبط با ورودی را تنظیم کنید.","Set field states and associated help or error text.")],ke={usage:"برای ورود رمز با امکان نمایش موقت آن از این فیلد استفاده کنید. مقدار رمز را در گزارش‌ها یا پیام وضعیت نمایش ندهید.",accessibility:"عنوان ورودی همیشه دیده می‌شود. دکمهٔ نمایش و پنهان کردن نام فیلد را دارد و راهنما و خطا به ورودی متصل‌اند.",example:{...p(R,L,I,"form"),english:p(j,G,P,"form")},frameworkApi:{React:{component:"BaftPasswordInput",members:[...f,l("value / onValueChange","string / callback","مقدار را در فرم کنترل کنید.","Control the value in your form.")]},Angular:{component:"BaftPasswordInputComponent",selector:"baft-password-input",members:[...f,l("fieldId / valueChange","string / output","شناسهٔ یکتا بدهید. از فرم Angular یا رویداد تغییر استفاده کنید.","Provide a unique ID. Use Angular forms or the change output.")]},Vue:{component:"BaftPasswordInput",members:[...f,l("modelValue / update:modelValue","string / event","مقدار را با v-model کنترل کنید.","Control the value with v-model.")]}}},b=[l("before / after","string / string","متن پیشین و جدید را برای مقایسهٔ خط‌به‌خط بدهید.","Provide the original and revised plain text."),l("label / locale / maxLines","string / string / number","عنوان، زبان و سقف خط‌های هر متن را تعیین کنید. پیش‌فرض سقف ۲۰۰۰ خط است.","Set the title, language and line limit per input. The default limit is 2,000 lines.")],Ae={usage:"برای بررسی تغییرات متن یا یادداشت، نسخهٔ قبلی و جدید را مقایسه کنید. ورودی‌های بزرگ با پیام محدودیت نمایش داده می‌شوند.",accessibility:"جدول نام دارد و با صفحه‌کلید اسکرول می‌شود. نوع تغییر با متن و نشانه نیز مشخص است.",example:{...p(N,M,$,"display"),english:p(E,z,O,"display")},frameworkApi:{React:{component:"BaftDiffViewer",members:b},Angular:{component:"BaftDiffViewerComponent",selector:"baft-diff-viewer",members:b},Vue:{component:"BaftDiffViewer",members:b}}};function q(){const[t,a]=m.useState([{id:"1",name:"invoice.pdf",size:245e3,status:"uploading",progress:64},{id:"2",name:"receipt.pdf",size:82e3,status:"error",error:"ارتباط قطع شد."}]);return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(D,{items:t,label:"وضعیت فایل‌ها",removable:!0,retryable:!0,onRemove:r=>a(o=>o.filter(n=>n.id!==r)),onRetry:r=>a(o=>o.map(n=>n.id===r?{...n,status:"uploading",progress:0,error:void 0}:n))})})}const T=`import {useState} from 'react';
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
`,U=`import {Component, signal} from '@angular/core';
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
`;function K(){const[t,a]=m.useState([{id:"1",name:"invoice.pdf",size:245e3,status:"uploading",progress:64},{id:"2",name:"receipt.pdf",size:82e3,status:"error",error:"Connection lost."}]);return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(D,{items:t,label:"File status",locale:"en",removable:!0,retryable:!0,onRemove:r=>a(o=>o.filter(n=>n.id!==r)),onRetry:r=>a(o=>o.map(n=>n.id===r?{...n,status:"uploading",progress:0,error:void 0}:n))})})}const H=`import {useState} from 'react';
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
`,J=`import {Component, signal} from '@angular/core';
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
`,Q=[{id:"1",name:"سارا رضایی"},{id:"2",name:"امیر کریمی"},{id:"3",name:"مینا احمدی"},{id:"4",name:"علی نوری"}];function W(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(k,{members:Q,maxVisible:3,label:"اعضای تیم"})})}const X=`import {BaftAvatarGroup, type BaftAvatarGroupMember} from '../../react';
import '../../styles/tokens.css';
import '../../styles/avatar-group.css';

const members: BaftAvatarGroupMember[] = [
  {id: '1', name: 'سارا رضایی'}, {id: '2', name: 'امیر کریمی'}, {id: '3', name: 'مینا احمدی'}, {id: '4', name: 'علی نوری'},
];
export function AvatarGroupDemo() {
  return <div lang="fa" dir="rtl"><BaftAvatarGroup members={members} maxVisible={3} label="اعضای تیم"/></div>;
}
`,Y=`import {Component} from '@angular/core';
import {BaftAvatarGroupComponent, type BaftAvatarGroupMember} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-avatar-group-demo', standalone: true, imports: [BaftAvatarGroupComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-avatar-group [members]="members" [maxVisible]="3" label="اعضای تیم" />\`})
export class AvatarGroupDemoComponent {
  readonly members: BaftAvatarGroupMember[] = [
    {id: '1', name: 'سارا رضایی'}, {id: '2', name: 'امیر کریمی'}, {id: '3', name: 'مینا احمدی'}, {id: '4', name: 'علی نوری'},
  ];
}
`,Z=[{id:"1",name:"Sara Rezaei"},{id:"2",name:"Amir Karimi"},{id:"3",name:"Mina Ahmadi"},{id:"4",name:"Ali Nouri"}];function _(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(k,{members:Z,maxVisible:3,label:"Team members",locale:"en"})})}const ee=`import {BaftAvatarGroup, type BaftAvatarGroupMember} from '../../react';
import '../../styles/tokens.css';
import '../../styles/avatar-group.css';

const members: BaftAvatarGroupMember[] = [
  {id: '1', name: 'Sara Rezaei'}, {id: '2', name: 'Amir Karimi'}, {id: '3', name: 'Mina Ahmadi'}, {id: '4', name: 'Ali Nouri'},
];
export function AvatarGroupDemo() {
  return <div lang="en" dir="ltr"><BaftAvatarGroup members={members} maxVisible={3} label="Team members" locale="en"/></div>;
}
`,te=`import {Component} from '@angular/core';
import {BaftAvatarGroupComponent, type BaftAvatarGroupMember} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-avatar-group-demo', standalone: true, imports: [BaftAvatarGroupComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-avatar-group [members]="members" [maxVisible]="3" label="Team members" locale="en" />\`})
export class AvatarGroupDemoComponent {
  readonly members: BaftAvatarGroupMember[] = [
    {id: '1', name: 'Sara Rezaei'}, {id: '2', name: 'Amir Karimi'}, {id: '3', name: 'Mina Ahmadi'}, {id: '4', name: 'Ali Nouri'},
  ];
}
`;function u(t,a,r,o){return{preview:e.jsx("div",{className:`ref-docs-${o}-example`,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}}const s=(t,a,r,o)=>({name:t,values:a,description:r,descriptionEn:o}),g=[s("items","BaftFileListItem[]","شناسه، نام، وضعیت و در صورت نیاز اندازه و درصد پیشرفت را بدهید.","Provide unique IDs, names, statuses and optional sizes and progress."),s("removable / retryable / disabled","boolean","نمایش و فعال بودن عملیات را کنترل کنید.","Control which actions are available and whether they are disabled."),s("label / locale","string","عنوان و زبان پیام‌های داخلی را تعیین کنید.","Set the title and language of built-in messages.")],Se={usage:"وضعیت فایل‌های انتخاب‌شده یا بارگذاری‌شده را نمایش دهید. ارسال فایل و مدیریت عملیات بر عهدهٔ برنامه است.",accessibility:"هر فایل وضعیت متنی دارد. پیشرفت با کنترل بومی و دکمه‌ها با نام فایل مشخص می‌شوند.",example:{...u(q,T,U,"form"),english:u(K,H,J,"form")},frameworkApi:{React:{component:"BaftFileList",members:[...g,s("onRemove / onRetry","(id: string) => void","درخواست عملیات را در برنامه مدیریت کنید.","Handle action requests in the host.")]},Angular:{component:"BaftFileListComponent",selector:"baft-file-list",members:[...g,s("remove / retry","output<string>","شناسهٔ فایل در رویداد ارسال می‌شود.","Events contain the file ID.")]},Vue:{component:"BaftFileList",members:[...g,s("remove / retry","emit(id)","شناسهٔ فایل در رویداد ارسال می‌شود.","Events contain the file ID.")]}}},v=[s("members","BaftAvatarGroupMember[]","برای هر عضو شناسهٔ یکتا، نام و نشانی اختیاری تصویر را بدهید.","Provide a unique ID, name and optional image URL for each member."),s("maxVisible","number","تعداد آواتارهای نمایان را تعیین کنید. پیش‌فرض ۴ و سقف ۱۲ است.","Set the visible count. The default is 4 and the maximum is 12."),s("label / locale","string","عنوان گروه و زبان کنترل را تعیین کنید.","Set the group name and control language.")],Ve={usage:"برای نمایش گروهی از افراد از آواتارهای هم‌پوشان استفاده کنید. اعضای بیشتر در فهرست بازشونده در دسترس‌اند.",accessibility:"نام هر آواتار در دسترس است و فهرست اعضای بیشتر با صفحه‌کلید باز می‌شود.",example:{...u(W,X,Y,"display"),english:u(_,ee,te,"display")},frameworkApi:{React:{component:"BaftAvatarGroup",members:v},Angular:{component:"BaftAvatarGroupComponent",selector:"baft-avatar-group",members:v},Vue:{component:"BaftAvatarGroup",members:v}}};function ae(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"sparkline",children:e.jsx(A,{label:"بازدید روزانه",locale:"fa",values:[12,16,null,14,21,19,26]})})}const oe=`import {BaftSparkline} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function SparklineDemo() {
  return <div lang="fa" dir="rtl" data-example="sparkline">
    <BaftSparkline label="بازدید روزانه" locale="fa" values={[12, 16, null, 14, 21, 19, 26]}/>
  </div>;
}
`,re=`import {Component} from '@angular/core';
import {BaftSparklineComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-sparkline-demo', standalone: true, imports: [BaftSparklineComponent], template: \`
  <div lang="fa" dir="rtl" data-example="sparkline">
    <baft-sparkline label="بازدید روزانه" locale="fa" [values]="values"/>
  </div>\`})
export class SparklineDemo {
  readonly values = [12, 16, null, 14, 21, 19, 26];
}
`;function ne(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"sparkline",children:e.jsx(A,{label:"Daily visits",locale:"en",values:[12,16,null,14,21,19,26]})})}const se=`import {BaftSparkline} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function SparklineDemo() {
  return <div lang="en" dir="ltr" data-example="sparkline">
    <BaftSparkline label="Daily visits" locale="en" values={[12, 16, null, 14, 21, 19, 26]}/>
  </div>;
}
`,le=`import {Component} from '@angular/core';
import {BaftSparklineComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-sparkline-demo', standalone: true, imports: [BaftSparklineComponent], template: \`
  <div lang="en" dir="ltr" data-example="sparkline">
    <baft-sparkline label="Daily visits" locale="en" [values]="values"/>
  </div>\`})
export class SparklineDemo {
  readonly values = [12, 16, null, 14, 21, 19, 26];
}
`;function ie(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"copy-button",children:e.jsx(S,{label:"کپی شناسه",locale:"fa",text:"ORD-1042"})})}const me=`import {BaftCopyButton} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function CopyButtonDemo() {
  return <div lang="fa" dir="rtl" data-example="copy-button">
    <BaftCopyButton label="کپی شناسه" locale="fa" text="ORD-1042"/>
  </div>;
}
`,pe=`import {Component} from '@angular/core';
import {BaftCopyButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-copy-button-demo', standalone: true, imports: [BaftCopyButtonComponent], template: \`
  <div lang="fa" dir="rtl" data-example="copy-button">
    <baft-copy-button label="کپی شناسه" locale="fa" text="ORD-1042"/>
  </div>\`})
export class CopyButtonDemo {}
`;function ue(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"copy-button",children:e.jsx(S,{label:"Copy ID",locale:"en",text:"ORD-1042"})})}const de=`import {BaftCopyButton} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function CopyButtonDemo() {
  return <div lang="en" dir="ltr" data-example="copy-button">
    <BaftCopyButton label="Copy ID" locale="en" text="ORD-1042"/>
  </div>;
}
`,ce=`import {Component} from '@angular/core';
import {BaftCopyButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-copy-button-demo', standalone: true, imports: [BaftCopyButtonComponent], template: \`
  <div lang="en" dir="ltr" data-example="copy-button">
    <baft-copy-button label="Copy ID" locale="en" text="ORD-1042"/>
  </div>\`})
export class CopyButtonDemo {}
`;function fe(){const[t,a]=m.useState(3);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"number-stepper",children:e.jsx(V,{label:"تعداد کالا",locale:"fa",value:t,min:0,max:10,onValueChange:a})})}const be=`import {useState} from 'react';
import {BaftNumberStepper} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function NumberStepperDemo() {
  const [value, setValue] = useState(3);
  return <div lang="fa" dir="rtl" data-example="number-stepper">
    <BaftNumberStepper label="تعداد کالا" locale="fa" value={value} min={0} max={10} onValueChange={setValue}/>
  </div>;
}
`,ge=`import {Component, signal} from '@angular/core';
import {BaftNumberStepperComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-number-stepper-demo', standalone: true, imports: [BaftNumberStepperComponent], template: \`
  <div lang="fa" dir="rtl" data-example="number-stepper">
    <baft-number-stepper label="تعداد کالا" locale="fa" [value]="value()" (valueChange)="value.set($event)" [min]="0" [max]="10"/>
  </div>\`})
export class NumberStepperDemo {
  readonly value = signal(3);
}
`;function ve(){const[t,a]=m.useState(3);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"number-stepper",children:e.jsx(V,{label:"Item quantity",locale:"en",value:t,min:0,max:10,onValueChange:a})})}const ye=`import {useState} from 'react';
import {BaftNumberStepper} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function NumberStepperDemo() {
  const [value, setValue] = useState(3);
  return <div lang="en" dir="ltr" data-example="number-stepper">
    <BaftNumberStepper label="Item quantity" locale="en" value={value} min={0} max={10} onValueChange={setValue}/>
  </div>;
}
`,Ce=`import {Component, signal} from '@angular/core';
import {BaftNumberStepperComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-number-stepper-demo', standalone: true, imports: [BaftNumberStepperComponent], template: \`
  <div lang="en" dir="ltr" data-example="number-stepper">
    <baft-number-stepper label="Item quantity" locale="en" [value]="value()" (valueChange)="value.set($event)" [min]="0" [max]="10"/>
  </div>\`})
export class NumberStepperDemo {
  readonly value = signal(3);
}
`;function h(t,a,r,o){return{preview:e.jsx("div",{className:o,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}}function y(t,a,r,o,n,d){const c=t.split("-").map(x=>x[0].toUpperCase()+x.slice(1)).join(""),F="baft-"+t,C=t==="number-stepper"?"ref-docs-form-example":"ref-docs-display-example";return{usage:a,accessibility:r,example:{...h(...n.slice(0,3),C),english:h(...n.slice(3),C)},frameworkApi:{React:{component:"Baft"+c,members:[...o,...d?.React??[]]},Angular:{component:"Baft"+c+"Component",selector:F,members:[...o,...d?.Angular??[]]},Vue:{component:"Baft"+c,members:[...o,...d?.Vue??[]]}}}}const i=(t,a,r,o)=>({name:t,values:a,description:r,descriptionEn:o}),xe=i("value / valueChange","number / output<number>","مقدار را در برنامه نگه دارید و تغییر را دریافت کنید.","Keep the value in your app and handle changes."),Fe={sparkline:y("sparkline","برای نمایش روند کوتاه یک سری عددی در کنار آمار از نمودار کوچک استفاده کنید. مقدارهای خالی خط را قطع می‌کنند.","خلاصهٔ کمینه، بیشینه و جهت روند برای فناوری کمکی خوانده می‌شود.",[i("label / values / locale","string / readonly (number | null | undefined)[] / string","عنوان، داده‌ها به ترتیب زمانی و زبان نمایش عدد را بدهید. مقدارهای نامعتبر به صورت فاصله نمایش داده می‌شوند.","Provide a label, chronological values and a number-format locale. Invalid values appear as gaps.")],[ae,oe,re,ne,se,le]),"copy-button":y("copy-button","برای کپی یک متن کوتاه به کلیپ‌بورد از دکمهٔ کپی استفاده کنید. مرورگر باید اجازهٔ دسترسی به کلیپ‌بورد بدهد.","دکمه با صفحه‌کلید فعال می‌شود و نتیجهٔ کپی اعلام می‌شود.",[i("text / label / locale / disabled","string / string / string / boolean","متن، برچسب اختیاری، زبان و وضعیت غیرفعال را تعیین کنید.","Set the text, optional button label, locale and disabled state.")],[ie,me,pe,ue,de,ce])},Re={"number-stepper":y("number-stepper","برای تغییر مقدار عددی با گام‌های مشخص از تنظیم‌گر عدد استفاده کنید. مقدار را در برنامه کنترل کنید.","دکمه‌ها نام قابل خواندن دارند و در مرزها غیرفعال می‌شوند. مقدار جدید اعلام می‌شود.",[i("label / min / max / step","string / number / number / number","عنوان، حدود و اندازهٔ گام را تعیین کنید. حد پایین پیش‌فرض صفر و گام پیش‌فرض یک است.","Set the label, bounds and increment. The default minimum is zero and the default step is one."),i("name / locale / disabled","string / string / boolean","نام فیلد فرم، زبان نمایش و وضعیت غیرفعال را تعیین کنید.","Set the optional form field name, number locale and disabled state.")],[fe,be,ge,ve,ye,Ce],{React:[i("value / onValueChange","number / (number) => void","مقدار را کنترل و تغییر را دریافت کنید.","Control the value and handle changes.")],Angular:[xe],Vue:[i("modelValue / update:modelValue","number / event","مقدار را با v-model کنترل کنید.","Control the value with v-model.")]})};export{Fe as a,Ve as b,Re as c,Ae as d,Se as f,ke as p};
