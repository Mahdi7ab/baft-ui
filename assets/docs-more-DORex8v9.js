import{r as l,j as e}from"./index-DVBAIjbM.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{c as s,b as r,a as i,B as m}from"./tooltip-C3jt_xRG.js";import"./index-wueXaWri.js";function d(){const[t,o]=l.useState("day"),n=[{value:"day",label:"روز"},{value:"week",label:"هفته"}];return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"segmented-control",children:e.jsx(s,{label:"بازهٔ گزارش",options:n,value:t,onValueChange:o})})}const c=`import {useState} from 'react';
import {BaftSegmentedControl} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function SegmentedControlDemo() {
  const [value, setValue] = useState('day');
  const options = [{"value":"day","label":"روز"},{"value":"week","label":"هفته"}];
  return <div lang="fa" dir="rtl" data-example="segmented-control">{<BaftSegmentedControl label="بازهٔ گزارش" options={options} value={value} onValueChange={setValue}/>}</div>;
}
`,u=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftSegmentedControlComponent} from '../../angular';

// Load styles/tokens.css and styles/extra-components.css globally.
@Component({selector: 'app-docs-segmented-control-demo', standalone: true, imports: [BaftSegmentedControlComponent, ReactiveFormsModule],
  template: \`<div lang="fa" dir="rtl" data-example="segmented-control">
    <baft-segmented-control label="بازهٔ گزارش" [options]="options" [formControl]="control"/>
  </div>\`})
export class SegmentedControlDemo {
  readonly control = new FormControl('day', {nonNullable: true});
  readonly options = [{"value":"day","label":"روز"},{"value":"week","label":"هفته"}];
}
`;function g(){const[t,o]=l.useState("day"),n=[{value:"day",label:"Day"},{value:"week",label:"Week"}];return e.jsx("div",{lang:"en",dir:"ltr","data-example":"segmented-control",children:e.jsx(s,{label:"Report period",options:n,value:t,onValueChange:o})})}const f=`import {useState} from 'react';
import {BaftSegmentedControl} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function SegmentedControlDemo() {
  const [value, setValue] = useState('day');
  const options = [{"value":"day","label":"Day"},{"value":"week","label":"Week"}];
  return <div lang="en" dir="ltr" data-example="segmented-control">{<BaftSegmentedControl label="Report period" options={options} value={value} onValueChange={setValue}/>}</div>;
}
`,v=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftSegmentedControlComponent} from '../../angular';

// Load styles/tokens.css and styles/extra-components.css globally.
@Component({selector: 'app-docs-segmented-control-demo', standalone: true, imports: [BaftSegmentedControlComponent, ReactiveFormsModule],
  template: \`<div lang="en" dir="ltr" data-example="segmented-control">
    <baft-segmented-control label="Report period" [options]="options" [formControl]="control"/>
  </div>\`})
export class SegmentedControlDemo {
  readonly control = new FormControl('day', {nonNullable: true});
  readonly options = [{"value":"day","label":"Day"},{"value":"week","label":"Week"}];
}
`;function b(){const[t,o]=l.useState(["ارسال"]);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"tag-input",children:e.jsx(r,{label:"کلیدواژه‌ها",locale:"fa",value:t,onValueChange:o})})}const x=`import {useState} from 'react';
import {BaftTagInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function TagInputDemo() {
  const [value, setValue] = useState<string[]>(["ارسال"]);
  return <div lang="fa" dir="rtl" data-example="tag-input">{<BaftTagInput label="کلیدواژه‌ها" locale="fa" value={value} onValueChange={setValue}/>}</div>;
}
`,C=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTagInputComponent} from '../../angular';

// Load styles/tokens.css and styles/extra-components.css globally.
@Component({selector: 'app-docs-tag-input-demo', standalone: true, imports: [BaftTagInputComponent, ReactiveFormsModule],
  template: \`<div lang="fa" dir="rtl" data-example="tag-input">
    <baft-tag-input label="کلیدواژه‌ها" locale="fa" [formControl]="control"/>
  </div>\`})
export class TagInputDemo {
  readonly control = new FormControl(['ارسال'], {nonNullable: true});
}
`;function y(){const[t,o]=l.useState(["Shipping"]);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"tag-input",children:e.jsx(r,{label:"Keywords",locale:"en",value:t,onValueChange:o})})}const h=`import {useState} from 'react';
import {BaftTagInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function TagInputDemo() {
  const [value, setValue] = useState<string[]>(["Shipping"]);
  return <div lang="en" dir="ltr" data-example="tag-input">{<BaftTagInput label="Keywords" locale="en" value={value} onValueChange={setValue}/>}</div>;
}
`,S=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTagInputComponent} from '../../angular';

// Load styles/tokens.css and styles/extra-components.css globally.
@Component({selector: 'app-docs-tag-input-demo', standalone: true, imports: [BaftTagInputComponent, ReactiveFormsModule],
  template: \`<div lang="en" dir="ltr" data-example="tag-input">
    <baft-tag-input label="Keywords" locale="en" [formControl]="control"/>
  </div>\`})
export class TagInputDemo {
  readonly control = new FormControl(['Shipping'], {nonNullable: true});
}
`;function T(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"tooltip",children:e.jsx(i,{label:"دربارهٔ زمان تحویل",text:"زمان تقریبی رسیدن به مقصد."})})}const B=`import {BaftTooltip} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function TooltipDemo() {
  return <div lang="fa" dir="rtl" data-example="tooltip">{<BaftTooltip label="دربارهٔ زمان تحویل" text="زمان تقریبی رسیدن به مقصد."/>}</div>;
}
`,A=`import {Component} from '@angular/core';
import {BaftTooltipComponent} from '../../angular';

// Load styles/tokens.css and styles/extra-components.css globally.
@Component({selector: 'app-docs-tooltip-demo', standalone: true, imports: [BaftTooltipComponent],
  template: \`<div lang="fa" dir="rtl" data-example="tooltip">
    <baft-tooltip label="دربارهٔ زمان تحویل" text="زمان تقریبی رسیدن به مقصد."/>
  </div>\`})
export class TooltipDemo {

}
`;function D(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"tooltip",children:e.jsx(i,{label:"About delivery time",text:"Estimated arrival at the destination."})})}const V=`import {BaftTooltip} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function TooltipDemo() {
  return <div lang="en" dir="ltr" data-example="tooltip">{<BaftTooltip label="About delivery time" text="Estimated arrival at the destination."/>}</div>;
}
`,k=`import {Component} from '@angular/core';
import {BaftTooltipComponent} from '../../angular';

// Load styles/tokens.css and styles/extra-components.css globally.
@Component({selector: 'app-docs-tooltip-demo', standalone: true, imports: [BaftTooltipComponent],
  template: \`<div lang="en" dir="ltr" data-example="tooltip">
    <baft-tooltip label="About delivery time" text="Estimated arrival at the destination."/>
  </div>\`})
export class TooltipDemo {

}
`;function w(){const[t,o]=l.useState(!0);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"alert",children:t?e.jsx(m,{title:"ارسال با تأخیر",message:"زمان تخمینی توسط پیک به‌روز می‌شود.",tone:"warning",dismissLabel:"بستن",onDismiss:()=>o(!1)}):null})}const E=`import {useState} from 'react';
import {BaftAlert} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function AlertDemo() {
  const [visible, setVisible] = useState(true);
  return <div lang="fa" dir="rtl" data-example="alert">{visible ? <BaftAlert title="ارسال با تأخیر" message="زمان تخمینی توسط پیک به‌روز می‌شود." tone="warning"
    dismissLabel="بستن" onDismiss={() => setVisible(false)}/> : null}</div>;
}
`,R=`import {Component, signal} from '@angular/core';
import {BaftAlertComponent} from '../../angular';

// Load styles/tokens.css and styles/extra-components.css globally.
@Component({selector: 'app-docs-alert-demo', standalone: true, imports: [BaftAlertComponent],
  template: \`<div lang="fa" dir="rtl" data-example="alert">
    @if (visible()) { <baft-alert title="ارسال با تأخیر" message="زمان تخمینی توسط پیک به‌روز می‌شود." tone="warning" [dismissible]="true" dismissLabel="بستن" (dismiss)="visible.set(false)"/> }
  </div>\`})
export class AlertDemo {
  readonly visible = signal(true);
}
`;function j(){const[t,o]=l.useState(!0);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"alert",children:t?e.jsx(m,{title:"Shipping delayed",message:"The carrier will update the estimate.",tone:"warning",dismissLabel:"Close",onDismiss:()=>o(!1)}):null})}const I=`import {useState} from 'react';
import {BaftAlert} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function AlertDemo() {
  const [visible, setVisible] = useState(true);
  return <div lang="en" dir="ltr" data-example="alert">{visible ? <BaftAlert title="Shipping delayed" message="The carrier will update the estimate." tone="warning"
    dismissLabel="Close" onDismiss={() => setVisible(false)}/> : null}</div>;
}
`,F=`import {Component, signal} from '@angular/core';
import {BaftAlertComponent} from '../../angular';

// Load styles/tokens.css and styles/extra-components.css globally.
@Component({selector: 'app-docs-alert-demo', standalone: true, imports: [BaftAlertComponent],
  template: \`<div lang="en" dir="ltr" data-example="alert">
    @if (visible()) { <baft-alert title="Shipping delayed" message="The carrier will update the estimate." tone="warning" [dismissible]="true" dismissLabel="Close" (dismiss)="visible.set(false)"/> }
  </div>\`})
export class AlertDemo {
  readonly visible = signal(true);
}
`;function a(t,o,n,p){return{preview:e.jsx("div",{className:p,children:e.jsx(t,{})}),snippets:[{framework:"React",code:o},{framework:"Angular",code:n}]}}const P={"segmented-control":{usage:"برای انتخاب یک گزینه از چند گزینهٔ کوتاه و هم‌سطح از کنترل قطعه‌ای استفاده کنید.",accessibility:"گزینه‌ها یک گروه رادیویی بومی هستند. با کلیدهای جهت‌دار بین آن‌ها حرکت کنید.",example:{...a(d,c,u,"ref-docs-form-example"),english:a(g,f,v,"ref-docs-form-example")},api:[{name:"label / options / disabled",values:"string / BaftSegmentOption[] / boolean",description:"هر گزینه مقدار یکتا، برچسب و در صورت نیاز وضعیت غیرفعال دارد.",descriptionEn:"Each option has a unique value, label and optional disabled state."},{name:"value / onValueChange / valueChange / v-model",values:"string | null",description:"در React مقدار و رویداد را بدهید، در Angular از ورودی یا فرم و در Vue از v-model استفاده کنید.",descriptionEn:"Use value and onValueChange in React, an input or form control in Angular, or v-model in Vue."}]},"tag-input":{usage:"برای وارد کردن چند برچسب متنی از ورودی برچسب استفاده کنید.",accessibility:"با Enter یا خروج از فیلد برچسب را اضافه کنید. پس از حذف، فوکوس به برچسب کناری می‌رود و خطاها اعلام می‌شوند.",example:{...a(b,x,C,"ref-docs-form-example"),english:a(y,h,S,"ref-docs-form-example")},api:[{name:"label / value / maxTags / locale / disabled",values:"string / string[] / number / string / boolean",description:"فهرست کنترل‌شده را بدهید. سقف پیش‌فرض ۲۰ است و برچسب تکراری پذیرفته نمی‌شود.",descriptionEn:"Provide the controlled list. The default limit is 20 and duplicates are rejected."},{name:"commitOnBlur",values:"boolean",description:"پیش‌فرض فعال است و هنگام خروج از فیلد یا ارسال فرم برچسب را اضافه می‌کند.",descriptionEn:"Defaults to true. Add the draft when focus leaves the field or the form is submitted."},{name:"onValueChange / valueChange / v-model",values:"string[]",description:"تغییر فهرست را در برنامه ذخیره کنید. Angular از فرم واکنشی هم پشتیبانی می‌کند.",descriptionEn:"Store the updated list in the host. Angular also supports reactive forms."}]},tooltip:{usage:"برای توضیح کوتاه و تکمیلی کنار یک کنترل از راهنمای شناور استفاده کنید.",accessibility:"راهنما با فوکوس یا اشاره‌گر نمایش داده می‌شود و Escape آن را می‌بندد. متن ضروری را در صفحه نگه دارید.",example:{...a(T,B,A,"ref-docs-display-example"),english:a(D,V,k,"ref-docs-display-example")},api:[{name:"label / text / placement",values:"string / string / top | bottom",description:"نام دکمهٔ راهنما، متن و جایگاه را بدهید. جایگاه پیش‌فرض پایین است.",descriptionEn:"Provide the trigger name, text and placement. The default placement is bottom."}]},alert:{usage:"برای پیام مرتبط با محتوای همان صفحه از هشدار درون‌صفحه استفاده کنید.",accessibility:"نوع پیام را با متن روشن کنید. فقط پیام فوری را با urgent اعلام کنید. دکمهٔ بستن اختیاری است.",example:{...a(w,E,R,"ref-docs-feedback-example"),english:a(j,I,F,"ref-docs-feedback-example")},api:[{name:"title / message / tone / urgent",values:"string / string / info | success | warning | danger / boolean",description:"عنوان و متن اختیاری و نوع پیام را تنظیم کنید.",descriptionEn:"Set the title, optional message and tone."},{name:"onDismiss / dismiss / dismissible / dismissLabel",values:"event / boolean / string",description:"در React رویداد بستن را بدهید. در Angular و Vue گزینهٔ dismissible را فعال کنید.",descriptionEn:"Provide onDismiss in React. Enable dismissible in Angular or Vue and handle the dismiss event."}]}};export{P as m};
