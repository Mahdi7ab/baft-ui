import{r as n,j as e}from"./index-DVBAIjbM.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{c as l,b as i,a as c,B as m}from"./progress-ring-BG92tIvz.js";import"./index-wueXaWri.js";function p(){const[t,a]=n.useState(!1);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"switch",children:e.jsx(l,{label:"اعلان تغییر وضعیت",checked:t,onCheckedChange:a})})}const d=`import {useState} from 'react';
import {BaftSwitch} from '../../react';
import '../../styles/tokens.css';
import '../../styles/controls-extra.css';

export function SwitchDemo() {
  const [value, setValue] = useState(false);
  return <div lang="fa" dir="rtl" data-example="switch">
    <BaftSwitch label="اعلان تغییر وضعیت" checked={value} onCheckedChange={setValue}/>

  </div>;
}
`,g=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftSwitchComponent} from '../../angular';

// Load styles/tokens.css and styles/controls-extra.css globally.
@Component({selector: 'app-docs-switch-demo', standalone: true, imports: [BaftSwitchComponent, ReactiveFormsModule],
  template: \`<div lang="fa" dir="rtl" data-example="switch">
    <baft-switch label="اعلان تغییر وضعیت" [formControl]="control"/>

  </div>\`})
export class SwitchDemo { readonly control = new FormControl(false, {nonNullable: true}); }
`;function f(){const[t,a]=n.useState(!1);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"switch",children:e.jsx(l,{label:"Status notifications",checked:t,onCheckedChange:a})})}const v=`import {useState} from 'react';
import {BaftSwitch} from '../../react';
import '../../styles/tokens.css';
import '../../styles/controls-extra.css';

export function SwitchDemo() {
  const [value, setValue] = useState(false);
  return <div lang="en" dir="ltr" data-example="switch">
    <BaftSwitch label="Status notifications" checked={value} onCheckedChange={setValue}/>

  </div>;
}
`,b=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftSwitchComponent} from '../../angular';

// Load styles/tokens.css and styles/controls-extra.css globally.
@Component({selector: 'app-docs-switch-demo', standalone: true, imports: [BaftSwitchComponent, ReactiveFormsModule],
  template: \`<div lang="en" dir="ltr" data-example="switch">
    <baft-switch label="Status notifications" [formControl]="control"/>

  </div>\`})
export class SwitchDemo { readonly control = new FormControl(false, {nonNullable: true}); }
`;function x(){const[t,a]=n.useState(35);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"slider",children:e.jsx(i,{label:"درصد روشنایی",value:t,min:0,max:100,step:5,onValueChange:a})})}const h=`import {useState} from 'react';
import {BaftSlider} from '../../react';
import '../../styles/tokens.css';
import '../../styles/controls-extra.css';

export function SliderDemo() {
  const [value, setValue] = useState(35);
  return <div lang="fa" dir="rtl" data-example="slider">
    <BaftSlider label="درصد روشنایی" value={value} min={0} max={100} step={5} onValueChange={setValue}/>

  </div>;
}
`,C=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftSliderComponent} from '../../angular';

// Load styles/tokens.css and styles/controls-extra.css globally.
@Component({selector: 'app-docs-slider-demo', standalone: true, imports: [BaftSliderComponent, ReactiveFormsModule],
  template: \`<div lang="fa" dir="rtl" data-example="slider">
    <baft-slider label="درصد روشنایی" [formControl]="control" [min]="0" [max]="100" [step]="5"/>

  </div>\`})
export class SliderDemo { readonly control = new FormControl(35, {nonNullable: true}); }
`;function S(){const[t,a]=n.useState(35);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"slider",children:e.jsx(i,{label:"Brightness",locale:"en",value:t,min:0,max:100,step:5,onValueChange:a})})}const y=`import {useState} from 'react';
import {BaftSlider} from '../../react';
import '../../styles/tokens.css';
import '../../styles/controls-extra.css';

export function SliderDemo() {
  const [value, setValue] = useState(35);
  return <div lang="en" dir="ltr" data-example="slider">
    <BaftSlider label="Brightness" locale="en" value={value} min={0} max={100} step={5} onValueChange={setValue}/>

  </div>;
}
`,P=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftSliderComponent} from '../../angular';

// Load styles/tokens.css and styles/controls-extra.css globally.
@Component({selector: 'app-docs-slider-demo', standalone: true, imports: [BaftSliderComponent, ReactiveFormsModule],
  template: \`<div lang="en" dir="ltr" data-example="slider">
    <baft-slider label="Brightness" locale="en" [formControl]="control" [min]="0" [max]="100" [step]="5"/>

  </div>\`})
export class SliderDemo { readonly control = new FormControl(35, {nonNullable: true}); }
`;function R(){const[t,a]=n.useState(5);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"pagination",children:e.jsx(c,{label:"صفحهٔ نتایج",page:t,totalPages:20,onPageChange:a})})}const k=`import {useState} from 'react';
import {BaftPagination} from '../../react';
import '../../styles/tokens.css';
import '../../styles/controls-extra.css';

export function PaginationDemo() {
  const [value, setValue] = useState(5);
  return <div lang="fa" dir="rtl" data-example="pagination">
    <BaftPagination label="صفحهٔ نتایج" page={value} totalPages={20} onPageChange={setValue}/>

  </div>;
}
`,w=`import {Component, signal} from '@angular/core';
import {BaftPaginationComponent} from '../../angular';

// Load styles/tokens.css and styles/controls-extra.css globally.
@Component({selector: 'app-docs-pagination-demo', standalone: true, imports: [BaftPaginationComponent],
  template: \`<div lang="fa" dir="rtl" data-example="pagination">
    <baft-pagination label="صفحهٔ نتایج" [page]="value()" [totalPages]="20" (pageChange)="value.set($event)"/>

  </div>\`})
export class PaginationDemo { readonly value = signal(5); }
`;function B(){const[t,a]=n.useState(5);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"pagination",children:e.jsx(c,{label:"Results pages",locale:"en",page:t,totalPages:20,onPageChange:a})})}const V=`import {useState} from 'react';
import {BaftPagination} from '../../react';
import '../../styles/tokens.css';
import '../../styles/controls-extra.css';

export function PaginationDemo() {
  const [value, setValue] = useState(5);
  return <div lang="en" dir="ltr" data-example="pagination">
    <BaftPagination label="Results pages" locale="en" page={value} totalPages={20} onPageChange={setValue}/>

  </div>;
}
`,D=`import {Component, signal} from '@angular/core';
import {BaftPaginationComponent} from '../../angular';

// Load styles/tokens.css and styles/controls-extra.css globally.
@Component({selector: 'app-docs-pagination-demo', standalone: true, imports: [BaftPaginationComponent],
  template: \`<div lang="en" dir="ltr" data-example="pagination">
    <baft-pagination label="Results pages" locale="en" [page]="value()" [totalPages]="20" (pageChange)="value.set($event)"/>

  </div>\`})
export class PaginationDemo { readonly value = signal(5); }
`;function j(){const[t,a]=n.useState(65);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"progress-ring",children:[e.jsx(m,{label:"پیشرفت همگام‌سازی",value:t,max:100}),e.jsx("button",{type:"button",className:"bf-button",onClick:()=>a(s=>s>=100?0:s+5),children:"افزایش پیشرفت"})]})}const E=`import {useState} from 'react';
import {BaftProgressRing} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/controls-extra.css';

export function ProgressRingDemo() {
  const [value, setValue] = useState(65);
  return <div lang="fa" dir="rtl" data-example="progress-ring">
    <BaftProgressRing label="پیشرفت همگام‌سازی" value={value} max={100}/>
    <button type="button" className="bf-button" onClick={() => setValue(v => v >= 100 ? 0 : v + 5)}>افزایش پیشرفت</button>
  </div>;
}
`,A=`import {Component, signal} from '@angular/core';
import {BaftProgressRingComponent} from '../../angular';

// Load styles/tokens.css, styles/react.css and styles/controls-extra.css globally.
@Component({selector: 'app-docs-progress-ring-demo', standalone: true, imports: [BaftProgressRingComponent],
  template: \`<div lang="fa" dir="rtl" data-example="progress-ring">
    <baft-progress-ring label="پیشرفت همگام‌سازی" [value]="value()" [max]="100"/>
    <button type="button" class="bf-button" (click)="value.set(value() >= 100 ? 0 : value() + 5)">افزایش پیشرفت</button>
  </div>\`})
export class ProgressRingDemo { readonly value = signal(65); }
`;function F(){const[t,a]=n.useState(65);return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"progress-ring",children:[e.jsx(m,{label:"Sync progress",locale:"en",value:t,max:100}),e.jsx("button",{type:"button",className:"bf-button",onClick:()=>a(s=>s>=100?0:s+5),children:"Advance"})]})}const L=`import {useState} from 'react';
import {BaftProgressRing} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/controls-extra.css';

export function ProgressRingDemo() {
  const [value, setValue] = useState(65);
  return <div lang="en" dir="ltr" data-example="progress-ring">
    <BaftProgressRing label="Sync progress" locale="en" value={value} max={100}/>
    <button type="button" className="bf-button" onClick={() => setValue(v => v >= 100 ? 0 : v + 5)}>Advance</button>
  </div>;
}
`,M=`import {Component, signal} from '@angular/core';
import {BaftProgressRingComponent} from '../../angular';

// Load styles/tokens.css, styles/react.css and styles/controls-extra.css globally.
@Component({selector: 'app-docs-progress-ring-demo', standalone: true, imports: [BaftProgressRingComponent],
  template: \`<div lang="en" dir="ltr" data-example="progress-ring">
    <baft-progress-ring label="Sync progress" locale="en" [value]="value()" [max]="100"/>
    <button type="button" class="bf-button" (click)="value.set(value() >= 100 ? 0 : value() + 5)">Advance</button>
  </div>\`})
export class ProgressRingDemo { readonly value = signal(65); }
`;function o(t,a,s,u,r=!1){return{preview:e.jsx("div",{className:u,lang:r?"en":"fa",dir:r?"ltr":"rtl",children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:s}]}}const O={switch:{usage:"برای روشن یا خاموش کردن فوری یک تنظیم از سوییچ استفاده کنید.",accessibility:"نام تنظیم را روشن بنویسید. کلید Space وضعیت سوییچ را تغییر می‌دهد.",example:{...o(p,d,g,"ref-docs-form-example"),english:o(f,v,b,"ref-docs-form-example",!0)},api:[{name:"label / description / disabled / name",values:"string / string / boolean / string",description:"برچسب، توضیح اختیاری و وضعیت غیرفعال را تنظیم کنید.",descriptionEn:"Set the label, optional description, disabled state and form name."},{name:"checked / modelValue / formControl",values:"boolean",description:"وضعیت را در React با checked، در Vue با v-model و در Angular با checked یا فرم کنترل کنید.",descriptionEn:"Control the state with checked in React, v-model in Vue, or checked or a form control in Angular."},{name:"onCheckedChange / checkedChange / update:modelValue",values:"boolean",description:"تغییر کاربر را در وضعیت برنامه ذخیره کنید.",descriptionEn:"Store user changes in the host state."}]},slider:{usage:"برای انتخاب یک مقدار عددی در یک بازه از اسلایدر استفاده کنید.",accessibility:"برچسب و مقدار را نمایش دهید. کلیدهای جهت‌دار مقدار را به اندازهٔ گام تغییر می‌دهند.",example:{...o(x,h,C,"ref-docs-form-example"),english:o(S,y,P,"ref-docs-form-example",!0)},api:[{name:"label / value / min / max / step",values:"string / number / number / number / number",description:"بازه، گام و مقدار کنترل‌شده را تنظیم کنید.",descriptionEn:"Set the range, step and controlled value."},{name:"locale / showValue / disabled",values:"string / boolean / boolean",description:"زبان عدد، نمایش مقدار و غیرفعال‌سازی را تنظیم کنید.",descriptionEn:"Configure number formatting, the visible value and disabled state."},{name:"onValueChange / valueChange / update:modelValue",values:"number",description:"مقدار جدید را در برنامه ذخیره کنید. Angular از فرم واکنشی هم پشتیبانی می‌کند.",descriptionEn:"Store the new value in the host. Angular also supports reactive forms."}]},pagination:{usage:"برای جابه‌جایی بین صفحه‌های نتایج، شمارهٔ صفحه و تعداد کل صفحه‌ها را بدهید.",accessibility:"صفحهٔ فعلی با aria-current مشخص است. با Tab بین دکمه‌ها حرکت کنید و با Enter صفحه را انتخاب کنید.",example:{...o(R,k,w,"ref-docs-navigation-example"),english:o(B,V,D,"ref-docs-navigation-example",!0)},api:[{name:"page / totalPages / siblings / disabled",values:"number / number / number / boolean",description:"شماره‌ها از یک شروع می‌شوند. تعداد همسایه‌ها از صفر تا دو است.",descriptionEn:"Pages start at one. Sibling count ranges from zero to two."},{name:"label / locale",values:"string / string",description:"نام ناحیه و زبان برچسب‌های صفحه را تعیین کنید.",descriptionEn:"Set the navigation name and the locale for page labels."},{name:"onPageChange / pageChange / page-change",values:"number",description:"شمارهٔ صفحهٔ انتخاب‌شده را دریافت کنید.",descriptionEn:"Receive the selected page number."}]},"progress-ring":{usage:"برای نمایش پیشرفت فشرده از حلقه استفاده کنید. مقدار null حالت نامعین را نشان می‌دهد.",accessibility:"نام کار و مقدار پیشرفت به فناوری کمکی داده می‌شود. کاهش حرکت سیستم رعایت می‌شود.",example:{...o(j,E,A,"ref-docs-feedback-example"),english:o(F,L,M,"ref-docs-feedback-example",!0)},api:[{name:"label / value / max / locale",values:"string / number | null / number / string",description:"نام کار، مقدار و سقف را بدهید. سقف پیش‌فرض ۱۰۰ است.",descriptionEn:"Provide the task name, value and maximum. The default maximum is 100."},{name:"value",values:"null | number",description:"برای پیشرفت نامعین مقدار را خالی بگذارید یا null بدهید.",descriptionEn:"Omit the value or pass null for indeterminate progress."}]}};export{O as e};
