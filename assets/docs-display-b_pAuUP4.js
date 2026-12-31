import{j as e,r as n,B as E,J as Q,H as X,G as _,F as ee,S as te,E as ae,W as re,C as ne,A as oe,z as le}from"./index-CiUkMM5x.js";import{b as Pe,d as Ie,e as Fe,w as Le,g as Ne,h as Oe}from"./docs-search-ratings-B9LDz8JR.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{k as se,j as ie,i as ce,h as de,g as pe,c as me,f as ue,e as he,d as fe,n as ge,B as be,m as ve,l as ye,p as xe,o as v,b as Ce,a as ke}from"./comparison-table-C0FrPm_q.js";import{a as $e,b as ze,d as He}from"./docs-cohort-bump-Do9vwCOV.js";import{a as Be}from"./split-pane-CaVuJEIU.js";import{a as Ge,s as Ue}from"./docs-schedule-command-TPDeEx6o.js";import{c as Me}from"./docs-carousel-drawer-BoHlxIVl.js";import{m as Ve}from"./docs-more-CeflBwhi.js";import{D as We}from"./docs-component-guide-DvjPqJMg.js";import{j as y,h as we,g as x,f as Se}from"./copy-button-Ba1YPnMA.js";import"./password-input-DFr2KAT3.js";import"./password-input-Bqn8O4Le.js";import"./control-locale-BDvF_iUQ.js";import"./comparison-table-FivZk2rW.js";import"./bump-chart-Cq4vRJHb.js";import"./cohort-table-DRwCjiMu.js";import"./command-palette-OzhvNgsA.js";import"./clipboard-eHCfDiAZ.js";import"./tree-view-bv1lQniQ.js";import"./tree-view-Do1XWab3.js";import"./carousel-K-mUexGW.js";import"./drawer-BNeiGTHg.js";import"./tooltip-pSjtJkxA.js";import"./tooltip-DNeWT2Jj.js";import"./anchored-panel-iCbLXelI.js";import"./tabs-BlaHRODz.js";import"./tabs-DDIEm6ar.js";import"./messages-CLo2Nvjs.js";import"./range-slider-CFFiNKGl.js";const qe=[{label:"بازدیدکنندگان",value:1200},{label:"مشاهده محصول",value:820},{label:"تسویه حساب",value:310},{label:"سفارش",value:240}];function Ke(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(se,{label:"قیف تبدیل سفارش",locale:"fa",stages:qe})})}const Ze=[{label:"Visitors",value:1200},{label:"Product views",value:820},{label:"Checkout",value:310},{label:"Orders",value:240}];function Ye(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(se,{label:"Order conversion funnel",locale:"en",stages:Ze})})}const Je=`import {BaftFunnelChart, type BaftFunnelStage} from '../../react';
import '../../styles/tokens.css';
import '../../styles/comparison-charts.css';

const data: BaftFunnelStage[] = [
  {
    "label": "بازدیدکنندگان",
    "value": 1200
  },
  {
    "label": "مشاهده محصول",
    "value": 820
  },
  {
    "label": "تسویه حساب",
    "value": 310
  },
  {
    "label": "سفارش",
    "value": 240
  }
];

export function FunnelChartDemo() {
  return <div lang="fa" dir="rtl"><BaftFunnelChart label="قیف تبدیل سفارش" locale="fa" stages={data}/></div>;
}
`,Qe=`import {BaftFunnelChart, type BaftFunnelStage} from '../../react';
import '../../styles/tokens.css';
import '../../styles/comparison-charts.css';

const data: BaftFunnelStage[] = [
  {
    "label": "Visitors",
    "value": 1200
  },
  {
    "label": "Product views",
    "value": 820
  },
  {
    "label": "Checkout",
    "value": 310
  },
  {
    "label": "Orders",
    "value": 240
  }
];

export function FunnelChartDemo() {
  return <div lang="en" dir="ltr"><BaftFunnelChart label="Order conversion funnel" locale="en" stages={data}/></div>;
}
`,Xe=`import {Component} from '@angular/core';
import {BaftFunnelChartComponent, type BaftFunnelStage} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-funnel-chart-demo', standalone: true, imports: [BaftFunnelChartComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-funnel-chart label="قیف تبدیل سفارش" locale="fa" [stages]="data" />\`})
export class FunnelChartDemoComponent {
  readonly data: BaftFunnelStage[] = [
  {
    "label": "بازدیدکنندگان",
    "value": 1200
  },
  {
    "label": "مشاهده محصول",
    "value": 820
  },
  {
    "label": "تسویه حساب",
    "value": 310
  },
  {
    "label": "سفارش",
    "value": 240
  }
];
}
`,_e=`import {Component} from '@angular/core';
import {BaftFunnelChartComponent, type BaftFunnelStage} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-funnel-chart-demo', standalone: true, imports: [BaftFunnelChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-funnel-chart label="Order conversion funnel" locale="en" [stages]="data" />\`})
export class FunnelChartDemoComponent {
  readonly data: BaftFunnelStage[] = [
  {
    "label": "Visitors",
    "value": 1200
  },
  {
    "label": "Product views",
    "value": 820
  },
  {
    "label": "Checkout",
    "value": 310
  },
  {
    "label": "Orders",
    "value": 240
  }
];
}
`,et=[{label:"ضعیف",end:40,tone:"low"},{label:"متوسط",end:70,tone:"medium"},{label:"خوب",end:100,tone:"high"}];function tt(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(ie,{label:"عملکرد تحویل",locale:"fa",bands:et,value:72,target:80})})}const at=[{label:"Low",end:40,tone:"low"},{label:"Fair",end:70,tone:"medium"},{label:"Good",end:100,tone:"high"}];function rt(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(ie,{label:"Delivery performance",locale:"en",bands:at,value:72,target:80})})}const nt=`import {BaftBulletChart, type BaftBulletBand} from '../../react';
import '../../styles/tokens.css';
import '../../styles/comparison-charts.css';

const data: BaftBulletBand[] = [
  {
    "label": "ضعیف",
    "end": 40,
    "tone": "low"
  },
  {
    "label": "متوسط",
    "end": 70,
    "tone": "medium"
  },
  {
    "label": "خوب",
    "end": 100,
    "tone": "high"
  }
];

export function BulletChartDemo() {
  return <div lang="fa" dir="rtl"><BaftBulletChart label="عملکرد تحویل" locale="fa" bands={data} value={72} target={80}/></div>;
}
`,ot=`import {BaftBulletChart, type BaftBulletBand} from '../../react';
import '../../styles/tokens.css';
import '../../styles/comparison-charts.css';

const data: BaftBulletBand[] = [
  {
    "label": "Low",
    "end": 40,
    "tone": "low"
  },
  {
    "label": "Fair",
    "end": 70,
    "tone": "medium"
  },
  {
    "label": "Good",
    "end": 100,
    "tone": "high"
  }
];

export function BulletChartDemo() {
  return <div lang="en" dir="ltr"><BaftBulletChart label="Delivery performance" locale="en" bands={data} value={72} target={80}/></div>;
}
`,lt=`import {Component} from '@angular/core';
import {BaftBulletChartComponent, type BaftBulletBand} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-bullet-chart-demo', standalone: true, imports: [BaftBulletChartComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-bullet-chart label="عملکرد تحویل" locale="fa" [bands]="data" [value]="72" [target]="80" />\`})
export class BulletChartDemoComponent {
  readonly data: BaftBulletBand[] = [
  {
    "label": "ضعیف",
    "end": 40,
    "tone": "low"
  },
  {
    "label": "متوسط",
    "end": 70,
    "tone": "medium"
  },
  {
    "label": "خوب",
    "end": 100,
    "tone": "high"
  }
];
}
`,st=`import {Component} from '@angular/core';
import {BaftBulletChartComponent, type BaftBulletBand} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-bullet-chart-demo', standalone: true, imports: [BaftBulletChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-bullet-chart label="Delivery performance" locale="en" [bands]="data" [value]="72" [target]="80" />\`})
export class BulletChartDemoComponent {
  readonly data: BaftBulletBand[] = [
  {
    "label": "Low",
    "end": 40,
    "tone": "low"
  },
  {
    "label": "Fair",
    "end": 70,
    "tone": "medium"
  },
  {
    "label": "Good",
    "end": 100,
    "tone": "high"
  }
];
}
`,C=(t,a,r)=>({preview:e.jsx("div",{className:"ref-docs-display-example",children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}),k=(t,a,r,l)=>({name:t,values:a,description:r,descriptionEn:l}),je=[k("label / description / locale / dir","string","عنوان، توضیح، زبان و جهت نمودار را تعیین کنید.","Set the title, description, language and direction.")],F=[k("stages","BaftFunnelStage[]","مراحل را با مقدارهای نامنفی و نزولی وارد کنید.","Provide stages with non-negative, non-increasing values."),...je],L=[k("value / target / min / max","number","مقدار واقعی، هدف و حدود مقیاس را تعیین کنید.","Set the actual value, target and scale bounds."),k("bands","BaftBulletBand[]","بازه‌های اختیاری را با حد پایان صعودی و tone مشخص کنید.","Provide optional bands with ascending end values and a tone of low, medium or high."),...je],it={usage:"برای مقایسهٔ مراحل تبدیل، تعداد اعضای هر مرحله را به‌ترتیب وارد کنید. مقدارها باید نامنفی و غیرصعودی باشند.",accessibility:"نام، مقدار، سهم از مرحلهٔ آغاز و نرخ تبدیل از مرحلهٔ قبل به‌صورت متن نمایش داده می‌شوند.",example:{...C(Ke,Je,Xe),english:C(Ye,Qe,_e)},frameworkApi:{React:{component:"BaftFunnelChart",members:F},Angular:{component:"BaftFunnelChartComponent",selector:"baft-funnel-chart",members:F},Vue:{component:"BaftFunnelChart",members:F}}},ct={usage:"مقدار واقعی را با یک هدف روی مقیاس مشترک مقایسه کنید. مقدارهای خارج از مقیاس در نمودار محدود و با متن مشخص می‌شوند.",accessibility:"مقدار واقعی، هدف، حدود مقیاس و بازه‌های کیفیت به‌صورت متن در دسترس هستند.",example:{...C(tt,nt,lt),english:C(rt,ot,st)},frameworkApi:{React:{component:"BaftBulletChart",members:L},Angular:{component:"BaftBulletChartComponent",selector:"baft-bullet-chart",members:L},Vue:{component:"BaftBulletChart",members:L}}},dt=[8,9,10,10,11,12,13,14,14,15,17,18,21,23,26];function pt(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(ce,{label:"توزیع زمان تحویل",locale:"fa",values:dt,binCount:5})})}const mt=[8,9,10,10,11,12,13,14,14,15,17,18,21,23,26];function ut(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(ce,{label:"Delivery time distribution",locale:"en",values:mt,binCount:5})})}const ht=`import {BaftHistogramChart} from '../../react';
import '../../styles/tokens.css';
import '../../styles/histogram-chart.css';

const values = [8, 9, 10, 10, 11, 12, 13, 14, 14, 15, 17, 18, 21, 23, 26];
export default function HistogramChartExample() {
  return <div lang="fa" dir="rtl"><BaftHistogramChart label="توزیع زمان تحویل" locale="fa" values={values} binCount={5}/></div>;
}
`,ft=`import {BaftHistogramChart} from '../../react';
import '../../styles/tokens.css';
import '../../styles/histogram-chart.css';

const values = [8, 9, 10, 10, 11, 12, 13, 14, 14, 15, 17, 18, 21, 23, 26];
export default function HistogramChartExample() {
  return <div lang="en" dir="ltr"><BaftHistogramChart label="Delivery time distribution" locale="en" values={values} binCount={5}/></div>;
}
`,gt=`import {Component} from '@angular/core';
import {BaftHistogramChartComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-histogram-chart-example', standalone: true, imports: [BaftHistogramChartComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-histogram-chart label="توزیع زمان تحویل" locale="fa" [values]="values" [binCount]="5" />\`})
export default class HistogramChartExampleComponent {
  readonly values = [8, 9, 10, 10, 11, 12, 13, 14, 14, 15, 17, 18, 21, 23, 26];
}
`,bt=`import {Component} from '@angular/core';
import {BaftHistogramChartComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-histogram-chart-example-en', standalone: true, imports: [BaftHistogramChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-histogram-chart label="Delivery time distribution" locale="en" [values]="values" [binCount]="5" />\`})
export default class HistogramChartEnglishExampleComponent {
  readonly values = [8, 9, 10, 10, 11, 12, 13, 14, 14, 15, 17, 18, 21, 23, 26];
}
`,vt={min:8,q1:11,median:14,q3:18,max:23,outliers:[26]};function yt(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(de,{label:"توزیع زمان تحویل",locale:"fa",summary:vt})})}const xt={min:8,q1:11,median:14,q3:18,max:23,outliers:[26]};function Ct(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(de,{label:"Delivery time summary",locale:"en",summary:xt})})}const kt=`import {BaftBoxPlot, type BaftBoxSummary} from '../../react';
import '../../styles/tokens.css';
import '../../styles/box-plot.css';

const summary: BaftBoxSummary = {min: 8, q1: 11, median: 14, q3: 18, max: 23, outliers: [26]};
export default function BoxPlotExample() {
  return <div lang="fa" dir="rtl"><BaftBoxPlot label="توزیع زمان تحویل" locale="fa" summary={summary}/></div>;
}
`,Bt=`import {BaftBoxPlot, type BaftBoxSummary} from '../../react';
import '../../styles/tokens.css';
import '../../styles/box-plot.css';

const summary: BaftBoxSummary = {min: 8, q1: 11, median: 14, q3: 18, max: 23, outliers: [26]};
export default function BoxPlotExample() {
  return <div lang="en" dir="ltr"><BaftBoxPlot label="Delivery time summary" locale="en" summary={summary}/></div>;
}
`,wt=`import {Component} from '@angular/core';
import {BaftBoxPlotComponent, type BaftBoxSummary} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-box-plot-example', standalone: true, imports: [BaftBoxPlotComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-box-plot label="توزیع زمان تحویل" locale="fa" [summary]="summary" />\`})
export default class BoxPlotExampleComponent {
  readonly summary: BaftBoxSummary = {min: 8, q1: 11, median: 14, q3: 18, max: 23, outliers: [26]};
}
`,St=`import {Component} from '@angular/core';
import {BaftBoxPlotComponent, type BaftBoxSummary} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-box-plot-example-en', standalone: true, imports: [BaftBoxPlotComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-box-plot label="Delivery time summary" locale="en" [summary]="summary" />\`})
export default class BoxPlotEnglishExampleComponent {
  readonly summary: BaftBoxSummary = {min: 8, q1: 11, median: 14, q3: 18, max: 23, outliers: [26]};
}
`,B=(t,a,r)=>({preview:e.jsx("div",{className:"ref-docs-display-example",children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}),Y=(t,a,r,l)=>({name:t,values:a,description:r,descriptionEn:l}),Ae=[Y("label / description / locale / dir","string","عنوان، توضیح، زبان و جهت را تعیین کنید.","Set the title, description, locale and direction.")],N=[Y("values / binCount","readonly number[] / number","داده‌های متناهی و تعداد بازه از ۱ تا ۴۰ را بدهید. پیش‌فرض ۸ است.","Provide finite samples and 1–40 bins. The default is 8."),...Ae],O=[Y("summary","BaftBoxSummary","حدها، چارک‌ها، میانه و داده‌های پرت اختیاری را وارد کنید.","Provide ordered whiskers, quartiles, median and optional outliers."),...Ae],jt={usage:"توزیع فراوانی داده‌های عددی را در بازه‌های هم‌عرض نمایش دهید. جدول هر بازه از نمودار باز می‌شود.",accessibility:"داده‌های هر بازه در جدول قابل بازکردن در دسترس هستند. حد پایین و حد بالای آخرین بازه شامل می‌شوند.",example:{...B(pt,ht,gt),english:B(ut,ft,bt)},frameworkApi:{React:{component:"BaftHistogramChart",members:N},Angular:{component:"BaftHistogramChartComponent",selector:"baft-histogram-chart",members:N},Vue:{component:"BaftHistogramChart",members:N}}},At={usage:"خلاصهٔ پنج‌عددی و داده‌های پرت را برای مقایسهٔ پراکندگی نمایش دهید. مقدارهای خلاصه باید به‌ترتیب باشند.",accessibility:"حدها، چارک‌ها، میانه و داده‌های پرت به‌صورت متن در کنار نمودار نمایش داده می‌شوند.",example:{...B(yt,kt,wt),english:B(Ct,Bt,St)},frameworkApi:{React:{component:"BaftBoxPlot",members:O},Angular:{component:"BaftBoxPlotComponent",selector:"baft-box-plot",members:O},Vue:{component:"BaftBoxPlot",members:O}}},Tt=[{x:2,y:12},{x:4,y:19},{x:6,y:17},{x:8,y:28},{x:10,y:31}];function Et(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(pe,{label:"نمودار زمان و مسافت تحویل",locale:"fa",xLabel:"مسافت (کیلومتر)",yLabel:"زمان (دقیقه)",points:Tt})})}const Rt=[{x:2,y:12},{x:4,y:19},{x:6,y:17},{x:8,y:28},{x:10,y:31}];function Dt(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(pe,{label:"Delivery time and distance",locale:"en",xLabel:"Distance (km)",yLabel:"Time (minutes)",points:Rt})})}const Pt=`import {BaftScatterPlot, type BaftScatterPoint} from '../../react';
import '../../styles/tokens.css';
import '../../styles/scatter-plot.css';

const points: readonly BaftScatterPoint[] = [{"x":2,"y":12},{"x":4,"y":19},{"x":6,"y":17},{"x":8,"y":28},{"x":10,"y":31}];
export default function ScatterPlotExample() {
  return <div lang="fa" dir="rtl"><BaftScatterPlot label="نمودار زمان و مسافت تحویل" locale="fa" xLabel="مسافت (کیلومتر)" yLabel="زمان (دقیقه)" points={points}/></div>;
}
`,It=`import {BaftScatterPlot, type BaftScatterPoint} from '../../react';
import '../../styles/tokens.css';
import '../../styles/scatter-plot.css';

const points: readonly BaftScatterPoint[] = [{"x":2,"y":12},{"x":4,"y":19},{"x":6,"y":17},{"x":8,"y":28},{"x":10,"y":31}];
export default function ScatterPlotEnglishExample() {
  return <div lang="en" dir="ltr"><BaftScatterPlot label="Delivery time and distance" locale="en" xLabel="Distance (km)" yLabel="Time (minutes)" points={points}/></div>;
}
`,Ft=`import {Component} from '@angular/core';
import {BaftScatterPlotComponent, type BaftScatterPoint} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-scatter-plot-example', standalone: true, imports: [BaftScatterPlotComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-scatter-plot label="نمودار زمان و مسافت تحویل" locale="fa" xLabel="مسافت (کیلومتر)" yLabel="زمان (دقیقه)" [points]="points" />\`})
export default class ScatterPlotExampleComponent {
  readonly points: readonly BaftScatterPoint[] = [{"x":2,"y":12},{"x":4,"y":19},{"x":6,"y":17},{"x":8,"y":28},{"x":10,"y":31}];
}
`,Lt=`import {Component} from '@angular/core';
import {BaftScatterPlotComponent, type BaftScatterPoint} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-scatter-plot-example-en', standalone: true, imports: [BaftScatterPlotComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-scatter-plot label="Delivery time and distance" locale="en" xLabel="Distance (km)" yLabel="Time (minutes)" [points]="points" />\`})
export default class ScatterPlotEnglishExampleComponent {
  readonly points: readonly BaftScatterPoint[] = [{"x":2,"y":12},{"x":4,"y":19},{"x":6,"y":17},{"x":8,"y":28},{"x":10,"y":31}];
}
`,Nt=[{id:"basic",label:"پایه"},{id:"pro",label:"حرفه‌ای"},{id:"team",label:"تیمی"}],Ot=[{id:"storage",label:"فضای ذخیره‌سازی",values:{basic:"10 GB",pro:"100 GB",team:"500 GB"}},{id:"support",label:"پشتیبانی ویژه",values:{basic:!1,pro:!0,team:!0}}];function $t(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(me,{label:"مقایسهٔ طرح‌ها",locale:"fa",columns:Nt,rows:Ot})})}const zt=[{id:"basic",label:"Basic"},{id:"pro",label:"Pro"},{id:"team",label:"Team"}],Ht=[{id:"storage",label:"Storage",values:{basic:"10 GB",pro:"100 GB",team:"500 GB"}},{id:"support",label:"Priority support",values:{basic:!1,pro:!0,team:!0}}];function Gt(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(me,{label:"Plan comparison",locale:"en",columns:zt,rows:Ht})})}const Ut=`import {BaftComparisonTable, type BaftComparisonColumn, type BaftComparisonRow} from '../../react';
import '../../styles/tokens.css';
import '../../styles/comparison-table.css';

const columns: readonly BaftComparisonColumn[] = [{"id":"basic","label":"پایه"},{"id":"pro","label":"حرفه‌ای"},{"id":"team","label":"تیمی"}];
const rows: readonly BaftComparisonRow[] = [{"id":"storage","label":"فضای ذخیره‌سازی","values":{"basic":"10 GB","pro":"100 GB","team":"500 GB"}},{"id":"support","label":"پشتیبانی ویژه","values":{"basic":false,"pro":true,"team":true}}];
export default function ComparisonTableExample() {
  return <div lang="fa" dir="rtl"><BaftComparisonTable label="مقایسهٔ طرح‌ها" locale="fa" columns={columns} rows={rows}/></div>;
}
`,Mt=`import {BaftComparisonTable, type BaftComparisonColumn, type BaftComparisonRow} from '../../react';
import '../../styles/tokens.css';
import '../../styles/comparison-table.css';

const columns: readonly BaftComparisonColumn[] = [{"id":"basic","label":"Basic"},{"id":"pro","label":"Pro"},{"id":"team","label":"Team"}];
const rows: readonly BaftComparisonRow[] = [{"id":"storage","label":"Storage","values":{"basic":"10 GB","pro":"100 GB","team":"500 GB"}},{"id":"support","label":"Priority support","values":{"basic":false,"pro":true,"team":true}}];
export default function ComparisonTableEnglishExample() {
  return <div lang="en" dir="ltr"><BaftComparisonTable label="Plan comparison" locale="en" columns={columns} rows={rows}/></div>;
}
`,Vt=`import {Component} from '@angular/core';
import {BaftComparisonTableComponent, type BaftComparisonColumn, type BaftComparisonRow} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-comparison-table-example', standalone: true, imports: [BaftComparisonTableComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-comparison-table label="مقایسهٔ طرح‌ها" locale="fa" [columns]="columns" [rows]="rows" />\`})
export default class ComparisonTableExampleComponent {
  readonly columns: readonly BaftComparisonColumn[] = [{"id":"basic","label":"پایه"},{"id":"pro","label":"حرفه‌ای"},{"id":"team","label":"تیمی"}];
  readonly rows: readonly BaftComparisonRow[] = [{"id":"storage","label":"فضای ذخیره‌سازی","values":{"basic":"10 GB","pro":"100 GB","team":"500 GB"}},{"id":"support","label":"پشتیبانی ویژه","values":{"basic":false,"pro":true,"team":true}}];
}
`,Wt=`import {Component} from '@angular/core';
import {BaftComparisonTableComponent, type BaftComparisonColumn, type BaftComparisonRow} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-comparison-table-example-en', standalone: true, imports: [BaftComparisonTableComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-comparison-table label="Plan comparison" locale="en" [columns]="columns" [rows]="rows" />\`})
export default class ComparisonTableEnglishExampleComponent {
  readonly columns: readonly BaftComparisonColumn[] = [{"id":"basic","label":"Basic"},{"id":"pro","label":"Pro"},{"id":"team","label":"Team"}];
  readonly rows: readonly BaftComparisonRow[] = [{"id":"storage","label":"Storage","values":{"basic":"10 GB","pro":"100 GB","team":"500 GB"}},{"id":"support","label":"Priority support","values":{"basic":false,"pro":true,"team":true}}];
}
`,w=(t,a,r)=>({preview:e.jsx("div",{className:"ref-docs-display-example",children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}),f=(t,a,r,l)=>({name:t,values:a,description:r,descriptionEn:l}),b=[f("label / locale / dir","string","عنوان، زبان و جهت را تعیین کنید.","Set the title, locale and direction.")],qt={usage:"برای دیدن رابطهٔ دو متغیر، مختصات عددی نقطه‌ها و نام هر محور را وارد کنید.",accessibility:"جدول قابل بازکردن، نام و مختصات هر نقطه را به‌صورت متن نشان می‌دهد.",example:{...w(Et,Pt,Ft),english:w(Dt,It,Lt)},frameworkApi:{React:{component:"BaftScatterPlot",members:[f("points / xLabel / yLabel","BaftScatterPoint[] / string / string","نقطه‌ها و عنوان محورهای افقی و عمودی را بدهید.","Provide points and labels for the horizontal and vertical axes."),...b]},Angular:{component:"BaftScatterPlotComponent",selector:"baft-scatter-plot",members:[f("points / xLabel / yLabel","BaftScatterPoint[] / string / string","نقطه‌ها و عنوان محورهای افقی و عمودی را بدهید.","Provide points and labels for the horizontal and vertical axes."),...b]},Vue:{component:"BaftScatterPlot",members:[f("points / xLabel / yLabel","BaftScatterPoint[] / string / string","نقطه‌ها و عنوان محورهای افقی و عمودی را بدهید.","Provide points and labels for the horizontal and vertical axes."),...b]}}},$=[f("columns / rows","BaftComparisonColumn[] / BaftComparisonRow[]","شناسه و عنوان یکتا و مقدار هر ویژگی را وارد کنید.","Provide unique IDs, labels and values for each feature."),...b],Kt={usage:"ویژگی‌های چند گزینه را در یک جدول مقایسه کنید. مقدارها می‌توانند متن، عدد، بله یا خیر باشند.",accessibility:"جدول سرستون و سرردیف دارد. در نمایش باریک، ناحیهٔ جدول با صفحه‌کلید پیمایش می‌شود.",example:{...w($t,Ut,Vt),english:w(Gt,Mt,Wt)},frameworkApi:{React:{component:"BaftComparisonTable",members:$},Angular:{component:"BaftComparisonTableComponent",selector:"baft-comparison-table",members:$},Vue:{component:"BaftComparisonTable",members:$}}},Zt=[{label:"آماده‌سازی",value:42},{label:"ارسال",value:28},{label:"پرداخت",value:16},{label:"سایر",value:9}];function Yt(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(ue,{label:"علت‌های تأخیر سفارش",locale:"fa",items:Zt})})}const Jt=[{label:"Preparation",value:42},{label:"Shipping",value:28},{label:"Payment",value:16},{label:"Other",value:9}];function Qt(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(ue,{label:"Reasons for order delays",locale:"en",items:Jt})})}const Xt=`import {BaftParetoChart, type BaftParetoItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/pareto-chart.css';

const items: readonly BaftParetoItem[] = [
  {
    "label": "آماده‌سازی",
    "value": 42
  },
  {
    "label": "ارسال",
    "value": 28
  },
  {
    "label": "پرداخت",
    "value": 16
  },
  {
    "label": "سایر",
    "value": 9
  }
];
export default function ParetoChartExample() {
  return <div lang="fa" dir="rtl"><BaftParetoChart label="علت‌های تأخیر سفارش" locale="fa" items={items}/></div>;
}
`,_t=`import {BaftParetoChart, type BaftParetoItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/pareto-chart.css';

const items: readonly BaftParetoItem[] = [
  {
    "label": "Preparation",
    "value": 42
  },
  {
    "label": "Shipping",
    "value": 28
  },
  {
    "label": "Payment",
    "value": 16
  },
  {
    "label": "Other",
    "value": 9
  }
];
export default function ParetoChartEnglishExample() {
  return <div lang="en" dir="ltr"><BaftParetoChart label="Reasons for order delays" locale="en" items={items}/></div>;
}
`,ea=`import {Component} from '@angular/core';
import {BaftParetoChartComponent, type BaftParetoItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-pareto-chart-example', standalone: true, imports: [BaftParetoChartComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: '<baft-pareto-chart label="علت‌های تأخیر سفارش" locale="fa" [items]="items" />'})
export default class ParetoChartExampleComponent {
  readonly items: readonly BaftParetoItem[] = [
  {
    "label": "آماده‌سازی",
    "value": 42
  },
  {
    "label": "ارسال",
    "value": 28
  },
  {
    "label": "پرداخت",
    "value": 16
  },
  {
    "label": "سایر",
    "value": 9
  }
];
}
`,ta=`import {Component} from '@angular/core';
import {BaftParetoChartComponent, type BaftParetoItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-pareto-chart-example-en', standalone: true, imports: [BaftParetoChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: '<baft-pareto-chart label="Reasons for order delays" locale="en" [items]="items" />'})
export default class ParetoChartEnglishExampleComponent {
  readonly items: readonly BaftParetoItem[] = [
  {
    "label": "Preparation",
    "value": 42
  },
  {
    "label": "Shipping",
    "value": 28
  },
  {
    "label": "Payment",
    "value": 16
  },
  {
    "label": "Other",
    "value": 9
  }
];
}
`,aa=[{id:"review",label:"بررسی",start:"2026-05-02",end:"2026-05-04",progress:100},{id:"pack",label:"بسته‌بندی",start:"2026-05-04",end:"2026-05-08",progress:50},{id:"ship",label:"ارسال",start:"2026-05-09",end:"2026-05-10",progress:0}];function ra(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(he,{label:"برنامهٔ آماده‌سازی سفارش",locale:"fa",tasks:aa})})}const na=[{id:"review",label:"Review",start:"2026-05-02",end:"2026-05-04",progress:100},{id:"pack",label:"Packing",start:"2026-05-04",end:"2026-05-08",progress:50},{id:"ship",label:"Shipping",start:"2026-05-09",end:"2026-05-10",progress:0}];function oa(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(he,{label:"Order preparation schedule",locale:"en",tasks:na})})}const la=`import {BaftGanttChart, type BaftGanttTask} from '../../react';
import '../../styles/tokens.css';
import '../../styles/gantt-chart.css';

const tasks: readonly BaftGanttTask[] = [
  {
    "id": "review",
    "label": "بررسی",
    "start": "2026-05-02",
    "end": "2026-05-04",
    "progress": 100
  },
  {
    "id": "pack",
    "label": "بسته‌بندی",
    "start": "2026-05-04",
    "end": "2026-05-08",
    "progress": 50
  },
  {
    "id": "ship",
    "label": "ارسال",
    "start": "2026-05-09",
    "end": "2026-05-10",
    "progress": 0
  }
];
export default function GanttChartExample() {
  return <div lang="fa" dir="rtl"><BaftGanttChart label="برنامهٔ آماده‌سازی سفارش" locale="fa" tasks={tasks}/></div>;
}
`,sa=`import {BaftGanttChart, type BaftGanttTask} from '../../react';
import '../../styles/tokens.css';
import '../../styles/gantt-chart.css';

const tasks: readonly BaftGanttTask[] = [
  {
    "id": "review",
    "label": "Review",
    "start": "2026-05-02",
    "end": "2026-05-04",
    "progress": 100
  },
  {
    "id": "pack",
    "label": "Packing",
    "start": "2026-05-04",
    "end": "2026-05-08",
    "progress": 50
  },
  {
    "id": "ship",
    "label": "Shipping",
    "start": "2026-05-09",
    "end": "2026-05-10",
    "progress": 0
  }
];
export default function GanttChartEnglishExample() {
  return <div lang="en" dir="ltr"><BaftGanttChart label="Order preparation schedule" locale="en" tasks={tasks}/></div>;
}
`,ia=`import {Component} from '@angular/core';
import {BaftGanttChartComponent, type BaftGanttTask} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-gantt-chart-example', standalone: true, imports: [BaftGanttChartComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: '<baft-gantt-chart label="برنامهٔ آماده‌سازی سفارش" locale="fa" [tasks]="tasks" />'})
export default class GanttChartExampleComponent {
  readonly tasks: readonly BaftGanttTask[] = [
  {
    "id": "review",
    "label": "بررسی",
    "start": "2026-05-02",
    "end": "2026-05-04",
    "progress": 100
  },
  {
    "id": "pack",
    "label": "بسته‌بندی",
    "start": "2026-05-04",
    "end": "2026-05-08",
    "progress": 50
  },
  {
    "id": "ship",
    "label": "ارسال",
    "start": "2026-05-09",
    "end": "2026-05-10",
    "progress": 0
  }
];
}
`,ca=`import {Component} from '@angular/core';
import {BaftGanttChartComponent, type BaftGanttTask} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-gantt-chart-example-en', standalone: true, imports: [BaftGanttChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: '<baft-gantt-chart label="Order preparation schedule" locale="en" [tasks]="tasks" />'})
export default class GanttChartEnglishExampleComponent {
  readonly tasks: readonly BaftGanttTask[] = [
  {
    "id": "review",
    "label": "Review",
    "start": "2026-05-02",
    "end": "2026-05-04",
    "progress": 100
  },
  {
    "id": "pack",
    "label": "Packing",
    "start": "2026-05-04",
    "end": "2026-05-08",
    "progress": 50
  },
  {
    "id": "ship",
    "label": "Shipping",
    "start": "2026-05-09",
    "end": "2026-05-10",
    "progress": 0
  }
];
}
`,S=(t,a,r)=>({preview:e.jsx("div",{className:"ref-docs-display-example",children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}),J=(t,a,r,l)=>({name:t,values:a,description:r,descriptionEn:l}),Te=[J("label / locale / dir","string","عنوان، زبان و جهت را تعیین کنید.","Set the title, locale and direction.")],z=[J("items","readonly BaftParetoItem[]","نام و مقدار نامنفی هر دسته را وارد کنید.","Provide a label and non-negative value for each category."),...Te],H=[J("tasks","readonly BaftGanttTask[]","شناسه، نام، تاریخ آغاز و پایان و پیشرفت اختیاری هر کار را وارد کنید.","Provide a unique ID, label, inclusive start and end dates, and optional progress for each task."),...Te],da={usage:"دسته‌ها را بر اساس مقدار و سهم تجمعی مقایسه کنید. نمودار دسته‌ها را به‌ترتیب نزولی مرتب می‌کند.",accessibility:"جدول بازشونده مقدار و سهم تجمعی هر دسته را نشان می‌دهد. نمودار در عرض کم با صفحه‌کلید پیمایش می‌شود.",example:{...S(Yt,Xt,ea),english:S(Qt,_t,ta)},frameworkApi:{React:{component:"BaftParetoChart",members:z},Angular:{component:"BaftParetoChartComponent",selector:"baft-pareto-chart",members:z},Vue:{component:"BaftParetoChart",members:z}}},pa={usage:"بازهٔ زمانی و پیشرفت کارها را نمایش دهید. تاریخ‌ها به‌صورت میلادی YYYY-MM-DD و شامل روز پایان هستند.",accessibility:"نام، تاریخ و پیشرفت هر کار به‌صورت متن در فهرست خوانده می‌شود.",example:{...S(ra,la,ia),english:S(oa,sa,ca)},frameworkApi:{React:{component:"BaftGanttChart",members:H},Angular:{component:"BaftGanttChartComponent",selector:"baft-gantt-chart",members:H},Vue:{component:"BaftGanttChart",members:H}}},ma=[{id:"review",date:"2026-05-18",start:"09:00",end:"10:00",title:"بازبینی طراحی"},{id:"planning",date:"2026-05-18",start:"11:00",title:"برنامه‌ریزی"}];function ua(){const[t,a]=n.useState("review");return e.jsx(Be,{label:"برنامهٔ تیم",locale:"fa",dir:"rtl",events:ma,selectable:!0,selectedId:t,onEventSelect:a})}const ha=`import {useState} from 'react';
import {BaftAgenda, type BaftAgendaEvent} from '../../react';
import '../../styles/tokens.css';
import '../../styles/agenda.css';

const events: readonly BaftAgendaEvent[] = [
  {
    "id": "review",
    "date": "2026-05-18",
    "start": "09:00",
    "end": "10:00",
    "title": "بازبینی طراحی"
  },
  {
    "id": "planning",
    "date": "2026-05-18",
    "start": "11:00",
    "title": "برنامه‌ریزی"
  }
];
export default function AgendaExample() {
  const [selected, setSelected] = useState('review');
  return <BaftAgenda label="برنامهٔ تیم" locale="fa" dir="rtl" events={events} selectable selectedId={selected} onEventSelect={setSelected}/>;
}
`,fa=`import {Component, signal} from '@angular/core';
import {BaftAgendaComponent, type BaftAgendaEvent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-agenda-demo', standalone: true, imports: [BaftAgendaComponent],
  template: \`<baft-agenda label="برنامهٔ تیم" locale="fa" dir="rtl" [events]="events" [selectable]="true" [selectedId]="selected()" (eventSelect)="selected.set($event)" />\`})
export class AgendaExampleComponent {
  readonly events: readonly BaftAgendaEvent[] = [
  {
    "id": "review",
    "date": "2026-05-18",
    "start": "09:00",
    "end": "10:00",
    "title": "بازبینی طراحی"
  },
  {
    "id": "planning",
    "date": "2026-05-18",
    "start": "11:00",
    "title": "برنامه‌ریزی"
  }
];
  readonly selected = signal('review');
}
`,ga=[{id:"review",date:"2026-05-18",start:"09:00",end:"10:00",title:"Design review"},{id:"planning",date:"2026-05-18",start:"11:00",title:"Planning"}];function ba(){const[t,a]=n.useState("review");return e.jsx(Be,{label:"Team agenda",locale:"en",dir:"ltr",events:ga,selectable:!0,selectedId:t,onEventSelect:a})}const va=`import {useState} from 'react';
import {BaftAgenda, type BaftAgendaEvent} from '../../react';
import '../../styles/tokens.css';
import '../../styles/agenda.css';

const events: readonly BaftAgendaEvent[] = [
  {
    "id": "review",
    "date": "2026-05-18",
    "start": "09:00",
    "end": "10:00",
    "title": "Design review"
  },
  {
    "id": "planning",
    "date": "2026-05-18",
    "start": "11:00",
    "title": "Planning"
  }
];
export default function AgendaExample() {
  const [selected, setSelected] = useState('review');
  return <BaftAgenda label="Team agenda" locale="en" dir="ltr" events={events} selectable selectedId={selected} onEventSelect={setSelected}/>;
}
`,ya=`import {Component, signal} from '@angular/core';
import {BaftAgendaComponent, type BaftAgendaEvent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-agenda-demo', standalone: true, imports: [BaftAgendaComponent],
  template: \`<baft-agenda label="Team agenda" locale="en" dir="ltr" [events]="events" [selectable]="true" [selectedId]="selected()" (eventSelect)="selected.set($event)" />\`})
export class AgendaExampleComponent {
  readonly events: readonly BaftAgendaEvent[] = [
  {
    "id": "review",
    "date": "2026-05-18",
    "start": "09:00",
    "end": "10:00",
    "title": "Design review"
  },
  {
    "id": "planning",
    "date": "2026-05-18",
    "start": "11:00",
    "title": "Planning"
  }
];
  readonly selected = signal('review');
}
`,xa=[{id:"product",label:"محصول",children:[{id:"design",label:"طراحی",value:35},{id:"code",label:"کد",value:45}]},{id:"ops",label:"عملیات",value:40}];function Ca(){return e.jsx(fe,{label:"فضای ذخیره‌سازی تیم‌ها",locale:"fa",dir:"rtl",nodes:xa})}const ka=`import {BaftTreemap, type BaftTreemapNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/treemap.css';

const nodes: readonly BaftTreemapNode[] = [
  {
    "id": "product",
    "label": "محصول",
    "children": [
      {
        "id": "design",
        "label": "طراحی",
        "value": 35
      },
      {
        "id": "code",
        "label": "کد",
        "value": 45
      }
    ]
  },
  {
    "id": "ops",
    "label": "عملیات",
    "value": 40
  }
];
export default function TreemapExample() {
  return <BaftTreemap label="فضای ذخیره‌سازی تیم‌ها" locale="fa" dir="rtl" nodes={nodes}/>;
}
`,Ba=`import {Component} from '@angular/core';
import {BaftTreemapComponent, type BaftTreemapNode} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-treemap-demo', standalone: true, imports: [BaftTreemapComponent],
  template: \`<baft-treemap label="فضای ذخیره‌سازی تیم‌ها" locale="fa" dir="rtl" [nodes]="nodes" />\`})
export class TreemapExampleComponent {
  readonly nodes: readonly BaftTreemapNode[] = [
  {
    "id": "product",
    "label": "محصول",
    "children": [
      {
        "id": "design",
        "label": "طراحی",
        "value": 35
      },
      {
        "id": "code",
        "label": "کد",
        "value": 45
      }
    ]
  },
  {
    "id": "ops",
    "label": "عملیات",
    "value": 40
  }
];
}
`,wa=[{id:"product",label:"Product",children:[{id:"design",label:"Design",value:35},{id:"code",label:"Code",value:45}]},{id:"ops",label:"Operations",value:40}];function Sa(){return e.jsx(fe,{label:"Storage by team",locale:"en",dir:"ltr",nodes:wa})}const ja=`import {BaftTreemap, type BaftTreemapNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/treemap.css';

const nodes: readonly BaftTreemapNode[] = [
  {
    "id": "product",
    "label": "Product",
    "children": [
      {
        "id": "design",
        "label": "Design",
        "value": 35
      },
      {
        "id": "code",
        "label": "Code",
        "value": 45
      }
    ]
  },
  {
    "id": "ops",
    "label": "Operations",
    "value": 40
  }
];
export default function TreemapExample() {
  return <BaftTreemap label="Storage by team" locale="en" dir="ltr" nodes={nodes}/>;
}
`,Aa=`import {Component} from '@angular/core';
import {BaftTreemapComponent, type BaftTreemapNode} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-treemap-demo', standalone: true, imports: [BaftTreemapComponent],
  template: \`<baft-treemap label="Storage by team" locale="en" dir="ltr" [nodes]="nodes" />\`})
export class TreemapExampleComponent {
  readonly nodes: readonly BaftTreemapNode[] = [
  {
    "id": "product",
    "label": "Product",
    "children": [
      {
        "id": "design",
        "label": "Design",
        "value": 35
      },
      {
        "id": "code",
        "label": "Code",
        "value": 45
      }
    ]
  },
  {
    "id": "ops",
    "label": "Operations",
    "value": 40
  }
];
}
`,j=(t,a,r)=>({preview:e.jsx("div",{className:"ref-docs-display-example",children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}),g=(t,a,r,l)=>({name:t,values:a,description:r,descriptionEn:l}),Ee=g("label / locale / dir","string / string / rtl | ltr","عنوان، زبان و جهت را تعیین کنید.","Set the title, locale and direction."),G=[g("events","readonly BaftAgendaEvent[]","شناسه، عنوان و تاریخ YYYY-MM-DD را بدهید. ساعت‌های اختیاری HH:mm هستند و بر اساس زمان محلی میزبان تفسیر می‌شوند.","Provide unique IDs, titles and YYYY-MM-DD dates. Optional HH:mm times use the host’s civil time zone."),g("selectable / selectedId","boolean / string","انتخاب رویداد را فعال و شناسهٔ انتخاب‌شده را تعیین کنید.","Enable event selection and provide the selected ID."),g("onEventSelect / eventSelect","(id: string) => void","شناسهٔ انتخاب‌شده را در برنامه نگه دارید.","Store the requested event ID in your app."),Ee],U=[g("nodes","readonly BaftTreemapNode[]","هر برگ مقدار نامنفی دارد و هر گروه فرزندان دارد. شناسه‌ها در کل درخت یکتا هستند.","Leaves have non-negative values and groups have children. IDs must be unique across the tree."),Ee],Ta={usage:"رویدادها را با تاریخ و ساعت محلی نمایش دهید. برای انتخاب رویداد، شناسه را در برنامه نگه دارید.",accessibility:"گروه‌ها و زمان‌ها ساختار معنایی دارند. در حالت انتخاب، دکمه‌ها با صفحه‌کلید کار می‌کنند.",example:{...j(ua,ha,fa),english:j(ba,va,ya)},frameworkApi:{React:{component:"BaftAgenda",members:G},Angular:{component:"BaftAgendaComponent",selector:"baft-agenda",members:G},Vue:{component:"BaftAgenda",members:G}}},Ea={usage:"سهم داده‌های سلسله‌مراتبی را با مساحت مستطیل‌ها نمایش دهید. مقدار گروه از مجموع برگ‌ها محاسبه می‌شود.",accessibility:"جدول بازشونده نام، مقدار و سهم همهٔ گره‌ها را برای فناوری‌های کمکی فراهم می‌کند.",example:{...j(Ca,ka,Ba),english:j(Sa,ja,Aa)},frameworkApi:{React:{component:"BaftTreemap",members:U},Angular:{component:"BaftTreemapComponent",selector:"baft-treemap",members:U},Vue:{component:"BaftTreemap",members:U}}},Ra=[{date:"2026-05-18",open:100,high:112,low:97,close:108},{date:"2026-05-19",open:108,high:115,low:101,close:104},{date:"2026-05-20",open:104,high:110,low:100,close:109}];function Da(){return e.jsx(ge,{label:"قیمت روزانه",locale:"fa",dir:"rtl",values:Ra})}const Pa=`import {BaftCandlestickChart, type BaftCandle} from '../../react';
import '../../styles/tokens.css';
import '../../styles/candlestick-chart.css';

const values: readonly BaftCandle[] = [
  {
    "date": "2026-05-18",
    "open": 100,
    "high": 112,
    "low": 97,
    "close": 108
  },
  {
    "date": "2026-05-19",
    "open": 108,
    "high": 115,
    "low": 101,
    "close": 104
  },
  {
    "date": "2026-05-20",
    "open": 104,
    "high": 110,
    "low": 100,
    "close": 109
  }
];
export default function CandlestickExample() {
  return <BaftCandlestickChart label="قیمت روزانه" locale="fa" dir="rtl" values={values}/>;
}
`,Ia=`import {Component} from '@angular/core';
import {BaftCandlestickChartComponent, type BaftCandle} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-candlestick-demo', standalone: true, imports: [BaftCandlestickChartComponent],
  template: \`<baft-candlestick-chart label="قیمت روزانه" locale="fa" dir="rtl" [values]="values" />\`})
export class CandlestickExampleComponent {
  readonly values: readonly BaftCandle[] = [
  {
    "date": "2026-05-18",
    "open": 100,
    "high": 112,
    "low": 97,
    "close": 108
  },
  {
    "date": "2026-05-19",
    "open": 108,
    "high": 115,
    "low": 101,
    "close": 104
  },
  {
    "date": "2026-05-20",
    "open": 104,
    "high": 110,
    "low": 100,
    "close": 109
  }
];
}
`,Fa=[{date:"2026-05-18",open:100,high:112,low:97,close:108},{date:"2026-05-19",open:108,high:115,low:101,close:104},{date:"2026-05-20",open:104,high:110,low:100,close:109}];function La(){return e.jsx(ge,{label:"Daily prices",locale:"en",dir:"ltr",values:Fa})}const Na=`import {BaftCandlestickChart, type BaftCandle} from '../../react';
import '../../styles/tokens.css';
import '../../styles/candlestick-chart.css';

const values: readonly BaftCandle[] = [
  {
    "date": "2026-05-18",
    "open": 100,
    "high": 112,
    "low": 97,
    "close": 108
  },
  {
    "date": "2026-05-19",
    "open": 108,
    "high": 115,
    "low": 101,
    "close": 104
  },
  {
    "date": "2026-05-20",
    "open": 104,
    "high": 110,
    "low": 100,
    "close": 109
  }
];
export default function CandlestickExample() {
  return <BaftCandlestickChart label="Daily prices" locale="en" dir="ltr" values={values}/>;
}
`,Oa=`import {Component} from '@angular/core';
import {BaftCandlestickChartComponent, type BaftCandle} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-candlestick-demo', standalone: true, imports: [BaftCandlestickChartComponent],
  template: \`<baft-candlestick-chart label="Daily prices" locale="en" dir="ltr" [values]="values" />\`})
export class CandlestickExampleComponent {
  readonly values: readonly BaftCandle[] = [
  {
    "date": "2026-05-18",
    "open": 100,
    "high": 112,
    "low": 97,
    "close": 108
  },
  {
    "date": "2026-05-19",
    "open": 108,
    "high": 115,
    "low": 101,
    "close": 104
  },
  {
    "date": "2026-05-20",
    "open": 104,
    "high": 110,
    "low": 100,
    "close": 109
  }
];
}
`,$a=[{id:"lead",name:"سرپرست تیم",children:[{id:"design",name:"طراحی"},{id:"engineering",name:"مهندسی"}]}];function za(){const[t,a]=n.useState("design");return e.jsx(be,{label:"ساختار تیم",locale:"fa",dir:"rtl",nodes:$a,selectable:!0,selectedId:t,onNodeSelect:a})}const Ha=`import {useState} from 'react';
import {BaftOrgChart, type BaftOrgNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/org-chart.css';

const nodes: readonly BaftOrgNode[] = [
  {
    "id": "lead",
    "name": "سرپرست تیم",
    "children": [
      {
        "id": "design",
        "name": "طراحی"
      },
      {
        "id": "engineering",
        "name": "مهندسی"
      }
    ]
  }
];
export default function OrgChartExample() {
  const [selected, setSelected] = useState('design');
  return <BaftOrgChart label="ساختار تیم" locale="fa" dir="rtl" nodes={nodes} selectable selectedId={selected} onNodeSelect={setSelected}/>;
}
`,Ga=`import {Component, signal} from '@angular/core';
import {BaftOrgChartComponent, type BaftOrgNode} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-org-chart-demo', standalone: true, imports: [BaftOrgChartComponent],
  template: \`<baft-org-chart label="ساختار تیم" locale="fa" dir="rtl" [nodes]="nodes" [selectable]="true" [selectedId]="selected()" (nodeSelect)="selected.set($event)" />\`})
export class OrgChartExampleComponent {
  readonly nodes: readonly BaftOrgNode[] = [
  {
    "id": "lead",
    "name": "سرپرست تیم",
    "children": [
      {
        "id": "design",
        "name": "طراحی"
      },
      {
        "id": "engineering",
        "name": "مهندسی"
      }
    ]
  }
];
  readonly selected = signal('design');
}
`,Ua=[{id:"lead",name:"Team lead",children:[{id:"design",name:"Design"},{id:"engineering",name:"Engineering"}]}];function Ma(){const[t,a]=n.useState("design");return e.jsx(be,{label:"Team structure",locale:"en",dir:"ltr",nodes:Ua,selectable:!0,selectedId:t,onNodeSelect:a})}const Va=`import {useState} from 'react';
import {BaftOrgChart, type BaftOrgNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/org-chart.css';

const nodes: readonly BaftOrgNode[] = [
  {
    "id": "lead",
    "name": "Team lead",
    "children": [
      {
        "id": "design",
        "name": "Design"
      },
      {
        "id": "engineering",
        "name": "Engineering"
      }
    ]
  }
];
export default function OrgChartExample() {
  const [selected, setSelected] = useState('design');
  return <BaftOrgChart label="Team structure" locale="en" dir="ltr" nodes={nodes} selectable selectedId={selected} onNodeSelect={setSelected}/>;
}
`,Wa=`import {Component, signal} from '@angular/core';
import {BaftOrgChartComponent, type BaftOrgNode} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-org-chart-demo', standalone: true, imports: [BaftOrgChartComponent],
  template: \`<baft-org-chart label="Team structure" locale="en" dir="ltr" [nodes]="nodes" [selectable]="true" [selectedId]="selected()" (nodeSelect)="selected.set($event)" />\`})
export class OrgChartExampleComponent {
  readonly nodes: readonly BaftOrgNode[] = [
  {
    "id": "lead",
    "name": "Team lead",
    "children": [
      {
        "id": "design",
        "name": "Design"
      },
      {
        "id": "engineering",
        "name": "Engineering"
      }
    ]
  }
];
  readonly selected = signal('design');
}
`,A=(t,a,r)=>({preview:e.jsx("div",{className:"ref-docs-display-example",children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}),m=(t,a,r,l)=>({name:t,values:a,description:r,descriptionEn:l}),Re=m("label / locale / dir","string / string / rtl | ltr","عنوان، زبان و جهت را تعیین کنید.","Set the title, locale and direction."),M=[m("values","readonly BaftCandle[]","برای هر تاریخ یکتا، قیمت‌های باز، بیشترین، کمترین و بسته‌شدن را بدهید.","Provide unique dates and open, high, low and close prices."),m("unit","string","واحد نمایش اختیاری است.","Optionally provide a display unit."),Re],qa={usage:"قیمت باز، بیشترین، کمترین و بسته‌شدن هر روز را نمایش دهید. تاریخ‌ها به‌ترتیب زمانی نمایش داده می‌شوند.",accessibility:"ناحیهٔ نمودار با صفحه‌کلید پیمایش می‌شود. جدول بازشونده مقدارهای دقیق را نشان می‌دهد.",example:{...A(Da,Pa,Ia),english:A(La,Na,Oa)},frameworkApi:{React:{component:"BaftCandlestickChart",members:M},Angular:{component:"BaftCandlestickChartComponent",selector:"baft-candlestick-chart",members:M},Vue:{component:"BaftCandlestickChart",members:M}}},V=[m("nodes","readonly BaftOrgNode[]","اعضا و زیرمجموعه‌ها را با شناسهٔ یکتا مشخص کنید.","Provide members and their reports with unique IDs."),m("defaultExpandedDepth","number","تعداد سطح‌های باز اولیه را تعیین کنید. پیش‌فرض یک است.","Set the initial number of expanded levels. The default is one."),m("selectable / selectedId","boolean / string","انتخاب عضو و شناسهٔ انتخاب‌شده را تعیین کنید.","Enable member selection and provide the selected ID."),m("onNodeSelect / nodeSelect","(id: string) => void","درخواست انتخاب را در برنامه مدیریت کنید.","Handle selection requests in your app."),Re],Ka={usage:"رابطهٔ سرپرست و اعضای تیم را با شاخه‌های بازشونده نمایش دهید.",accessibility:"شاخه‌ها با جزئیات بومی باز می‌شوند. انتخاب اعضا از طریق دکمه‌های صفحه‌کلید انجام می‌شود.",example:{...A(za,Ha,Ga),english:A(Ma,Va,Wa)},frameworkApi:{React:{component:"BaftOrgChart",members:V},Angular:{component:"BaftOrgChartComponent",selector:"baft-org-chart",members:V},Vue:{component:"BaftOrgChart",members:V}}},Za=["طراحی","دقت","سرعت","همکاری"],Ya=[{label:"تیم الف",values:[85,70,80,75]},{label:"تیم ب",values:[65,90,70,85]}];function Ja(){return e.jsx(ve,{label:"مقایسهٔ مهارت‌ها",locale:"fa",dir:"rtl",axes:Za,series:Ya})}const Qa=`import {BaftRadarChart} from '../../react';
import '../../styles/tokens.css';
import '../../styles/radar-chart.css';

const axes = [
  "طراحی",
  "دقت",
  "سرعت",
  "همکاری"
];
const series = [
  {
    "label": "تیم الف",
    "values": [
      85,
      70,
      80,
      75
    ]
  },
  {
    "label": "تیم ب",
    "values": [
      65,
      90,
      70,
      85
    ]
  }
];
export default function RadarChartExample() {
  return <BaftRadarChart label="مقایسهٔ مهارت‌ها" locale="fa" dir="rtl" axes={axes} series={series}/>;
}
`,Xa=`import {Component} from '@angular/core';
import {BaftRadarChartComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-radar-chart-example', standalone: true, imports: [BaftRadarChartComponent],
  template: \`<baft-radar-chart label="مقایسهٔ مهارت‌ها" locale="fa" dir="rtl" [axes]="axes" [series]="series" />\`})
export class RadarChartExampleComponent {
  readonly axes = [
    "طراحی",
    "دقت",
    "سرعت",
    "همکاری"
  ];
  readonly series = [
    {
      "label": "تیم الف",
      "values": [
        85,
        70,
        80,
        75
      ]
    },
    {
      "label": "تیم ب",
      "values": [
        65,
        90,
        70,
        85
      ]
    }
  ];
}
`,_a=["Design","Accuracy","Speed","Collaboration"],er=[{label:"Team A",values:[85,70,80,75]},{label:"Team B",values:[65,90,70,85]}];function tr(){return e.jsx(ve,{label:"Skill comparison",locale:"en",dir:"ltr",axes:_a,series:er})}const ar=`import {BaftRadarChart} from '../../react';
import '../../styles/tokens.css';
import '../../styles/radar-chart.css';

const axes = [
  "Design",
  "Accuracy",
  "Speed",
  "Collaboration"
];
const series = [
  {
    "label": "Team A",
    "values": [
      85,
      70,
      80,
      75
    ]
  },
  {
    "label": "Team B",
    "values": [
      65,
      90,
      70,
      85
    ]
  }
];
export default function RadarChartExample() {
  return <BaftRadarChart label="Skill comparison" locale="en" dir="ltr" axes={axes} series={series}/>;
}
`,rr=`import {Component} from '@angular/core';
import {BaftRadarChartComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-radar-chart-example', standalone: true, imports: [BaftRadarChartComponent],
  template: \`<baft-radar-chart label="Skill comparison" locale="en" dir="ltr" [axes]="axes" [series]="series" />\`})
export class RadarChartExampleComponent {
  readonly axes = [
    "Design",
    "Accuracy",
    "Speed",
    "Collaboration"
  ];
  readonly series = [
    {
      "label": "Team A",
      "values": [
        85,
        70,
        80,
        75
      ]
    },
    {
      "label": "Team B",
      "values": [
        65,
        90,
        70,
        85
      ]
    }
  ];
}
`,nr=[{id:"web",label:"وب"},{id:"store",label:"فروشگاه"}],or=[{id:"ship",label:"ارسال"},{id:"pickup",label:"دریافت حضوری"}],lr=[{source:"web",target:"ship",value:45},{source:"web",target:"pickup",value:15},{source:"store",target:"ship",value:10},{source:"store",target:"pickup",value:30}];function sr(){return e.jsx(ye,{label:"جریان سفارش‌ها",locale:"fa",dir:"rtl",sources:nr,targets:or,links:lr})}const ir=`import {BaftSankeyChart} from '../../react';
import '../../styles/tokens.css';
import '../../styles/sankey-chart.css';

const sources = [
  {
    "id": "web",
    "label": "وب"
  },
  {
    "id": "store",
    "label": "فروشگاه"
  }
];
const targets = [
  {
    "id": "ship",
    "label": "ارسال"
  },
  {
    "id": "pickup",
    "label": "دریافت حضوری"
  }
];
const links = [
  {
    "source": "web",
    "target": "ship",
    "value": 45
  },
  {
    "source": "web",
    "target": "pickup",
    "value": 15
  },
  {
    "source": "store",
    "target": "ship",
    "value": 10
  },
  {
    "source": "store",
    "target": "pickup",
    "value": 30
  }
];
export default function SankeyChartExample() {
  return <BaftSankeyChart label="جریان سفارش‌ها" locale="fa" dir="rtl" sources={sources} targets={targets} links={links}/>;
}
`,cr=`import {Component} from '@angular/core';
import {BaftSankeyChartComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-sankey-chart-example', standalone: true, imports: [BaftSankeyChartComponent],
  template: \`<baft-sankey-chart label="جریان سفارش‌ها" locale="fa" dir="rtl" [sources]="sources" [targets]="targets" [links]="links" />\`})
export class SankeyChartExampleComponent {
  readonly sources = [
    {
      "id": "web",
      "label": "وب"
    },
    {
      "id": "store",
      "label": "فروشگاه"
    }
  ];
  readonly targets = [
    {
      "id": "ship",
      "label": "ارسال"
    },
    {
      "id": "pickup",
      "label": "دریافت حضوری"
    }
  ];
  readonly links = [
    {
      "source": "web",
      "target": "ship",
      "value": 45
    },
    {
      "source": "web",
      "target": "pickup",
      "value": 15
    },
    {
      "source": "store",
      "target": "ship",
      "value": 10
    },
    {
      "source": "store",
      "target": "pickup",
      "value": 30
    }
  ];
}
`,dr=[{id:"web",label:"Web"},{id:"store",label:"Store"}],pr=[{id:"ship",label:"Shipping"},{id:"pickup",label:"Pickup"}],mr=[{source:"web",target:"ship",value:45},{source:"web",target:"pickup",value:15},{source:"store",target:"ship",value:10},{source:"store",target:"pickup",value:30}];function ur(){return e.jsx(ye,{label:"Order flow",locale:"en",dir:"ltr",sources:dr,targets:pr,links:mr})}const hr=`import {BaftSankeyChart} from '../../react';
import '../../styles/tokens.css';
import '../../styles/sankey-chart.css';

const sources = [
  {
    "id": "web",
    "label": "Web"
  },
  {
    "id": "store",
    "label": "Store"
  }
];
const targets = [
  {
    "id": "ship",
    "label": "Shipping"
  },
  {
    "id": "pickup",
    "label": "Pickup"
  }
];
const links = [
  {
    "source": "web",
    "target": "ship",
    "value": 45
  },
  {
    "source": "web",
    "target": "pickup",
    "value": 15
  },
  {
    "source": "store",
    "target": "ship",
    "value": 10
  },
  {
    "source": "store",
    "target": "pickup",
    "value": 30
  }
];
export default function SankeyChartExample() {
  return <BaftSankeyChart label="Order flow" locale="en" dir="ltr" sources={sources} targets={targets} links={links}/>;
}
`,fr=`import {Component} from '@angular/core';
import {BaftSankeyChartComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-sankey-chart-example', standalone: true, imports: [BaftSankeyChartComponent],
  template: \`<baft-sankey-chart label="Order flow" locale="en" dir="ltr" [sources]="sources" [targets]="targets" [links]="links" />\`})
export class SankeyChartExampleComponent {
  readonly sources = [
    {
      "id": "web",
      "label": "Web"
    },
    {
      "id": "store",
      "label": "Store"
    }
  ];
  readonly targets = [
    {
      "id": "ship",
      "label": "Shipping"
    },
    {
      "id": "pickup",
      "label": "Pickup"
    }
  ];
  readonly links = [
    {
      "source": "web",
      "target": "ship",
      "value": 45
    },
    {
      "source": "web",
      "target": "pickup",
      "value": 15
    },
    {
      "source": "store",
      "target": "ship",
      "value": 10
    },
    {
      "source": "store",
      "target": "pickup",
      "value": 30
    }
  ];
}
`,T=(t,a,r)=>({preview:e.jsx("div",{className:"ref-docs-display-example",children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}),u=(t,a,r,l)=>({name:t,values:a,description:r,descriptionEn:l}),De=u("label / locale / dir","string / string / rtl | ltr","عنوان، زبان و جهت را تعیین کنید.","Set the title, locale and direction."),W=[u("axes","readonly string[]","۳ تا ۱۲ شاخص یکتا را به ترتیب مشخص کنید.","Provide 3 to 12 unique metrics in order."),u("series","readonly BaftRadarSeries[]","تا چهار مجموعه با عنوان و مقدارهای هم‌تعداد شاخص‌ها بدهید.","Provide up to four series with one value per metric."),u("max","number","حد بالای مثبت مقیاس مشترک را تعیین کنید. پیش‌فرض ۱۰۰ است.","Set the positive maximum of the shared scale. The default is 100."),De],q=[u("sources / targets","readonly BaftFlowNode[]","مبدأها و مقصدها را با شناسه و عنوان مشخص کنید.","Provide source and target nodes with IDs and labels."),u("links","readonly BaftFlowLink[]","مبدأ، مقصد و مقدار نامنفی هر پیوند را بدهید. هر جفت باید یکتا باشد.","Provide unique source and target pairs with non-negative values."),De],gr={usage:"مجموعه‌ها را روی شاخص‌های مشترک و مقیاس یکسان مقایسه کنید.",accessibility:"شمارهٔ شاخص‌ها و الگوی خط‌ها مجموعه‌ها را مشخص می‌کنند. جدول بازشونده مقدارهای دقیق را نشان می‌دهد.",example:{...T(Ja,Qa,Xa),english:T(tr,ar,rr)},frameworkApi:{React:{component:"BaftRadarChart",members:W},Angular:{component:"BaftRadarChartComponent",selector:"baft-radar-chart",members:W},Vue:{component:"BaftRadarChart",members:W}}},br={usage:"جریان وزن‌دار بین مبدأها و مقصدها را نمایش دهید. پیوندهای با مقدار صفر نمایش داده نمی‌شوند.",accessibility:"ناحیهٔ نمودار با صفحه‌کلید پیمایش می‌شود. جدول بازشونده جزئیات پیوندها را فراهم می‌کند.",example:{...T(sr,ir,cr),english:T(ur,hr,fr)},frameworkApi:{React:{component:"BaftSankeyChart",members:q},Angular:{component:"BaftSankeyChartComponent",selector:"baft-sankey-chart",members:q},Vue:{component:"BaftSankeyChart",members:q}}},vr=[{label:"ذخیرهٔ پیش‌نویس سفارش",keys:["Ctrl","S"]},{label:"جست‌وجو در سفارش‌ها و محموله‌های بایگانی‌شده",keys:["Ctrl","Shift","F"]},{label:"بستن پنجرهٔ جست‌وجو",keys:["Esc"]}];function yr(){return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"key-hint",children:[e.jsx("p",{children:"این راهنما کلیدهای کار با سفارش‌ها را نشان می‌دهد. فشردن آن‌ها در این نمونه فرمانی اجرا نمی‌کند."}),e.jsx("ul",{style:{display:"grid",gap:"var(--ui-space-2)",paddingInlineStart:"var(--ui-space-6)"},children:vr.map(({label:t,keys:a})=>e.jsx("li",{children:e.jsx(xe,{label:t,keys:a})},t))})]})}const xr=`import {BaftKeyHint} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/indicators.css';\r
\r
const shortcuts = [\r
  {label: 'ذخیرهٔ پیش‌نویس سفارش', keys: ['Ctrl', 'S']},\r
  {label: 'جست‌وجو در سفارش‌ها و محموله‌های بایگانی‌شده', keys: ['Ctrl', 'Shift', 'F']},\r
  {label: 'بستن پنجرهٔ جست‌وجو', keys: ['Esc']},\r
];\r
\r
export function KeyHintDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="key-hint">\r
      <p>این راهنما کلیدهای کار با سفارش‌ها را نشان می‌دهد. فشردن آن‌ها در این نمونه فرمانی اجرا نمی‌کند.</p>\r
      <ul style={{display: 'grid', gap: 'var(--ui-space-2)', paddingInlineStart: 'var(--ui-space-6)'}}>\r
        {shortcuts.map(({label, keys}) => <li key={label}><BaftKeyHint label={label} keys={keys} /></li>)}\r
      </ul>\r
    </div>\r
  );\r
}\r
`,Cr=`import {Component} from '@angular/core';\r
import {BaftKeyHintComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/indicators.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-key-hint-demo',\r
  standalone: true,\r
  imports: [BaftKeyHintComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="key-hint">\r
      <p>این راهنما کلیدهای کار با سفارش‌ها را نشان می‌دهد. فشردن آن‌ها در این نمونه فرمانی اجرا نمی‌کند.</p>\r
      <ul style="display: grid; gap: var(--ui-space-2); padding-inline-start: var(--ui-space-6)">\r
        @for (shortcut of shortcuts; track shortcut.label) {\r
          <li><baft-key-hint [label]="shortcut.label" [keys]="shortcut.keys" /></li>\r
        }\r
      </ul>\r
    </div>\r
  \`,\r
})\r
export class KeyHintDemoComponent {\r
  readonly shortcuts = [\r
    {label: 'ذخیرهٔ پیش‌نویس سفارش', keys: ['Ctrl', 'S']},\r
    {label: 'جست‌وجو در سفارش‌ها و محموله‌های بایگانی‌شده', keys: ['Ctrl', 'Shift', 'F']},\r
    {label: 'بستن پنجرهٔ جست‌وجو', keys: ['Esc']},\r
  ];\r
}\r
`,kr=[{label:"Save order draft",keys:["Ctrl","S"]},{label:"Search archived orders and shipments",keys:["Ctrl","Shift","F"]},{label:"Close the search window",keys:["Esc"]}];function Br(){return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"key-hint",children:[e.jsx("p",{children:"These shortcuts are for working with orders. Pressing them in this example does not run a command."}),e.jsx("ul",{style:{display:"grid",gap:"var(--ui-space-2)",paddingInlineStart:"var(--ui-space-6)"},children:kr.map(({label:t,keys:a})=>e.jsx("li",{children:e.jsx(xe,{label:t,keys:a})},t))})]})}const wr=`import {BaftKeyHint} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/indicators.css';\r
\r
const shortcuts = [\r
  {label: 'Save order draft', keys: ['Ctrl', 'S']},\r
  {label: 'Search archived orders and shipments', keys: ['Ctrl', 'Shift', 'F']},\r
  {label: 'Close the search window', keys: ['Esc']},\r
];\r
\r
export function KeyHintDemo() {\r
  return (\r
    <div lang="en" dir="ltr" data-example="key-hint">\r
      <p>These shortcuts are for working with orders. Pressing them in this example does not run a command.</p>\r
      <ul style={{display: 'grid', gap: 'var(--ui-space-2)', paddingInlineStart: 'var(--ui-space-6)'}}>\r
        {shortcuts.map(({label, keys}) => <li key={label}><BaftKeyHint label={label} keys={keys} /></li>)}\r
      </ul>\r
    </div>\r
  );\r
}\r
`,Sr=`import {Component} from '@angular/core';\r
import {BaftKeyHintComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/indicators.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-key-hint-demo',\r
  standalone: true,\r
  imports: [BaftKeyHintComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="key-hint">\r
      <p>These shortcuts are for working with orders. Pressing them in this example does not run a command.</p>\r
      <ul style="display: grid; gap: var(--ui-space-2); padding-inline-start: var(--ui-space-6)">\r
        @for (shortcut of shortcuts; track shortcut.label) {\r
          <li><baft-key-hint [label]="shortcut.label" [keys]="shortcut.keys" /></li>\r
        }\r
      </ul>\r
    </div>\r
  \`,\r
})\r
export class KeyHintDemoComponent {\r
  readonly shortcuts = [\r
    {label: 'Save order draft', keys: ['Ctrl', 'S']},\r
    {label: 'Search archived orders and shipments', keys: ['Ctrl', 'Shift', 'F']},\r
    {label: 'Close the search window', keys: ['Esc']},\r
  ];\r
}\r
`;function jr(){return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"capacity-meter",children:[e.jsx("p",{children:"پیش از تحویل به پیک، تعداد بسته‌های موجود را با ظرفیت هر بخش انبار مقایسه کنید."}),e.jsxs("div",{style:{display:"grid",gap:"var(--ui-space-4)",maxInlineSize:"28rem"},children:[e.jsx(v,{label:"قفسه‌های نگهداری سفارش‌های آمادهٔ ارسال (بسته)",value:72,max:120}),e.jsx(v,{label:"جایگاه تحویل به پیک (بسته)",value:48,max:48})]}),e.jsx("p",{children:"جایگاه تحویل به پیک پر است؛ بسته‌های بعدی در قفسه می‌مانند."})]})}const Ar=`import {BaftCapacityMeter} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/indicators.css';\r
\r
export function CapacityMeterDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="capacity-meter">\r
      <p>پیش از تحویل به پیک، تعداد بسته‌های موجود را با ظرفیت هر بخش انبار مقایسه کنید.</p>\r
      <div style={{display: 'grid', gap: 'var(--ui-space-4)', maxInlineSize: '28rem'}}>\r
        <BaftCapacityMeter label="قفسه‌های نگهداری سفارش‌های آمادهٔ ارسال (بسته)" value={72} max={120} />\r
        <BaftCapacityMeter label="جایگاه تحویل به پیک (بسته)" value={48} max={48} />\r
      </div>\r
      <p>جایگاه تحویل به پیک پر است؛ بسته‌های بعدی در قفسه می‌مانند.</p>\r
    </div>\r
  );\r
}\r
`,Tr=`import {Component} from '@angular/core';\r
import {BaftCapacityMeterComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/indicators.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-capacity-meter-demo',\r
  standalone: true,\r
  imports: [BaftCapacityMeterComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="capacity-meter">\r
      <p>پیش از تحویل به پیک، تعداد بسته‌های موجود را با ظرفیت هر بخش انبار مقایسه کنید.</p>\r
      <div style="display: grid; gap: var(--ui-space-4); max-inline-size: 28rem">\r
        <baft-capacity-meter label="قفسه‌های نگهداری سفارش‌های آمادهٔ ارسال (بسته)" [value]="72" [max]="120" />\r
        <baft-capacity-meter label="جایگاه تحویل به پیک (بسته)" [value]="48" [max]="48" />\r
      </div>\r
      <p>جایگاه تحویل به پیک پر است؛ بسته‌های بعدی در قفسه می‌مانند.</p>\r
    </div>\r
  \`,\r
})\r
export class CapacityMeterDemoComponent {}\r
`;function Er(){return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"capacity-meter",children:[e.jsx("p",{children:"Before the courier arrives, compare the parcel count with the capacity of each warehouse area."}),e.jsxs("div",{style:{display:"grid",gap:"var(--ui-space-4)",maxInlineSize:"28rem"},children:[e.jsx(v,{label:"Ready-to-ship shelving (parcels)",value:72,max:120}),e.jsx(v,{label:"Courier pickup area (parcels)",value:48,max:48})]}),e.jsx("p",{children:"The courier pickup area is full. Additional parcels stay on the shelves."})]})}const Rr=`import {BaftCapacityMeter} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/indicators.css';\r
\r
export function CapacityMeterDemo() {\r
  return (\r
    <div lang="en" dir="ltr" data-example="capacity-meter">\r
      <p>Before the courier arrives, compare the parcel count with the capacity of each warehouse area.</p>\r
      <div style={{display: 'grid', gap: 'var(--ui-space-4)', maxInlineSize: '28rem'}}>\r
        <BaftCapacityMeter label="Ready-to-ship shelving (parcels)" value={72} max={120} />\r
        <BaftCapacityMeter label="Courier pickup area (parcels)" value={48} max={48} />\r
      </div>\r
      <p>The courier pickup area is full. Additional parcels stay on the shelves.</p>\r
    </div>\r
  );\r
}\r
`,Dr=`import {Component} from '@angular/core';\r
import {BaftCapacityMeterComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/indicators.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-capacity-meter-demo',\r
  standalone: true,\r
  imports: [BaftCapacityMeterComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="capacity-meter">\r
      <p>Before the courier arrives, compare the parcel count with the capacity of each warehouse area.</p>\r
      <div style="display: grid; gap: var(--ui-space-4); max-inline-size: 28rem">\r
        <baft-capacity-meter label="Ready-to-ship shelving (parcels)" [value]="72" [max]="120" />\r
        <baft-capacity-meter label="Courier pickup area (parcels)" [value]="48" [max]="48" />\r
      </div>\r
      <p>The courier pickup area is full. Additional parcels stay on the shelves.</p>\r
    </div>\r
  \`,\r
})\r
export class CapacityMeterDemoComponent {}\r
`,K="نسترن رضایی",Pr=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>
  <path fill="#1e40af" d="M0 0h48L0 48z"/>
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>
</svg>`)}`,Ir=`
  [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }
  [data-example="avatar"] .avatar-member {
    display: grid; grid-template-columns: auto minmax(0, 1fr);
    align-items: center; gap: var(--ui-space-2);
  }
  [data-example="avatar"] .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }
`;function Fr(){const[t,a]=n.useState(!1);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"avatar",children:[e.jsx("style",{children:Ir}),e.jsx("p",{children:"سارا عکس نمایه ندارد. برای دیدن مسئولیت نسترن در تیم ارسال، تصویر او را انتخاب کنید."}),e.jsxs("div",{className:"avatar-member",children:[e.jsx(y,{name:"سارا احمدی"}),e.jsx("span",{children:"سارا احمدی — پشتیبانی سفارش‌ها"})]}),e.jsxs("div",{className:"avatar-member",children:[e.jsx(y,{name:K,imageUrl:Pr,onAvatarClick:()=>a(!0)}),e.jsxs("span",{children:[K," — نمایش مسئولیت"]})]}),e.jsx("p",{role:"status","data-example-status":"avatar-profile",children:t&&`${K} زمان تحویل سفارش‌های آمادهٔ فروشگاه آبان را با پیک شیفت عصر هماهنگ می‌کند.`})]})}const Lr=`import {useState} from 'react';\r
import {BaftAvatar} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/presentation.css';\r
\r
const memberName = 'نسترن رضایی';\r
// A geometric profile image embedded in the snippet; no external asset is needed.\r
const profileImage = \`data:image/svg+xml,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">\r
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>\r
  <path fill="#1e40af" d="M0 0h48L0 48z"/>\r
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>\r
</svg>\`)}\`;\r
const exampleStyles = \`\r
  [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }\r
  [data-example="avatar"] .avatar-member {\r
    display: grid; grid-template-columns: auto minmax(0, 1fr);\r
    align-items: center; gap: var(--ui-space-2);\r
  }\r
  [data-example="avatar"] .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }\r
\`;\r
\r
export function AvatarDemo() {\r
  const [profileShown, setProfileShown] = useState(false);\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="avatar">\r
      <style>{exampleStyles}</style>\r
      <p>سارا عکس نمایه ندارد. برای دیدن مسئولیت نسترن در تیم ارسال، تصویر او را انتخاب کنید.</p>\r
      <div className="avatar-member">\r
        <BaftAvatar name="سارا احمدی" />\r
        <span>سارا احمدی — پشتیبانی سفارش‌ها</span>\r
      </div>\r
      <div className="avatar-member">\r
        <BaftAvatar name={memberName} imageUrl={profileImage} onAvatarClick={() => setProfileShown(true)} />\r
        <span>{memberName} — نمایش مسئولیت</span>\r
      </div>\r
      <p role="status" data-example-status="avatar-profile">{profileShown &&\r
        \`\${memberName} زمان تحویل سفارش‌های آمادهٔ فروشگاه آبان را با پیک شیفت عصر هماهنگ می‌کند.\`}</p>\r
    </div>\r
  );\r
}\r
`,Nr=`import {Component, signal} from '@angular/core';\r
import {BaftAvatarComponent} from '../../angular';\r
\r
// A geometric profile image embedded in the snippet; no external asset is needed.\r
const profileImage = \`data:image/svg+xml,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">\r
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>\r
  <path fill="#1e40af" d="M0 0h48L0 48z"/>\r
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>\r
</svg>\`)}\`;\r
\r
// Load styles/tokens.css and styles/presentation.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-avatar-demo',\r
  standalone: true,\r
  imports: [BaftAvatarComponent],\r
  styles: [\`\r
    [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }\r
    .avatar-member {\r
      display: grid; grid-template-columns: auto minmax(0, 1fr);\r
      align-items: center; gap: var(--ui-space-2);\r
    }\r
    .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }\r
  \`],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="avatar">\r
      <p>سارا عکس نمایه ندارد. برای دیدن مسئولیت نسترن در تیم ارسال، تصویر او را انتخاب کنید.</p>\r
      <div class="avatar-member">\r
        <baft-avatar name="سارا احمدی" />\r
        <span>سارا احمدی — پشتیبانی سفارش‌ها</span>\r
      </div>\r
      <div class="avatar-member">\r
        <baft-avatar [name]="memberName" [imageUrl]="imageUrl" [clickable]="true" (avatarClick)="profileShown.set(true)" />\r
        <span>{{ memberName }} — نمایش مسئولیت</span>\r
      </div>\r
      <p role="status" data-example-status="avatar-profile">@if (profileShown()) {\r
        {{ memberName }} زمان تحویل سفارش‌های آمادهٔ فروشگاه آبان را با پیک شیفت عصر هماهنگ می‌کند.\r
      }</p>\r
    </div>\r
  \`,\r
})\r
export class AvatarDemoComponent {\r
  readonly profileShown = signal(false);\r
  readonly memberName = 'نسترن رضایی';\r
  readonly imageUrl = profileImage;\r
}\r
`,Z="Nastaran Rezaei",Or=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>
  <path fill="#1e40af" d="M0 0h48L0 48z"/>
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>
</svg>`)}`,$r=`
  [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }
  [data-example="avatar"] .avatar-member {
    display: grid; grid-template-columns: auto minmax(0, 1fr);
    align-items: center; gap: var(--ui-space-2);
  }
  [data-example="avatar"] .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }
`;function zr(){const[t,a]=n.useState(!1);return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"avatar",children:[e.jsx("style",{children:$r}),e.jsx("p",{children:"Sara has no profile picture. Select Nastaran’s avatar to see what she does on the shipping team."}),e.jsxs("div",{className:"avatar-member",children:[e.jsx(y,{name:"Sara Ahmadi"}),e.jsx("span",{children:"Sara Ahmadi — Order support"})]}),e.jsxs("div",{className:"avatar-member",children:[e.jsx(y,{name:Z,imageUrl:Or,onAvatarClick:()=>a(!0)}),e.jsxs("span",{children:[Z," — View team role"]})]}),e.jsx("p",{role:"status","data-example-status":"avatar-profile",children:t&&`${Z} coordinates pickup times for Aban Store orders with the afternoon courier.`})]})}const Hr=`import {useState} from 'react';\r
import {BaftAvatar} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/presentation.css';\r
\r
const memberName = 'Nastaran Rezaei';\r
// A geometric profile image embedded in the snippet; no external asset is needed.\r
const profileImage = \`data:image/svg+xml,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">\r
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>\r
  <path fill="#1e40af" d="M0 0h48L0 48z"/>\r
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>\r
</svg>\`)}\`;\r
const exampleStyles = \`\r
  [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }\r
  [data-example="avatar"] .avatar-member {\r
    display: grid; grid-template-columns: auto minmax(0, 1fr);\r
    align-items: center; gap: var(--ui-space-2);\r
  }\r
  [data-example="avatar"] .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }\r
\`;\r
\r
export function AvatarDemo() {\r
  const [profileShown, setProfileShown] = useState(false);\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="avatar">\r
      <style>{exampleStyles}</style>\r
      <p>Sara has no profile picture. Select Nastaran’s avatar to see what she does on the shipping team.</p>\r
      <div className="avatar-member">\r
        <BaftAvatar name="Sara Ahmadi" />\r
        <span>Sara Ahmadi — Order support</span>\r
      </div>\r
      <div className="avatar-member">\r
        <BaftAvatar name={memberName} imageUrl={profileImage} onAvatarClick={() => setProfileShown(true)} />\r
        <span>{memberName} — View team role</span>\r
      </div>\r
      <p role="status" data-example-status="avatar-profile">{profileShown &&\r
        \`\${memberName} coordinates pickup times for Aban Store orders with the afternoon courier.\`}</p>\r
    </div>\r
  );\r
}\r
`,Gr=`import {Component, signal} from '@angular/core';\r
import {BaftAvatarComponent} from '../../angular';\r
\r
// A geometric profile image embedded in the snippet; no external asset is needed.\r
const profileImage = \`data:image/svg+xml,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">\r
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>\r
  <path fill="#1e40af" d="M0 0h48L0 48z"/>\r
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>\r
</svg>\`)}\`;\r
\r
// Load styles/tokens.css and styles/presentation.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-avatar-demo',\r
  standalone: true,\r
  imports: [BaftAvatarComponent],\r
  styles: [\`\r
    [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }\r
    .avatar-member {\r
      display: grid; grid-template-columns: auto minmax(0, 1fr);\r
      align-items: center; gap: var(--ui-space-2);\r
    }\r
    .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }\r
  \`],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="avatar">\r
      <p>Sara has no profile picture. Select Nastaran’s avatar to see what she does on the shipping team.</p>\r
      <div class="avatar-member">\r
        <baft-avatar name="Sara Ahmadi" />\r
        <span>Sara Ahmadi — Order support</span>\r
      </div>\r
      <div class="avatar-member">\r
        <baft-avatar [name]="memberName" [imageUrl]="imageUrl" [clickable]="true" (avatarClick)="profileShown.set(true)" />\r
        <span>{{ memberName }} — View team role</span>\r
      </div>\r
      <p role="status" data-example-status="avatar-profile">@if (profileShown()) {\r
        {{ memberName }} coordinates pickup times for Aban Store orders with the afternoon courier.\r
      }</p>\r
    </div>\r
  \`,\r
})\r
export class AvatarDemoComponent {\r
  readonly profileShown = signal(false);\r
  readonly memberName = 'Nastaran Rezaei';\r
  readonly imageUrl = profileImage;\r
}\r
`,Ur=[{label:"سفارش‌های آمادهٔ ارسال",count:12},{label:"اعلان‌های خوانده‌نشده",count:132,max:99},{label:"مرجوعی‌های در انتظار بررسی",count:0,empty:"موردی نیست"},{label:"ارسال‌های ناموفق امروز",count:0,showZero:!0}],Mr={display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"baseline",gap:"0 var(--ui-space-3)",paddingBlock:"var(--ui-space-2)",borderBlockEnd:"1px solid var(--ui-border)"};function Vr(){return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"count-badge",children:[e.jsx("p",{children:"شمار سفارش‌ها و اعلان‌ها در پنل عملیات"}),e.jsx("dl",{style:{margin:0,maxInlineSize:"25rem"},children:Ur.map(({label:t,count:a,max:r,showZero:l,empty:s})=>e.jsxs("div",{style:Mr,children:[e.jsx("dt",{children:t}),e.jsxs("dd",{style:{margin:0},children:[e.jsx(we,{count:a,max:r,showZero:l}),s]})]},t))})]})}const Wr=`import {BaftCountBadge} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/presentation.css';\r
\r
const counts = [\r
  {label: 'سفارش‌های آمادهٔ ارسال', count: 12},\r
  {label: 'اعلان‌های خوانده‌نشده', count: 132, max: 99},\r
  {label: 'مرجوعی‌های در انتظار بررسی', count: 0, empty: 'موردی نیست'},\r
  {label: 'ارسال‌های ناموفق امروز', count: 0, showZero: true},\r
];\r
\r
const rowStyle = {\r
  display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline',\r
  gap: '0 var(--ui-space-3)', paddingBlock: 'var(--ui-space-2)',\r
  borderBlockEnd: '1px solid var(--ui-border)',\r
} as const;\r
\r
export function CountBadgeDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="count-badge">\r
      <p>شمار سفارش‌ها و اعلان‌ها در پنل عملیات</p>\r
      <dl style={{margin: 0, maxInlineSize: '25rem'}}>\r
        {counts.map(({label, count, max, showZero, empty}) => (\r
          <div key={label} style={rowStyle}>\r
            <dt>{label}</dt>\r
            <dd style={{margin: 0}}>\r
              <BaftCountBadge count={count} max={max} showZero={showZero} />\r
              {empty}\r
            </dd>\r
          </div>\r
        ))}\r
      </dl>\r
    </div>\r
  );\r
}\r
`,qr=`import {Component} from '@angular/core';\r
import {BaftCountBadgeComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/presentation.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-count-badge-demo',\r
  standalone: true,\r
  imports: [BaftCountBadgeComponent],\r
  styles: \`\r
    dl { margin: 0; max-inline-size: 25rem; }\r
    dl > div {\r
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;\r
      gap: 0 var(--ui-space-3); padding-block: var(--ui-space-2); border-block-end: 1px solid var(--ui-border);\r
    }\r
    dd { margin: 0; }\r
  \`,\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="count-badge">\r
      <p>شمار سفارش‌ها و اعلان‌ها در پنل عملیات</p>\r
      <dl>\r
        @for (item of counts; track item.label) {\r
          <div>\r
            <dt>{{ item.label }}</dt>\r
            <dd>\r
              <baft-count-badge [count]="item.count" [max]="item.max ?? 99" [showZero]="item.showZero ?? false" />\r
              {{ item.empty }}\r
            </dd>\r
          </div>\r
        }\r
      </dl>\r
    </div>\r
  \`,\r
})\r
export class CountBadgeDemo {\r
  readonly counts = [\r
    {label: 'سفارش‌های آمادهٔ ارسال', count: 12},\r
    {label: 'اعلان‌های خوانده‌نشده', count: 132, max: 99},\r
    {label: 'مرجوعی‌های در انتظار بررسی', count: 0, empty: 'موردی نیست'},\r
    {label: 'ارسال‌های ناموفق امروز', count: 0, showZero: true},\r
  ];\r
}\r
`,Kr=[{label:"Orders ready to ship",count:12},{label:"Unread notifications",count:132,max:99},{label:"Returns awaiting review",count:0,empty:"None"},{label:"Failed shipments today",count:0,showZero:!0}],Zr={display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"baseline",gap:"0 var(--ui-space-3)",paddingBlock:"var(--ui-space-2)",borderBlockEnd:"1px solid var(--ui-border)"};function Yr(){return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"count-badge",children:[e.jsx("p",{children:"Order and notification counts in the operations dashboard"}),e.jsx("dl",{style:{margin:0,maxInlineSize:"25rem"},children:Kr.map(({label:t,count:a,max:r,showZero:l,empty:s})=>e.jsxs("div",{style:Zr,children:[e.jsx("dt",{children:t}),e.jsxs("dd",{style:{margin:0},children:[e.jsx(we,{count:a,max:r,showZero:l}),s]})]},t))})]})}const Jr=`import {BaftCountBadge} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/presentation.css';\r
\r
const counts = [\r
  {label: 'Orders ready to ship', count: 12},\r
  {label: 'Unread notifications', count: 132, max: 99},\r
  {label: 'Returns awaiting review', count: 0, empty: 'None'},\r
  {label: 'Failed shipments today', count: 0, showZero: true},\r
];\r
\r
const rowStyle = {\r
  display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline',\r
  gap: '0 var(--ui-space-3)', paddingBlock: 'var(--ui-space-2)',\r
  borderBlockEnd: '1px solid var(--ui-border)',\r
} as const;\r
\r
export function CountBadgeDemo() {\r
  return (\r
    <div lang="en" dir="ltr" data-example="count-badge">\r
      <p>Order and notification counts in the operations dashboard</p>\r
      <dl style={{margin: 0, maxInlineSize: '25rem'}}>\r
        {counts.map(({label, count, max, showZero, empty}) => (\r
          <div key={label} style={rowStyle}>\r
            <dt>{label}</dt>\r
            <dd style={{margin: 0}}>\r
              <BaftCountBadge count={count} max={max} showZero={showZero} />\r
              {empty}\r
            </dd>\r
          </div>\r
        ))}\r
      </dl>\r
    </div>\r
  );\r
}\r
`,Qr=`import {Component} from '@angular/core';\r
import {BaftCountBadgeComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/presentation.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-count-badge-demo',\r
  standalone: true,\r
  imports: [BaftCountBadgeComponent],\r
  styles: \`\r
    dl { margin: 0; max-inline-size: 25rem; }\r
    dl > div {\r
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;\r
      gap: 0 var(--ui-space-3); padding-block: var(--ui-space-2); border-block-end: 1px solid var(--ui-border);\r
    }\r
    dd { margin: 0; }\r
  \`,\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="count-badge">\r
      <p>Order and notification counts in the operations dashboard</p>\r
      <dl>\r
        @for (item of counts; track item.label) {\r
          <div>\r
            <dt>{{ item.label }}</dt>\r
            <dd>\r
              <baft-count-badge [count]="item.count" [max]="item.max ?? 99" [showZero]="item.showZero ?? false" />\r
              {{ item.empty }}\r
            </dd>\r
          </div>\r
        }\r
      </dl>\r
    </div>\r
  \`,\r
})\r
export class CountBadgeDemo {\r
  readonly counts = [\r
    {label: 'Orders ready to ship', count: 12},\r
    {label: 'Unread notifications', count: 132, max: 99},\r
    {label: 'Returns awaiting review', count: 0, empty: 'None'},\r
    {label: 'Failed shipments today', count: 0, showZero: true},\r
  ];\r
}\r
`,Xr="تحویل در روزهای کاری، پس از هماهنگی تلفنی با مسئول دریافت سفارش",_r=`
  [data-example="chip"] ul {
    display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2);
    margin: 0; padding: 0; list-style: none;
  }
  [data-example="chip"] li { min-inline-size: 0; max-inline-size: 100%; }
  [data-example="chip"] .bf-chip { box-sizing: border-box; max-inline-size: min(100%, 24rem); }
  [data-example="chip"] .bf-chip > span { min-inline-size: 0; }
  [data-example="chip"] .bf-chip > button {
    flex: none; min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch); cursor: pointer;
  }
  [data-example="chip"] [role="status"] { color: var(--ui-text-muted); }
`;function en(){const[t,a]=n.useState(!0),r=n.useRef(null),l=n.useRef(!1);n.useEffect(()=>{l.current&&(l.current=!1,r.current?.querySelector("[data-chip-action] button")?.focus())},[t]);function s(){l.current=!0,a(d=>!d)}return e.jsxs("div",{ref:r,lang:"fa",dir:"rtl","data-example":"chip",children:[e.jsx("style",{children:_r}),e.jsx("p",{children:"فیلترهای فعال برای مشاهدهٔ سفارش‌ها"}),e.jsxs("ul",{role:"list","aria-label":"فیلترهای فعال سفارش‌ها",children:[e.jsx("li",{children:e.jsx(x,{text:"انبار تهران",tone:"secondary",appearance:"outlined"})}),t&&e.jsx("li",{"data-chip-action":!0,children:e.jsx(x,{text:Xr,tone:"info",onRemove:s})})]}),e.jsx("p",{role:"status",children:t?"فیلتر زمان تحویل فعال است.":"فیلتر زمان تحویل حذف شد."}),!t&&e.jsx("div",{"data-chip-action":!0,children:e.jsx(E,{type:"button",variant:"secondary",size:"lg",onClick:s,children:"بازگردانی فیلتر زمان تحویل"})})]})}const tn=`import {useEffect, useRef, useState} from 'react';\r
import {BaftChip, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/fields.css';\r
\r
const deliveryFilter = 'تحویل در روزهای کاری، پس از هماهنگی تلفنی با مسئول دریافت سفارش';\r
\r
const exampleStyles = \`\r
  [data-example="chip"] ul {\r
    display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2);\r
    margin: 0; padding: 0; list-style: none;\r
  }\r
  [data-example="chip"] li { min-inline-size: 0; max-inline-size: 100%; }\r
  [data-example="chip"] .bf-chip { box-sizing: border-box; max-inline-size: min(100%, 24rem); }\r
  [data-example="chip"] .bf-chip > span { min-inline-size: 0; }\r
  [data-example="chip"] .bf-chip > button {\r
    flex: none; min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch); cursor: pointer;\r
  }\r
  [data-example="chip"] [role="status"] { color: var(--ui-text-muted); }\r
\`;\r
\r
export function ChipDemo() {\r
  const [active, setActive] = useState(true);\r
  const example = useRef<HTMLDivElement>(null);\r
  const shouldMoveFocus = useRef(false);\r
\r
  useEffect(() => {\r
    if (!shouldMoveFocus.current) return;\r
    shouldMoveFocus.current = false;\r
    example.current?.querySelector<HTMLButtonElement>('[data-chip-action] button')?.focus();\r
  }, [active]);\r
\r
  function toggleFilter() {\r
    // The current action is removed; move focus to its replacement after rendering.\r
    shouldMoveFocus.current = true;\r
    setActive(visible => !visible);\r
  }\r
\r
  return (\r
    <div ref={example} lang="fa" dir="rtl" data-example="chip">\r
      <style>{exampleStyles}</style>\r
      <p>فیلترهای فعال برای مشاهدهٔ سفارش‌ها</p>\r
      <ul role="list" aria-label="فیلترهای فعال سفارش‌ها">\r
        <li><BaftChip text="انبار تهران" tone="secondary" appearance="outlined" /></li>\r
        {active && <li data-chip-action><BaftChip text={deliveryFilter} tone="info" onRemove={toggleFilter} /></li>}\r
      </ul>\r
      <p role="status">{active ? 'فیلتر زمان تحویل فعال است.' : 'فیلتر زمان تحویل حذف شد.'}</p>\r
      {!active && (\r
        <div data-chip-action>\r
          <Button type="button" variant="secondary" size="lg" onClick={toggleFilter}>\r
            بازگردانی فیلتر زمان تحویل\r
          </Button>\r
        </div>\r
      )}\r
    </div>\r
  );\r
}\r
`,an=`import {afterNextRender, Component, inject, Injector, signal, ViewEncapsulation} from '@angular/core';\r
import {BaftChipComponent, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/fields.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-chip-demo',\r
  standalone: true,\r
  imports: [BaftChipComponent, UiButtonComponent],\r
  // Scope the example styles by data-example so they can reach the public chip's markup.\r
  encapsulation: ViewEncapsulation.None,\r
  styles: \`\r
    [data-example="chip"] ul {\r
      display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2);\r
      margin: 0; padding: 0; list-style: none;\r
    }\r
    [data-example="chip"] li { min-inline-size: 0; max-inline-size: 100%; }\r
    [data-example="chip"] .bf-chip { box-sizing: border-box; max-inline-size: min(100%, 24rem); }\r
    [data-example="chip"] .bf-chip > span { min-inline-size: 0; }\r
    [data-example="chip"] .bf-chip > button {\r
      flex: none; min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch); cursor: pointer;\r
    }\r
    [data-example="chip"] [role="status"] { color: var(--ui-text-muted); }\r
  \`,\r
  template: \`\r
    <div #example lang="fa" dir="rtl" data-example="chip">\r
      <p>فیلترهای فعال برای مشاهدهٔ سفارش‌ها</p>\r
      <ul role="list" aria-label="فیلترهای فعال سفارش‌ها">\r
        <li><baft-chip text="انبار تهران" tone="secondary" appearance="outlined" /></li>\r
        @if (active()) {\r
          <li data-chip-action><baft-chip [text]="deliveryFilter" tone="info" removable (remove)="toggleFilter(example)" /></li>\r
        }\r
      </ul>\r
      <p role="status">{{ active() ? 'فیلتر زمان تحویل فعال است.' : 'فیلتر زمان تحویل حذف شد.' }}</p>\r
      @if (!active()) {\r
        <div data-chip-action>\r
          <button app-button type="button" variant="secondary" size="lg" (click)="toggleFilter(example)">\r
            بازگردانی فیلتر زمان تحویل\r
          </button>\r
        </div>\r
      }\r
    </div>\r
  \`,\r
})\r
export class ChipDemo {\r
  private readonly injector = inject(Injector);\r
  readonly active = signal(true);\r
  readonly deliveryFilter = 'تحویل در روزهای کاری، پس از هماهنگی تلفنی با مسئول دریافت سفارش';\r
\r
  toggleFilter(example: HTMLDivElement) {\r
    this.active.update(visible => !visible);\r
    // The current action is removed; move focus to its replacement after rendering.\r
    afterNextRender(() => example.querySelector<HTMLButtonElement>('[data-chip-action] button')?.focus(), {injector: this.injector});\r
  }\r
}\r
`,rn="Weekday delivery after calling the recipient",nn=`
  [data-example="chip"] ul {
    display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2);
    margin: 0; padding: 0; list-style: none;
  }
  [data-example="chip"] li { min-inline-size: 0; max-inline-size: 100%; }
  [data-example="chip"] .bf-chip { box-sizing: border-box; max-inline-size: min(100%, 24rem); }
  [data-example="chip"] .bf-chip > span { min-inline-size: 0; }
  [data-example="chip"] .bf-chip > button {
    flex: none; min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch); cursor: pointer;
  }
  [data-example="chip"] [role="status"] { color: var(--ui-text-muted); }
`;function on(){const[t,a]=n.useState(!0),r=n.useRef(null),l=n.useRef(!1);n.useEffect(()=>{l.current&&(l.current=!1,r.current?.querySelector("[data-chip-action] button")?.focus())},[t]);function s(){l.current=!0,a(d=>!d)}return e.jsxs("div",{ref:r,lang:"en",dir:"ltr","data-example":"chip",children:[e.jsx("style",{children:nn}),e.jsx("p",{children:"Active filters for the order list"}),e.jsxs("ul",{role:"list","aria-label":"Active order filters",children:[e.jsx("li",{children:e.jsx(x,{locale:"en",text:"Tehran warehouse",tone:"secondary",appearance:"outlined"})}),t&&e.jsx("li",{"data-chip-action":!0,children:e.jsx(x,{locale:"en",text:rn,tone:"info",onRemove:s})})]}),e.jsx("p",{role:"status",children:t?"The delivery time filter is active.":"The delivery time filter was removed."}),!t&&e.jsx("div",{"data-chip-action":!0,children:e.jsx(E,{type:"button",variant:"secondary",size:"lg",onClick:s,children:"Restore delivery time filter"})})]})}const ln=`import {useEffect, useRef, useState} from 'react';\r
import {BaftChip, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/fields.css';\r
\r
const deliveryFilter = 'Weekday delivery after calling the recipient';\r
\r
const exampleStyles = \`\r
  [data-example="chip"] ul {\r
    display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2);\r
    margin: 0; padding: 0; list-style: none;\r
  }\r
  [data-example="chip"] li { min-inline-size: 0; max-inline-size: 100%; }\r
  [data-example="chip"] .bf-chip { box-sizing: border-box; max-inline-size: min(100%, 24rem); }\r
  [data-example="chip"] .bf-chip > span { min-inline-size: 0; }\r
  [data-example="chip"] .bf-chip > button {\r
    flex: none; min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch); cursor: pointer;\r
  }\r
  [data-example="chip"] [role="status"] { color: var(--ui-text-muted); }\r
\`;\r
\r
export function ChipDemo() {\r
  const [active, setActive] = useState(true);\r
  const example = useRef<HTMLDivElement>(null);\r
  const shouldMoveFocus = useRef(false);\r
\r
  useEffect(() => {\r
    if (!shouldMoveFocus.current) return;\r
    shouldMoveFocus.current = false;\r
    example.current?.querySelector<HTMLButtonElement>('[data-chip-action] button')?.focus();\r
  }, [active]);\r
\r
  function toggleFilter() {\r
    // The current action is removed; move focus to its replacement after rendering.\r
    shouldMoveFocus.current = true;\r
    setActive(visible => !visible);\r
  }\r
\r
  return (\r
    <div ref={example} lang="en" dir="ltr" data-example="chip">\r
      <style>{exampleStyles}</style>\r
      <p>Active filters for the order list</p>\r
      <ul role="list" aria-label="Active order filters">\r
        <li><BaftChip locale="en" text="Tehran warehouse" tone="secondary" appearance="outlined" /></li>\r
        {active && <li data-chip-action><BaftChip locale="en" text={deliveryFilter} tone="info" onRemove={toggleFilter} /></li>}\r
      </ul>\r
      <p role="status">{active ? 'The delivery time filter is active.' : 'The delivery time filter was removed.'}</p>\r
      {!active && (\r
        <div data-chip-action>\r
          <Button type="button" variant="secondary" size="lg" onClick={toggleFilter}>\r
            Restore delivery time filter\r
          </Button>\r
        </div>\r
      )}\r
    </div>\r
  );\r
}\r
`,sn=`import {afterNextRender, Component, inject, Injector, signal, ViewEncapsulation} from '@angular/core';\r
import {BaftChipComponent, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/fields.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-chip-demo',\r
  standalone: true,\r
  imports: [BaftChipComponent, UiButtonComponent],\r
  // Scope the example styles by data-example so they can reach the public chip's markup.\r
  encapsulation: ViewEncapsulation.None,\r
  styles: \`\r
    [data-example="chip"] ul {\r
      display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2);\r
      margin: 0; padding: 0; list-style: none;\r
    }\r
    [data-example="chip"] li { min-inline-size: 0; max-inline-size: 100%; }\r
    [data-example="chip"] .bf-chip { box-sizing: border-box; max-inline-size: min(100%, 24rem); }\r
    [data-example="chip"] .bf-chip > span { min-inline-size: 0; }\r
    [data-example="chip"] .bf-chip > button {\r
      flex: none; min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch); cursor: pointer;\r
    }\r
    [data-example="chip"] [role="status"] { color: var(--ui-text-muted); }\r
  \`,\r
  template: \`\r
    <div #example lang="en" dir="ltr" data-example="chip">\r
      <p>Active filters for the order list</p>\r
      <ul role="list" aria-label="Active order filters">\r
        <li><baft-chip locale="en" text="Tehran warehouse" tone="secondary" appearance="outlined" /></li>\r
        @if (active()) {\r
          <li data-chip-action><baft-chip locale="en" [text]="deliveryFilter" tone="info" removable (remove)="toggleFilter(example)" /></li>\r
        }\r
      </ul>\r
      <p role="status">{{ active() ? 'The delivery time filter is active.' : 'The delivery time filter was removed.' }}</p>\r
      @if (!active()) {\r
        <div data-chip-action>\r
          <button app-button type="button" variant="secondary" size="lg" (click)="toggleFilter(example)">\r
            Restore delivery time filter\r
          </button>\r
        </div>\r
      }\r
    </div>\r
  \`,\r
})\r
export class ChipDemo {\r
  private readonly injector = inject(Injector);\r
  readonly active = signal(true);\r
  readonly deliveryFilter = 'Weekday delivery after calling the recipient';\r
\r
  toggleFilter(example: HTMLDivElement) {\r
    this.active.update(visible => !visible);\r
    // The current action is removed; move focus to its replacement after rendering.\r
    afterNextRender(() => example.querySelector<HTMLButtonElement>('[data-chip-action] button')?.focus(), {injector: this.injector});\r
  }\r
}\r
`,cn=[{number:"۱۰۴۲",label:"تحویل شد",tone:"success"},{number:"۱۰۴۳",label:"آمادهٔ ارسال",tone:"info"},{number:"۱۰۴۴",label:"در انتظار تأیید نشانی",tone:"warning"},{number:"۱۰۴۵",label:"ارسال ناموفق",tone:"danger"},{number:"۱۰۴۶",label:"هنوز برنامه‌ریزی نشده",tone:"neutral"}],dn={display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"baseline",gap:"var(--ui-space-1) var(--ui-space-3)",paddingBlock:"var(--ui-space-2)",borderBlockEnd:"1px solid var(--ui-border)"};function pn(){return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"status-badge",children:[e.jsx("p",{children:"وضعیت ارسال سفارش‌های امروز"}),e.jsx("dl",{style:{margin:0,maxInlineSize:"25rem"},children:cn.map(({number:t,label:a,tone:r})=>e.jsxs("div",{style:dn,children:[e.jsxs("dt",{children:["سفارش ",e.jsx("bdi",{children:t})]}),e.jsx("dd",{style:{margin:0},children:e.jsx(Q,{label:a,tone:r})})]},t))})]})}const mn=`import {StatusBadge} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
const orders = [\r
  {number: '۱۰۴۲', label: 'تحویل شد', tone: 'success'},\r
  {number: '۱۰۴۳', label: 'آمادهٔ ارسال', tone: 'info'},\r
  {number: '۱۰۴۴', label: 'در انتظار تأیید نشانی', tone: 'warning'},\r
  {number: '۱۰۴۵', label: 'ارسال ناموفق', tone: 'danger'},\r
  {number: '۱۰۴۶', label: 'هنوز برنامه‌ریزی نشده', tone: 'neutral'},\r
] as const;\r
\r
const rowStyle = {\r
  display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline',\r
  gap: 'var(--ui-space-1) var(--ui-space-3)', paddingBlock: 'var(--ui-space-2)',\r
  borderBlockEnd: '1px solid var(--ui-border)',\r
} as const;\r
\r
export function StatusBadgeDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="status-badge">\r
      <p>وضعیت ارسال سفارش‌های امروز</p>\r
      <dl style={{margin: 0, maxInlineSize: '25rem'}}>\r
        {orders.map(({number, label, tone}) => (\r
          <div key={number} style={rowStyle}>\r
            <dt>سفارش <bdi>{number}</bdi></dt>\r
            <dd style={{margin: 0}}><StatusBadge label={label} tone={tone} /></dd>\r
          </div>\r
        ))}\r
      </dl>\r
    </div>\r
  );\r
}\r
`,un=`import {Component} from '@angular/core';\r
import {UiStatusBadgeComponent, type UiStatusTone} from '../../angular';\r
\r
// Load styles/tokens.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-status-badge-demo',\r
  standalone: true,\r
  imports: [UiStatusBadgeComponent],\r
  styles: \`\r
    dl { margin: 0; max-inline-size: 25rem; }\r
    dl > div {\r
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;\r
      gap: var(--ui-space-1) var(--ui-space-3); padding-block: var(--ui-space-2);\r
      border-block-end: 1px solid var(--ui-border);\r
    }\r
    dd { margin: 0; }\r
  \`,\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="status-badge">\r
      <p>وضعیت ارسال سفارش‌های امروز</p>\r
      <dl>\r
        @for (order of orders; track order.number) {\r
          <div>\r
            <dt>سفارش <bdi>{{ order.number }}</bdi></dt>\r
            <dd><app-status-badge [label]="order.label" [tone]="order.tone" /></dd>\r
          </div>\r
        }\r
      </dl>\r
    </div>\r
  \`,\r
})\r
export class StatusBadgeDemo {\r
  readonly orders: readonly {number: string; label: string; tone: UiStatusTone}[] = [\r
    {number: '۱۰۴۲', label: 'تحویل شد', tone: 'success'},\r
    {number: '۱۰۴۳', label: 'آمادهٔ ارسال', tone: 'info'},\r
    {number: '۱۰۴۴', label: 'در انتظار تأیید نشانی', tone: 'warning'},\r
    {number: '۱۰۴۵', label: 'ارسال ناموفق', tone: 'danger'},\r
    {number: '۱۰۴۶', label: 'هنوز برنامه‌ریزی نشده', tone: 'neutral'},\r
  ];\r
}\r
`,hn=[{number:"1042",label:"Delivered",tone:"success"},{number:"1043",label:"Ready to ship",tone:"info"},{number:"1044",label:"Awaiting address confirmation",tone:"warning"},{number:"1045",label:"Delivery failed",tone:"danger"},{number:"1046",label:"Not yet scheduled",tone:"neutral"}],fn={display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"baseline",gap:"var(--ui-space-1) var(--ui-space-3)",paddingBlock:"var(--ui-space-2)",borderBlockEnd:"1px solid var(--ui-border)"};function gn(){return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"status-badge",children:[e.jsx("p",{children:"Shipping status for today’s orders"}),e.jsx("dl",{style:{margin:0,maxInlineSize:"25rem"},children:hn.map(({number:t,label:a,tone:r})=>e.jsxs("div",{style:fn,children:[e.jsxs("dt",{children:["Order ",e.jsx("bdi",{children:t})]}),e.jsx("dd",{style:{margin:0},children:e.jsx(Q,{label:a,tone:r})})]},t))})]})}const bn=`import {StatusBadge} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
const orders = [\r
  {number: '1042', label: 'Delivered', tone: 'success'},\r
  {number: '1043', label: 'Ready to ship', tone: 'info'},\r
  {number: '1044', label: 'Awaiting address confirmation', tone: 'warning'},\r
  {number: '1045', label: 'Delivery failed', tone: 'danger'},\r
  {number: '1046', label: 'Not yet scheduled', tone: 'neutral'},\r
] as const;\r
\r
const rowStyle = {\r
  display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline',\r
  gap: 'var(--ui-space-1) var(--ui-space-3)', paddingBlock: 'var(--ui-space-2)',\r
  borderBlockEnd: '1px solid var(--ui-border)',\r
} as const;\r
\r
export function StatusBadgeDemo() {\r
  return (\r
    <div lang="en" dir="ltr" data-example="status-badge">\r
      <p>Shipping status for today’s orders</p>\r
      <dl style={{margin: 0, maxInlineSize: '25rem'}}>\r
        {orders.map(({number, label, tone}) => (\r
          <div key={number} style={rowStyle}>\r
            <dt>Order <bdi>{number}</bdi></dt>\r
            <dd style={{margin: 0}}><StatusBadge label={label} tone={tone} /></dd>\r
          </div>\r
        ))}\r
      </dl>\r
    </div>\r
  );\r
}\r
`,vn=`import {Component} from '@angular/core';\r
import {UiStatusBadgeComponent, type UiStatusTone} from '../../angular';\r
\r
// Load styles/tokens.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-status-badge-demo',\r
  standalone: true,\r
  imports: [UiStatusBadgeComponent],\r
  styles: \`\r
    dl { margin: 0; max-inline-size: 25rem; }\r
    dl > div {\r
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;\r
      gap: var(--ui-space-1) var(--ui-space-3); padding-block: var(--ui-space-2);\r
      border-block-end: 1px solid var(--ui-border);\r
    }\r
    dd { margin: 0; }\r
  \`,\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="status-badge">\r
      <p>Shipping status for today’s orders</p>\r
      <dl>\r
        @for (order of orders; track order.number) {\r
          <div>\r
            <dt>Order <bdi>{{ order.number }}</bdi></dt>\r
            <dd><app-status-badge [label]="order.label" [tone]="order.tone" /></dd>\r
          </div>\r
        }\r
      </dl>\r
    </div>\r
  \`,\r
})\r
export class StatusBadgeDemo {\r
  readonly orders: readonly {number: string; label: string; tone: UiStatusTone}[] = [\r
    {number: '1042', label: 'Delivered', tone: 'success'},\r
    {number: '1043', label: 'Ready to ship', tone: 'info'},\r
    {number: '1044', label: 'Awaiting address confirmation', tone: 'warning'},\r
    {number: '1045', label: 'Delivery failed', tone: 'danger'},\r
    {number: '1046', label: 'Not yet scheduled', tone: 'neutral'},\r
  ];\r
}\r
`;function yn(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"card",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:e.jsx(Se,{cardTitle:"راهنمای تحویل بسته‌های سفارش ۱۰۴۲ به واحد تدارکات ساختمان مرکزی آبان",children:e.jsx("p",{style:{margin:0},children:"پیک باید از ورودی بارگیری خیابان بهشتی وارد شود و سه بستهٔ کاغذ را به مسئول پذیرش تدارکات در طبقهٔ همکف تحویل دهد. اگر ورودی بسته بود، پیش از ترک محل با گیرنده تماس بگیرد تا مسیر جایگزین را اعلام کند."})})})}const xn=`import {BaftCard} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/presentation.css';\r
\r
export function CardDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>\r
      <BaftCard cardTitle="راهنمای تحویل بسته‌های سفارش ۱۰۴۲ به واحد تدارکات ساختمان مرکزی آبان">\r
        <p style={{margin: 0}}>\r
          پیک باید از ورودی بارگیری خیابان بهشتی وارد شود و سه بستهٔ کاغذ را به مسئول پذیرش تدارکات در طبقهٔ همکف تحویل دهد.\r
          اگر ورودی بسته بود، پیش از ترک محل با گیرنده تماس بگیرد تا مسیر جایگزین را اعلام کند.\r
        </p>\r
      </BaftCard>\r
    </div>\r
  );\r
}\r
`,Cn=`import {Component} from '@angular/core';\r
import {BaftCardComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/presentation.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-card-demo',\r
  standalone: true,\r
  imports: [BaftCardComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">\r
      <baft-card cardTitle="راهنمای تحویل بسته‌های سفارش ۱۰۴۲ به واحد تدارکات ساختمان مرکزی آبان">\r
        <p style="margin: 0">\r
          پیک باید از ورودی بارگیری خیابان بهشتی وارد شود و سه بستهٔ کاغذ را به مسئول پذیرش تدارکات در طبقهٔ همکف تحویل دهد.\r
          اگر ورودی بسته بود، پیش از ترک محل با گیرنده تماس بگیرد تا مسیر جایگزین را اعلام کند.\r
        </p>\r
      </baft-card>\r
    </div>\r
  \`,\r
})\r
export class CardDemo {}\r
`;function kn(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"card",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:e.jsx(Se,{cardTitle:"Delivery instructions for order 1042 at Aban headquarters",children:e.jsx("p",{style:{margin:0},children:"Use the Beheshti Street loading entrance and deliver three packages of paper to the ground-floor procurement desk. If the entrance is closed, call the recipient for an alternate route before leaving."})})})}const Bn=`import {BaftCard} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/presentation.css';\r
\r
export function CardDemo() {\r
  return (\r
    <div lang="en" dir="ltr" data-example="card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>\r
      <BaftCard cardTitle="Delivery instructions for order 1042 at Aban headquarters">\r
        <p style={{margin: 0}}>\r
          Use the Beheshti Street loading entrance and deliver three packages of paper to the ground-floor procurement desk.\r
          If the entrance is closed, call the recipient for an alternate route before leaving.\r
        </p>\r
      </BaftCard>\r
    </div>\r
  );\r
}\r
`,wn=`import {Component} from '@angular/core';\r
import {BaftCardComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/presentation.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-card-demo',\r
  standalone: true,\r
  imports: [BaftCardComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">\r
      <baft-card cardTitle="Delivery instructions for order 1042 at Aban headquarters">\r
        <p style="margin: 0">\r
          Use the Beheshti Street loading entrance and deliver three packages of paper to the ground-floor procurement desk.\r
          If the entrance is closed, call the recipient for an alternate route before leaving.\r
        </p>\r
      </baft-card>\r
    </div>\r
  \`,\r
})\r
export class CardDemo {}\r
`,Sn=new Intl.NumberFormat("fa-IR");function jn(){const[t,a]=n.useState(0);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"action-card",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:[e.jsx(X,{title:"بررسی آمادگی بسته‌های سفارش ۱۰۴۲ برای تحویل به پیک در نوبت بعدازظهر",description:"با انتخاب این کارت، نتیجهٔ بررسی سه بستهٔ کاغذ را در همین صفحه ببینید. این کار فقط روی دادهٔ نمونه انجام می‌شود و نه پیکی رزرو می‌کند و نه وضعیت سفارش را تغییر می‌دهد.",onActivate:()=>a(r=>r+1)}),e.jsx("p",{role:"status",style:{margin:"var(--ui-space-3) 0 0",color:"var(--ui-text-muted)"},children:t===0?"هنوز بررسی انجام نشده است.":`هر سه بسته آماده‌اند. تعداد بررسی‌ها: ${Sn.format(t)}`})]})}const An=`import {useState} from 'react';\r
import {ActionCard} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
const number = new Intl.NumberFormat('fa-IR');\r
\r
export function ActionCardDemo() {\r
  const [checks, setChecks] = useState(0);\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="action-card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>\r
      <ActionCard\r
        title="بررسی آمادگی بسته‌های سفارش ۱۰۴۲ برای تحویل به پیک در نوبت بعدازظهر"\r
        description="با انتخاب این کارت، نتیجهٔ بررسی سه بستهٔ کاغذ را در همین صفحه ببینید. این کار فقط روی دادهٔ نمونه انجام می‌شود و نه پیکی رزرو می‌کند و نه وضعیت سفارش را تغییر می‌دهد."\r
        onActivate={() => setChecks(count => count + 1)}\r
      />\r
      <p role="status" style={{margin: 'var(--ui-space-3) 0 0', color: 'var(--ui-text-muted)'}}>\r
        {checks === 0 ? 'هنوز بررسی انجام نشده است.' : \`هر سه بسته آماده‌اند. تعداد بررسی‌ها: \${number.format(checks)}\`}\r
      </p>\r
    </div>\r
  );\r
}\r
`,Tn=`import {Component, computed, signal} from '@angular/core';\r
import {UiActionCardComponent} from '../../angular';\r
\r
const number = new Intl.NumberFormat('fa-IR');\r
\r
// Load styles/tokens.css globally in the host application. This example uses no icon font.\r
@Component({\r
  selector: 'app-docs-action-card-demo',\r
  standalone: true,\r
  imports: [UiActionCardComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="action-card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">\r
      <app-action-card\r
        title="بررسی آمادگی بسته‌های سفارش ۱۰۴۲ برای تحویل به پیک در نوبت بعدازظهر"\r
        description="با انتخاب این کارت، نتیجهٔ بررسی سه بستهٔ کاغذ را در همین صفحه ببینید. این کار فقط روی دادهٔ نمونه انجام می‌شود و نه پیکی رزرو می‌کند و نه وضعیت سفارش را تغییر می‌دهد."\r
        icon=""\r
        (activated)="activate()"\r
      />\r
      <p role="status" style="margin: var(--ui-space-3) 0 0; color: var(--ui-text-muted)">{{ status() }}</p>\r
    </div>\r
  \`,\r
})\r
export class ActionCardDemo {\r
  private readonly checks = signal(0);\r
  readonly status = computed(() => this.checks() === 0 ? 'هنوز بررسی انجام نشده است.' :\r
    \`هر سه بسته آماده‌اند. تعداد بررسی‌ها: \${number.format(this.checks())}\`);\r
\r
  activate() {\r
    this.checks.update(count => count + 1);\r
  }\r
}\r
`,En=new Intl.NumberFormat("en-US");function Rn(){const[t,a]=n.useState(0);return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"action-card",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:[e.jsx(X,{title:"Check whether order 1042 is ready for afternoon pickup",description:"Select this card to check three packages of paper. The check uses sample data: it does not book a courier or change the order status.",onActivate:()=>a(r=>r+1)}),e.jsx("p",{role:"status",style:{margin:"var(--ui-space-3) 0 0",color:"var(--ui-text-muted)"},children:t===0?"No check has been run yet.":`All three packages are ready. Checks run: ${En.format(t)}`})]})}const Dn=`import {useState} from 'react';\r
import {ActionCard} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
const number = new Intl.NumberFormat('en-US');\r
\r
export function ActionCardDemo() {\r
  const [checks, setChecks] = useState(0);\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="action-card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>\r
      <ActionCard\r
        title="Check whether order 1042 is ready for afternoon pickup"\r
        description="Select this card to check three packages of paper. The check uses sample data: it does not book a courier or change the order status."\r
        onActivate={() => setChecks(count => count + 1)}\r
      />\r
      <p role="status" style={{margin: 'var(--ui-space-3) 0 0', color: 'var(--ui-text-muted)'}}>\r
        {checks === 0 ? 'No check has been run yet.' : \`All three packages are ready. Checks run: \${number.format(checks)}\`}\r
      </p>\r
    </div>\r
  );\r
}\r
`,Pn=`import {Component, computed, signal} from '@angular/core';\r
import {UiActionCardComponent} from '../../angular';\r
\r
const number = new Intl.NumberFormat('en-US');\r
\r
// Load styles/tokens.css globally in the host application. This example uses no icon font.\r
@Component({\r
  selector: 'app-docs-action-card-demo',\r
  standalone: true,\r
  imports: [UiActionCardComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="action-card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">\r
      <app-action-card\r
        title="Check whether order 1042 is ready for afternoon pickup"\r
        description="Select this card to check three packages of paper. The check uses sample data: it does not book a courier or change the order status."\r
        icon=""\r
        (activated)="activate()"\r
      />\r
      <p role="status" style="margin: var(--ui-space-3) 0 0; color: var(--ui-text-muted)">{{ status() }}</p>\r
    </div>\r
  \`,\r
})\r
export class ActionCardDemo {\r
  private readonly checks = signal(0);\r
  readonly status = computed(() => this.checks() === 0 ? 'No check has been run yet.' :\r
    \`All three packages are ready. Checks run: \${number.format(this.checks())}\`);\r
\r
  activate() {\r
    this.checks.update(count => count + 1);\r
  }\r
}\r
`,In=new Intl.NumberFormat("fa-IR").format(24);function Fn(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"stat-card",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:e.jsx(_,{title:"سفارش‌های آمادهٔ تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران",value:In,unit:"سفارش",children:e.jsx("p",{className:"bf-support",children:"این عدد در گزارش نمونه فقط سفارش‌هایی را می‌شمارد که بسته‌بندی آن‌ها کامل شده و برچسب مقصد دارند. سفارش‌های منتظر بسته‌بندی یا تحویل‌شده به پیک در این شمار نیستند."})})})}const Ln=`import {StatCard} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
const readyOrders = new Intl.NumberFormat('fa-IR').format(24);\r
\r
export function StatCardDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="stat-card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>\r
      <StatCard title="سفارش‌های آمادهٔ تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران" value={readyOrders} unit="سفارش">\r
        <p className="bf-support">\r
          این عدد در گزارش نمونه فقط سفارش‌هایی را می‌شمارد که بسته‌بندی آن‌ها کامل شده و برچسب مقصد دارند.\r
          سفارش‌های منتظر بسته‌بندی یا تحویل‌شده به پیک در این شمار نیستند.\r
        </p>\r
      </StatCard>\r
    </div>\r
  );\r
}\r
`,Nn=`import {Component} from '@angular/core';\r
import {UiStatCardComponent} from '../../angular';\r
\r
// Load styles/tokens.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-stat-card-demo',\r
  standalone: true,\r
  imports: [UiStatCardComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="stat-card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">\r
      <app-stat-card\r
        title="سفارش‌های آمادهٔ تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران"\r
        [value]="readyOrders"\r
        unit="سفارش"\r
        description="این عدد در گزارش نمونه فقط سفارش‌هایی را می‌شمارد که بسته‌بندی آن‌ها کامل شده و برچسب مقصد دارند. سفارش‌های منتظر بسته‌بندی یا تحویل‌شده به پیک در این شمار نیستند."\r
      />\r
    </div>\r
  \`,\r
})\r
export class StatCardDemo {\r
  readonly readyOrders = new Intl.NumberFormat('fa-IR').format(24);\r
}\r
`,On=new Intl.NumberFormat("en-US").format(24);function $n(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"stat-card",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:e.jsx(_,{title:"Orders ready for afternoon pickup at the central Tehran warehouse",value:On,unit:"orders",children:e.jsx("p",{className:"bf-support",children:"This sample report counts only packed orders with a destination label. It excludes orders awaiting packing or already handed to the courier."})})})}const zn=`import {StatCard} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
const readyOrders = new Intl.NumberFormat('en-US').format(24);\r
\r
export function StatCardDemo() {\r
  return (\r
    <div lang="en" dir="ltr" data-example="stat-card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>\r
      <StatCard title="Orders ready for afternoon pickup at the central Tehran warehouse" value={readyOrders} unit="orders">\r
        <p className="bf-support">\r
          This sample report counts only packed orders with a destination label.\r
          It excludes orders awaiting packing or already handed to the courier.\r
        </p>\r
      </StatCard>\r
    </div>\r
  );\r
}\r
`,Hn=`import {Component} from '@angular/core';\r
import {UiStatCardComponent} from '../../angular';\r
\r
// Load styles/tokens.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-stat-card-demo',\r
  standalone: true,\r
  imports: [UiStatCardComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="stat-card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">\r
      <app-stat-card\r
        title="Orders ready for afternoon pickup at the central Tehran warehouse"\r
        [value]="readyOrders"\r
        unit="orders"\r
        description="This sample report counts only packed orders with a destination label. It excludes orders awaiting packing or already handed to the courier."\r
      />\r
    </div>\r
  \`,\r
})\r
export class StatCardDemo {\r
  readonly readyOrders = new Intl.NumberFormat('en-US').format(24);\r
}\r
`,Gn=["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور"],Un=[{label:"ثبت‌شده",values:[24,32,28,41,36,48]},{label:"ارسال‌شده",values:[18,23,25,31,29,42]}],Mn=[{label:"ارسال‌شده",values:[18,23,25,31,29,42]},{label:"در انتظار ارسال",values:[6,9,3,10,7,6]}];function Vn(){const[t,a]=n.useState("column"),[r,l]=n.useState(!0),[s,d]=n.useState(!0),[h,R]=n.useState(!0),[c,p]=n.useState(),D=t==="pie"||t==="donut",P=t==="stacked-column"||t==="stacked-bar";return e.jsxs("div",{className:"ref-docs-chart-example",lang:"fa","data-example":"chart",children:[e.jsx(ee,{label:"نوع نمودار",children:({id:i})=>e.jsxs(te,{id:i,value:t,onChange:I=>{a(I.target.value),p(void 0)},children:[e.jsx("option",{value:"column",children:"ستونی"}),e.jsx("option",{value:"bar",children:"میله‌ای افقی"}),e.jsx("option",{value:"line",children:"خطی"}),e.jsx("option",{value:"area",children:"مساحتی"}),e.jsx("option",{value:"stacked-column",children:"ستونی انباشته"}),e.jsx("option",{value:"stacked-bar",children:"میله‌ای افقی انباشته"}),e.jsx("option",{value:"step",children:"خطی پله‌ای"}),e.jsx("option",{value:"pie",children:"دایره‌ای"}),e.jsx("option",{value:"donut",children:"دونات"})]})}),e.jsxs("fieldset",{className:"ref-docs-chart-controls",children:[e.jsx("legend",{children:"رفتار نمودار"}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:r,onChange:i=>l(i.target.checked)})," نمایش جزئیات با نشانگر"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:s,onChange:i=>{d(i.target.checked),p(void 0)}})," انتخاب نقطه"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:h,onChange:i=>R(i.target.checked)})," انیمیشن"]})]}),e.jsx(ae,{label:D?"سهم هر ماه از سفارش‌های ثبت‌شده":"سفارش‌های نیمهٔ اول سال",description:"دادهٔ آزمایشی · تعداد سفارش",categories:Gn,series:P?Mn:Un,type:t,showTooltip:r,interactive:s,animated:h,onPointClick:p}),e.jsx("p",{className:"ref-docs-chart-status",role:"status",children:c?e.jsxs(e.Fragment,{children:["آخرین نقطهٔ فعال‌شده: ",e.jsxs("bdi",{children:[c.category," · ",c.series,": ",c.formattedValue]})]}):s?"برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید.":"انتخاب نقطه خاموش است."})]})}const Wn=`import {useState} from 'react';\r
import {BaftChart, FormField, Select, type BaftChartPoint, type BaftChartType} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/chart.css';\r
\r
const categories = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور'];\r
const series = [\r
  {label: 'ثبت‌شده', values: [24, 32, 28, 41, 36, 48]},\r
  {label: 'ارسال‌شده', values: [18, 23, 25, 31, 29, 42]},\r
];\r
const stackedSeries = [\r
  {label: 'ارسال‌شده', values: [18, 23, 25, 31, 29, 42]},\r
  {label: 'در انتظار ارسال', values: [6, 9, 3, 10, 7, 6]},\r
];\r
\r
export function ChartDemo() {\r
  const [type, setType] = useState<BaftChartType>('column');\r
  const [showTooltip, setShowTooltip] = useState(true);\r
  const [interactive, setInteractive] = useState(true);\r
  const [animated, setAnimated] = useState(true);\r
  const [lastPoint, setLastPoint] = useState<BaftChartPoint>();\r
  const radial = type === 'pie' || type === 'donut';\r
  const stacked = type === 'stacked-column' || type === 'stacked-bar';\r
  return <div className="ref-docs-chart-example" lang="fa" data-example="chart">\r
    <FormField label="نوع نمودار">\r
      {({id}) => <Select id={id} value={type} onChange={event => { setType(event.target.value as BaftChartType); setLastPoint(undefined); }}>\r
        <option value="column">ستونی</option>\r
        <option value="bar">میله‌ای افقی</option>\r
        <option value="line">خطی</option>\r
        <option value="area">مساحتی</option>\r
        <option value="stacked-column">ستونی انباشته</option>\r
        <option value="stacked-bar">میله‌ای افقی انباشته</option>\r
        <option value="step">خطی پله‌ای</option>\r
        <option value="pie">دایره‌ای</option>\r
        <option value="donut">دونات</option>\r
      </Select>}\r
    </FormField>\r
    <fieldset className="ref-docs-chart-controls">\r
      <legend>رفتار نمودار</legend>\r
      <label><input type="checkbox" checked={showTooltip} onChange={event => setShowTooltip(event.target.checked)} /> نمایش جزئیات با نشانگر</label>\r
      <label><input type="checkbox" checked={interactive} onChange={event => { setInteractive(event.target.checked); setLastPoint(undefined); }} /> انتخاب نقطه</label>\r
      <label><input type="checkbox" checked={animated} onChange={event => setAnimated(event.target.checked)} /> انیمیشن</label>\r
    </fieldset>\r
    <BaftChart label={radial ? 'سهم هر ماه از سفارش‌های ثبت‌شده' : 'سفارش‌های نیمهٔ اول سال'}\r
      description="دادهٔ آزمایشی · تعداد سفارش" categories={categories} series={stacked ? stackedSeries : series} type={type}\r
      showTooltip={showTooltip} interactive={interactive} animated={animated} onPointClick={setLastPoint} />\r
    <p className="ref-docs-chart-status" role="status">\r
      {lastPoint ? <>آخرین نقطهٔ فعال‌شده: <bdi>{lastPoint.category} · {lastPoint.series}: {lastPoint.formattedValue}</bdi></>\r
        : interactive ? 'برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید.' : 'انتخاب نقطه خاموش است.'}\r
    </p>\r
  </div>;\r
}\r
`,qn=`import {Component, computed, signal} from '@angular/core';\r
import {BaftChartComponent, UiSelectDirective, type BaftChartPoint, type BaftChartType} from '../../angular';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/chart.css globally.\r
@Component({\r
  selector: 'app-docs-chart-demo',\r
  standalone: true,\r
  imports: [BaftChartComponent, UiSelectDirective],\r
  template: \`\r
    <div class="ref-docs-chart-example" lang="fa" dir="rtl" data-example="chart">\r
      <label>\r
        نوع نمودار\r
        <select app-select [value]="type()" (change)="setType($event)">\r
          <option value="column">ستونی</option>\r
          <option value="bar">میله‌ای افقی</option>\r
          <option value="line">خطی</option>\r
          <option value="area">مساحتی</option>\r
          <option value="stacked-column">ستونی انباشته</option>\r
          <option value="stacked-bar">میله‌ای افقی انباشته</option>\r
          <option value="step">خطی پله‌ای</option>\r
          <option value="pie">دایره‌ای</option>\r
          <option value="donut">دونات</option>\r
        </select>\r
      </label>\r
      <fieldset class="ref-docs-chart-controls">\r
        <legend>رفتار نمودار</legend>\r
        <label><input #tooltip type="checkbox" [checked]="showTooltip()" (change)="showTooltip.set(tooltip.checked)" /> نمایش جزئیات با نشانگر</label>\r
        <label><input #points type="checkbox" [checked]="interactive()" (change)="interactive.set(points.checked); lastPoint.set(undefined)" /> انتخاب نقطه</label>\r
        <label><input #motion type="checkbox" [checked]="animated()" (change)="animated.set(motion.checked)" /> انیمیشن</label>\r
      </fieldset>\r
      <baft-chart [label]="label()" description="دادهٔ آزمایشی · تعداد سفارش"\r
        [categories]="categories" [series]="stacked() ? stackedSeries : series" [type]="type()" [showTooltip]="showTooltip()"\r
        [interactive]="interactive()" [animated]="animated()" (pointClick)="lastPoint.set($event)" />\r
      <p class="ref-docs-chart-status" role="status">\r
        @if (lastPoint(); as point) {\r
          آخرین نقطهٔ فعال‌شده: <bdi>{{point.category}} · {{point.series}}: {{point.formattedValue}}</bdi>\r
        } @else if (interactive()) {\r
          برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید.\r
        } @else { انتخاب نقطه خاموش است. }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class ChartDemoComponent {\r
  readonly categories = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور'];\r
  readonly series = [\r
    {label: 'ثبت‌شده', values: [24, 32, 28, 41, 36, 48]},\r
    {label: 'ارسال‌شده', values: [18, 23, 25, 31, 29, 42]},\r
  ];\r
  readonly stackedSeries = [\r
    {label: 'ارسال‌شده', values: [18, 23, 25, 31, 29, 42]},\r
    {label: 'در انتظار ارسال', values: [6, 9, 3, 10, 7, 6]},\r
  ];\r
  readonly type = signal<BaftChartType>('column');\r
  readonly stacked = computed(() => this.type() === 'stacked-column' || this.type() === 'stacked-bar');\r
  readonly showTooltip = signal(true);\r
  readonly interactive = signal(true);\r
  readonly animated = signal(true);\r
  readonly lastPoint = signal<BaftChartPoint | undefined>(undefined);\r
  readonly label = computed(() => ['pie', 'donut'].includes(this.type()) ? 'سهم هر ماه از سفارش‌های ثبت‌شده' : 'سفارش‌های نیمهٔ اول سال');\r
\r
  setType(event: Event) {\r
    this.lastPoint.set(undefined);\r
    this.type.set((event.target as HTMLSelectElement).value as BaftChartType);\r
  }\r
}\r
`,Kn=["Farvardin","Ordibehesht","Khordad","Tir","Mordad","Shahrivar"],Zn=[{label:"Placed",values:[24,32,28,41,36,48]},{label:"Shipped",values:[18,23,25,31,29,42]}],Yn=[{label:"Shipped",values:[18,23,25,31,29,42]},{label:"Pending",values:[6,9,3,10,7,6]}];function Jn(){const[t,a]=n.useState("column"),[r,l]=n.useState(!0),[s,d]=n.useState(!0),[h,R]=n.useState(!0),[c,p]=n.useState(),D=t==="pie"||t==="donut",P=t==="stacked-column"||t==="stacked-bar";return e.jsxs("div",{className:"ref-docs-chart-example",lang:"en",dir:"ltr","data-example":"chart",children:[e.jsx(ee,{label:"Chart type",children:({id:i})=>e.jsxs(te,{id:i,value:t,onChange:I=>{a(I.target.value),p(void 0)},children:[e.jsx("option",{value:"column",children:"Column"}),e.jsx("option",{value:"bar",children:"Horizontal bar"}),e.jsx("option",{value:"line",children:"Line"}),e.jsx("option",{value:"area",children:"Area"}),e.jsx("option",{value:"stacked-column",children:"Stacked column"}),e.jsx("option",{value:"stacked-bar",children:"Stacked horizontal bar"}),e.jsx("option",{value:"step",children:"Step line"}),e.jsx("option",{value:"pie",children:"Pie"}),e.jsx("option",{value:"donut",children:"Donut"})]})}),e.jsxs("fieldset",{className:"ref-docs-chart-controls",children:[e.jsx("legend",{children:"Chart behavior"}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:r,onChange:i=>l(i.target.checked)})," Show tooltips"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:s,onChange:i=>{d(i.target.checked),p(void 0)}})," Allow point selection"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:h,onChange:i=>R(i.target.checked)})," Animate chart"]})]}),e.jsx(ae,{label:D?"Share of orders placed by month":"Orders in the first half of the Persian year",locale:"en-US",description:"Sample data · Order count",categories:Kn,series:P?Yn:Zn,type:t,showTooltip:r,interactive:s,animated:h,onPointClick:p}),e.jsx("p",{className:"ref-docs-chart-status",role:"status",children:c?e.jsxs(e.Fragment,{children:["Last point activated: ",e.jsxs("bdi",{children:[c.category," · ",c.series,": ",c.formattedValue]})]}):s?"To select a point, tap or click it, or press Tab to focus it and then press Enter.":"Point selection is off."})]})}const Qn=`import {useState} from 'react';\r
import {BaftChart, FormField, Select, type BaftChartPoint, type BaftChartType} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/chart.css';\r
\r
const categories = ['Farvardin', 'Ordibehesht', 'Khordad', 'Tir', 'Mordad', 'Shahrivar'];\r
const series = [\r
  {label: 'Placed', values: [24, 32, 28, 41, 36, 48]},\r
  {label: 'Shipped', values: [18, 23, 25, 31, 29, 42]},\r
];\r
const stackedSeries = [\r
  {label: 'Shipped', values: [18, 23, 25, 31, 29, 42]},\r
  {label: 'Pending', values: [6, 9, 3, 10, 7, 6]},\r
];\r
\r
export function ChartDemo() {\r
  const [type, setType] = useState<BaftChartType>('column');\r
  const [showTooltip, setShowTooltip] = useState(true);\r
  const [interactive, setInteractive] = useState(true);\r
  const [animated, setAnimated] = useState(true);\r
  const [lastPoint, setLastPoint] = useState<BaftChartPoint>();\r
  const radial = type === 'pie' || type === 'donut';\r
  const stacked = type === 'stacked-column' || type === 'stacked-bar';\r
  return <div className="ref-docs-chart-example" lang="en" dir="ltr" data-example="chart">\r
    <FormField label="Chart type">\r
      {({id}) => <Select id={id} value={type} onChange={event => { setType(event.target.value as BaftChartType); setLastPoint(undefined); }}>\r
        <option value="column">Column</option>\r
        <option value="bar">Horizontal bar</option>\r
        <option value="line">Line</option>\r
        <option value="area">Area</option>\r
        <option value="stacked-column">Stacked column</option>\r
        <option value="stacked-bar">Stacked horizontal bar</option>\r
        <option value="step">Step line</option>\r
        <option value="pie">Pie</option>\r
        <option value="donut">Donut</option>\r
      </Select>}\r
    </FormField>\r
    <fieldset className="ref-docs-chart-controls">\r
      <legend>Chart behavior</legend>\r
      <label><input type="checkbox" checked={showTooltip} onChange={event => setShowTooltip(event.target.checked)} /> Show tooltips</label>\r
      <label><input type="checkbox" checked={interactive} onChange={event => { setInteractive(event.target.checked); setLastPoint(undefined); }} /> Allow point selection</label>\r
      <label><input type="checkbox" checked={animated} onChange={event => setAnimated(event.target.checked)} /> Animate chart</label>\r
    </fieldset>\r
    <BaftChart label={radial ? 'Share of orders placed by month' : 'Orders in the first half of the Persian year'}\r
      locale="en-US" description="Sample data · Order count" categories={categories} series={stacked ? stackedSeries : series} type={type}\r
      showTooltip={showTooltip} interactive={interactive} animated={animated} onPointClick={setLastPoint} />\r
    <p className="ref-docs-chart-status" role="status">\r
      {lastPoint ? <>Last point activated: <bdi>{lastPoint.category} · {lastPoint.series}: {lastPoint.formattedValue}</bdi></>\r
        : interactive ? 'To select a point, tap or click it, or press Tab to focus it and then press Enter.' : 'Point selection is off.'}\r
    </p>\r
  </div>;\r
}\r
`,Xn=`import {Component, computed, signal} from '@angular/core';\r
import {BaftChartComponent, UiSelectDirective, type BaftChartPoint, type BaftChartType} from '../../angular';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/chart.css globally.\r
@Component({\r
  selector: 'app-docs-chart-demo',\r
  standalone: true,\r
  imports: [BaftChartComponent, UiSelectDirective],\r
  template: \`\r
    <div class="ref-docs-chart-example" lang="en" dir="ltr" data-example="chart">\r
      <label>\r
        Chart type\r
        <select app-select [value]="type()" (change)="setType($event)">\r
          <option value="column">Column</option>\r
          <option value="bar">Horizontal bar</option>\r
          <option value="line">Line</option>\r
          <option value="area">Area</option>\r
          <option value="stacked-column">Stacked column</option>\r
          <option value="stacked-bar">Stacked horizontal bar</option>\r
          <option value="step">Step line</option>\r
          <option value="pie">Pie</option>\r
          <option value="donut">Donut</option>\r
        </select>\r
      </label>\r
      <fieldset class="ref-docs-chart-controls">\r
        <legend>Chart behavior</legend>\r
        <label><input #tooltip type="checkbox" [checked]="showTooltip()" (change)="showTooltip.set(tooltip.checked)" /> Show tooltips</label>\r
        <label><input #points type="checkbox" [checked]="interactive()" (change)="interactive.set(points.checked); lastPoint.set(undefined)" /> Allow point selection</label>\r
        <label><input #motion type="checkbox" [checked]="animated()" (change)="animated.set(motion.checked)" /> Animate chart</label>\r
      </fieldset>\r
      <baft-chart [label]="label()" locale="en-US" description="Sample data · Order count"\r
        [categories]="categories" [series]="stacked() ? stackedSeries : series" [type]="type()" [showTooltip]="showTooltip()"\r
        [interactive]="interactive()" [animated]="animated()" (pointClick)="lastPoint.set($event)" />\r
      <p class="ref-docs-chart-status" role="status">\r
        @if (lastPoint(); as point) {\r
          Last point activated: <bdi>{{point.category}} · {{point.series}}: {{point.formattedValue}}</bdi>\r
        } @else if (interactive()) {\r
          To select a point, tap or click it, or press Tab to focus it and then press Enter.\r
        } @else { Point selection is off. }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class ChartDemoComponent {\r
  readonly categories = ['Farvardin', 'Ordibehesht', 'Khordad', 'Tir', 'Mordad', 'Shahrivar'];\r
  readonly series = [\r
    {label: 'Placed', values: [24, 32, 28, 41, 36, 48]},\r
    {label: 'Shipped', values: [18, 23, 25, 31, 29, 42]},\r
  ];\r
  readonly stackedSeries = [\r
    {label: 'Shipped', values: [18, 23, 25, 31, 29, 42]},\r
    {label: 'Pending', values: [6, 9, 3, 10, 7, 6]},\r
  ];\r
  readonly type = signal<BaftChartType>('column');\r
  readonly stacked = computed(() => this.type() === 'stacked-column' || this.type() === 'stacked-bar');\r
  readonly showTooltip = signal(true);\r
  readonly interactive = signal(true);\r
  readonly animated = signal(true);\r
  readonly lastPoint = signal<BaftChartPoint | undefined>(undefined);\r
  readonly label = computed(() => ['pie', 'donut'].includes(this.type()) ? 'Share of orders placed by month' : 'Orders in the first half of the Persian year');\r
\r
  setType(event: Event) {\r
    this.lastPoint.set(undefined);\r
    this.type.set((event.target as HTMLSelectElement).value as BaftChartType);\r
  }\r
}\r
`,_n=["شنبه","یکشنبه","دوشنبه","سه‌شنبه"],eo=[{label:"صبح",values:[4,8,12,7]},{label:"عصر",values:[9,5,null,15]}];function to(){const[t,a]=n.useState();return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"heatmap",children:[e.jsx(Ce,{label:"سفارش‌ها بر اساس نوبت",columns:_n,rows:eo,interactive:!0,onCellClick:a}),e.jsx("p",{role:"status",children:t?`${t.row} · ${t.column}: ${t.formattedValue}`:"یک خانه را انتخاب کنید."})]})}const ao=`import {useState} from 'react';
import {BaftHeatmap, type BaftHeatmapCell} from '../../react';
import '../../styles/tokens.css';
import '../../styles/heatmap.css';

const columns = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه'];
const rows = [
  {label: 'صبح', values: [4, 8, 12, 7]},
  {label: 'عصر', values: [9, 5, null, 15]},
];
export function HeatmapDemo() {
  const [cell, setCell] = useState<BaftHeatmapCell>();
  return <div lang="fa" dir="rtl" data-example="heatmap">
    <BaftHeatmap label="سفارش‌ها بر اساس نوبت" columns={columns} rows={rows} interactive onCellClick={setCell}/>
    <p role="status">{cell ? \`\${cell.row} · \${cell.column}: \${cell.formattedValue}\` : 'یک خانه را انتخاب کنید.'}</p>
  </div>;
}
`,ro=`import {Component, signal} from '@angular/core';
import {BaftHeatmapComponent, type BaftHeatmapCell} from '../../angular';

// Load styles/tokens.css and styles/heatmap.css globally.
@Component({
  selector: 'app-docs-heatmap-demo', standalone: true, imports: [BaftHeatmapComponent],
  template: \`
    <div lang="fa" dir="rtl" data-example="heatmap">
      <baft-heatmap label="سفارش‌ها بر اساس نوبت" [columns]="columns" [rows]="rows" [interactive]="true" (cellClick)="cell.set($event)"/>
      <p role="status">{{cell() ? cell()!.row + ' · ' + cell()!.column + ': ' + cell()!.formattedValue : 'یک خانه را انتخاب کنید.'}}</p>
    </div>
  \`,
})
export class HeatmapDemo {
  readonly columns = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه'];
  readonly rows = [{label: 'صبح', values: [4, 8, 12, 7]}, {label: 'عصر', values: [9, 5, null, 15]}];
  readonly cell = signal<BaftHeatmapCell | undefined>(undefined);
}
`,no=["Saturday","Sunday","Monday","Tuesday"],oo=[{label:"Morning",values:[4,8,12,7]},{label:"Evening",values:[9,5,null,15]}];function lo(){const[t,a]=n.useState();return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"heatmap",children:[e.jsx(Ce,{label:"Orders by shift",locale:"en",columns:no,rows:oo,interactive:!0,onCellClick:a}),e.jsx("p",{role:"status",children:t?`${t.row} · ${t.column}: ${t.formattedValue}`:"Select a cell."})]})}const so=`import {useState} from 'react';
import {BaftHeatmap, type BaftHeatmapCell} from '../../react';
import '../../styles/tokens.css';
import '../../styles/heatmap.css';

const columns = ['Saturday', 'Sunday', 'Monday', 'Tuesday'];
const rows = [
  {label: 'Morning', values: [4, 8, 12, 7]},
  {label: 'Evening', values: [9, 5, null, 15]},
];
export function HeatmapDemo() {
  const [cell, setCell] = useState<BaftHeatmapCell>();
  return <div lang="en" dir="ltr" data-example="heatmap">
    <BaftHeatmap label="Orders by shift" locale="en" columns={columns} rows={rows} interactive onCellClick={setCell}/>
    <p role="status">{cell ? \`\${cell.row} · \${cell.column}: \${cell.formattedValue}\` : 'Select a cell.'}</p>
  </div>;
}
`,io=`import {Component, signal} from '@angular/core';
import {BaftHeatmapComponent, type BaftHeatmapCell} from '../../angular';

// Load styles/tokens.css and styles/heatmap.css globally.
@Component({
  selector: 'app-docs-heatmap-demo', standalone: true, imports: [BaftHeatmapComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="heatmap">
      <baft-heatmap label="Orders by shift" locale="en" [columns]="columns" [rows]="rows" [interactive]="true" (cellClick)="cell.set($event)"/>
      <p role="status">{{cell() ? cell()!.row + ' · ' + cell()!.column + ': ' + cell()!.formattedValue : 'Select a cell.'}}</p>
    </div>
  \`,
})
export class HeatmapDemo {
  readonly columns = ['Saturday', 'Sunday', 'Monday', 'Tuesday'];
  readonly rows = [{label: 'Morning', values: [4, 8, 12, 7]}, {label: 'Evening', values: [9, 5, null, 15]}];
  readonly cell = signal<BaftHeatmapCell | undefined>(undefined);
}
`;function co(){const[t,a]=n.useState(4);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"rating",children:e.jsx(ke,{label:"امتیاز تحویل",value:t,onValueChange:a})})}const po=`import {useState} from 'react';
import {BaftRating} from '../../react';
import '../../styles/tokens.css';
import '../../styles/rating.css';

export function RatingDemo() {
  const [value, setValue] = useState(4);
  return <div lang="fa" dir="rtl" data-example="rating">
    <BaftRating label="امتیاز تحویل" value={value} onValueChange={setValue}/>
  </div>;
}
`,mo=`import {Component, signal} from '@angular/core';
import {BaftRatingComponent} from '../../angular';

// Load styles/tokens.css and styles/rating.css globally.
@Component({
  selector: 'app-docs-rating-demo', standalone: true, imports: [BaftRatingComponent],
  template: \`
    <div lang="fa" dir="rtl" data-example="rating">
      <baft-rating label="امتیاز تحویل" [value]="value()" (valueChange)="value.set($event)"/>
    </div>
  \`,
})
export class RatingDemo { readonly value = signal(4); }
`;function uo(){const[t,a]=n.useState(4);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"rating",children:e.jsx(ke,{label:"Delivery rating",locale:"en",value:t,onValueChange:a})})}const ho=`import {useState} from 'react';
import {BaftRating} from '../../react';
import '../../styles/tokens.css';
import '../../styles/rating.css';

export function RatingDemo() {
  const [value, setValue] = useState(4);
  return <div lang="en" dir="ltr" data-example="rating">
    <BaftRating label="Delivery rating" locale="en" value={value} onValueChange={setValue}/>
  </div>;
}
`,fo=`import {Component, signal} from '@angular/core';
import {BaftRatingComponent} from '../../angular';

// Load styles/tokens.css and styles/rating.css globally.
@Component({
  selector: 'app-docs-rating-demo', standalone: true, imports: [BaftRatingComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="rating">
      <baft-rating label="Delivery rating" locale="en" [value]="value()" (valueChange)="value.set($event)"/>
    </div>
  \`,
})
export class RatingDemo { readonly value = signal(4); }
`,go=new Intl.NumberFormat("fa-IR");function bo(){const[t,a]=n.useState(0);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"widget-shell",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:e.jsx(re,{title:"گزارش آماده‌سازی مرسوله‌ها برای تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران",subtitle:"در این گزارش آزمایشی، بسته‌های آمادهٔ تحویل و بسته‌های منتظر بازبینی جداگانه نشان داده می‌شوند تا تیم ارسال پیش از رسیدن پیک بداند کدام مرسوله‌ها هنوز به پیگیری نیاز دارند.",actions:e.jsx(E,{variant:"secondary",size:"lg",style:{justifySelf:"start"},onClick:()=>a(r=>r+1),children:"بازخوانی گزارش نمونه"}),footer:e.jsxs("p",{className:"bf-support",role:"status",children:["تعداد بازخوانی‌های محلی: ",go.format(t)]}),children:e.jsx("p",{style:{margin:0},children:"۳ بسته آمادهٔ تحویل‌اند و ۲ بسته هنوز به بازبینی برچسب مقصد نیاز دارند."})})})}const vo=`import {useState} from 'react';\r
import {Button, WidgetShell} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
const number = new Intl.NumberFormat('fa-IR');\r
\r
export function WidgetShellDemo() {\r
  const [reads, setReads] = useState(0);\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="widget-shell" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>\r
      <WidgetShell\r
        title="گزارش آماده‌سازی مرسوله‌ها برای تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران"\r
        subtitle="در این گزارش آزمایشی، بسته‌های آمادهٔ تحویل و بسته‌های منتظر بازبینی جداگانه نشان داده می‌شوند تا تیم ارسال پیش از رسیدن پیک بداند کدام مرسوله‌ها هنوز به پیگیری نیاز دارند."\r
        actions={\r
          <Button variant="secondary" size="lg" style={{justifySelf: 'start'}} onClick={() => setReads(count => count + 1)}>\r
            بازخوانی گزارش نمونه\r
          </Button>\r
        }\r
        footer={<p className="bf-support" role="status">تعداد بازخوانی‌های محلی: {number.format(reads)}</p>}\r
      >\r
        <p style={{margin: 0}}>۳ بسته آمادهٔ تحویل‌اند و ۲ بسته هنوز به بازبینی برچسب مقصد نیاز دارند.</p>\r
      </WidgetShell>\r
    </div>\r
  );\r
}\r
`,yo=`import {Component, computed, signal} from '@angular/core';\r
import {UiButtonComponent, UiWidgetShellComponent} from '../../angular';\r
\r
const number = new Intl.NumberFormat('fa-IR');\r
\r
// Load styles/tokens.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-widget-shell-demo',\r
  standalone: true,\r
  imports: [UiButtonComponent, UiWidgetShellComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="widget-shell" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">\r
      <app-widget-shell\r
        title="گزارش آماده‌سازی مرسوله‌ها برای تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران"\r
        subtitle="در این گزارش آزمایشی، بسته‌های آمادهٔ تحویل و بسته‌های منتظر بازبینی جداگانه نشان داده می‌شوند تا تیم ارسال پیش از رسیدن پیک بداند کدام مرسوله‌ها هنوز به پیگیری نیاز دارند."\r
      >\r
        <button widget-actions app-button variant="secondary" size="lg" (click)="readReport()">بازخوانی گزارش نمونه</button>\r
        <p style="margin: 0">۳ بسته آمادهٔ تحویل‌اند و ۲ بسته هنوز به بازبینی برچسب مقصد نیاز دارند.</p>\r
        <p widget-footer role="status" style="margin: 0; color: var(--ui-text-muted); font-size: 0.875rem">\r
          تعداد بازخوانی‌های محلی: {{ readCount() }}\r
        </p>\r
      </app-widget-shell>\r
    </div>\r
  \`,\r
})\r
export class WidgetShellDemo {\r
  private readonly reads = signal(0);\r
  readonly readCount = computed(() => number.format(this.reads()));\r
\r
  readReport() {\r
    this.reads.update(count => count + 1);\r
  }\r
}\r
`,xo=new Intl.NumberFormat("en-US");function Co(){const[t,a]=n.useState(0);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"widget-shell",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:e.jsx(re,{title:"Afternoon pickup readiness at the central Tehran warehouse",subtitle:"This sample report shows which parcels are ready and which still need checking before the courier arrives.",actions:e.jsx(E,{variant:"secondary",size:"lg",style:{justifySelf:"start"},onClick:()=>a(r=>r+1),children:"Refresh sample report"}),footer:e.jsxs("p",{className:"bf-support",role:"status",children:["Local refreshes: ",xo.format(t)]}),children:e.jsx("p",{style:{margin:0},children:"3 parcels are ready for pickup and 2 still need their destination labels checked."})})})}const ko=`import {useState} from 'react';\r
import {Button, WidgetShell} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
const number = new Intl.NumberFormat('en-US');\r
\r
export function WidgetShellDemo() {\r
  const [reads, setReads] = useState(0);\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="widget-shell" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>\r
      <WidgetShell\r
        title="Afternoon pickup readiness at the central Tehran warehouse"\r
        subtitle="This sample report shows which parcels are ready and which still need checking before the courier arrives."\r
        actions={\r
          <Button variant="secondary" size="lg" style={{justifySelf: 'start'}} onClick={() => setReads(count => count + 1)}>\r
            Refresh sample report\r
          </Button>\r
        }\r
        footer={<p className="bf-support" role="status">Local refreshes: {number.format(reads)}</p>}\r
      >\r
        <p style={{margin: 0}}>3 parcels are ready for pickup and 2 still need their destination labels checked.</p>\r
      </WidgetShell>\r
    </div>\r
  );\r
}\r
`,Bo=`import {Component, computed, signal} from '@angular/core';\r
import {UiButtonComponent, UiWidgetShellComponent} from '../../angular';\r
\r
const number = new Intl.NumberFormat('en-US');\r
\r
// Load styles/tokens.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-widget-shell-demo',\r
  standalone: true,\r
  imports: [UiButtonComponent, UiWidgetShellComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="widget-shell" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">\r
      <app-widget-shell\r
        title="Afternoon pickup readiness at the central Tehran warehouse"\r
        subtitle="This sample report shows which parcels are ready and which still need checking before the courier arrives."\r
      >\r
        <button widget-actions app-button variant="secondary" size="lg" (click)="readReport()">Refresh sample report</button>\r
        <p style="margin: 0">3 parcels are ready for pickup and 2 still need their destination labels checked.</p>\r
        <p widget-footer role="status" style="margin: 0; color: var(--ui-text-muted); font-size: 0.875rem">\r
          Local refreshes: {{ readCount() }}\r
        </p>\r
      </app-widget-shell>\r
    </div>\r
  \`,\r
})\r
export class WidgetShellDemo {\r
  private readonly reads = signal(0);\r
  readonly readCount = computed(() => number.format(this.reads()));\r
\r
  readReport() {\r
    this.reads.update(count => count + 1);\r
  }\r
}\r
`,wo=[{id:"courier-note",label:"هماهنگی با نگهبانی و راهنمای ورود پیک به محل تحویل سفارش",content:"اگر پیک از ورودی اصلی می‌رسد، نگهبانی او را به درِ بارگیری در ضلع شرقی ساختمان راهنمایی می‌کند. گیرنده خواسته است پیک پیش از ورود تماس بگیرد تا برای تحویل گرفتن بسته‌ها به بارانداز بیاید."},{id:"receipt-note",label:"ثبت رسید پس از تحویل",content:"پس از تحویل بسته‌ها، نام تحویل‌گیرنده و ساعت تحویل را روی رسید بنویسید. یک نسخه از رسید نزد گیرنده می‌ماند."}],So=["courier-note"];function jo(){return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"accordion",children:[e.jsxs("p",{style:{marginBlock:"0 var(--ui-space-3)"},children:["نوبت تحویل سفارش ",e.jsx("bdi",{dir:"ltr",children:"ORD-1042"}),": ۴ آذر، ساعت ۱۴ تا ۱۶"]}),e.jsx(ne,{label:"یادداشت‌های تحویل سفارش",items:wo,defaultOpenIds:So})]})}const Ao=`import {BaftAccordion, type BaftAccordionItem} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/accordion.css';\r
\r
const items: readonly BaftAccordionItem[] = [\r
  {\r
    id: 'courier-note',\r
    label: 'هماهنگی با نگهبانی و راهنمای ورود پیک به محل تحویل سفارش',\r
    content: 'اگر پیک از ورودی اصلی می‌رسد، نگهبانی او را به درِ بارگیری در ضلع شرقی ساختمان راهنمایی می‌کند. گیرنده خواسته است پیک پیش از ورود تماس بگیرد تا برای تحویل گرفتن بسته‌ها به بارانداز بیاید.',\r
  },\r
  {\r
    id: 'receipt-note',\r
    label: 'ثبت رسید پس از تحویل',\r
    content: 'پس از تحویل بسته‌ها، نام تحویل‌گیرنده و ساعت تحویل را روی رسید بنویسید. یک نسخه از رسید نزد گیرنده می‌ماند.',\r
  },\r
];\r
const defaultOpenIds = ['courier-note'];\r
\r
export function AccordionDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="accordion">\r
      <p style={{marginBlock: '0 var(--ui-space-3)'}}>\r
        نوبت تحویل سفارش <bdi dir="ltr">ORD-1042</bdi>: ۴ آذر، ساعت ۱۴ تا ۱۶\r
      </p>\r
      <BaftAccordion label="یادداشت‌های تحویل سفارش" items={items} defaultOpenIds={defaultOpenIds} />\r
    </div>\r
  );\r
}\r
`,To=`import {Component} from '@angular/core';\r
import {BaftAccordionComponent, type BaftAccordionItem} from '../../angular';\r
\r
// Load styles/tokens.css and styles/accordion.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-accordion-demo',\r
  standalone: true,\r
  imports: [BaftAccordionComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="accordion">\r
      <p style="margin-block: 0 var(--ui-space-3)">\r
        نوبت تحویل سفارش <bdi dir="ltr">ORD-1042</bdi>: ۴ آذر، ساعت ۱۴ تا ۱۶\r
      </p>\r
      <baft-accordion label="یادداشت‌های تحویل سفارش" [items]="items" [defaultOpenIds]="defaultOpenIds" />\r
    </div>\r
  \`,\r
})\r
export class AccordionDemo {\r
  readonly items: readonly BaftAccordionItem[] = [\r
    {\r
      id: 'courier-note',\r
      label: 'هماهنگی با نگهبانی و راهنمای ورود پیک به محل تحویل سفارش',\r
      content: 'اگر پیک از ورودی اصلی می‌رسد، نگهبانی او را به درِ بارگیری در ضلع شرقی ساختمان راهنمایی می‌کند. گیرنده خواسته است پیک پیش از ورود تماس بگیرد تا برای تحویل گرفتن بسته‌ها به بارانداز بیاید.',\r
    },\r
    {\r
      id: 'receipt-note',\r
      label: 'ثبت رسید پس از تحویل',\r
      content: 'پس از تحویل بسته‌ها، نام تحویل‌گیرنده و ساعت تحویل را روی رسید بنویسید. یک نسخه از رسید نزد گیرنده می‌ماند.',\r
    },\r
  ];\r
  readonly defaultOpenIds = ['courier-note'];\r
}\r
`,Eo=[{id:"courier-note",label:"Courier access and security instructions",content:"If the courier arrives at the main entrance, security can direct them to the loading door on the east side. Call ahead so the recipient can meet the courier at the loading dock."},{id:"receipt-note",label:"Recording the delivery receipt",content:"After handing over the parcels, record the recipient’s name and the delivery time on the receipt. Leave a copy with the recipient."}],Ro=["courier-note"];function Do(){return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"accordion",children:[e.jsxs("p",{style:{marginBlock:"0 var(--ui-space-3)"},children:["Delivery window for order ",e.jsx("bdi",{dir:"ltr",children:"ORD-1042"}),": Nov 25, 2–4 p.m."]}),e.jsx(ne,{label:"Order delivery notes",items:Eo,defaultOpenIds:Ro})]})}const Po=`import {BaftAccordion, type BaftAccordionItem} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/accordion.css';\r
\r
const items: readonly BaftAccordionItem[] = [\r
  {\r
    id: 'courier-note',\r
    label: 'Courier access and security instructions',\r
    content: 'If the courier arrives at the main entrance, security can direct them to the loading door on the east side. Call ahead so the recipient can meet the courier at the loading dock.',\r
  },\r
  {\r
    id: 'receipt-note',\r
    label: 'Recording the delivery receipt',\r
    content: 'After handing over the parcels, record the recipient’s name and the delivery time on the receipt. Leave a copy with the recipient.',\r
  },\r
];\r
const defaultOpenIds = ['courier-note'];\r
\r
export function AccordionDemo() {\r
  return (\r
    <div lang="en" dir="ltr" data-example="accordion">\r
      <p style={{marginBlock: '0 var(--ui-space-3)'}}>\r
        Delivery window for order <bdi dir="ltr">ORD-1042</bdi>: Nov 25, 2–4 p.m.\r
      </p>\r
      <BaftAccordion label="Order delivery notes" items={items} defaultOpenIds={defaultOpenIds} />\r
    </div>\r
  );\r
}\r
`,Io=`import {Component} from '@angular/core';\r
import {BaftAccordionComponent, type BaftAccordionItem} from '../../angular';\r
\r
// Load styles/tokens.css and styles/accordion.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-accordion-demo',\r
  standalone: true,\r
  imports: [BaftAccordionComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="accordion">\r
      <p style="margin-block: 0 var(--ui-space-3)">\r
        Delivery window for order <bdi dir="ltr">ORD-1042</bdi>: Nov 25, 2–4 p.m.\r
      </p>\r
      <baft-accordion label="Order delivery notes" [items]="items" [defaultOpenIds]="defaultOpenIds" />\r
    </div>\r
  \`,\r
})\r
export class AccordionDemo {\r
  readonly items: readonly BaftAccordionItem[] = [\r
    {\r
      id: 'courier-note',\r
      label: 'Courier access and security instructions',\r
      content: 'If the courier arrives at the main entrance, security can direct them to the loading door on the east side. Call ahead so the recipient can meet the courier at the loading dock.',\r
    },\r
    {\r
      id: 'receipt-note',\r
      label: 'Recording the delivery receipt',\r
      content: 'After handing over the parcels, record the recipient’s name and the delivery time on the receipt. Leave a copy with the recipient.',\r
    },\r
  ];\r
  readonly defaultOpenIds = ['courier-note'];\r
}\r
`,Fo=[{label:"شمارهٔ سفارش",value:"ORD-1042"},{label:"گیرنده",value:"تدارکات شرکت آبان"},{label:"نشانی تحویل",value:"تهران، خیابان بهشتی، بعد از تقاطع سهروردی، ورودی بارگیری ساختمان مرکزی شرکت آبان، طبقهٔ همکف، میز پذیرش واحد تدارکات"},{label:"شمارهٔ رسید تحویل",value:null}];function Lo(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"record-details",children:e.jsx(oe,{label:"جزئیات سفارش ۱۰۴۲",fields:Fo,missingValue:"هنوز ثبت نشده"})})}const No=`import {BaftRecordDetails, type BaftRecordField} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/record-views.css';\r
\r
const fields: readonly BaftRecordField[] = [\r
  {label: 'شمارهٔ سفارش', value: 'ORD-1042'},\r
  {label: 'گیرنده', value: 'تدارکات شرکت آبان'},\r
  {\r
    label: 'نشانی تحویل',\r
    value: 'تهران، خیابان بهشتی، بعد از تقاطع سهروردی، ورودی بارگیری ساختمان مرکزی شرکت آبان، طبقهٔ همکف، میز پذیرش واحد تدارکات',\r
  },\r
  {label: 'شمارهٔ رسید تحویل', value: null},\r
];\r
\r
export function RecordDetailsDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="record-details">\r
      <BaftRecordDetails label="جزئیات سفارش ۱۰۴۲" fields={fields} missingValue="هنوز ثبت نشده" />\r
    </div>\r
  );\r
}\r
`,Oo=`import {Component} from '@angular/core';\r
import {BaftRecordDetailsComponent, type BaftRecordField} from '../../angular';\r
\r
// Load styles/tokens.css and styles/record-views.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-record-details-demo',\r
  standalone: true,\r
  imports: [BaftRecordDetailsComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="record-details">\r
      <baft-record-details label="جزئیات سفارش ۱۰۴۲" [fields]="fields" missingValue="هنوز ثبت نشده" />\r
    </div>\r
  \`,\r
})\r
export class RecordDetailsDemo {\r
  readonly fields: readonly BaftRecordField[] = [\r
    {label: 'شمارهٔ سفارش', value: 'ORD-1042'},\r
    {label: 'گیرنده', value: 'تدارکات شرکت آبان'},\r
    {\r
      label: 'نشانی تحویل',\r
      value: 'تهران، خیابان بهشتی، بعد از تقاطع سهروردی، ورودی بارگیری ساختمان مرکزی شرکت آبان، طبقهٔ همکف، میز پذیرش واحد تدارکات',\r
    },\r
    {label: 'شمارهٔ رسید تحویل', value: null},\r
  ];\r
}\r
`,$o=[{label:"Order number",value:"ORD-1042"},{label:"Recipient",value:"Aban Company Procurement"},{label:"Delivery address",value:"Beheshti Street, past the Sohrevardi intersection, Tehran. Use the Aban headquarters loading entrance and check in at the ground-floor procurement desk."},{label:"Delivery receipt number",value:null}];function zo(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"record-details",children:e.jsx(oe,{label:"Order 1042 details",fields:$o,missingValue:"Not yet recorded"})})}const Ho=`import {BaftRecordDetails, type BaftRecordField} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/record-views.css';\r
\r
const fields: readonly BaftRecordField[] = [\r
  {label: 'Order number', value: 'ORD-1042'},\r
  {label: 'Recipient', value: 'Aban Company Procurement'},\r
  {\r
    label: 'Delivery address',\r
    value: 'Beheshti Street, past the Sohrevardi intersection, Tehran. Use the Aban headquarters loading entrance and check in at the ground-floor procurement desk.',\r
  },\r
  {label: 'Delivery receipt number', value: null},\r
];\r
\r
export function RecordDetailsDemo() {\r
  return (\r
    <div lang="en" dir="ltr" data-example="record-details">\r
      <BaftRecordDetails label="Order 1042 details" fields={fields} missingValue="Not yet recorded" />\r
    </div>\r
  );\r
}\r
`,Go=`import {Component} from '@angular/core';\r
import {BaftRecordDetailsComponent, type BaftRecordField} from '../../angular';\r
\r
// Load styles/tokens.css and styles/record-views.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-record-details-demo',\r
  standalone: true,\r
  imports: [BaftRecordDetailsComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="record-details">\r
      <baft-record-details label="Order 1042 details" [fields]="fields" missingValue="Not yet recorded" />\r
    </div>\r
  \`,\r
})\r
export class RecordDetailsDemo {\r
  readonly fields: readonly BaftRecordField[] = [\r
    {label: 'Order number', value: 'ORD-1042'},\r
    {label: 'Recipient', value: 'Aban Company Procurement'},\r
    {\r
      label: 'Delivery address',\r
      value: 'Beheshti Street, past the Sohrevardi intersection, Tehran. Use the Aban headquarters loading entrance and check in at the ground-floor procurement desk.',\r
    },\r
    {label: 'Delivery receipt number', value: null},\r
  ];\r
}\r
`,Uo=[{id:"registered",title:"ثبت سفارش در واحد تدارکات",dateTime:"2026-11-25T08:30:00+03:30",timeLabel:"۴ آذر ۱۴۰۵، ساعت ۸:۳۰",description:"سفارش سه بسته کاغذ برای شرکت آبان ثبت شد."},{id:"approved",title:"تأیید نهایی سفارش پس از تطبیق اقلام بسته‌بندی‌شده با فهرست انبار",dateTime:"2026-11-25T10:15:00+03:30",timeLabel:"۴ آذر ۱۴۰۵، ساعت ۱۰:۱۵",description:"مسئول انبار تعداد بسته‌ها را با برگهٔ سفارش تطبیق داد و نشانی ورودی بارگیری و نام تحویل‌گیرنده را روی برگهٔ همراه بسته‌ها نوشت."},{id:"dispatched",title:"تحویل بسته‌ها به پیک",dateTime:"2026-11-25T13:45:00+03:30",timeLabel:"۴ آذر ۱۴۰۵، ساعت ۱۳:۴۵",description:"پیک بسته‌ها را از انبار تحویل گرفت. نوبت تحویل به گیرنده ساعت ۱۴ تا ۱۶ است."}];function Mo(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"timeline",children:e.jsx(le,{label:"رویدادهای سفارش ۱۰۴۲",events:Uo})})}const Vo=`import {BaftTimeline, type BaftTimelineEvent} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/record-views.css';\r
\r
const events: readonly BaftTimelineEvent[] = [\r
  {\r
    id: 'registered',\r
    title: 'ثبت سفارش در واحد تدارکات',\r
    dateTime: '2026-11-25T08:30:00+03:30',\r
    timeLabel: '۴ آذر ۱۴۰۵، ساعت ۸:۳۰',\r
    description: 'سفارش سه بسته کاغذ برای شرکت آبان ثبت شد.',\r
  },\r
  {\r
    id: 'approved',\r
    title: 'تأیید نهایی سفارش پس از تطبیق اقلام بسته‌بندی‌شده با فهرست انبار',\r
    dateTime: '2026-11-25T10:15:00+03:30',\r
    timeLabel: '۴ آذر ۱۴۰۵، ساعت ۱۰:۱۵',\r
    description: 'مسئول انبار تعداد بسته‌ها را با برگهٔ سفارش تطبیق داد و نشانی ورودی بارگیری و نام تحویل‌گیرنده را روی برگهٔ همراه بسته‌ها نوشت.',\r
  },\r
  {\r
    id: 'dispatched',\r
    title: 'تحویل بسته‌ها به پیک',\r
    dateTime: '2026-11-25T13:45:00+03:30',\r
    timeLabel: '۴ آذر ۱۴۰۵، ساعت ۱۳:۴۵',\r
    description: 'پیک بسته‌ها را از انبار تحویل گرفت. نوبت تحویل به گیرنده ساعت ۱۴ تا ۱۶ است.',\r
  },\r
];\r
\r
export function TimelineDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="timeline">\r
      <BaftTimeline label="رویدادهای سفارش ۱۰۴۲" events={events} />\r
    </div>\r
  );\r
}\r
`,Wo=`import {Component} from '@angular/core';\r
import {BaftTimelineComponent, type BaftTimelineEvent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/record-views.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-timeline-demo',\r
  standalone: true,\r
  imports: [BaftTimelineComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="timeline">\r
      <baft-timeline label="رویدادهای سفارش ۱۰۴۲" [events]="events" />\r
    </div>\r
  \`,\r
})\r
export class TimelineDemo {\r
  readonly events: readonly BaftTimelineEvent[] = [\r
    {\r
      id: 'registered',\r
      title: 'ثبت سفارش در واحد تدارکات',\r
      dateTime: '2026-11-25T08:30:00+03:30',\r
      timeLabel: '۴ آذر ۱۴۰۵، ساعت ۸:۳۰',\r
      description: 'سفارش سه بسته کاغذ برای شرکت آبان ثبت شد.',\r
    },\r
    {\r
      id: 'approved',\r
      title: 'تأیید نهایی سفارش پس از تطبیق اقلام بسته‌بندی‌شده با فهرست انبار',\r
      dateTime: '2026-11-25T10:15:00+03:30',\r
      timeLabel: '۴ آذر ۱۴۰۵، ساعت ۱۰:۱۵',\r
      description: 'مسئول انبار تعداد بسته‌ها را با برگهٔ سفارش تطبیق داد و نشانی ورودی بارگیری و نام تحویل‌گیرنده را روی برگهٔ همراه بسته‌ها نوشت.',\r
    },\r
    {\r
      id: 'dispatched',\r
      title: 'تحویل بسته‌ها به پیک',\r
      dateTime: '2026-11-25T13:45:00+03:30',\r
      timeLabel: '۴ آذر ۱۴۰۵، ساعت ۱۳:۴۵',\r
      description: 'پیک بسته‌ها را از انبار تحویل گرفت. نوبت تحویل به گیرنده ساعت ۱۴ تا ۱۶ است.',\r
    },\r
  ];\r
}\r
`,qo=[{id:"registered",title:"Order logged by Procurement",dateTime:"2026-11-25T08:30:00+03:30",timeLabel:"Nov 25, 2026, 8:30 a.m.",description:"Procurement logged an order for three packages of paper for Aban Company."},{id:"approved",title:"Order approved after checking the packed items against the warehouse list",dateTime:"2026-11-25T10:15:00+03:30",timeLabel:"Nov 25, 2026, 10:15 a.m.",description:"Warehouse staff checked the parcel count against the order and noted the loading entrance address and recipient’s name on the packing slip."},{id:"dispatched",title:"Parcels handed to the courier",dateTime:"2026-11-25T13:45:00+03:30",timeLabel:"Nov 25, 2026, 1:45 p.m.",description:"The courier collected the parcels from the warehouse. Delivery is scheduled for 2–4 p.m."}];function Ko(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"timeline",children:e.jsx(le,{label:"Order 1042 events",events:qo})})}const Zo=`import {BaftTimeline, type BaftTimelineEvent} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/record-views.css';\r
\r
const events: readonly BaftTimelineEvent[] = [\r
  {\r
    id: 'registered',\r
    title: 'Order logged by Procurement',\r
    dateTime: '2026-11-25T08:30:00+03:30',\r
    timeLabel: 'Nov 25, 2026, 8:30 a.m.',\r
    description: 'Procurement logged an order for three packages of paper for Aban Company.',\r
  },\r
  {\r
    id: 'approved',\r
    title: 'Order approved after checking the packed items against the warehouse list',\r
    dateTime: '2026-11-25T10:15:00+03:30',\r
    timeLabel: 'Nov 25, 2026, 10:15 a.m.',\r
    description: 'Warehouse staff checked the parcel count against the order and noted the loading entrance address and recipient’s name on the packing slip.',\r
  },\r
  {\r
    id: 'dispatched',\r
    title: 'Parcels handed to the courier',\r
    dateTime: '2026-11-25T13:45:00+03:30',\r
    timeLabel: 'Nov 25, 2026, 1:45 p.m.',\r
    description: 'The courier collected the parcels from the warehouse. Delivery is scheduled for 2–4 p.m.',\r
  },\r
];\r
\r
export function TimelineDemo() {\r
  return (\r
    <div lang="en" dir="ltr" data-example="timeline">\r
      <BaftTimeline label="Order 1042 events" events={events} />\r
    </div>\r
  );\r
}\r
`,Yo=`import {Component} from '@angular/core';\r
import {BaftTimelineComponent, type BaftTimelineEvent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/record-views.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-timeline-demo',\r
  standalone: true,\r
  imports: [BaftTimelineComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="timeline">\r
      <baft-timeline label="Order 1042 events" [events]="events" />\r
    </div>\r
  \`,\r
})\r
export class TimelineDemo {\r
  readonly events: readonly BaftTimelineEvent[] = [\r
    {\r
      id: 'registered',\r
      title: 'Order logged by Procurement',\r
      dateTime: '2026-11-25T08:30:00+03:30',\r
      timeLabel: 'Nov 25, 2026, 8:30 a.m.',\r
      description: 'Procurement logged an order for three packages of paper for Aban Company.',\r
    },\r
    {\r
      id: 'approved',\r
      title: 'Order approved after checking the packed items against the warehouse list',\r
      dateTime: '2026-11-25T10:15:00+03:30',\r
      timeLabel: 'Nov 25, 2026, 10:15 a.m.',\r
      description: 'Warehouse staff checked the parcel count against the order and noted the loading entrance address and recipient’s name on the packing slip.',\r
    },\r
    {\r
      id: 'dispatched',\r
      title: 'Parcels handed to the courier',\r
      dateTime: '2026-11-25T13:45:00+03:30',\r
      timeLabel: 'Nov 25, 2026, 1:45 p.m.',\r
      description: 'The courier collected the parcels from the warehouse. Delivery is scheduled for 2–4 p.m.',\r
    },\r
  ];\r
}\r
`;function o(t,a,r){return{preview:e.jsx("div",{className:"ref-docs-display-example",children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}}const Jo={"rating-distribution":Oe,"funnel-chart":it,"bullet-chart":ct,"diverging-bar-chart":He,"bump-chart":ze,"histogram-chart":jt,"box-plot":At,"scatter-plot":qt,"comparison-table":Kt,"pareto-chart":da,"gantt-chart":pa,"calendar-heatmap":$e,"gauge-chart":Ne,treemap:Ea,agenda:Ta,"schedule-calendar":Ue,"candlestick-chart":qa,"org-chart":Ka,"radar-chart":gr,"sankey-chart":br,"waterfall-chart":Le,"avatar-group":Fe,"diff-viewer":Ie,...Pe,...Ge,tooltip:Ve.tooltip,"key-hint":{usage:"ترکیب کلیدهای یک فرمان را کنار نام همان فرمان نشان دهید. راهنمای کلید فقط برای نمایش است؛ تعریف میان‌بر و اجرای فرمان بر عهدهٔ برنامه است.",example:{...o(yr,xr,Cr),english:o(Br,wr,Sr)},api:[{name:"label / keys",values:"string / readonly string[]",description:"نام فرمان و کلیدهای آن را به ترتیب بدهید. ترتیب کلیدها در متن راست‌به‌چپ هم از چپ به راست باقی می‌ماند.",descriptionEn:"Provide the command name and its keys in order. The keys stay in left-to-right order even in right-to-left text."}],accessibility:e.jsx(e.Fragment,{children:"نام فرمان را با متن مشخص کنید و کلیدها را با نام آشنا بنویسید. راهنما دکمه نیست و به ترتیب فوکوس یا رفتار صفحه‌کلید چیزی اضافه نمی‌کند."})},"capacity-meter":{usage:"از نشانگر ظرفیت برای نمایش مقدار استفاده‌شده در یک بازهٔ معلوم استفاده کنید، نه برای پیشرفت یک عملیات در حال اجرا.",example:{...o(jr,Ar,Tr),english:o(Er,Rr,Dr)},api:[{name:"label / value / max",values:"string / number / number",description:"نام و واحد اندازه‌گیری را در برچسب بیاورید. مقدار نمایشی بین صفر و سقف محدود می‌شود؛ سقف پیش‌فرض ۱۰۰ است.",descriptionEn:"Include the measurement and its unit in the label. The displayed value is clamped between zero and the maximum, which defaults to 100."}],accessibility:e.jsxs(e.Fragment,{children:["برچسب به نشانگر بومی ",e.jsx("code",{dir:"ltr",lang:"en",children:"meter"})," متصل است. مقدار و سقف به‌صورت متن هم دیده می‌شوند تا طول یا رنگ نوار تنها راه فهم ظرفیت نباشد."]})},avatar:{usage:"آواتار برای شناسایی یک نفر است. اگر عکس در دسترس نباشد، از حروف آغازین نام استفاده می‌شود. آواتار را فقط زمانی تعاملی کنید که عمل مشخصی دارد.",example:{...o(Fr,Lr,Nr),english:o(zr,Hr,Gr)},api:[{name:"name / imageUrl",values:"string / string",description:"نام کامل را حتی وقتی عکس دارید بدهید؛ اگر بارگیری عکس شکست بخورد، جایگزین متنی نشان داده می‌شود.",descriptionEn:"Supply the full name even when an image is available. If the image fails to load, the avatar shows a text fallback."},{name:"onAvatarClick",values:"() => void",description:"با این تابع، آواتار React به دکمه تبدیل می‌شود. بدون تابع، فقط هویت شخص را نشان می‌دهد.",descriptionEn:"Providing this callback turns the React avatar into a button. Without it, the avatar only identifies the person."}],accessibility:e.jsxs(e.Fragment,{children:["نام کامل در هر دو حالت اعلام می‌شود؛ عکس و حروف تکراری جداگانه اعلام نمی‌شوند. نسخهٔ دکمه را می‌توان با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Enter"})," یا ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Space"})," فعال کرد."]})},"count-badge":{usage:"شمارنده را کنار نام چیزی قرار دهید که شمرده می‌شود. وقتی شمار از سقف نمایشی می‌گذرد، نشان کوتاه می‌ماند، اما مقدار دقیق از دست نمی‌رود.",example:{...o(Vr,Wr,qr),english:o(Yr,Jr,Qr)},api:[{name:"count / max / showZero",values:"number / number / boolean",description:"شمار باید عدد صحیح نامنفی باشد. مقدار بالاتر از سقف به‌صورت «سقف+» نمایش داده می‌شود. برای نمایش صفر، showZero را فعال کنید.",descriptionEn:"Use a nonnegative integer. Counts above the maximum display the maximum followed by “+”. Enable showZero to display a count of zero."}],accessibility:e.jsx(e.Fragment,{children:"شمار دقیق برای فناوری کمکی قابل خواندن است و مقدار کوتاه‌شده جداگانه اعلام نمی‌شود. نام قلم یا دسته را کنار شمارنده نگه دارید تا عدد بدون زمینه نباشد."})},chip:{usage:"برای نشان‌دادن یک برچسب یا فیلتر فعال از چیپ استفاده کنید. حذف برچسب را در دادهٔ برنامه اعمال کنید؛ خود چیپ فقط درخواست حذف می‌دهد.",example:{...o(en,tn,an),english:o(on,ln,sn)},api:[{name:"text / tone / appearance",values:"string / BaftChipTone / BaftChipAppearance",description:"متنی بدهید که برچسب را مشخص کند. رنگ و حالت پر یا دورخط‌دار به تشخیص بصری کمک می‌کنند.",descriptionEn:"Use text that identifies the tag. Color and a filled or outlined style help distinguish tags visually."},{name:"onRemove / disabled",values:"() => void / boolean",description:"با تابع حذف، دکمه اضافه می‌شود. در حالت غیرفعال دکمه دیده می‌شود، اما قابل فعال‌سازی نیست.",descriptionEn:"Providing onRemove adds a remove button. When disabled, the button stays visible but cannot be activated."}],accessibility:e.jsx(e.Fragment,{children:"نام دکمهٔ حذف شامل متن همان برچسب است. اگر حذف، دکمهٔ دارای فوکوس را از صفحه برمی‌دارد، فوکوس را به کنترل مرتبط بعدی یا راه بازگردانی برچسب منتقل کنید."})},"status-badge":{usage:"وضعیت یک سفارش، رکورد یا کار را در چند واژه مشخص کنید. نشان وضعیت کنترل تعاملی نیست.",example:{...o(pn,mn,un),english:o(gn,bn,vn)},api:[{name:"label / tone",values:"string / neutral | success | warning | danger | info",description:"نام وضعیت را در برچسب بنویسید و رنگِ هم‌معنا با آن را انتخاب کنید.",descriptionEn:"Name the status in the label and choose a color that matches its meaning."},{name:"icon",values:"ReactNode",description:"در صورت نیاز نماد تزئینی بدهید. نام وضعیت همچنان از متن خوانده می‌شود.",descriptionEn:"Optionally provide a decorative icon. The text still supplies the status name."}],accessibility:e.jsx(e.Fragment,{children:"معنی وضعیت را به رنگ یا نماد محدود نکنید. نشان به‌خودی‌خود ناحیهٔ زنده نیست؛ اگر تغییر باید بی‌درنگ اعلام شود، از پیام زندهٔ مناسب در برنامه استفاده کنید."})},card:{usage:"برای گروه‌بندی اطلاعات یک موضوع، کارت ساده بگذارید. محتوای داخل کارت را برنامه تعیین می‌کند؛ برای عملی که تمام سطح کارت آن را اجرا می‌کند، کارت اقدام مناسب‌تر است.",example:{...o(yn,xn,Cn),english:o(kn,Bn,wn)},api:[{name:"cardTitle / children",values:"string / ReactNode",description:"عنوان و محتوای کارت را جداگانه بدهید. کارت ساده وضعیت بارگیری یا رفتار کلیک ندارد.",descriptionEn:"Provide the title and content separately. A basic card has no loading state or click behavior."}],accessibility:e.jsx(e.Fragment,{children:"عنوان کارت در سطح دوم رندر می‌شود. جای کارت را با سلسله‌مراتب عنوان‌های صفحه هماهنگ کنید. کارت به‌تنهایی در ترتیب فوکوس نیست؛ پیوند و دکمهٔ داخل آن رفتار عادی خود را دارند."})},"action-card":{usage:"وقتی کل کارت یک کار انجام می‌دهد یا یک مقصد را باز می‌کند، از کارت اقدام استفاده کنید. در نمونه، فعال‌کردن کارت فقط نتیجه‌ای محلی نشان می‌دهد.",example:{...o(jn,An,Tn),english:o(Rn,Dn,Pn)},api:[{name:"title / description",values:"string / string",description:"نام عمل را در عنوان و نتیجه یا شرایط انجام آن را در توضیح بنویسید.",descriptionEn:"Name the action in the title and describe its outcome or prerequisites."},{name:"href / onActivate / disabled",values:"string / callback / boolean",description:"برای رفتن به مقصد، نشانی و برای عمل در همان صفحه، تابع بدهید. در حالت غیرفعال، کارت یک دکمهٔ غیرفعال است.",descriptionEn:"Use a URL for navigation or a callback for an action on the current page. A disabled card renders as a disabled button."}],accessibility:e.jsxs(e.Fragment,{children:["پیوند با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Enter"})," و دکمه با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Enter"})," یا ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Space"})," فعال می‌شود. کنترل دیگری را داخل کارت اقدام قرار ندهید."]})},"stat-card":{usage:"یک شاخص مشخص را با نام، مقدار، واحد و زمینهٔ آن نشان دهید تا کاربر بتواند عدد را درست تفسیر کند.",example:{...o(Fn,Ln,Nn),english:o($n,zn,Hn)},api:[{name:"title / value / unit",values:"string / string | number | null / string",description:"شاخص و واحد خوانا بدهید. قالب‌بندی مقدار در برنامه انجام می‌شود؛ مقدار null با خط تیره نمایش داده می‌شود، اما صفر دادهٔ معتبر است.",descriptionEn:"Give the metric a clear name and unit. Format the value in your app. A null value appears as a dash; zero is a valid value."},{name:"state / children",values:"ready | loading | empty | error / ReactNode",description:"وضعیت دریافت شاخص و متن تکمیلی را جدا از مقدار اصلی بدهید.",descriptionEn:"Pass the metric’s loading state and any supporting text separately from its value."}],accessibility:e.jsx(e.Fragment,{children:"به رنگ تکیه نکنید؛ نام شاخص و واحد را کنار عدد بگذارید. اگر عدد در دسترس نیست، دلیل آن را با متن وضعیت توضیح دهید."})},heatmap:{usage:"برای مقایسهٔ مقدارها در دو بُعد، ردیف‌ها و ستون‌ها را مشخص کنید. خانه‌های بدون داده با خط تیره نمایش داده می‌شوند.",example:{...o(to,ao,ro),english:o(lo,so,io)},api:[{name:"label / columns / rows",values:"string / string[] / BaftHeatmapRow[]",description:"نام نمودار، عنوان ستون‌ها و ردیف‌های دارای label و values را بدهید.",descriptionEn:"Provide a chart label, column names and rows with label and values."},{name:"min / max / locale",values:"number / number / string",description:"بازهٔ رنگ و زبان قالب‌بندی عدد را تعیین کنید. بازه به‌طور پیش‌فرض از داده‌ها محاسبه می‌شود.",descriptionEn:"Set the color scale bounds and number locale. Bounds default to the data range."},{name:"interactive / cellClick",values:"boolean / BaftHeatmapCell",description:"با فعال کردن تعامل، خانه‌های دارای مقدار دکمه می‌شوند و رویداد اطلاعات خانه را می‌فرستد.",descriptionEn:"Enable interaction to turn populated cells into buttons that emit the cell details."}],accessibility:e.jsx(e.Fragment,{children:"جدول عنوان ردیف و ستون و مقدار متنی دارد. رنگ تنها راه تشخیص مقدار نیست. ناحیهٔ پیمایش و خانه‌های تعاملی با صفحه‌کلید قابل دسترسی‌اند."})},rating:{usage:"برای امتیاز صحیح از صفر تا سقف، از گروه ستاره‌ها استفاده کنید. صفر یعنی هنوز امتیازی انتخاب نشده است.",example:{...o(co,po,mo),english:o(uo,ho,fo)},api:[{name:"label / value / max",values:"string / number / number",description:"برچسب گروه، امتیاز و سقف را بدهید. سقف بین ۱ تا ۱۰ محدود می‌شود و پیش‌فرض ۵ است.",descriptionEn:"Provide a group label, value and maximum. The maximum is limited to 1–10 and defaults to 5."},{name:"readOnly / disabled / locale",values:"boolean / boolean / string",description:"نمایش فقط‌خواندنی، غیرفعال‌سازی و زبان عددها را تنظیم کنید.",descriptionEn:"Configure read-only display, disabled input and number formatting."},{name:"name",values:"string",description:"نام گروه ورودی‌های رادیویی اختیاری است. برای ارسال فرم یا رندر سمت سرور نام پایدار و یکتا بدهید.",descriptionEn:"Optionally provide a stable, unique radio group name for form submission or server rendering."},{name:"onValueChange / valueChange / update:value",values:"number",description:"امتیاز انتخاب‌شده را در وضعیت برنامه ذخیره کنید.",descriptionEn:"Store the selected rating in the host state."}],accessibility:e.jsx(e.Fragment,{children:"در حالت تعاملی، ورودی‌های رادیویی بومی با کلیدهای جهت‌دار کار می‌کنند. در حالت فقط‌خواندنی، امتیاز به‌صورت متن قابل خواندن است."})},chart:{usage:"نوع نمودار را با سؤال گزارش هماهنگ کنید: ستونی یا میله‌ای برای مقایسه، خطی یا مساحتی برای روند، و دایره‌ای یا دونات برای سهم از کل. همهٔ حالت‌ها با SVG خود بافت رندر می‌شوند.",example:{preview:e.jsx("div",{className:"ref-docs-display-example",lang:"fa",children:e.jsx(Vn,{})}),snippets:[{framework:"React",code:Wn},{framework:"Angular",code:qn}],english:o(Jn,Qn,Xn)},api:[{name:"label / description",values:"string / string",description:"عنوان و زمینهٔ گزارش؛ واحد اندازه‌گیری را در توضیح یا عنوان سری بیاورید.",descriptionEn:"Provide the report title and context. Include the unit of measurement in the description or series name."},{name:"type",values:"column | bar | line | area | pie | donut | stacked-column | stacked-bar | step",description:"پیش‌فرض ستونی است. دایره‌ای و دونات فقط سری اول را در نظر می‌گیرند و سهم‌ها را از مقادیر مثبت محاسبه می‌کنند.",descriptionEn:"Defaults to a column chart. Pie and donut charts calculate shares using only positive values in the first series."},{name:"categories / series",values:"readonly string[] / readonly BaftChartSeries[]",description:"مقادیر هر سری به‌ترتیب با دسته‌ها تطبیق دارند. صفر و مقدار منفی در نمودار محوری معتبرند. مقدار ناموجود یا نامتناهی، شکاف است.",descriptionEn:"Values in each series match categories by position. Charts with axes accept zero and negative values. Missing or non-finite values create gaps."},{name:"showTooltip",values:"boolean · false",description:"نمایش نام دسته، سری و مقدار روی نقطه؛ برای نمودارهای سهمی، درصد نیز نمایش داده می‌شود.",descriptionEn:"Shows the category, series and value at a data point. Pie and donut charts also show the percentage."},{name:"interactive",values:"boolean · false",description:"انتخاب با کلیک، لمس، Enter یا Space. فعال‌سازی دوبارهٔ همان نقطه یا Escape انتخاب را پاک می‌کند.",descriptionEn:"Select a point with a click, tap, Enter or Space. Activate the same point again or press Escape to clear the selection."},{name:"animated",values:"boolean · false",description:"ظاهرشدن نرم نمودار در شروع و هنگام تغییر نوع. مدت پیش‌فرض ۳۶۰ میلی‌ثانیه است و با --ui-motion-duration-chart-reveal در همان بخش تنظیم می‌شود. در حالت کاهش حرکت اجرا نمی‌شود.",descriptionEn:"Animates the chart on first render and when its type changes. The default duration is 360 ms. Override --ui-motion-duration-chart-reveal locally to adjust it. Reduced motion disables the animation."},{name:"onPointClick / pointClick / point-click",values:"BaftChartPoint",description:"رویداد React، Angular و Vue برای فعال‌سازی نقطه؛ شامل مقدار خام و قالب‌بندی‌شده، نام و اندیس دسته و سری.",descriptionEn:"The React, Angular and Vue point activation events include the raw and formatted value, plus the names and indices of the category and series."},{name:"locale / dir / emptyMessage",values:"string / rtl | ltr / string",description:"قالب عدد با locale (پیش‌فرض fa)، جهت با dir یا چیدمان میزبان، و متن جایگزین با emptyMessage کنترل می‌شود.",descriptionEn:"The locale sets number formatting and defaults to “fa”. Direction follows dir or the host layout. Set emptyMessage to customize the fallback text."}],accessibility:e.jsx(e.Fragment,{children:"توضیح نمودار را با واحد و زمینه کامل کنید. «مشاهدهٔ داده‌ها» جدول مقادیر را با صفحه‌کلید باز می‌کند؛ لازم نیست برای خواندن عدد، رنگ‌ها را تشخیص دهید یا نشانگر را روی نمودار ببرید."})},"widget-shell":{usage:"بدنهٔ یک ابزارک داشبورد را همراه عنوان، عملیات و وضعیت دریافت داده در قاب قرار دهید. قاب برای وضعیت‌های بارگیری، بدون داده و خطا نمای جداگانه دارد.",example:{...o(bo,vo,yo),english:o(Co,ko,Bo)},api:[{name:"title / subtitle / actions / footer",values:"string / string / ReactNode / ReactNode",description:"نام ابزارک، زمینهٔ گزارش، کنترل‌های مرتبط و محتوای پایین قاب را وارد کنید.",descriptionEn:"Provide the widget name, report context, related controls and footer content."},{name:"state / description / onRetry",values:"ready | loading | empty | error / string / callback",description:"وضعیت بدنه را تعیین کنید. در حالت خطا، با دادن تابع، امکان تلاش مجدد فراهم می‌شود.",descriptionEn:"Set the state of the widget body. Provide a retry callback to let users try again after an error."}],accessibility:e.jsx(e.Fragment,{children:"عنوان، نام ناحیهٔ ابزارک است. وضعیت‌های بدنه برچسب متنی دارند و دکمهٔ تلاش مجدد فقط در صورت وجود عمل بازیابی نشان داده می‌شود."})},accordion:{usage:"برای نمایش توضیح تکمیلی به درخواست کاربر، محتوای مرتبط را در بخش‌های بازشونده بگذارید. در حالت تک‌پنلی، باز کردن بخش دوم، بخش قبلی را می‌بندد.",example:{...o(jo,Ao,To),english:o(Do,Po,Io)},api:[{name:"items / label",values:"readonly BaftAccordionItem[] / string",description:"برای هر بخش شناسهٔ پایدار، عنوانی روشن و محتوا بدهید. label در صورت نیاز نام گروه را مشخص می‌کند.",descriptionEn:"Give each section a stable ID, a clear title and content. Use label to name the group if needed."},{name:"multiple / defaultOpenIds / onOpenChange",values:"boolean / readonly string[] / callback",description:"تعداد بخش‌های هم‌زمان و شناسه‌های باز در شروع را مشخص کنید. رویداد تغییر، شناسه‌های باز کنونی را به ترتیب نمایش می‌دهد.",descriptionEn:"Choose whether multiple sections can stay open and which IDs start open. The callback reports the currently open IDs in display order."}],accessibility:e.jsxs(e.Fragment,{children:["با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Tab"})," به عنوان بروید و با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Enter"})," یا ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Space"})," بخش را باز یا بسته کنید. بازبودن پنل به‌صورت بومی اعلام می‌شود و آیکون پیکان تزئینی است. در حالت کنتراست بالای سیستم، عنوان بخش باز علاوه بر چرخش پیکان، نشانه‌ای مستقل از رنگ پس‌زمینه دارد."]})},carousel:Me,"record-details":{usage:"وقتی جزئیات یک رکورد خواندنی است و نیاز به ویرایش ندارد، آن را به شکل جفتِ برچسب و مقدار نشان دهید، نه به شکل فرم غیرفعال.",example:{...o(Lo,No,Oo),english:o(zo,Ho,Go)},api:[{name:"fields / label",values:"readonly BaftRecordField[] / string",description:"فیلدها را به ترتیب خواندن بدهید. با label ناحیهٔ جزئیات را نام‌گذاری کنید.",descriptionEn:"Supply fields in reading order. Use label to name the details region."},{name:"missingValue / emptyMessage",values:"string / string",description:"جایگزین یک مقدار ناموجود را جدا از پیام نبودن همهٔ فیلدها تنظیم کنید.",descriptionEn:"Set a placeholder for a missing value separately from the message shown when there are no fields."}],accessibility:e.jsx(e.Fragment,{children:"برچسب و مقدار با فهرست توصیفی به هم مربوط‌اند. جهت مقدارها از متن پیرامون جداست تا شناسه‌های لاتین کنار متن فارسی به‌هم نریزند."})},timeline:{usage:"تاریخچهٔ یک فرایند را به شکل خط زمانی بخوانید. رویدادها با همان ترتیبی نمایش داده می‌شوند که برنامه فرستاده است؛ مرتب‌سازی زمانی خودکار نیست.",example:{...o(Mo,Vo,Wo),english:o(Ko,Zo,Yo)},api:[{name:"events / label / emptyMessage",values:"readonly BaftTimelineEvent[] / string / string",description:"رویدادها، نام ناحیه و پیام فهرست خالی را بدهید. برای رویدادها عنوان و مقدار زمانی معتبر و در صورت نیاز متن نمایشی تاریخ و توضیح بگذارید.",descriptionEn:"Supply the events, a region name and a message for an empty list. Each event needs a title and a valid time value. The display date and description are optional."}],accessibility:e.jsxs(e.Fragment,{children:["ترتیب از ساختار فهرست و تاریخ هر رویداد هم مشخص است، نه فقط از اتصال نقاط. تاریخ نمایشی خوانا را همراه زمان ماشین‌خوان در ",e.jsx("code",{dir:"ltr",lang:"en",children:"dateTime"})," بدهید."]})}};function Tl({id:t}){return e.jsx(We,{guide:Jo[t]})}export{Tl as default};
