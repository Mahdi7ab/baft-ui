import{j as e,r as d}from"./index-CJ05Fcrj.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{a as f,B as b,c as v}from"./copy-button-BMSc1I1Y.js";function g(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"sparkline",children:e.jsx(f,{label:"بازدید روزانه",locale:"fa",values:[12,16,null,14,21,19,26]})})}const x=`import {BaftSparkline} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function SparklineDemo() {
  return <div lang="fa" dir="rtl" data-example="sparkline">
    <BaftSparkline label="بازدید روزانه" locale="fa" values={[12, 16, null, 14, 21, 19, 26]}/>
  </div>;
}
`,C=`import {Component} from '@angular/core';
import {BaftSparklineComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-sparkline-demo', standalone: true, imports: [BaftSparklineComponent], template: \`
  <div lang="fa" dir="rtl" data-example="sparkline">
    <baft-sparkline label="بازدید روزانه" locale="fa" [values]="values"/>
  </div>\`})
export class SparklineDemo {
  readonly values = [12, 16, null, 14, 21, 19, 26];
}
`;function B(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"sparkline",children:e.jsx(f,{label:"Daily visits",locale:"en",values:[12,16,null,14,21,19,26]})})}const S=`import {BaftSparkline} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function SparklineDemo() {
  return <div lang="en" dir="ltr" data-example="sparkline">
    <BaftSparkline label="Daily visits" locale="en" values={[12, 16, null, 14, 21, 19, 26]}/>
  </div>;
}
`,k=`import {Component} from '@angular/core';
import {BaftSparklineComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-sparkline-demo', standalone: true, imports: [BaftSparklineComponent], template: \`
  <div lang="en" dir="ltr" data-example="sparkline">
    <baft-sparkline label="Daily visits" locale="en" [values]="values"/>
  </div>\`})
export class SparklineDemo {
  readonly values = [12, 16, null, 14, 21, 19, 26];
}
`;function D(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"copy-button",children:e.jsx(b,{label:"کپی شناسه",locale:"fa",text:"ORD-1042"})})}const h=`import {BaftCopyButton} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function CopyButtonDemo() {
  return <div lang="fa" dir="rtl" data-example="copy-button">
    <BaftCopyButton label="کپی شناسه" locale="fa" text="ORD-1042"/>
  </div>;
}
`,N=`import {Component} from '@angular/core';
import {BaftCopyButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-copy-button-demo', standalone: true, imports: [BaftCopyButtonComponent], template: \`
  <div lang="fa" dir="rtl" data-example="copy-button">
    <baft-copy-button label="کپی شناسه" locale="fa" text="ORD-1042"/>
  </div>\`})
export class CopyButtonDemo {}
`;function j(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"copy-button",children:e.jsx(b,{label:"Copy ID",locale:"en",text:"ORD-1042"})})}const R=`import {BaftCopyButton} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function CopyButtonDemo() {
  return <div lang="en" dir="ltr" data-example="copy-button">
    <BaftCopyButton label="Copy ID" locale="en" text="ORD-1042"/>
  </div>;
}
`,V=`import {Component} from '@angular/core';
import {BaftCopyButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-copy-button-demo', standalone: true, imports: [BaftCopyButtonComponent], template: \`
  <div lang="en" dir="ltr" data-example="copy-button">
    <baft-copy-button label="Copy ID" locale="en" text="ORD-1042"/>
  </div>\`})
export class CopyButtonDemo {}
`;function A(){const[t,a]=d.useState(3);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"number-stepper",children:e.jsx(v,{label:"تعداد کالا",locale:"fa",value:t,min:0,max:10,onValueChange:a})})}const E=`import {useState} from 'react';
import {BaftNumberStepper} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function NumberStepperDemo() {
  const [value, setValue] = useState(3);
  return <div lang="fa" dir="rtl" data-example="number-stepper">
    <BaftNumberStepper label="تعداد کالا" locale="fa" value={value} min={0} max={10} onValueChange={setValue}/>
  </div>;
}
`,I=`import {Component, signal} from '@angular/core';
import {BaftNumberStepperComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-number-stepper-demo', standalone: true, imports: [BaftNumberStepperComponent], template: \`
  <div lang="fa" dir="rtl" data-example="number-stepper">
    <baft-number-stepper label="تعداد کالا" locale="fa" [value]="value()" (valueChange)="value.set($event)" [min]="0" [max]="10"/>
  </div>\`})
export class NumberStepperDemo {
  readonly value = signal(3);
}
`;function L(){const[t,a]=d.useState(3);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"number-stepper",children:e.jsx(v,{label:"Item quantity",locale:"en",value:t,min:0,max:10,onValueChange:a})})}const O=`import {useState} from 'react';
import {BaftNumberStepper} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function NumberStepperDemo() {
  const [value, setValue] = useState(3);
  return <div lang="en" dir="ltr" data-example="number-stepper">
    <BaftNumberStepper label="Item quantity" locale="en" value={value} min={0} max={10} onValueChange={setValue}/>
  </div>;
}
`,w=`import {Component, signal} from '@angular/core';
import {BaftNumberStepperComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-number-stepper-demo', standalone: true, imports: [BaftNumberStepperComponent], template: \`
  <div lang="en" dir="ltr" data-example="number-stepper">
    <baft-number-stepper label="Item quantity" locale="en" [value]="value()" (valueChange)="value.set($event)" [min]="0" [max]="10"/>
  </div>\`})
export class NumberStepperDemo {
  readonly value = signal(3);
}
`;function c(t,a,l,o){return{preview:e.jsx("div",{className:o,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:l}]}}function p(t,a,l,o,m,r){const s=t.split("-").map(i=>i[0].toUpperCase()+i.slice(1)).join(""),y="baft-"+t,u=t==="number-stepper"?"ref-docs-form-example":"ref-docs-display-example";return{usage:a,accessibility:l,example:{...c(...m.slice(0,3),u),english:c(...m.slice(3),u)},frameworkApi:{React:{component:"Baft"+s,members:[...o,...r?.React??[]]},Angular:{component:"Baft"+s+"Component",selector:y,members:[...o,...r?.Angular??[]]},Vue:{component:"Baft"+s,members:[...o,...r?.Vue??[]]}}}}const n=(t,a,l,o)=>({name:t,values:a,description:l,descriptionEn:o}),$=n("value / valueChange","number / output<number>","مقدار را در برنامه نگه دارید و تغییر را دریافت کنید.","Keep the value in your app and handle changes."),K={sparkline:p("sparkline","برای نمایش روند کوتاه یک سری عددی در کنار آمار از نمودار کوچک استفاده کنید. مقدارهای خالی خط را قطع می‌کنند.","خلاصهٔ کمینه، بیشینه و جهت روند برای فناوری کمکی خوانده می‌شود.",[n("label / values / locale","string / readonly (number | null | undefined)[] / string","عنوان، داده‌ها به ترتیب زمانی و زبان نمایش عدد را بدهید. مقدارهای نامعتبر به صورت فاصله نمایش داده می‌شوند.","Provide a label, chronological values and a number-format locale. Invalid values appear as gaps.")],[g,x,C,B,S,k]),"copy-button":p("copy-button","برای کپی یک متن کوتاه به کلیپ‌بورد از دکمهٔ کپی استفاده کنید. مرورگر باید اجازهٔ دسترسی به کلیپ‌بورد بدهد.","دکمه با صفحه‌کلید فعال می‌شود و نتیجهٔ کپی اعلام می‌شود.",[n("text / label / locale / disabled","string / string / string / boolean","متن، برچسب اختیاری، زبان و وضعیت غیرفعال را تعیین کنید.","Set the text, optional button label, locale and disabled state.")],[D,h,N,j,R,V])},P={"number-stepper":p("number-stepper","برای تغییر مقدار عددی با گام‌های مشخص از تنظیم‌گر عدد استفاده کنید. مقدار را در برنامه کنترل کنید.","دکمه‌ها نام قابل خواندن دارند و در مرزها غیرفعال می‌شوند. مقدار جدید اعلام می‌شود.",[n("label / min / max / step","string / number / number / number","عنوان، حدود و اندازهٔ گام را تعیین کنید. حد پایین پیش‌فرض صفر و گام پیش‌فرض یک است.","Set the label, bounds and increment. The default minimum is zero and the default step is one."),n("name / locale / disabled","string / string / boolean","نام فیلد فرم، زبان نمایش و وضعیت غیرفعال را تعیین کنید.","Set the optional form field name, number locale and disabled state.")],[A,E,I,L,O,w],{React:[n("value / onValueChange","number / (number) => void","مقدار را کنترل و تغییر را دریافت کنید.","Control the value and handle changes.")],Angular:[$],Vue:[n("modelValue / update:modelValue","number / event","مقدار را با v-model کنترل کنید.","Control the value with v-model.")]})};export{K as a,P as c};
