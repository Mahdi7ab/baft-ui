import{r as s,j as a,B as u}from"./index-CBL4dCKd.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{a as m,B as f}from"./carousel-CRtExKDZ.js";const g=[{id:"1",title:"ثبت سفارش",description:"سفارش ثبت شد."},{id:"2",title:"آماده‌سازی",description:"مرسوله در حال آماده‌سازی است."},{id:"3",title:"ارسال",description:"مرسوله به پیک تحویل شد."}];function h(){const[t,e]=s.useState(0);return a.jsx("div",{lang:"fa",dir:"rtl",children:a.jsx(m,{label:"پیگیری ارسال",locale:"fa",slides:g,index:t,onIndexChange:e})})}const C=[{id:"1",title:"Order placed",description:"The order was received."},{id:"2",title:"Preparing",description:"The shipment is being prepared."},{id:"3",title:"Dispatched",description:"The courier has the shipment."}];function x(){const[t,e]=s.useState(0);return a.jsx("div",{lang:"en",dir:"ltr",children:a.jsx(m,{label:"Delivery updates",locale:"en",slides:C,index:t,onIndexChange:e})})}const w=`import {useState} from 'react';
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
`,b=`import {Component} from '@angular/core';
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
`,y=`import {useState} from 'react';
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
`,D=`import {Component} from '@angular/core';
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
`;function B(){const[t,e]=s.useState(!1);return a.jsxs("div",{lang:"fa",dir:"rtl",children:[a.jsx(u,{"aria-haspopup":"dialog","data-dialog-trigger":"drawer",onClick:()=>e(!0),children:"مشاهدهٔ جزئیات سفارش"}),t&&a.jsx(f,{title:"جزئیات سفارش",locale:"fa",onDismiss:()=>e(!1),children:a.jsx("p",{children:"سفارش ۱۰۴۲ آمادهٔ ارسال است."})})]})}function v(){const[t,e]=s.useState(!1);return a.jsxs("div",{lang:"en",dir:"ltr",children:[a.jsx(u,{"aria-haspopup":"dialog","data-dialog-trigger":"drawer",onClick:()=>e(!0),children:"View order details"}),t&&a.jsx(f,{title:"Order details",locale:"en",onDismiss:()=>e(!1),children:a.jsx("p",{children:"Order 1042 is ready for delivery."})})]})}const k=`import {useState} from 'react';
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
`,S=`import {Component, signal} from '@angular/core';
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
`,j=`import {useState} from 'react';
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
`,I=`import {Component, signal} from '@angular/core';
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
`;function o(t,e,n,i){return{preview:a.jsx("div",{className:`ref-docs-${i}-example`,children:a.jsx(t,{})}),snippets:[{framework:"React",code:e},{framework:"Angular",code:n}]}}const r=(t,e,n,i)=>({name:t,values:e,description:n,descriptionEn:i}),l=[r("label / slides","string / readonly BaftCarouselSlide[]","نام ناحیه و اسلایدهای دارای شناسه و عنوان را بدهید. تصویر و توضیح اختیاری‌اند.","Name the region and provide slides with stable IDs and titles. Images and descriptions are optional."),r("loop / locale","boolean / string","چرخش از انتها به ابتدا و زبان رابط را تعیین کنید. پخش خودکار وجود ندارد.","Set whether navigation wraps and choose the interface language. Slides never advance automatically.")],d=[r("side / locale","'start' | 'end' / string","سمت منطقی پنل و زبان رابط را تعیین کنید. سمت پیش‌فرض انتهاست.","Choose the logical side and interface language. The default side is end."),r("showClose / closeLabel","boolean / string","دکمهٔ بستن را نمایش دهید یا متن آن را تغییر دهید. در صورت پنهان‌کردن دکمه، راه بستن دیگری فراهم کنید.","Show or rename the close button. Provide another way to close the drawer if you hide it.")],O=["اندیس را از صفر کنترل کنید و تغییر را دریافت کنید.","Control the zero-based index and receive changes."],c=(t,e)=>r(t,e,...O),R=["پس از درخواست بستن، پنل را از صفحه بردارید.","Unmount the drawer when it requests dismissal."],p=(t,e)=>r(t,e,...R),V={usage:"برای مرور دستی چند اسلاید مرتبط از نمای اسلایدی استفاده کنید. محتوای هر اسلاید باید به‌تنهایی قابل فهم باشد.",accessibility:"دکمه‌های قبلی و بعدی با صفحه‌کلید کار می‌کنند. در ناحیهٔ پیمایش، کلیدهای جهت‌دار با جهت متن هماهنگ‌اند و Home و End به ابتدا و انتها می‌روند. اسلاید فعلی اعلام می‌شود.",example:{...o(h,w,b,"display"),english:o(x,y,D,"display")},frameworkApi:{React:{component:"BaftCarousel",members:[...l,c("index / onIndexChange","number / callback"),r("defaultIndex","number","اندیس آغازین در حالت کنترل‌نشده.","Initial index in uncontrolled mode.")]},Angular:{component:"BaftCarouselComponent",selector:"baft-carousel",members:[...l,c("index / indexChange","number / output<number>")]},Vue:{component:"BaftCarousel",members:[...l,c("modelValue / update:modelValue","number / event"),r("defaultIndex","number","اندیس آغازین بدون v-model.","Initial index without v-model.")]}}},L={usage:"برای جزئیات و اقدام‌های مرتبط که کنار صفحه باز می‌شوند از پنل کناری استفاده کنید. با نمایش کامپوننت پنل باز می‌شود.",accessibility:"عنوان روشن برای پنل بگذارید. فوکوس هنگام بازبودن در پنل می‌ماند و پس از بستن به دکمهٔ آغاز بازمی‌گردد. کلید Escape درخواست بستن می‌دهد.",example:{...o(B,k,S,"feedback"),english:o(v,j,I,"feedback")},frameworkApi:{React:{component:"BaftDrawer",members:[r("title / children","string / ReactNode","عنوان و محتوای پنل را بدهید.","Provide the title and panel content."),...d,p("onDismiss","callback")]},Angular:{component:"BaftDrawerComponent",selector:"baft-drawer",members:[r("heading / content","string / projected content","عنوان و محتوای پنل را بدهید.","Provide the title and panel content."),...d,p("dismissed","output<void>")]},Vue:{component:"BaftDrawer",members:[r("title / default slot","string / slot","عنوان و محتوای پنل را بدهید.","Provide the title and panel content."),...d,p("dismiss","event")]}}};export{V as c,L as d};
