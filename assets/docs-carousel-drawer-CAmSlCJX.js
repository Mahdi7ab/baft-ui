import{j as e,r as i,B as I}from"./index-DVBAIjbM.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{d as A,a as k,g as R,c as j,f as E,b as L,e as O,B as N}from"./notification-inbox-BNtuiLV4.js";import"./index-wueXaWri.js";const P=[{id:"parcel",src:"./assets/gallery-art/parcel.svg",alt:"بستهٔ مقوایی مهروموم‌شده",caption:"سفارش بسته‌بندی‌شده"},{id:"warehouse",src:"./assets/gallery-art/warehouse.svg",alt:"ورودی انبار با در بارگیری",caption:"انبار مرکزی"},{id:"van",src:"./assets/gallery-art/van.svg",alt:"خودروی حمل سفارش",caption:"دریافت توسط پیک"}];function G(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"image-gallery",children:e.jsx(A,{label:"تصاویر سفارش",locale:"fa",images:P})})}const T=`import {BaftImageGallery} from '../../react';
import '../../styles/tokens.css';
import '../../styles/media.css';

// Replace these example paths with your own image URLs.
const images = [
  {id: 'parcel', src: './assets/gallery-art/parcel.svg', alt: 'بستهٔ مقوایی مهروموم‌شده', caption: 'سفارش بسته‌بندی‌شده'},
  {id: 'warehouse', src: './assets/gallery-art/warehouse.svg', alt: 'ورودی انبار با در بارگیری', caption: 'انبار مرکزی'},
  {id: 'van', src: './assets/gallery-art/van.svg', alt: 'خودروی حمل سفارش', caption: 'دریافت توسط پیک'},
];

export function ImageGalleryDemo() {
  return <div lang="fa" dir="rtl" data-example="image-gallery">
    <BaftImageGallery label="تصاویر سفارش" locale="fa" images={images}/>
  </div>;
}
`,$=`import {Component} from '@angular/core';
import {BaftImageGalleryComponent} from '../../angular';

// Load styles/tokens.css and styles/media.css globally. Replace the example image paths.
@Component({
  selector: 'app-docs-image-gallery-demo', standalone: true, imports: [BaftImageGalleryComponent],
  template: \`
    <div lang="fa" dir="rtl" data-example="image-gallery">
      <baft-image-gallery label="تصاویر سفارش" locale="fa" [images]="images"/>
    </div>
  \`,
})
export class ImageGalleryDemo {
  readonly images = [
  {id: 'parcel', src: './assets/gallery-art/parcel.svg', alt: 'بستهٔ مقوایی مهروموم‌شده', caption: 'سفارش بسته‌بندی‌شده'},
  {id: 'warehouse', src: './assets/gallery-art/warehouse.svg', alt: 'ورودی انبار با در بارگیری', caption: 'انبار مرکزی'},
  {id: 'van', src: './assets/gallery-art/van.svg', alt: 'خودروی حمل سفارش', caption: 'دریافت توسط پیک'},
  ];
}
`,V=[{id:"parcel",src:"./assets/gallery-art/parcel.svg",alt:"Sealed cardboard parcel",caption:"Packed order"},{id:"warehouse",src:"./assets/gallery-art/warehouse.svg",alt:"Warehouse entrance with a loading door",caption:"Central warehouse"},{id:"van",src:"./assets/gallery-art/van.svg",alt:"Delivery van with two wheels",caption:"Courier pickup"}];function U(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"image-gallery",children:e.jsx(A,{label:"Order photos",locale:"en",images:V})})}const W=`import {BaftImageGallery} from '../../react';
import '../../styles/tokens.css';
import '../../styles/media.css';

// Replace these example paths with your own image URLs.
const images = [
  {id: 'parcel', src: './assets/gallery-art/parcel.svg', alt: 'Sealed cardboard parcel', caption: 'Packed order'},
  {id: 'warehouse', src: './assets/gallery-art/warehouse.svg', alt: 'Warehouse entrance with a loading door', caption: 'Central warehouse'},
  {id: 'van', src: './assets/gallery-art/van.svg', alt: 'Delivery van with two wheels', caption: 'Courier pickup'},
];

export function ImageGalleryDemo() {
  return <div lang="en" dir="ltr" data-example="image-gallery">
    <BaftImageGallery label="Order photos" locale="en" images={images}/>
  </div>;
}
`,M=`import {Component} from '@angular/core';
import {BaftImageGalleryComponent} from '../../angular';

// Load styles/tokens.css and styles/media.css globally. Replace the example image paths.
@Component({
  selector: 'app-docs-image-gallery-demo', standalone: true, imports: [BaftImageGalleryComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="image-gallery">
      <baft-image-gallery label="Order photos" locale="en" [images]="images"/>
    </div>
  \`,
})
export class ImageGalleryDemo {
  readonly images = [
  {id: 'parcel', src: './assets/gallery-art/parcel.svg', alt: 'Sealed cardboard parcel', caption: 'Packed order'},
  {id: 'warehouse', src: './assets/gallery-art/warehouse.svg', alt: 'Warehouse entrance with a loading door', caption: 'Central warehouse'},
  {id: 'van', src: './assets/gallery-art/van.svg', alt: 'Delivery van with two wheels', caption: 'Courier pickup'},
  ];
}
`;function H(){const[t,a]=i.useState(!1);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"empty-state",children:t?e.jsx("p",{role:"status",children:"سفارش ساخته شد"}):e.jsx(k,{title:"هنوز سفارشی ثبت نشده",description:"برای پیگیری ارسال، یک سفارش بسازید.",primary:{label:"ساخت سفارش"},onPrimaryAction:()=>a(!0)})})}const q=`import {useState} from 'react';
import {BaftEmptyState} from '../../react';
import '../../styles/tokens.css';
import '../../styles/media.css';

export function EmptyStateDemo() {
  const [created, setCreated] = useState(false);
  return <div lang="fa" dir="rtl" data-example="empty-state">
    {created ? <p role="status">سفارش ساخته شد</p> : <BaftEmptyState title="هنوز سفارشی ثبت نشده" description="برای پیگیری ارسال، یک سفارش بسازید."
      primary={{label: 'ساخت سفارش'}} onPrimaryAction={() => setCreated(true)}/>}
  </div>;
}
`,Z=`import {Component, signal} from '@angular/core';
import {BaftEmptyStateComponent} from '../../angular';

// Load styles/tokens.css and styles/media.css globally.
@Component({
  selector: 'app-docs-empty-state-demo', standalone: true, imports: [BaftEmptyStateComponent],
  template: \`
    <div lang="fa" dir="rtl" data-example="empty-state">
      @if (created()) { <p role="status">سفارش ساخته شد</p> }
      @else { <baft-empty-state title="هنوز سفارشی ثبت نشده" description="برای پیگیری ارسال، یک سفارش بسازید." [primary]="primary" (primaryAction)="created.set(true)"/> }
    </div>
  \`,
})
export class EmptyStateDemo {
  readonly created = signal(false);
  readonly primary = {label: 'ساخت سفارش'};
}
`;function z(){const[t,a]=i.useState(!1);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"empty-state",children:t?e.jsx("p",{role:"status",children:"Order created"}):e.jsx(k,{title:"No orders yet",description:"Create an order to start tracking deliveries.",primary:{label:"Create order"},onPrimaryAction:()=>a(!0)})})}const F=`import {useState} from 'react';
import {BaftEmptyState} from '../../react';
import '../../styles/tokens.css';
import '../../styles/media.css';

export function EmptyStateDemo() {
  const [created, setCreated] = useState(false);
  return <div lang="en" dir="ltr" data-example="empty-state">
    {created ? <p role="status">Order created</p> : <BaftEmptyState title="No orders yet" description="Create an order to start tracking deliveries."
      primary={{label: 'Create order'}} onPrimaryAction={() => setCreated(true)}/>}
  </div>;
}
`,J=`import {Component, signal} from '@angular/core';
import {BaftEmptyStateComponent} from '../../angular';

// Load styles/tokens.css and styles/media.css globally.
@Component({
  selector: 'app-docs-empty-state-demo', standalone: true, imports: [BaftEmptyStateComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="empty-state">
      @if (created()) { <p role="status">Order created</p> }
      @else { <baft-empty-state title="No orders yet" description="Create an order to start tracking deliveries." [primary]="primary" (primaryAction)="created.set(true)"/> }
    </div>
  \`,
})
export class EmptyStateDemo {
  readonly created = signal(false);
  readonly primary = {label: 'Create order'};
}
`,p=(t,a,r,o="ref-docs-display-example")=>({preview:e.jsx("div",{className:o,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}),n=(t,a,r,o)=>({name:t,values:a,description:r,descriptionEn:o}),b=[n("label / images","string / readonly BaftGalleryImage[]","نام گالری و تصاویر با شناسه، نشانی و متن جایگزین را بدهید. caption اختیاری است.","Provide a gallery name and images with an ID, URL and alternative text. Captions are optional."),n("locale / zoomable","string / boolean","زبان و امکان باز کردن تصویر بزرگ را تعیین کنید. پیش‌فرض باز کردن تصویر فعال است.","Set the language and whether images can open in a modal. Preview is enabled by default."),n("defaultIndex","number","اندیس آغازین در حالت کنترل‌نشده را تعیین کنید.","Set the initial index in uncontrolled mode.")],y=[n("title / description","string / string","عنوان روشن و توضیح کوتاه برای وضعیت خالی بدهید.","Provide a clear title and a short explanation of the empty state."),n("headingLevel / showIcon","number / boolean","سطح عنوان را با ساختار صفحه هماهنگ کنید. آیکون تزئینی به‌صورت پیش‌فرض دیده می‌شود.","Match the heading level to the page structure. The decorative icon is shown by default."),n("primary / secondary","BaftEmptyAction","هر اقدام label و در صورت نیاز href دارد. بدون href، اقدام به شکل دکمه نمایش داده می‌شود.","Each action has a label and optional href. Actions without href render as buttons.")],Je={usage:"تصاویر را با متن جایگزین و عنوان اختیاری نمایش دهید. کاربر می‌تواند از بندانگشتی‌ها یا دکمه‌ها میان تصاویر حرکت کند و پیش‌نمایش بزرگ را باز کند.",accessibility:"کلیدهای جهت‌دار روی بندانگشتی‌ها با جهت خواندن هماهنگ‌اند. Escape پنجره را می‌بندد و تمرکز به دکمهٔ بازکننده برمی‌گردد. خطای بارگذاری تصویر با متن اعلام می‌شود.",example:{...p(G,T,$),english:p(U,W,M)},frameworkApi:{React:{component:"BaftImageGallery",members:[...b,n("index / onIndexChange","number / callback","اندیس را از برنامه کنترل کنید.","Control the selected index from the host.")]},Angular:{component:"BaftImageGalleryComponent",selector:"baft-image-gallery",members:[...b,n("index / indexChange","number / output","اندیس را با ورودی و خروجی کنترل کنید.","Control the index with the input and output.")]},Vue:{component:"BaftImageGallery",members:[...b,n("v-model:index","number","اندیس را با v-model کنترل کنید.","Bind the index with v-model:index.")]}}},Ke={usage:"دلیل نبود محتوا و اقدام بعدی را به‌روشنی نمایش دهید. برای وضعیت‌های بارگیری و خطا از کنترل‌های وضعیت داده استفاده کنید.",accessibility:"عنوان یک heading بومی است. اقدامات با دکمه یا پیوند بومی اجرا می‌شوند و آیکون تزئینی برای فناوری کمکی پنهان است.",example:{...p(H,q,Z,"ref-docs-feedback-example"),english:p(z,F,J,"ref-docs-feedback-example")},frameworkApi:{React:{component:"BaftEmptyState",members:[...y,n("onPrimaryAction / onSecondaryAction","callback","برای اقدام‌های دکمه‌ای تابع بدهید.","Provide callbacks for button actions.")]},Angular:{component:"BaftEmptyStateComponent",selector:"baft-empty-state",members:[...y,n("primaryAction / secondaryAction","output","رویداد اقدام دکمه‌ای را دریافت کنید.","Listen for button action outputs.")]},Vue:{component:"BaftEmptyState",members:[...y,n("primary-action / secondary-action","event","رویداد اقدام دکمه‌ای را دریافت کنید.","Listen for button action events.")]}}},K=["ماه قبل","این ماه"],Q=[{label:"شمال",start:32,end:48},{label:"جنوب",start:42,end:35},{label:"غرب",start:25,end:37}];function X(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(R,{label:"سفارش‌ها به تفکیک منطقه",locale:"fa",periods:K,series:Q})})}const Y=`import {BaftSlopeChart, type BaftSlopeSeries} from '../../react';

const periods = ["ماه قبل","این ماه"] as const;
const series: readonly BaftSlopeSeries[] = [
  {
    "label": "شمال",
    "start": 32,
    "end": 48
  },
  {
    "label": "جنوب",
    "start": 42,
    "end": 35
  },
  {
    "label": "غرب",
    "start": 25,
    "end": 37
  }
];

export function SlopeChartDemo() {
  return <div lang="fa" dir="rtl"><BaftSlopeChart label="سفارش‌ها به تفکیک منطقه" locale="fa" periods={periods} series={series}/></div>;
}
`,_=`import {Component} from '@angular/core';
import {BaftSlopeChartComponent, type BaftSlopeSeries} from '../../angular';

@Component({selector: 'app-docs-slope-chart-fa', standalone: true, imports: [BaftSlopeChartComponent],
  template: \`<div lang="fa" dir="rtl"><baft-slope-chart label="سفارش‌ها به تفکیک منطقه" locale="fa" [periods]="periods" [series]="series"/></div>\`})
export class SlopeChartDemoComponent {
  readonly periods = ["ماه قبل","این ماه"] as const;
  readonly series: readonly BaftSlopeSeries[] = [
    {
      "label": "شمال",
      "start": 32,
      "end": 48
    },
    {
      "label": "جنوب",
      "start": 42,
      "end": 35
    },
    {
      "label": "غرب",
      "start": 25,
      "end": 37
    }
  ];
}
`,ee=["Last month","This month"],te=[{label:"North",start:32,end:48},{label:"South",start:42,end:35},{label:"West",start:25,end:37}];function ae(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(R,{label:"Orders by region",locale:"en",periods:ee,series:te})})}const re=`import {BaftSlopeChart, type BaftSlopeSeries} from '../../react';

const periods = ["Last month","This month"] as const;
const series: readonly BaftSlopeSeries[] = [
  {
    "label": "North",
    "start": 32,
    "end": 48
  },
  {
    "label": "South",
    "start": 42,
    "end": 35
  },
  {
    "label": "West",
    "start": 25,
    "end": 37
  }
];

export function SlopeChartDemo() {
  return <div lang="en" dir="ltr"><BaftSlopeChart label="Orders by region" locale="en" periods={periods} series={series}/></div>;
}
`,oe=`import {Component} from '@angular/core';
import {BaftSlopeChartComponent, type BaftSlopeSeries} from '../../angular';

@Component({selector: 'app-docs-slope-chart-en', standalone: true, imports: [BaftSlopeChartComponent],
  template: \`<div lang="en" dir="ltr"><baft-slope-chart label="Orders by region" locale="en" [periods]="periods" [series]="series"/></div>\`})
export class SlopeChartDemoComponent {
  readonly periods = ["Last month","This month"] as const;
  readonly series: readonly BaftSlopeSeries[] = [
    {
      "label": "North",
      "start": 32,
      "end": 48
    },
    {
      "label": "South",
      "start": 42,
      "end": 35
    },
    {
      "label": "West",
      "start": 25,
      "end": 37
    }
  ];
}
`;function ne(){const t=Date.parse("2026-03-25T12:00:00Z"),[a,r]=i.useState(t-72e5);return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(j,{label:"داده‌های سفارش",locale:"fa",state:"synced",now:t,lastSyncedAt:a,staleAfterMs:36e5,announce:!0,retryable:!0,onRetry:()=>r(t)})})}const se=`import {useState} from 'react';
import {BaftSyncStatus} from '../../react';

export function SyncStatusDemo() {
  const now = Date.parse('2026-03-25T12:00:00Z'), [last, setLast] = useState(now - 7200000);
  return <div lang="fa" dir="rtl"><BaftSyncStatus label="داده‌های سفارش" locale="fa" state="synced" now={now}
    lastSyncedAt={last} staleAfterMs={3600000} announce retryable onRetry={() => setLast(now)}/></div>;
}
`,le=`import {Component, signal} from '@angular/core';
import {BaftSyncStatusComponent} from '../../angular';

@Component({selector: 'app-docs-sync-status-fa', standalone: true, imports: [BaftSyncStatusComponent],
  template: \`<div lang="fa" dir="rtl"><baft-sync-status label="داده‌های سفارش" locale="fa" state="synced" [now]="now"
    [lastSyncedAt]="last()" [staleAfterMs]="3600000" announce retryable (retry)="last.set(now)"/></div>\`})
export class SyncStatusDemoComponent {
  readonly now = Date.parse('2026-03-25T12:00:00Z');
  readonly last = signal(this.now - 7200000);
}
`;function ie(){const t=Date.parse("2026-03-25T12:00:00Z"),[a,r]=i.useState(t-72e5);return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(j,{label:"Order data",locale:"en",state:"synced",now:t,lastSyncedAt:a,staleAfterMs:36e5,announce:!0,retryable:!0,onRetry:()=>r(t)})})}const de=`import {useState} from 'react';
import {BaftSyncStatus} from '../../react';

export function SyncStatusDemo() {
  const now = Date.parse('2026-03-25T12:00:00Z'), [last, setLast] = useState(now - 7200000);
  return <div lang="en" dir="ltr"><BaftSyncStatus label="Order data" locale="en" state="synced" now={now}
    lastSyncedAt={last} staleAfterMs={3600000} announce retryable onRetry={() => setLast(now)}/></div>;
}
`,ce=`import {Component, signal} from '@angular/core';
import {BaftSyncStatusComponent} from '../../angular';

@Component({selector: 'app-docs-sync-status-en', standalone: true, imports: [BaftSyncStatusComponent],
  template: \`<div lang="en" dir="ltr"><baft-sync-status label="Order data" locale="en" state="synced" [now]="now"
    [lastSyncedAt]="last()" [staleAfterMs]="3600000" announce retryable (retry)="last.set(now)"/></div>\`})
export class SyncStatusDemoComponent {
  readonly now = Date.parse('2026-03-25T12:00:00Z');
  readonly last = signal(this.now - 7200000);
}
`,u=(t,a,r,o,d=!1)=>({preview:e.jsx("div",{className:`ref-docs-${o}-example`,lang:d?"en":"fa",dir:d?"ltr":"rtl",children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}),l=(t,a,r,o)=>({name:t,values:a,description:r,descriptionEn:o}),h=[l("periods / series","readonly [string, string] / readonly BaftSlopeSeries[]","دو دورهٔ متمایز و حداکثر چهار مجموعه با label، start و end بدهید. مقدار null یعنی داده موجود نیست.","Provide two distinct periods and up to four series with label, start and end. Null denotes a missing observation."),l("label / locale / dir","string / string / 'rtl' | 'ltr'","عنوان، زبان و جهت اختیاری نمودار را تنظیم کنید.","Set the chart title, locale and optional reading direction.")],x=[l("label","string","نام قابل خواندن منبع داده را مشخص کنید.","Name the data source for the status and retry control."),l("state / now","'synced' | 'syncing' | 'offline' | 'error' / number","وضعیت و زمان مرجع بر حسب میلی‌ثانیه را بدهید.","Provide the state and reference time in milliseconds."),l("lastSyncedAt / staleAfterMs","BaftTimeValue / number","زمان آخرین همگام‌سازی و آستانهٔ قدیمی‌شدن اختیاری است.","Optionally provide the last sync time and the age threshold in milliseconds."),l("announce / retryable","boolean / boolean","اعلام تغییر وضعیت و نمایش دکمهٔ تلاش دوباره را فعال کنید. رویداد تلاش را برنامه مدیریت می‌کند.","Opt into status announcements and the retry control. React also requires an onRetry callback to show the control."),l("locale","string","زبان متن و قالب زمان را تنظیم کنید.","Set the language and time formatting locale.")],Qe={usage:"دو دوره را روی یک مقیاس مشترک مقایسه کنید. دادهٔ گمشده با خط به دورهٔ دیگر وصل نمی‌شود.",accessibility:"جدول خوانا مقدار هر دوره را نشان می‌دهد. الگوی خط و رنگ مجموعه‌ها متفاوت است.",example:{...u(X,Y,_,"display"),english:u(ae,re,oe,"display",!0)},frameworkApi:{React:{component:"BaftSlopeChart",members:h},Angular:{component:"BaftSlopeChartComponent",selector:"baft-slope-chart",members:h},Vue:{component:"BaftSlopeChart",members:h}}},Xe={usage:"وضعیت همگام‌سازی را نمایش دهید. زمان مرجع را از برنامه بدهید تا نمایش و تشخیص دادهٔ قدیمی قابل پیش‌بینی باشد.",accessibility:"وضعیت با متن و نشانه بیان می‌شود. با announce می‌توان تغییر وضعیت را اعلام کرد. دکمهٔ غیرفعال تلاش دوباره از ترتیب Tab خارج می‌شود.",example:{...u(ne,se,le,"feedback"),english:u(ie,de,ce,"feedback",!0)},frameworkApi:{React:{component:"BaftSyncStatus",members:[...x,l("onRetry","() => void","عملیات تلاش مجدد را اجرا کنید.","Handle the retry action.")]},Angular:{component:"BaftSyncStatusComponent",selector:"baft-sync-status",members:[...x,l("retry","output<void>","رویداد تلاش مجدد را مدیریت کنید.","Handle the retry event.")]},Vue:{component:"BaftSyncStatus",members:[...x,l("retry","emit","رویداد تلاش مجدد را مدیریت کنید.","Handle the retry event.")]}}},me=[{label:"شمال",from:32,to:48},{label:"جنوب",from:42,to:35},{label:"غرب",from:25,to:37}];function pe(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(E,{label:"سفارش‌ها به تفکیک منطقه",locale:"fa",fromLabel:"ماه قبل",toLabel:"این ماه",points:me})})}const ue=`import {BaftDumbbellChart, type BaftDumbbellPoint} from '../../react';

const points: readonly BaftDumbbellPoint[] = [
  {
    "label": "شمال",
    "from": 32,
    "to": 48
  },
  {
    "label": "جنوب",
    "from": 42,
    "to": 35
  },
  {
    "label": "غرب",
    "from": 25,
    "to": 37
  }
];

export function DumbbellChartDemo() {
  return <div lang="fa" dir="rtl"><BaftDumbbellChart label="سفارش‌ها به تفکیک منطقه" locale="fa"
    fromLabel="ماه قبل" toLabel="این ماه" points={points}/></div>;
}
`,fe=`import {Component} from '@angular/core';
import {BaftDumbbellChartComponent, type BaftDumbbellPoint} from '../../angular';

@Component({selector: 'app-docs-dumbbell-chart-fa', standalone: true, imports: [BaftDumbbellChartComponent],
  template: \`<div lang="fa" dir="rtl"><baft-dumbbell-chart label="سفارش‌ها به تفکیک منطقه" locale="fa"
    fromLabel="ماه قبل" toLabel="این ماه" [points]="points"/></div>\`})
export class DumbbellChartDemoComponent {
  readonly points: readonly BaftDumbbellPoint[] = [
  {
    "label": "شمال",
    "from": 32,
    "to": 48
  },
  {
    "label": "جنوب",
    "from": 42,
    "to": 35
  },
  {
    "label": "غرب",
    "from": 25,
    "to": 37
  }
];
}
`,ge=[{label:"North",from:32,to:48},{label:"South",from:42,to:35},{label:"West",from:25,to:37}];function be(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(E,{label:"Orders by region",locale:"en",fromLabel:"Last month",toLabel:"This month",points:ge})})}const ye=`import {BaftDumbbellChart, type BaftDumbbellPoint} from '../../react';

const points: readonly BaftDumbbellPoint[] = [
  {
    "label": "North",
    "from": 32,
    "to": 48
  },
  {
    "label": "South",
    "from": 42,
    "to": 35
  },
  {
    "label": "West",
    "from": 25,
    "to": 37
  }
];

export function DumbbellChartDemo() {
  return <div lang="en" dir="ltr"><BaftDumbbellChart label="Orders by region" locale="en"
    fromLabel="Last month" toLabel="This month" points={points}/></div>;
}
`,he=`import {Component} from '@angular/core';
import {BaftDumbbellChartComponent, type BaftDumbbellPoint} from '../../angular';

@Component({selector: 'app-docs-dumbbell-chart-en', standalone: true, imports: [BaftDumbbellChartComponent],
  template: \`<div lang="en" dir="ltr"><baft-dumbbell-chart label="Orders by region" locale="en"
    fromLabel="Last month" toLabel="This month" [points]="points"/></div>\`})
export class DumbbellChartDemoComponent {
  readonly points: readonly BaftDumbbellPoint[] = [
  {
    "label": "North",
    "from": 32,
    "to": 48
  },
  {
    "label": "South",
    "from": 42,
    "to": 35
  },
  {
    "label": "West",
    "from": 25,
    "to": 37
  }
];
}
`,xe=[{id:"1",title:"سفارش آماده است",description:"سفارش ۱۰۴۲ آمادهٔ تحویل است.",read:!1,createdAt:17744328e5},{id:"2",title:"موجودی به‌روز شد",read:!1,createdAt:17744292e5},{id:"3",title:"گزارش خروجی گرفته شد",read:!0,createdAt:17744256e5}];function Ce(){const[t,a]=i.useState(xe);return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(L,{label:"اعلان‌های اخیر",locale:"fa",now:177444e7,items:t,onReadChange:({ids:r,read:o})=>a(d=>d.map(m=>r.includes(m.id)?{...m,read:o}:m))})})}const ve=`import {useState} from 'react';
import {BaftNotificationInbox, type BaftInboxItem} from '../../react';

const initial: readonly BaftInboxItem[] = [
  {
    "id": "1",
    "title": "سفارش آماده است",
    "description": "سفارش ۱۰۴۲ آمادهٔ تحویل است.",
    "read": false,
    "createdAt": 1774432800000
  },
  {
    "id": "2",
    "title": "موجودی به‌روز شد",
    "read": false,
    "createdAt": 1774429200000
  },
  {
    "id": "3",
    "title": "گزارش خروجی گرفته شد",
    "read": true,
    "createdAt": 1774425600000
  }
];

export function NotificationInboxDemo() {
  const [items, setItems] = useState(initial);
  return <div lang="fa" dir="rtl"><BaftNotificationInbox label="اعلان‌های اخیر" locale="fa"
    now={1774440000000} items={items} onReadChange={({ids, read}) =>
      setItems(current => current.map(item => ids.includes(item.id) ? {...item, read} : item))}/></div>;
}
`,Se=`import {Component, signal} from '@angular/core';
import {BaftNotificationInboxComponent, type BaftInboxItem} from '../../angular';

@Component({selector: 'app-docs-notification-inbox-fa', standalone: true, imports: [BaftNotificationInboxComponent],
  template: \`<div lang="fa" dir="rtl"><baft-notification-inbox label="اعلان‌های اخیر" locale="fa"
    [now]="1774440000000" [items]="items()" (readChange)="update($event)"/></div>\`})
export class NotificationInboxDemoComponent {
  readonly items = signal<readonly BaftInboxItem[]>([
  {
    "id": "1",
    "title": "سفارش آماده است",
    "description": "سفارش ۱۰۴۲ آمادهٔ تحویل است.",
    "read": false,
    "createdAt": 1774432800000
  },
  {
    "id": "2",
    "title": "موجودی به‌روز شد",
    "read": false,
    "createdAt": 1774429200000
  },
  {
    "id": "3",
    "title": "گزارش خروجی گرفته شد",
    "read": true,
    "createdAt": 1774425600000
  }
]);
  update({ids, read}: {ids: readonly string[]; read: boolean}) {
    this.items.update(current => current.map(item => ids.includes(item.id) ? {...item, read} : item));
  }
}
`,we=[{id:"1",title:"Order ready",description:"Order 1042 is ready for pickup.",read:!1,createdAt:17744328e5},{id:"2",title:"Stock updated",read:!1,createdAt:17744292e5},{id:"3",title:"Report exported",read:!0,createdAt:17744256e5}];function Be(){const[t,a]=i.useState(we);return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(L,{label:"Recent notifications",locale:"en",now:177444e7,items:t,onReadChange:({ids:r,read:o})=>a(d=>d.map(m=>r.includes(m.id)?{...m,read:o}:m))})})}const De=`import {useState} from 'react';
import {BaftNotificationInbox, type BaftInboxItem} from '../../react';

const initial: readonly BaftInboxItem[] = [
  {
    "id": "1",
    "title": "Order ready",
    "description": "Order 1042 is ready for pickup.",
    "read": false,
    "createdAt": 1774432800000
  },
  {
    "id": "2",
    "title": "Stock updated",
    "read": false,
    "createdAt": 1774429200000
  },
  {
    "id": "3",
    "title": "Report exported",
    "read": true,
    "createdAt": 1774425600000
  }
];

export function NotificationInboxDemo() {
  const [items, setItems] = useState(initial);
  return <div lang="en" dir="ltr"><BaftNotificationInbox label="Recent notifications" locale="en"
    now={1774440000000} items={items} onReadChange={({ids, read}) =>
      setItems(current => current.map(item => ids.includes(item.id) ? {...item, read} : item))}/></div>;
}
`,Ie=`import {Component, signal} from '@angular/core';
import {BaftNotificationInboxComponent, type BaftInboxItem} from '../../angular';

@Component({selector: 'app-docs-notification-inbox-en', standalone: true, imports: [BaftNotificationInboxComponent],
  template: \`<div lang="en" dir="ltr"><baft-notification-inbox label="Recent notifications" locale="en"
    [now]="1774440000000" [items]="items()" (readChange)="update($event)"/></div>\`})
export class NotificationInboxDemoComponent {
  readonly items = signal<readonly BaftInboxItem[]>([
  {
    "id": "1",
    "title": "Order ready",
    "description": "Order 1042 is ready for pickup.",
    "read": false,
    "createdAt": 1774432800000
  },
  {
    "id": "2",
    "title": "Stock updated",
    "read": false,
    "createdAt": 1774429200000
  },
  {
    "id": "3",
    "title": "Report exported",
    "read": true,
    "createdAt": 1774425600000
  }
]);
  update({ids, read}: {ids: readonly string[]; read: boolean}) {
    this.items.update(current => current.map(item => ids.includes(item.id) ? {...item, read} : item));
  }
}
`,f=(t,a,r,o,d=!1)=>({preview:e.jsx("div",{className:`ref-docs-${o}-example`,lang:d?"en":"fa",dir:d?"ltr":"rtl",children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}),c=(t,a,r,o)=>({name:t,values:a,description:r,descriptionEn:o}),C=[c("label / fromLabel / toLabel","string","عنوان نمودار و نام دو مقدار را مشخص کنید.","Name the chart and both observations."),c("points","readonly BaftDumbbellPoint[]","هر دسته label، from و to دارد. مقدار null نشان‌دهندهٔ دادهٔ گمشده است.","Each category has a label, from and to. Use null for missing observations."),c("locale / dir","string / 'rtl' | 'ltr'","زبان و جهت اختیاری نمودار را مشخص کنید.","Set the locale and optional reading direction.")],v=[c("label / now","string / number","عنوان صندوق و زمان مرجع بر حسب میلی‌ثانیه را بدهید.","Provide a label and reference time in milliseconds."),c("items","readonly BaftInboxItem[]","هر اعلان شناسهٔ یکتا، عنوان، وضعیت خواندن و توضیح یا زمان اختیاری دارد.","Each notification has a unique ID, title, read state and optional description or timestamp."),c("locale","string","زبان متن و قالب زمان را تنظیم کنید.","Set the language and time formatting locale.")],Ye={usage:"دو مقدار را برای هر دسته روی یک مقیاس مشترک مقایسه کنید. مقدار گمشده بدون اتصال نمایش داده می‌شود.",accessibility:"نام و مقدار هر مشاهده به‌صورت متن ارائه می‌شود. شکل دو نشانگر متفاوت است.",example:{...f(pe,ue,fe,"display"),english:f(be,ye,he,"display",!0)},frameworkApi:{React:{component:"BaftDumbbellChart",members:C},Angular:{component:"BaftDumbbellChartComponent",selector:"baft-dumbbell-chart",members:C},Vue:{component:"BaftDumbbellChart",members:C}}},_e={usage:"اعلان‌ها را فیلتر کنید و تغییر وضعیت خواندن را در برنامه ذخیره کنید. شناسه‌های درخواست‌شده را با داده‌های تازه به‌روز کنید.",accessibility:"دکمه‌های فیلتر وضعیت انتخاب را اعلام می‌کنند. پس از خواندن اعلان در نمای خوانده‌نشده، فوکوس به فیلتر برمی‌گردد.",example:{...f(Ce,ve,Se,"feedback"),english:f(Be,De,Ie,"feedback",!0)},frameworkApi:{React:{component:"BaftNotificationInbox",members:[...v,c("onReadChange","(change) => void","درخواست تغییر وضعیت شناسه‌ها را مدیریت کنید.","Handle the requested read state for the supplied IDs.")]},Angular:{component:"BaftNotificationInboxComponent",selector:"baft-notification-inbox",members:[...v,c("readChange","output","درخواست تغییر وضعیت شناسه‌ها را مدیریت کنید.","Handle the requested read state for the supplied IDs.")]},Vue:{component:"BaftNotificationInbox",members:[...v,c("readChange","emit","درخواست تغییر وضعیت شناسه‌ها را مدیریت کنید.","Handle the requested read state for the supplied IDs.")]}}},Ae=[{id:"1",title:"ثبت سفارش",description:"سفارش ثبت شد."},{id:"2",title:"آماده‌سازی",description:"مرسوله در حال آماده‌سازی است."},{id:"3",title:"ارسال",description:"مرسوله به پیک تحویل شد."}];function ke(){const[t,a]=i.useState(0);return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(O,{label:"پیگیری ارسال",locale:"fa",slides:Ae,index:t,onIndexChange:a})})}const Re=[{id:"1",title:"Order placed",description:"The order was received."},{id:"2",title:"Preparing",description:"The shipment is being prepared."},{id:"3",title:"Dispatched",description:"The courier has the shipment."}];function je(){const[t,a]=i.useState(0);return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(O,{label:"Delivery updates",locale:"en",slides:Re,index:t,onIndexChange:a})})}const Ee=`import {useState} from 'react';
import {BaftCarousel, type BaftCarouselSlide} from '../../react';
import '../../styles/tokens.css';
import '../../styles/carousel.css';

const slides: readonly BaftCarouselSlide[] = [
  {
    "id": "1",
    "title": "ثبت سفارش",
    "description": "سفارش ثبت شد."
  },
  {
    "id": "2",
    "title": "آماده‌سازی",
    "description": "مرسوله در حال آماده‌سازی است."
  },
  {
    "id": "3",
    "title": "ارسال",
    "description": "مرسوله به پیک تحویل شد."
  }
];

export function CarouselDemo() {
  const [index, setIndex] = useState(0);
  return <div lang="fa" dir="rtl">
    <BaftCarousel label="پیگیری ارسال" locale="fa" slides={slides} index={index} onIndexChange={setIndex}/>
  </div>;
}
`,Le=`import {Component} from '@angular/core';
import {BaftCarouselComponent, type BaftCarouselSlide} from '../../angular';

// Load styles/tokens.css and styles/carousel.css globally.
@Component({
  selector: 'app-carousel-demo', standalone: true, imports: [BaftCarouselComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: \`<baft-carousel label="پیگیری ارسال" locale="fa" [slides]="slides" [(index)]="index" />\`,
})
export class CarouselDemo {
  readonly slides: readonly BaftCarouselSlide[] = [
  {
    "id": "1",
    "title": "ثبت سفارش",
    "description": "سفارش ثبت شد."
  },
  {
    "id": "2",
    "title": "آماده‌سازی",
    "description": "مرسوله در حال آماده‌سازی است."
  },
  {
    "id": "3",
    "title": "ارسال",
    "description": "مرسوله به پیک تحویل شد."
  }
];
  index = 0;
}
`,Oe=`import {useState} from 'react';
import {BaftCarousel, type BaftCarouselSlide} from '../../react';
import '../../styles/tokens.css';
import '../../styles/carousel.css';

const slides: readonly BaftCarouselSlide[] = [
  {
    "id": "1",
    "title": "Order placed",
    "description": "The order was received."
  },
  {
    "id": "2",
    "title": "Preparing",
    "description": "The shipment is being prepared."
  },
  {
    "id": "3",
    "title": "Dispatched",
    "description": "The courier has the shipment."
  }
];

export function CarouselDemo() {
  const [index, setIndex] = useState(0);
  return <div lang="en" dir="ltr">
    <BaftCarousel label="Delivery updates" locale="en" slides={slides} index={index} onIndexChange={setIndex}/>
  </div>;
}
`,Ne=`import {Component} from '@angular/core';
import {BaftCarouselComponent, type BaftCarouselSlide} from '../../angular';

// Load styles/tokens.css and styles/carousel.css globally.
@Component({
  selector: 'app-carousel-demo-en', standalone: true, imports: [BaftCarouselComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: \`<baft-carousel label="Delivery updates" locale="en" [slides]="slides" [(index)]="index" />\`,
})
export class CarouselEnglishDemo {
  readonly slides: readonly BaftCarouselSlide[] = [
  {
    "id": "1",
    "title": "Order placed",
    "description": "The order was received."
  },
  {
    "id": "2",
    "title": "Preparing",
    "description": "The shipment is being prepared."
  },
  {
    "id": "3",
    "title": "Dispatched",
    "description": "The courier has the shipment."
  }
];
  index = 0;
}
`;function Pe(){const[t,a]=i.useState(!1);return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(I,{"aria-haspopup":"dialog","data-dialog-trigger":"drawer",onClick:()=>a(!0),children:"مشاهدهٔ جزئیات سفارش"}),t&&e.jsx(N,{title:"جزئیات سفارش",locale:"fa",onDismiss:()=>a(!1),children:e.jsx("p",{children:"سفارش ۱۰۴۲ آمادهٔ ارسال است."})})]})}function Ge(){const[t,a]=i.useState(!1);return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx(I,{"aria-haspopup":"dialog","data-dialog-trigger":"drawer",onClick:()=>a(!0),children:"View order details"}),t&&e.jsx(N,{title:"Order details",locale:"en",onDismiss:()=>a(!1),children:e.jsx("p",{children:"Order 1042 is ready for delivery."})})]})}const Te=`import {useState} from 'react';
import {BaftDrawer, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/feedback.css';

export function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return <div lang="fa" dir="rtl">
    <Button aria-haspopup="dialog" data-dialog-trigger="drawer" onClick={() => setOpen(true)}>مشاهدهٔ جزئیات سفارش</Button>
    {open && <BaftDrawer title="جزئیات سفارش" locale="fa" onDismiss={() => setOpen(false)}>
      <p>سفارش ۱۰۴۲ آمادهٔ ارسال است.</p>
    </BaftDrawer>}
  </div>;
}
`,$e=`import {Component, signal} from '@angular/core';
import {BaftDrawerComponent, UiButtonComponent} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/feedback.css globally.
@Component({
  selector: 'app-drawer-demo', standalone: true, imports: [BaftDrawerComponent, UiButtonComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: \`<button app-button type="button" aria-haspopup="dialog" (click)="open.set(true)">مشاهدهٔ جزئیات سفارش</button>
    @if (open()) {
      <baft-drawer heading="جزئیات سفارش" locale="fa" (dismissed)="open.set(false)">
        <p>سفارش ۱۰۴۲ آمادهٔ ارسال است.</p>
      </baft-drawer>
    }\`,
})
export class DrawerDemo {
  readonly open = signal(false);
}
`,Ve=`import {useState} from 'react';
import {BaftDrawer, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/feedback.css';

export function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return <div lang="en" dir="ltr">
    <Button aria-haspopup="dialog" data-dialog-trigger="drawer" onClick={() => setOpen(true)}>View order details</Button>
    {open && <BaftDrawer title="Order details" locale="en" onDismiss={() => setOpen(false)}>
      <p>Order 1042 is ready for delivery.</p>
    </BaftDrawer>}
  </div>;
}
`,Ue=`import {Component, signal} from '@angular/core';
import {BaftDrawerComponent, UiButtonComponent} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/feedback.css globally.
@Component({
  selector: 'app-drawer-demo-en', standalone: true, imports: [BaftDrawerComponent, UiButtonComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: \`<button app-button type="button" aria-haspopup="dialog" (click)="open.set(true)">View order details</button>
    @if (open()) {
      <baft-drawer heading="Order details" locale="en" (dismissed)="open.set(false)">
        <p>Order 1042 is ready for delivery.</p>
      </baft-drawer>
    }\`,
})
export class DrawerEnglishDemo {
  readonly open = signal(false);
}
`;function g(t,a,r,o){return{preview:e.jsx("div",{className:`ref-docs-${o}-example`,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}}const s=(t,a,r,o)=>({name:t,values:a,description:r,descriptionEn:o}),S=[s("label / slides","string / readonly BaftCarouselSlide[]","نام ناحیه و اسلایدهای دارای شناسه و عنوان را بدهید. تصویر و توضیح اختیاری‌اند.","Name the region and provide slides with stable IDs and titles. Images and descriptions are optional."),s("loop / locale","boolean / string","چرخش از انتها به ابتدا و زبان رابط را تعیین کنید. پخش خودکار وجود ندارد.","Set whether navigation wraps and choose the interface language. Slides never advance automatically.")],w=[s("side / locale","'start' | 'end' / string","سمت منطقی پنل و زبان رابط را تعیین کنید. سمت پیش‌فرض انتهاست.","Choose the logical side and interface language. The default side is end."),s("showClose / closeLabel","boolean / string","دکمهٔ بستن را نمایش دهید یا متن آن را تغییر دهید. در صورت پنهان‌کردن دکمه، راه بستن دیگری فراهم کنید.","Show or rename the close button. Provide another way to close the drawer if you hide it.")],We=["اندیس را از صفر کنترل کنید و تغییر را دریافت کنید.","Control the zero-based index and receive changes."],B=(t,a)=>s(t,a,...We),Me=["پس از درخواست بستن، پنل را از صفحه بردارید.","Unmount the drawer when it requests dismissal."],D=(t,a)=>s(t,a,...Me),et={usage:"برای مرور دستی چند اسلاید مرتبط از نمای اسلایدی استفاده کنید. محتوای هر اسلاید باید به‌تنهایی قابل فهم باشد.",accessibility:"دکمه‌های قبلی و بعدی با صفحه‌کلید کار می‌کنند. در ناحیهٔ پیمایش، کلیدهای جهت‌دار با جهت متن هماهنگ‌اند و Home و End به ابتدا و انتها می‌روند. اسلاید فعلی اعلام می‌شود.",example:{...g(ke,Ee,Le,"display"),english:g(je,Oe,Ne,"display")},frameworkApi:{React:{component:"BaftCarousel",members:[...S,B("index / onIndexChange","number / callback"),s("defaultIndex","number","اندیس آغازین در حالت کنترل‌نشده.","Initial index in uncontrolled mode.")]},Angular:{component:"BaftCarouselComponent",selector:"baft-carousel",members:[...S,B("index / indexChange","number / output<number>")]},Vue:{component:"BaftCarousel",members:[...S,B("modelValue / update:modelValue","number / event"),s("defaultIndex","number","اندیس آغازین بدون v-model.","Initial index without v-model.")]}}},tt={usage:"برای جزئیات و اقدام‌های مرتبط که کنار صفحه باز می‌شوند از پنل کناری استفاده کنید. با نمایش کامپوننت پنل باز می‌شود.",accessibility:"عنوان روشن برای پنل بگذارید. فوکوس هنگام بازبودن در پنل می‌ماند و پس از بستن به دکمهٔ آغاز بازمی‌گردد. کلید Escape درخواست بستن می‌دهد.",example:{...g(Pe,Te,$e,"feedback"),english:g(Ge,Ve,Ue,"feedback")},frameworkApi:{React:{component:"BaftDrawer",members:[s("title / children","string / ReactNode","عنوان و محتوای پنل را بدهید.","Provide the title and panel content."),...w,D("onDismiss","callback")]},Angular:{component:"BaftDrawerComponent",selector:"baft-drawer",members:[s("heading / content","string / projected content","عنوان و محتوای پنل را بدهید.","Provide the title and panel content."),...w,D("dismissed","output<void>")]},Vue:{component:"BaftDrawer",members:[s("title / default slot","string / slot","عنوان و محتوای پنل را بدهید.","Provide the title and panel content."),...w,D("dismiss","event")]}}};export{tt as a,Xe as b,et as c,Ye as d,Ke as e,Je as i,_e as n,Qe as s};
