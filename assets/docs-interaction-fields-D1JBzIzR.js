import{r as n,j as e}from"./index-DVBAIjbM.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{l as q,e as M,q as z,f as U,d as T,m as Q,j as K,c as H,b as J,p as X,o as Y,a as Z,B as _,n as ee}from"./copy-button-Dhw_JmWl.js";import"./index-wueXaWri.js";import{B as te}from"./password-input-DBkICfjV.js";const oe=[{id:"address",label:"بررسی نشانی"},{id:"pack",label:"بسته‌بندی کالاها"},{id:"ship",label:"ارسال"}];function le(){const[t,a]=n.useState(["address"]);return e.jsx(q,{label:"آماده‌سازی سفارش",locale:"fa",dir:"rtl",items:oe,checkedIds:t,onCheckedChange:a})}const ne=`import {useState} from 'react';
import {BaftChecklist, type BaftChecklistItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/checklist.css';

const items: readonly BaftChecklistItem[] = [
  {
    "id": "address",
    "label": "بررسی نشانی"
  },
  {
    "id": "pack",
    "label": "بسته‌بندی کالاها"
  },
  {
    "id": "ship",
    "label": "ارسال"
  }
];

export default function ChecklistExample() {
  const [checkedIds, setCheckedIds] = useState<string[]>(['address']);
  return <BaftChecklist label="آماده‌سازی سفارش" locale="fa" dir="rtl" items={items} checkedIds={checkedIds} onCheckedChange={setCheckedIds}/>;
}
`,se=`import {Component, signal} from '@angular/core';
import {BaftChecklistComponent, type BaftChecklistItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-checklist-demo', standalone: true, imports: [BaftChecklistComponent],
  template: \`<baft-checklist label="آماده‌سازی سفارش" locale="fa" dir="rtl" [items]="items" [checkedIds]="checkedIds()" (checkedIdsChange)="checkedIds.set($event)" />\`})
export class ChecklistExampleComponent {
  readonly items: readonly BaftChecklistItem[] = [
  {
    "id": "address",
    "label": "بررسی نشانی"
  },
  {
    "id": "pack",
    "label": "بسته‌بندی کالاها"
  },
  {
    "id": "ship",
    "label": "ارسال"
  }
];
  readonly checkedIds = signal<string[]>(['address']);
}
`,ie=[{id:"address",label:"Verify address"},{id:"pack",label:"Pack items"},{id:"ship",label:"Dispatch"}];function me(){const[t,a]=n.useState(["address"]);return e.jsx(q,{label:"Order preparation",locale:"en",dir:"ltr",items:ie,checkedIds:t,onCheckedChange:a})}const ce=`import {useState} from 'react';
import {BaftChecklist, type BaftChecklistItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/checklist.css';

const items: readonly BaftChecklistItem[] = [
  {
    "id": "address",
    "label": "Verify address"
  },
  {
    "id": "pack",
    "label": "Pack items"
  },
  {
    "id": "ship",
    "label": "Dispatch"
  }
];

export default function ChecklistExample() {
  const [checkedIds, setCheckedIds] = useState<string[]>(['address']);
  return <BaftChecklist label="Order preparation" locale="en" dir="ltr" items={items} checkedIds={checkedIds} onCheckedChange={setCheckedIds}/>;
}
`,pe=`import {Component, signal} from '@angular/core';
import {BaftChecklistComponent, type BaftChecklistItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-checklist-demo', standalone: true, imports: [BaftChecklistComponent],
  template: \`<baft-checklist label="Order preparation" locale="en" dir="ltr" [items]="items" [checkedIds]="checkedIds()" (checkedIdsChange)="checkedIds.set($event)" />\`})
export class ChecklistExampleComponent {
  readonly items: readonly BaftChecklistItem[] = [
  {
    "id": "address",
    "label": "Verify address"
  },
  {
    "id": "pack",
    "label": "Pack items"
  },
  {
    "id": "ship",
    "label": "Dispatch"
  }
];
  readonly checkedIds = signal<string[]>(['address']);
}
`;function de(){return e.jsx(M,{label:"عملکرد تحویل",locale:"fa",dir:"rtl",value:72,target:80,unit:"%"})}const ue=`import {BaftGaugeChart} from '../../react';
import '../../styles/tokens.css';
import '../../styles/gauge-chart.css';

export default function GaugeChartExample() {
  return <BaftGaugeChart label="عملکرد تحویل" locale="fa" dir="rtl" value={72} target={80} unit="%"/>;
}
`,fe=`import {Component} from '@angular/core';
import {BaftGaugeChartComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-gauge-chart-demo', standalone: true, imports: [BaftGaugeChartComponent],
  template: \`<baft-gauge-chart label="عملکرد تحویل" locale="fa" dir="rtl" [value]="72" [target]="80" unit="%" />\`})
export class GaugeChartExampleComponent {}
`;function ge(){return e.jsx(M,{label:"Delivery performance",locale:"en",dir:"ltr",value:72,target:80,unit:"%"})}const be=`import {BaftGaugeChart} from '../../react';
import '../../styles/tokens.css';
import '../../styles/gauge-chart.css';

export default function GaugeChartExample() {
  return <BaftGaugeChart label="Delivery performance" locale="en" dir="ltr" value={72} target={80} unit="%"/>;
}
`,he=`import {Component} from '@angular/core';
import {BaftGaugeChartComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-gauge-chart-demo', standalone: true, imports: [BaftGaugeChartComponent],
  template: \`<baft-gauge-chart label="Delivery performance" locale="en" dir="ltr" [value]="72" [target]="80" unit="%" />\`})
export class GaugeChartExampleComponent {}
`,g=(t,a,o,r)=>({preview:e.jsx("div",{className:r,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:o}]}),f=(t,a,o,r)=>({name:t,values:a,description:o,descriptionEn:r}),ae=f("label / locale / dir","string / string / rtl | ltr","عنوان، زبان و جهت را تعیین کنید.","Set the title, locale and direction."),k=[f("items / checkedIds","readonly BaftChecklistItem[] / readonly string[]","شناسه‌های یکتا و انتخاب‌های فعلی را بدهید. گزینهٔ غیرفعال در انتخاب گروهی تغییر نمی‌کند.","Provide unique IDs and current selections. Bulk selection leaves disabled items unchanged."),f("onCheckedChange / checkedIdsChange / update:checkedIds","string[]","درخواست تغییر را دریافت و انتخاب‌ها را در برنامه به‌روز کنید.","Handle the change request and update selections in your app."),f("selectAll / disabled","boolean","انتخاب گروهی را پنهان کنید یا فهرست را غیرفعال کنید.","Hide the bulk selection control or disable the checklist."),ae],R=[f("value / min / max / target","number","مقدار و هدف اختیاری باید در محدوده باشند. پیش‌فرض محدوده صفر تا صد است.","The value and optional target must be within the range. The default range is 0 to 100."),f("unit / description","string","واحد و توضیح اختیاری را اضافه کنید.","Add an optional unit and description."),ae],la={usage:"برای انتخاب چند مورد و نمایش پیشرفت انتخاب از فهرست استفاده کنید. انتخاب‌ها را در برنامه نگه دارید.",accessibility:"چک‌باکس‌ها با صفحه‌کلید کار می‌کنند و انتخاب ناقص گروهی اعلام می‌شود.",example:{...g(le,ne,se,"ref-docs-form-example"),english:g(me,ce,pe,"ref-docs-form-example")},frameworkApi:{React:{component:"BaftChecklist",members:k},Angular:{component:"BaftChecklistComponent",selector:"baft-checklist",members:k},Vue:{component:"BaftChecklist",members:k}}},na={usage:"یک مقدار را در محدوده‌ای مشخص و همراه با هدف اختیاری نمایش دهید. مقیاس همیشه از چپ به راست افزایش می‌یابد.",accessibility:"مقدار، هدف و محدوده به‌صورت متن در دسترس هستند. شکل نشانگر تزئینی است.",example:{...g(de,ue,fe,"ref-docs-display-example"),english:g(ge,be,he,"ref-docs-display-example")},frameworkApi:{React:{component:"BaftGaugeChart",members:R},Angular:{component:"BaftGaugeChartComponent",selector:"baft-gauge-chart",members:R},Vue:{component:"BaftGaugeChart",members:R}}};function ve(){const[t,a]=n.useState({from:20,to:70});return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(z,{label:"بازهٔ قیمت",value:t,onValueChange:a,step:5}),e.jsxs("p",{role:"status",children:[t.from," – ",t.to]})]})}const ye=`import {useState} from 'react';
import {BaftRangeSlider, type BaftRangeSliderValue} from '../../react';
import '../../styles/tokens.css';
import '../../styles/range-slider.css';

export function RangeSliderDemo() {
  const [range, setRange] = useState<BaftRangeSliderValue>({from: 20, to: 70});
  return <div lang="fa" dir="rtl"><BaftRangeSlider label="بازهٔ قیمت" value={range} onValueChange={setRange} step={5}/>
    <p role="status">{range.from} – {range.to}</p></div>;
}
`,Ce=`import {Component, signal} from '@angular/core';
import {BaftRangeSliderComponent, type BaftRangeSliderValue} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-range-slider-demo', standalone: true, imports: [BaftRangeSliderComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`
    <baft-range-slider label="بازهٔ قیمت" [value]="range()" (valueChange)="range.set($event)" [step]="5" />
    <p role="status">{{range().from}} – {{range().to}}</p>\`})
export class RangeSliderDemoComponent {
  readonly range = signal<BaftRangeSliderValue>({from: 20, to: 70});
}
`;function xe(){const[t,a]=n.useState({from:20,to:70});return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx(z,{label:"Price range",locale:"en",value:t,onValueChange:a,step:5}),e.jsxs("p",{role:"status",children:[t.from," – ",t.to]})]})}const Be=`import {useState} from 'react';
import {BaftRangeSlider, type BaftRangeSliderValue} from '../../react';
import '../../styles/tokens.css';
import '../../styles/range-slider.css';

export function RangeSliderDemo() {
  const [range, setRange] = useState<BaftRangeSliderValue>({from: 20, to: 70});
  return <div lang="en" dir="ltr"><BaftRangeSlider label="Price range" locale="en" value={range} onValueChange={setRange} step={5}/>
    <p role="status">{range.from} – {range.to}</p></div>;
}
`,ke=`import {Component, signal} from '@angular/core';
import {BaftRangeSliderComponent, type BaftRangeSliderValue} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-range-slider-demo', standalone: true, imports: [BaftRangeSliderComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`
    <baft-range-slider label="Price range" locale="en" [value]="range()" (valueChange)="range.set($event)" [step]="5" />
    <p role="status">{{range().from}} – {{range().to}}</p>\`})
export class RangeSliderDemoComponent {
  readonly range = signal<BaftRangeSliderValue>({from: 20, to: 70});
}
`,Re=[{label:"موجودی آغاز",value:100,kind:"total"},{label:"دریافت",value:35},{label:"ارسال",value:-20},{label:"موجودی پایان",value:115,kind:"total"}];function Se(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(U,{label:"تغییر موجودی",items:Re})})}const we=`import {BaftWaterfallChart, type BaftWaterfallItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/waterfall-chart.css';

const items: BaftWaterfallItem[] = [
  {label: 'موجودی آغاز', value: 100, kind: 'total'}, {label: 'دریافت', value: 35},
  {label: 'ارسال', value: -20}, {label: 'موجودی پایان', value: 115, kind: 'total'},
];
export function WaterfallChartDemo() {
  return <div lang="fa" dir="rtl"><BaftWaterfallChart label="تغییر موجودی" items={items}/></div>;
}
`,De=`import {Component} from '@angular/core';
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
`,Ie=[{label:"Opening stock",value:100,kind:"total"},{label:"Received",value:35},{label:"Shipped",value:-20},{label:"Closing stock",value:115,kind:"total"}];function Ae(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(U,{label:"Stock changes",locale:"en",items:Ie})})}const Ve=`import {BaftWaterfallChart, type BaftWaterfallItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/waterfall-chart.css';

const items: BaftWaterfallItem[] = [
  {label: 'Opening stock', value: 100, kind: 'total'}, {label: 'Received', value: 35},
  {label: 'Shipped', value: -20}, {label: 'Closing stock', value: 115, kind: 'total'},
];
export function WaterfallChartDemo() {
  return <div lang="en" dir="ltr"><BaftWaterfallChart label="Stock changes" locale="en" items={items}/></div>;
}
`,je=`import {Component} from '@angular/core';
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
`,b=(t,a,o,r)=>({preview:e.jsx("div",{className:`ref-docs-${r}-example`,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:o}]}),p=(t,a,o,r)=>({name:t,values:a,description:o,descriptionEn:r}),S=[p("min / max / step","number","حدود و گام مشترک هر دو کنترل را تعیین کنید.","Set the shared bounds and step for both handles."),p("label / fromLabel / toLabel","string","عنوان گروه و نام هر کنترل را تعیین کنید.","Name the group and each handle."),p("disabled / locale / name","boolean / string","وضعیت غیرفعال، زبان و نام فرم را تنظیم کنید.","Set disabled state, language and form name.")],sa={usage:"برای انتخاب حد پایین و بالا از دو کنترل بازه استفاده کنید. هر دو کنترل روی یک گام مشترک حرکت می‌کنند.",accessibility:"هر حد یک کنترل بومی با نام و مقدار مستقل است. کنترل‌ها از یکدیگر عبور نمی‌کنند.",example:{...b(ve,ye,Ce,"form"),english:b(xe,Be,ke,"form")},frameworkApi:{React:{component:"BaftRangeSlider",members:[p("value / onValueChange","{from, to} / callback","بازه را کنترل کنید. defaultValue برای مقدار اولیه است.","Control the range, or use defaultValue for an initial value."),...S]},Angular:{component:"BaftRangeSliderComponent",selector:"baft-range-slider",members:[p("[formControl] / valueChange","BaftRangeSliderValue","از فرم واکنشی یا value و valueChange استفاده کنید.","Use a reactive form or value and valueChange."),...S]},Vue:{component:"BaftRangeSlider",members:[p("v-model","{from, to}","حد پایین و بالا را نگه دارید.","Store the lower and upper values."),...S]}}},w=[p("items","BaftWaterfallItem[]","تغییر علامت‌دار یا مقدار مطلق با kind برابر total را وارد کنید.","Provide signed changes or absolute values with kind set to total."),p("label / description / locale / dir","string","عنوان، توضیح، زبان و جهت نمودار را تعیین کنید.","Set the chart title, description, language and direction.")],ia={usage:"تغییرات تجمعی مانند موجودی آغاز، دریافت و ارسال را نمایش دهید. ردیف total مانده را به مقدار مطلق تنظیم می‌کند.",accessibility:"نام، نوع تغییر، مقدار و مانده برای هر ردیف به‌صورت متن در دسترس هستند. رنگ تنها نشانهٔ تغییر نیست.",example:{...b(Se,we,De,"display"),english:b(Ae,Ve,je,"display")},frameworkApi:{React:{component:"BaftWaterfallChart",members:w},Angular:{component:"BaftWaterfallChartComponent",selector:"baft-waterfall-chart",members:w},Vue:{component:"BaftWaterfallChart",members:w}}};function Fe(){const[t,a]=n.useState("");return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(te,{label:"رمز عبور",hint:"برای نمایش یا پنهان کردن رمز از دکمه استفاده کنید.",locale:"fa",value:t,onValueChange:a,autoComplete:"new-password"})})}const Ee=`import {useState} from 'react';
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
`,Ge=`import {Component} from '@angular/core';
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
`;function Le(){const[t,a]=n.useState("");return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(te,{label:"Password",hint:"Use the button to show or hide your password.",locale:"en",value:t,onValueChange:a,autoComplete:"new-password"})})}const Pe=`import {useState} from 'react';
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
`,$e=`import {Component} from '@angular/core';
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
`;function Oe(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(T,{label:"تغییرات یادداشت سفارش",locale:"fa",before:`تحویل در نوبت صبح
هنگام رسیدن تماس بگیرید`,after:`تحویل در نوبت عصر
هنگام رسیدن تماس بگیرید`})})}const Ne=`import {BaftDiffViewer} from '../../react';
import '../../styles/tokens.css';
import '../../styles/diff-viewer.css';

export function DiffViewerDemo() {
  return <div lang="fa" dir="rtl">
    <BaftDiffViewer label="تغییرات یادداشت سفارش" locale="fa"
      before={"تحویل در نوبت صبح\\nهنگام رسیدن تماس بگیرید"} after={"تحویل در نوبت عصر\\nهنگام رسیدن تماس بگیرید"}/>
  </div>;
}
`,We=`import {Component} from '@angular/core';
import {BaftDiffViewerComponent} from '../../angular';

// Load styles/tokens.css and styles/diff-viewer.css globally.
@Component({selector: 'app-diff-viewer-demo', standalone: true, imports: [BaftDiffViewerComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`
    <baft-diff-viewer label="تغییرات یادداشت سفارش" locale="fa" [before]="before" [after]="after" />\`})
export class DiffViewerDemoComponent {
  readonly before = "تحویل در نوبت صبح\\nهنگام رسیدن تماس بگیرید";
  readonly after = "تحویل در نوبت عصر\\nهنگام رسیدن تماس بگیرید";
}
`;function qe(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(T,{label:"Order note changes",locale:"en",before:`Delivery in the morning
Call on arrival`,after:`Delivery in the afternoon
Call on arrival`})})}const Me=`import {BaftDiffViewer} from '../../react';
import '../../styles/tokens.css';
import '../../styles/diff-viewer.css';

export function DiffViewerDemo() {
  return <div lang="en" dir="ltr">
    <BaftDiffViewer label="Order note changes" locale="en"
      before={"Delivery in the morning\\nCall on arrival"} after={"Delivery in the afternoon\\nCall on arrival"}/>
  </div>;
}
`,ze=`import {Component} from '@angular/core';
import {BaftDiffViewerComponent} from '../../angular';

// Load styles/tokens.css and styles/diff-viewer.css globally.
@Component({selector: 'app-diff-viewer-demo', standalone: true, imports: [BaftDiffViewerComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`
    <baft-diff-viewer label="Order note changes" locale="en" [before]="before" [after]="after" />\`})
export class DiffViewerDemoComponent {
  readonly before = "Delivery in the morning\\nCall on arrival";
  readonly after = "Delivery in the afternoon\\nCall on arrival";
}
`;function h(t,a,o,r){return{preview:e.jsx("div",{className:`ref-docs-${r}-example`,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:o}]}}const s=(t,a,o,r)=>({name:t,values:a,description:o,descriptionEn:r}),D=[s("label / locale","string / string","عنوان قابل مشاهده و زبان دکمه را مشخص کنید.","Provide a visible label and the button language."),s("autoComplete","current-password | new-password | off","نوع تکمیل خودکار مرورگر را تعیین کنید.","Choose the browser autofill purpose."),s("required / disabled / readOnly / hint / error","boolean / string","وضعیت و پیام‌های مرتبط با ورودی را تنظیم کنید.","Set field states and associated help or error text."),s("describedBy","string","شناسه‌های راهنمای بیرونی را با فاصله جدا کنید.","Provide space-separated IDs of external help text.")],ma={usage:"برای ورود رمز با امکان نمایش موقت آن از این فیلد استفاده کنید. مقدار رمز را در گزارش‌ها یا پیام وضعیت نمایش ندهید.",accessibility:"عنوان ورودی همیشه دیده می‌شود. دکمهٔ نمایش و پنهان کردن نام فیلد را دارد و راهنما و خطا به ورودی متصل‌اند.",example:{...h(Fe,Ee,Ge,"form"),english:h(Le,Pe,$e,"form")},frameworkApi:{React:{component:"BaftPasswordInput",members:[...D,s("value / onValueChange","string / callback","مقدار را در فرم کنترل کنید.","Control the value in your form.")]},Angular:{component:"BaftPasswordInputComponent",selector:"baft-password-input",members:[...D,s("fieldId / valueChange","string / output","شناسهٔ یکتا بدهید. از فرم Angular یا رویداد تغییر استفاده کنید.","Provide a unique ID. Use Angular forms or the change output.")]},Vue:{component:"BaftPasswordInput",members:[...D,s("modelValue / update:modelValue","string / event","مقدار را با v-model کنترل کنید.","Control the value with v-model.")]}}},I=[s("before / after","string / string","متن پیشین و جدید را برای مقایسهٔ خط‌به‌خط بدهید.","Provide the original and revised plain text."),s("label / locale / maxLines","string / string / number","عنوان، زبان و سقف خط‌های هر متن را تعیین کنید. پیش‌فرض سقف ۲۰۰۰ خط است.","Set the title, language and line limit per input. The default limit is 2,000 lines.")],ca={usage:"برای بررسی تغییرات متن یا یادداشت، نسخهٔ قبلی و جدید را مقایسه کنید. ورودی‌های بزرگ با پیام محدودیت نمایش داده می‌شوند.",accessibility:"جدول نام دارد و با صفحه‌کلید اسکرول می‌شود. نوع تغییر با متن و نشانه نیز مشخص است.",example:{...h(Oe,Ne,We,"display"),english:h(qe,Me,ze,"display")},frameworkApi:{React:{component:"BaftDiffViewer",members:I},Angular:{component:"BaftDiffViewerComponent",selector:"baft-diff-viewer",members:I},Vue:{component:"BaftDiffViewer",members:I}}};function Ue(){const[t,a]=n.useState([{id:"1",name:"invoice.pdf",size:245e3,status:"uploading",progress:64},{id:"2",name:"receipt.pdf",size:82e3,status:"error",error:"ارتباط قطع شد."}]);return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(Q,{items:t,label:"وضعیت فایل‌ها",removable:!0,retryable:!0,onRemove:o=>a(r=>r.filter(l=>l.id!==o)),onRetry:o=>a(r=>r.map(l=>l.id===o?{...l,status:"uploading",progress:0,error:void 0}:l))})})}const Te=`import {useState} from 'react';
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
`,Qe=`import {Component, signal} from '@angular/core';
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
`;function Ke(){const[t,a]=n.useState([{id:"1",name:"invoice.pdf",size:245e3,status:"uploading",progress:64},{id:"2",name:"receipt.pdf",size:82e3,status:"error",error:"Connection lost."}]);return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(Q,{items:t,label:"File status",locale:"en",removable:!0,retryable:!0,onRemove:o=>a(r=>r.filter(l=>l.id!==o)),onRetry:o=>a(r=>r.map(l=>l.id===o?{...l,status:"uploading",progress:0,error:void 0}:l))})})}const He=`import {useState} from 'react';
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
`,Je=`import {Component, signal} from '@angular/core';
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
`,Xe=[{id:"1",name:"سارا رضایی"},{id:"2",name:"امیر کریمی"},{id:"3",name:"مینا احمدی"},{id:"4",name:"علی نوری"}];function Ye(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(K,{members:Xe,maxVisible:3,label:"اعضای تیم"})})}const Ze=`import {BaftAvatarGroup, type BaftAvatarGroupMember} from '../../react';
import '../../styles/tokens.css';
import '../../styles/avatar-group.css';

const members: BaftAvatarGroupMember[] = [
  {id: '1', name: 'سارا رضایی'}, {id: '2', name: 'امیر کریمی'}, {id: '3', name: 'مینا احمدی'}, {id: '4', name: 'علی نوری'},
];
export function AvatarGroupDemo() {
  return <div lang="fa" dir="rtl"><BaftAvatarGroup members={members} maxVisible={3} label="اعضای تیم"/></div>;
}
`,_e=`import {Component} from '@angular/core';
import {BaftAvatarGroupComponent, type BaftAvatarGroupMember} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-avatar-group-demo', standalone: true, imports: [BaftAvatarGroupComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-avatar-group [members]="members" [maxVisible]="3" label="اعضای تیم" />\`})
export class AvatarGroupDemoComponent {
  readonly members: BaftAvatarGroupMember[] = [
    {id: '1', name: 'سارا رضایی'}, {id: '2', name: 'امیر کریمی'}, {id: '3', name: 'مینا احمدی'}, {id: '4', name: 'علی نوری'},
  ];
}
`,et=[{id:"1",name:"Sara Rezaei"},{id:"2",name:"Amir Karimi"},{id:"3",name:"Mina Ahmadi"},{id:"4",name:"Ali Nouri"}];function tt(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(K,{members:et,maxVisible:3,label:"Team members",locale:"en"})})}const at=`import {BaftAvatarGroup, type BaftAvatarGroupMember} from '../../react';
import '../../styles/tokens.css';
import '../../styles/avatar-group.css';

const members: BaftAvatarGroupMember[] = [
  {id: '1', name: 'Sara Rezaei'}, {id: '2', name: 'Amir Karimi'}, {id: '3', name: 'Mina Ahmadi'}, {id: '4', name: 'Ali Nouri'},
];
export function AvatarGroupDemo() {
  return <div lang="en" dir="ltr"><BaftAvatarGroup members={members} maxVisible={3} label="Team members" locale="en"/></div>;
}
`,rt=`import {Component} from '@angular/core';
import {BaftAvatarGroupComponent, type BaftAvatarGroupMember} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-avatar-group-demo', standalone: true, imports: [BaftAvatarGroupComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-avatar-group [members]="members" [maxVisible]="3" label="Team members" locale="en" />\`})
export class AvatarGroupDemoComponent {
  readonly members: BaftAvatarGroupMember[] = [
    {id: '1', name: 'Sara Rezaei'}, {id: '2', name: 'Amir Karimi'}, {id: '3', name: 'Mina Ahmadi'}, {id: '4', name: 'Ali Nouri'},
  ];
}
`;function v(t,a,o,r){return{preview:e.jsx("div",{className:`ref-docs-${r}-example`,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:o}]}}const m=(t,a,o,r)=>({name:t,values:a,description:o,descriptionEn:r}),A=[m("items","BaftFileListItem[]","شناسه، نام، وضعیت و در صورت نیاز اندازه و درصد پیشرفت را بدهید.","Provide unique IDs, names, statuses and optional sizes and progress."),m("removable / retryable / disabled","boolean","نمایش و فعال بودن عملیات را کنترل کنید.","Control which actions are available and whether they are disabled."),m("label / locale","string","عنوان و زبان پیام‌های داخلی را تعیین کنید.","Set the title and language of built-in messages.")],pa={usage:"وضعیت فایل‌های انتخاب‌شده یا بارگذاری‌شده را نمایش دهید. ارسال فایل و مدیریت عملیات بر عهدهٔ برنامه است.",accessibility:"هر فایل وضعیت متنی دارد. پیشرفت با کنترل بومی و دکمه‌ها با نام فایل مشخص می‌شوند.",example:{...v(Ue,Te,Qe,"form"),english:v(Ke,He,Je,"form")},frameworkApi:{React:{component:"BaftFileList",members:[...A,m("onRemove / onRetry","(id: string) => void","درخواست عملیات را در برنامه مدیریت کنید.","Handle action requests in the host.")]},Angular:{component:"BaftFileListComponent",selector:"baft-file-list",members:[...A,m("remove / retry","output<string>","شناسهٔ فایل در رویداد ارسال می‌شود.","Events contain the file ID.")]},Vue:{component:"BaftFileList",members:[...A,m("remove / retry","emit(id)","شناسهٔ فایل در رویداد ارسال می‌شود.","Events contain the file ID.")]}}},V=[m("members","BaftAvatarGroupMember[]","برای هر عضو شناسهٔ یکتا، نام و نشانی اختیاری تصویر را بدهید.","Provide a unique ID, name and optional image URL for each member."),m("maxVisible","number","تعداد آواتارهای نمایان را تعیین کنید. پیش‌فرض ۴ و سقف ۱۲ است.","Set the visible count. The default is 4 and the maximum is 12."),m("label / locale","string","عنوان گروه و زبان کنترل را تعیین کنید.","Set the group name and control language.")],da={usage:"برای نمایش گروهی از افراد از آواتارهای هم‌پوشان استفاده کنید. اعضای بیشتر در فهرست بازشونده در دسترس‌اند.",accessibility:"نام هر آواتار در دسترس است و فهرست اعضای بیشتر با صفحه‌کلید باز می‌شود.",example:{...v(Ye,Ze,_e,"display"),english:v(tt,at,rt,"display")},frameworkApi:{React:{component:"BaftAvatarGroup",members:V},Angular:{component:"BaftAvatarGroupComponent",selector:"baft-avatar-group",members:V},Vue:{component:"BaftAvatarGroup",members:V}}};function ot(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"sparkline",children:e.jsx(H,{label:"بازدید روزانه",locale:"fa",values:[12,16,null,14,21,19,26]})})}const lt=`import {BaftSparkline} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function SparklineDemo() {
  return <div lang="fa" dir="rtl" data-example="sparkline">
    <BaftSparkline label="بازدید روزانه" locale="fa" values={[12, 16, null, 14, 21, 19, 26]}/>
  </div>;
}
`,nt=`import {Component} from '@angular/core';
import {BaftSparklineComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-sparkline-demo', standalone: true, imports: [BaftSparklineComponent], template: \`
  <div lang="fa" dir="rtl" data-example="sparkline">
    <baft-sparkline label="بازدید روزانه" locale="fa" [values]="values"/>
  </div>\`})
export class SparklineDemo {
  readonly values = [12, 16, null, 14, 21, 19, 26];
}
`;function st(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"sparkline",children:e.jsx(H,{label:"Daily visits",locale:"en",values:[12,16,null,14,21,19,26]})})}const it=`import {BaftSparkline} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function SparklineDemo() {
  return <div lang="en" dir="ltr" data-example="sparkline">
    <BaftSparkline label="Daily visits" locale="en" values={[12, 16, null, 14, 21, 19, 26]}/>
  </div>;
}
`,mt=`import {Component} from '@angular/core';
import {BaftSparklineComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-sparkline-demo', standalone: true, imports: [BaftSparklineComponent], template: \`
  <div lang="en" dir="ltr" data-example="sparkline">
    <baft-sparkline label="Daily visits" locale="en" [values]="values"/>
  </div>\`})
export class SparklineDemo {
  readonly values = [12, 16, null, 14, 21, 19, 26];
}
`;function ct(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"copy-button",children:e.jsx(J,{label:"کپی شناسه",locale:"fa",text:"ORD-1042"})})}const pt=`import {BaftCopyButton} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function CopyButtonDemo() {
  return <div lang="fa" dir="rtl" data-example="copy-button">
    <BaftCopyButton label="کپی شناسه" locale="fa" text="ORD-1042"/>
  </div>;
}
`,dt=`import {Component} from '@angular/core';
import {BaftCopyButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-copy-button-demo', standalone: true, imports: [BaftCopyButtonComponent], template: \`
  <div lang="fa" dir="rtl" data-example="copy-button">
    <baft-copy-button label="کپی شناسه" locale="fa" text="ORD-1042"/>
  </div>\`})
export class CopyButtonDemo {}
`;function ut(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"copy-button",children:e.jsx(J,{label:"Copy ID",locale:"en",text:"ORD-1042"})})}const ft=`import {BaftCopyButton} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function CopyButtonDemo() {
  return <div lang="en" dir="ltr" data-example="copy-button">
    <BaftCopyButton label="Copy ID" locale="en" text="ORD-1042"/>
  </div>;
}
`,gt=`import {Component} from '@angular/core';
import {BaftCopyButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-copy-button-demo', standalone: true, imports: [BaftCopyButtonComponent], template: \`
  <div lang="en" dir="ltr" data-example="copy-button">
    <baft-copy-button label="Copy ID" locale="en" text="ORD-1042"/>
  </div>\`})
export class CopyButtonDemo {}
`;function bt(){const[t,a]=n.useState(3);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"number-stepper",children:e.jsx(X,{label:"تعداد کالا",locale:"fa",value:t,min:0,max:10,onValueChange:a})})}const ht=`import {useState} from 'react';
import {BaftNumberStepper} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function NumberStepperDemo() {
  const [value, setValue] = useState(3);
  return <div lang="fa" dir="rtl" data-example="number-stepper">
    <BaftNumberStepper label="تعداد کالا" locale="fa" value={value} min={0} max={10} onValueChange={setValue}/>
  </div>;
}
`,vt=`import {Component, signal} from '@angular/core';
import {BaftNumberStepperComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-number-stepper-demo', standalone: true, imports: [BaftNumberStepperComponent], template: \`
  <div lang="fa" dir="rtl" data-example="number-stepper">
    <baft-number-stepper label="تعداد کالا" locale="fa" [value]="value()" (valueChange)="value.set($event)" [min]="0" [max]="10"/>
  </div>\`})
export class NumberStepperDemo {
  readonly value = signal(3);
}
`;function yt(){const[t,a]=n.useState(3);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"number-stepper",children:e.jsx(X,{label:"Item quantity",locale:"en",value:t,min:0,max:10,onValueChange:a})})}const Ct=`import {useState} from 'react';
import {BaftNumberStepper} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function NumberStepperDemo() {
  const [value, setValue] = useState(3);
  return <div lang="en" dir="ltr" data-example="number-stepper">
    <BaftNumberStepper label="Item quantity" locale="en" value={value} min={0} max={10} onValueChange={setValue}/>
  </div>;
}
`,xt=`import {Component, signal} from '@angular/core';
import {BaftNumberStepperComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-number-stepper-demo', standalone: true, imports: [BaftNumberStepperComponent], template: \`
  <div lang="en" dir="ltr" data-example="number-stepper">
    <baft-number-stepper label="Item quantity" locale="en" [value]="value()" (valueChange)="value.set($event)" [min]="0" [max]="10"/>
  </div>\`})
export class NumberStepperDemo {
  readonly value = signal(3);
}
`;function $(t,a,o,r){return{preview:e.jsx("div",{className:r,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:o}]}}function G(t,a,o,r,l,x){const B=t.split("-").map(P=>P[0].toUpperCase()+P.slice(1)).join(""),re="baft-"+t,L=t==="number-stepper"?"ref-docs-form-example":"ref-docs-display-example";return{usage:a,accessibility:o,example:{...$(...l.slice(0,3),L),english:$(...l.slice(3),L)},frameworkApi:{React:{component:"Baft"+B,members:[...r,...x?.React??[]]},Angular:{component:"Baft"+B+"Component",selector:re,members:[...r,...x?.Angular??[]]},Vue:{component:"Baft"+B,members:[...r,...x?.Vue??[]]}}}}const u=(t,a,o,r)=>({name:t,values:a,description:o,descriptionEn:r}),Bt=u("value / valueChange","number / output<number>","مقدار را در برنامه نگه دارید و تغییر را دریافت کنید.","Keep the value in your app and handle changes."),ua={sparkline:G("sparkline","برای نمایش روند کوتاه یک سری عددی در کنار آمار از نمودار کوچک استفاده کنید. مقدارهای خالی خط را قطع می‌کنند.","خلاصهٔ کمینه، بیشینه و جهت روند برای فناوری کمکی خوانده می‌شود.",[u("label / values / locale","string / readonly (number | null | undefined)[] / string","عنوان، داده‌ها به ترتیب زمانی و زبان نمایش عدد را بدهید. مقدارهای نامعتبر به صورت فاصله نمایش داده می‌شوند.","Provide a label, chronological values and a number-format locale. Invalid values appear as gaps.")],[ot,lt,nt,st,it,mt]),"copy-button":G("copy-button","برای کپی یک متن کوتاه به کلیپ‌بورد از دکمهٔ کپی استفاده کنید. مرورگر باید اجازهٔ دسترسی به کلیپ‌بورد بدهد.","دکمه با صفحه‌کلید فعال می‌شود و نتیجهٔ کپی اعلام می‌شود. در صورت خطا، متن برای کپی دستی قابل انتخاب است.",[u("text / label / locale / disabled","string / string / string / boolean","متن، برچسب اختیاری، زبان و وضعیت غیرفعال را تعیین کنید.","Set the text, optional button label, locale and disabled state.")],[ct,pt,dt,ut,ft,gt])},fa={"number-stepper":G("number-stepper","برای تغییر مقدار عددی با گام‌های مشخص از تنظیم‌گر عدد استفاده کنید. مقدار را در برنامه کنترل کنید.","دکمه‌ها نام قابل خواندن دارند و در مرزها غیرفعال می‌شوند. مقدار جدید اعلام می‌شود.",[u("label / min / max / step","string / number / number / number","عنوان، حدود و اندازهٔ گام را تعیین کنید. حد پایین پیش‌فرض صفر و گام پیش‌فرض یک است.","Set the label, bounds and increment. The default minimum is zero and the default step is one."),u("name / locale / disabled","string / string / boolean","نام فیلد فرم، زبان نمایش و وضعیت غیرفعال را تعیین کنید.","Set the optional form field name, number locale and disabled state.")],[bt,ht,vt,yt,Ct,xt],{React:[u("value / onValueChange","number / (number) => void","مقدار را کنترل و تغییر را دریافت کنید.","Control the value and handle changes.")],Angular:[Bt],Vue:[u("modelValue / update:modelValue","number / event","مقدار را با v-model کنترل کنید.","Control the value with v-model.")]})},kt=["سفارش ۱۰۴۲","سفارش ۱۰۴۳","سفارش ۱۰۴۸"];function Rt(){const[t,a]=n.useState(""),o=kt.filter(r=>r.includes(t.trim()));return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(Y,{label:"جست‌وجوی سفارش",locale:"fa",placeholder:"شماره سفارش",hint:"برای پاک کردن جست‌وجو، کلید گریز را بزنید.",value:t,onValueChange:a}),o.length?e.jsx("ul",{children:o.map(r=>e.jsx("li",{children:e.jsx("bdi",{children:r})},r))}):e.jsx("p",{role:"status",children:"سفارشی پیدا نشد."})]})}const St=["Order 1042","Order 1043","Order 1048"];function wt(){const[t,a]=n.useState(""),o=St.filter(r=>r.includes(t.trim()));return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx(Y,{label:"Search orders",locale:"en",placeholder:"Order number",hint:"Press Escape to clear the search.",value:t,onValueChange:a}),o.length?e.jsx("ul",{children:o.map(r=>e.jsx("li",{children:e.jsx("bdi",{children:r})},r))}):e.jsx("p",{role:"status",children:"No matching orders."})]})}const Dt=`import {useState} from 'react';
import {BaftSearchInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/search-input.css';

const orders = ["سفارش ۱۰۴۲","سفارش ۱۰۴۳","سفارش ۱۰۴۸"];
export default function SearchInputExample() {
  const [query, setQuery] = useState('');
  const results = orders.filter(order => order.includes(query.trim()));
  return <div lang="fa" dir="rtl"><BaftSearchInput label="جست‌وجوی سفارش" locale="fa" placeholder="شماره سفارش" hint="برای پاک کردن جست‌وجو، کلید گریز را بزنید." value={query} onValueChange={setQuery}/>
    {results.length ? <ul>{results.map(order => <li key={order}><bdi>{order}</bdi></li>)}</ul> : <p role="status">سفارشی پیدا نشد.</p>}</div>;
}
`,It=`import {useState} from 'react';
import {BaftSearchInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/search-input.css';

const orders = ["Order 1042","Order 1043","Order 1048"];
export default function SearchInputEnglishExample() {
  const [query, setQuery] = useState('');
  const results = orders.filter(order => order.includes(query.trim()));
  return <div lang="en" dir="ltr"><BaftSearchInput label="Search orders" locale="en" placeholder="Order number" hint="Press Escape to clear the search." value={query} onValueChange={setQuery}/>
    {results.length ? <ul>{results.map(order => <li key={order}><bdi>{order}</bdi></li>)}</ul> : <p role="status">No matching orders.</p>}</div>;
}
`,At=`import {Component, computed, signal} from '@angular/core';
import {BaftSearchInputComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-search-input-example', standalone: true, imports: [BaftSearchInputComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-search-input label="جست‌وجوی سفارش" locale="fa" placeholder="شماره سفارش" hint="برای پاک کردن جست‌وجو، کلید گریز را بزنید."
    [value]="query()" (valueChange)="query.set($event)" />
    @if (results().length) {<ul>@for (order of results(); track order) {<li><bdi>{{order}}</bdi></li>}</ul>}
    @else {<p role="status">سفارشی پیدا نشد.</p>}\`})
export default class SearchInputExampleComponent {
  readonly query = signal('');
  private readonly orders = ["سفارش ۱۰۴۲","سفارش ۱۰۴۳","سفارش ۱۰۴۸"];
  readonly results = computed(() => this.orders.filter(order => order.includes(this.query().trim())));
}
`,Vt=`import {Component, computed, signal} from '@angular/core';
import {BaftSearchInputComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-search-input-example-en', standalone: true, imports: [BaftSearchInputComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-search-input label="Search orders" locale="en" placeholder="Order number" hint="Press Escape to clear the search."
    [value]="query()" (valueChange)="query.set($event)" />
    @if (results().length) {<ul>@for (order of results(); track order) {<li><bdi>{{order}}</bdi></li>}</ul>}
    @else {<p role="status">No matching orders.</p>}\`})
export default class SearchInputEnglishExampleComponent {
  readonly query = signal('');
  private readonly orders = ["Order 1042","Order 1043","Order 1048"];
  readonly results = computed(() => this.orders.filter(order => order.includes(this.query().trim())));
}
`;function jt(){const[t,a]=n.useState(null);return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(Z,{label:"امتیازهای مشتریان",locale:"fa",counts:[2,4,7,18,29],selectable:!0,selectedRating:t,onSelectedRatingChange:a})})}function Ft(){const[t,a]=n.useState(null);return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(Z,{label:"Customer ratings",locale:"en",counts:[2,4,7,18,29],selectable:!0,selectedRating:t,onSelectedRatingChange:a})})}const Et=`import {useState} from 'react';
import {BaftRatingDistribution} from '../../react';
import '../../styles/tokens.css';
import '../../styles/rating-distribution.css';

export default function RatingDistributionExample() {
  const [rating, setRating] = useState<number | null>(null);
  return <div lang="fa" dir="rtl"><BaftRatingDistribution label="امتیازهای مشتریان" locale="fa" counts={[2, 4, 7, 18, 29]}
    selectable selectedRating={rating} onSelectedRatingChange={setRating}/></div>;
}
`,Gt=`import {useState} from 'react';
import {BaftRatingDistribution} from '../../react';
import '../../styles/tokens.css';
import '../../styles/rating-distribution.css';

export default function RatingDistributionEnglishExample() {
  const [rating, setRating] = useState<number | null>(null);
  return <div lang="en" dir="ltr"><BaftRatingDistribution label="Customer ratings" locale="en" counts={[2, 4, 7, 18, 29]}
    selectable selectedRating={rating} onSelectedRatingChange={setRating}/></div>;
}
`,Lt=`import {Component, signal} from '@angular/core';
import {BaftRatingDistributionComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-rating-distribution-example', standalone: true, imports: [BaftRatingDistributionComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-rating-distribution label="امتیازهای مشتریان" locale="fa"
    [counts]="counts" [selectable]="true" [selectedRating]="rating()" (selectedRatingChange)="rating.set($event)" />\`})
export default class RatingDistributionExampleComponent {
  readonly counts = [2, 4, 7, 18, 29];
  readonly rating = signal<number | null>(null);
}
`,Pt=`import {Component, signal} from '@angular/core';
import {BaftRatingDistributionComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-rating-distribution-example-en', standalone: true, imports: [BaftRatingDistributionComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-rating-distribution label="Customer ratings" locale="en"
    [counts]="counts" [selectable]="true" [selectedRating]="rating()" (selectedRatingChange)="rating.set($event)" />\`})
export default class RatingDistributionEnglishExampleComponent {
  readonly counts = [2, 4, 7, 18, 29];
  readonly rating = signal<number | null>(null);
}
`,y=(t,a,o,r=!1)=>({preview:e.jsx("div",{className:r?"ref-docs-display-example":"ref-docs-form-example",children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:o}]}),i=(t,a,o,r)=>({name:t,values:a,description:o,descriptionEn:r}),j=[i("label / placeholder / hint / locale","string","برچسب، راهنما و زبان فیلد را تعیین کنید.","Set the label, placeholder, hint and locale."),i("disabled / name","boolean / string","وضعیت غیرفعال و نام فیلد فرم را تعیین کنید.","Set the disabled state and form field name.")],O=t=>i(t,"string / event","متن جست‌وجو را از رویداد تغییر دریافت کنید.","Read the query through the change event."),c=[i("counts","readonly number[]","تعداد امتیازها را از یک ستاره تا بیشترین امتیاز وارد کنید.","Provide counts from one star through the maximum rating."),i("selectable / selectedRating","boolean / number | null","برای فیلتر اختیاری، انتخاب و مقدار آن را کنترل کنید.","Enable optional filtering and control the selected rating."),i("selectedRatingChange","event","انتخاب یا پاک‌شدن فیلتر را دریافت کنید.","Receive the selected rating or null when cleared."),i("label / locale / dir","string","عنوان، زبان و جهت نمایش را تعیین کنید.","Set the title, locale and reading direction.")],ga={usage:"برای جست‌وجوی محلی یا سمت سرور، متن فیلد را به وضعیت برنامه متصل کنید. دکمهٔ پاک‌کردن و کلید گریز متن را پاک می‌کنند.",accessibility:"فیلد برچسب آشکار دارد. دکمهٔ پاک‌کردن فوکوس را به فیلد برمی‌گرداند.",example:{...y(Rt,Dt,At),english:y(wt,It,Vt)},frameworkApi:{React:{component:"BaftSearchInput",members:[...j,O("value / onValueChange")]},Angular:{component:"BaftSearchInputComponent",selector:"baft-search-input",members:[...j,O("value / valueChange")]},Vue:{component:"BaftSearchInput",members:[...j,i("modelValue / update:modelValue","string / event","از v-model برای متن استفاده کنید.","Bind the query with v-model.")]}}},ba={usage:"تعداد امتیازها، میانگین و سهم هر امتیاز را نمایش دهید. در حالت انتخابی می‌توان یک امتیاز را برای فیلتر برگزید.",accessibility:"تعداد و درصد کنار هر نوار خوانده می‌شوند. دکمه‌های فیلتر وضعیت انتخاب‌شده را اعلام می‌کنند.",example:{...y(jt,Et,Lt,!0),english:y(Ft,Gt,Pt,!0)},frameworkApi:{React:{component:"BaftRatingDistribution",members:[c[3],c[0],c[1],{...c[2],name:"onSelectedRatingChange"}]},Angular:{component:"BaftRatingDistributionComponent",selector:"baft-rating-distribution",members:c},Vue:{component:"BaftRatingDistribution",members:[c[3],c[0],c[1],i("update:selectedRating","event","از v-model:selected-rating استفاده کنید.","Bind the selection with v-model:selected-rating.")]}}},$t={src:"./assets/gallery-art/parcel-before.svg",alt:"بستهٔ باز",label:"قبل"},Ot={src:"./assets/gallery-art/parcel.svg",alt:"بستهٔ مهروموم‌شده",label:"بعد"};function Nt(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"image-compare",children:e.jsx(_,{label:"مقایسهٔ بسته‌بندی",locale:"fa",before:$t,after:Ot})})}const Wt=`import {BaftImageCompare} from '../../react';
import '../../styles/tokens.css';
import '../../styles/image-compare.css';

// Use two images with the same framing and dimensions.
const before = {"src":"./assets/gallery-art/parcel-before.svg","alt":"بستهٔ باز","label":"قبل"};
const after = {"src":"./assets/gallery-art/parcel.svg","alt":"بستهٔ مهروموم‌شده","label":"بعد"};

export function ImageCompareDemo() {
  return <div lang="fa" dir="rtl" data-example="image-compare">
    <BaftImageCompare label="مقایسهٔ بسته‌بندی" locale="fa" before={before} after={after}/>
  </div>;
}
`,qt=`import {Component} from '@angular/core';
import {BaftImageCompareComponent} from '../../angular';

// Load styles/tokens.css and styles/image-compare.css globally.
@Component({
  selector: 'app-docs-image-compare-demo', standalone: true, imports: [BaftImageCompareComponent],
  template: \`<div lang="fa" dir="rtl" data-example="image-compare">
    <baft-image-compare label="مقایسهٔ بسته‌بندی" locale="fa" [before]="before" [after]="after"/>
  </div>\`,
})
export class ImageCompareDemo {
  readonly before = {"src":"./assets/gallery-art/parcel-before.svg","alt":"بستهٔ باز","label":"قبل"};
  readonly after = {"src":"./assets/gallery-art/parcel.svg","alt":"بستهٔ مهروموم‌شده","label":"بعد"};
}
`,Mt={src:"./assets/gallery-art/parcel-before.svg",alt:"Open parcel",label:"Before"},zt={src:"./assets/gallery-art/parcel.svg",alt:"Sealed parcel",label:"After"};function Ut(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"image-compare",children:e.jsx(_,{label:"Packaging comparison",locale:"en",before:Mt,after:zt})})}const Tt=`import {BaftImageCompare} from '../../react';
import '../../styles/tokens.css';
import '../../styles/image-compare.css';

// Use two images with the same framing and dimensions.
const before = {"src":"./assets/gallery-art/parcel-before.svg","alt":"Open parcel","label":"Before"};
const after = {"src":"./assets/gallery-art/parcel.svg","alt":"Sealed parcel","label":"After"};

export function ImageCompareDemo() {
  return <div lang="en" dir="ltr" data-example="image-compare">
    <BaftImageCompare label="Packaging comparison" locale="en" before={before} after={after}/>
  </div>;
}
`,Qt=`import {Component} from '@angular/core';
import {BaftImageCompareComponent} from '../../angular';

// Load styles/tokens.css and styles/image-compare.css globally.
@Component({
  selector: 'app-docs-image-compare-demo', standalone: true, imports: [BaftImageCompareComponent],
  template: \`<div lang="en" dir="ltr" data-example="image-compare">
    <baft-image-compare label="Packaging comparison" locale="en" [before]="before" [after]="after"/>
  </div>\`,
})
export class ImageCompareDemo {
  readonly before = {"src":"./assets/gallery-art/parcel-before.svg","alt":"Open parcel","label":"Before"};
  readonly after = {"src":"./assets/gallery-art/parcel.svg","alt":"Sealed parcel","label":"After"};
}
`;function Kt(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"copy-field",children:e.jsx(ee,{label:"شناسهٔ سفارش",value:"ORD-1042",locale:"fa"})})}const Ht=`import {BaftCopyField} from '../../react';
import '../../styles/tokens.css';
import '../../styles/copy-field.css';

export function CopyFieldDemo() {
  return <div lang="fa" dir="rtl" data-example="copy-field">
    <BaftCopyField label="شناسهٔ سفارش" value="ORD-1042" locale="fa"/>
  </div>;
}
`,Jt=`import {Component} from '@angular/core';
import {BaftCopyFieldComponent} from '../../angular';

// Load styles/tokens.css and styles/copy-field.css globally.
@Component({
  selector: 'app-docs-copy-field-demo', standalone: true, imports: [BaftCopyFieldComponent],
  template: \`<div lang="fa" dir="rtl" data-example="copy-field">
    <baft-copy-field label="شناسهٔ سفارش" value="ORD-1042" locale="fa"/>
  </div>\`,
})
export class CopyFieldDemo {}
`;function Xt(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"copy-field",children:e.jsx(ee,{label:"Order ID",value:"ORD-1042",locale:"en"})})}const Yt=`import {BaftCopyField} from '../../react';
import '../../styles/tokens.css';
import '../../styles/copy-field.css';

export function CopyFieldDemo() {
  return <div lang="en" dir="ltr" data-example="copy-field">
    <BaftCopyField label="Order ID" value="ORD-1042" locale="en"/>
  </div>;
}
`,Zt=`import {Component} from '@angular/core';
import {BaftCopyFieldComponent} from '../../angular';

// Load styles/tokens.css and styles/copy-field.css globally.
@Component({
  selector: 'app-docs-copy-field-demo', standalone: true, imports: [BaftCopyFieldComponent],
  template: \`<div lang="en" dir="ltr" data-example="copy-field">
    <baft-copy-field label="Order ID" value="ORD-1042" locale="en"/>
  </div>\`,
})
export class CopyFieldDemo {}
`,C=(t,a,o,r)=>({preview:e.jsx("div",{className:r,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:o}]}),d=(t,a,o,r)=>({name:t,values:a,description:o,descriptionEn:r}),F=[d("label / before / after","string / BaftCompareImage / BaftCompareImage","عنوان و دو تصویر با نشانی، متن جایگزین و برچسب بدهید. تصاویر را با قاب یکسان آماده کنید.","Provide a title and two images with a URL, alternative text and label. Use matching image framing."),d("value / defaultValue","number","درصد تصویر اول را از صفر تا صد کنترل کنید. مقدار پیش‌فرض ۵۰ است.","Set the first image percentage from 0 to 100. The default is 50."),d("locale / disabled","string / boolean","زبان و غیرفعال‌بودن کنترل را تعیین کنید.","Set the language or disable the control.")],E=[d("label / value","string / string","برچسب و مقدار فقط‌خواندنی را بدهید. در صورت شکست کپی، متن انتخاب می‌شود.","Provide a label and a read-only value. Failed clipboard access selects the text for manual copying."),d("locale / copyLabel","string / string","زبان پیام و عنوان دلخواه دکمهٔ کپی را تعیین کنید.","Set the message language or a custom copy button label.")],N="ref-docs-display-example",W="ref-docs-form-example",ha={usage:"دو تصویر هم‌قاب را با حرکت مرز روی تصویر یا با کنترل بازه مقایسه کنید. مقدار نشان‌دهندهٔ درصد تصویر اول است.",accessibility:"هر دو تصویر متن جایگزین دارند. کنترل بومی با کیبورد کار می‌کند و درصد تصویر اول را اعلام می‌کند.",example:{...C(Nt,Wt,qt,N),english:C(Ut,Tt,Qt,N)},frameworkApi:{React:{component:"BaftImageCompare",members:[...F,d("onValueChange","callback","تغییر درصد را دریافت کنید.","Receive percentage changes.")]},Angular:{component:"BaftImageCompareComponent",selector:"baft-image-compare",members:[...F,d("valueChange","output","تغییر درصد را دریافت کنید.","Receive percentage changes.")]},Vue:{component:"BaftImageCompare",members:[...F,d("v-model:value","number","درصد را با v-model کنترل کنید.","Bind the percentage with v-model:value.")]}}},va={usage:"مقداری فقط‌خواندنی را همراه با دکمهٔ کپی نمایش دهید. در صورت شکست دسترسی به کلیپ‌بورد، متن برای کپی دستی انتخاب می‌شود.",accessibility:"فیلد برچسب قابل‌مشاهده دارد. نتیجهٔ کپی در ناحیهٔ وضعیت اعلام می‌شود و متن را می‌توان دستی کپی کرد.",example:{...C(Kt,Ht,Jt,W),english:C(Xt,Yt,Zt,W)},frameworkApi:{React:{component:"BaftCopyField",members:E},Angular:{component:"BaftCopyFieldComponent",selector:"baft-copy-field",members:E},Vue:{component:"BaftCopyField",members:E}}};export{fa as a,va as b,la as c,ua as d,ca as e,pa as f,da as g,na as h,ba as i,ha as j,ma as p,sa as r,ga as s,ia as w};
