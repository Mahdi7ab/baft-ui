import{r as i,j as e,y as _,B as x,a as Y,S as X,v as J,x as g,X as w,t as Z,q as ee}from"./index-DVKW4oFm.js";import{C as te,Q as ae,N as re,G as se,S as ne,W as ie,P as oe,r as de}from"./index-gafrrkcm.js";import{D as pe}from"./docs-component-guide-Ds2Fkkv6.js";import{B as le}from"./tabs-Dum7pRLE.js";import"./toolbar-DfyMbQAm.js";/* empty css                   */const ue=[{label:"خلاصه",content:"سفارش ۱۰۴۲ شامل ۳ بسته کاغذ است و آمادهٔ ارسال از انبار تهران است."},{label:"پرداخت",disabled:!0,content:"اطلاعات پرداخت در این نمونه در دسترس نیست."},{label:"ارسال",content:"پیک امروز بین ساعت ۱۴ تا ۱۶ سفارش را از انبار تحویل می‌گیرد."},{label:"یادداشت‌ها",content:"گیرنده درخواست کرده است پیک پیش از تحویل تماس بگیرد."}];function me(){const t=i.useId(),[s,l]=i.useState(0);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"tabs",children:[e.jsx("p",{children:"جزئیات سفارش ۱۰۴۲ را در زبانه‌ها ببینید. زبانهٔ «پرداخت» در این نمونه در دسترس نیست."}),e.jsx(le,{idPrefix:t,label:"بخش‌های سفارش ۱۰۴۲",tabs:ue,selectedIndex:s,onSelectedIndexChange:l})]})}const he=`import {useId, useState} from 'react';\r
import {BaftTabs, type BaftTabItem} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/presentation.css';\r
\r
const tabs: readonly BaftTabItem[] = [\r
  {label: 'خلاصه', content: 'سفارش ۱۰۴۲ شامل ۳ بسته کاغذ است و آمادهٔ ارسال از انبار تهران است.'},\r
  {label: 'پرداخت', disabled: true, content: 'اطلاعات پرداخت در این نمونه در دسترس نیست.'},\r
  {label: 'ارسال', content: 'پیک امروز بین ساعت ۱۴ تا ۱۶ سفارش را از انبار تحویل می‌گیرد.'},\r
  {label: 'یادداشت‌ها', content: 'گیرنده درخواست کرده است پیک پیش از تحویل تماس بگیرد.'},\r
];\r
\r
export function TabsDemo() {\r
  const idPrefix = useId();\r
  const [selectedIndex, setSelectedIndex] = useState(0);\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="tabs">\r
      <p>جزئیات سفارش ۱۰۴۲ را در زبانه‌ها ببینید. زبانهٔ «پرداخت» در این نمونه در دسترس نیست.</p>\r
      <BaftTabs idPrefix={idPrefix} label="بخش‌های سفارش ۱۰۴۲" tabs={tabs}\r
        selectedIndex={selectedIndex} onSelectedIndexChange={setSelectedIndex} />\r
    </div>\r
  );\r
}\r
`,fe=`import {Component, signal} from '@angular/core';\r
import {BaftTabsComponent, type BaftTabItem} from '../../angular';\r
\r
let nextDemoId = 0;\r
\r
// Load styles/tokens.css and styles/presentation.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-tabs-demo',\r
  standalone: true,\r
  imports: [BaftTabsComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="tabs">\r
      <p>جزئیات سفارش ۱۰۴۲ را در زبانه‌ها ببینید. زبانهٔ «پرداخت» در این نمونه در دسترس نیست.</p>\r
      <baft-tabs [idPrefix]="idPrefix" label="بخش‌های سفارش ۱۰۴۲" [tabs]="tabs"\r
        [(selectedIndex)]="selectedIndex" />\r
    </div>\r
  \`,\r
})\r
export class TabsDemoComponent {\r
  readonly idPrefix = \`docs-tabs-demo-\${++nextDemoId}\`;\r
  readonly selectedIndex = signal(0);\r
  readonly tabs: readonly BaftTabItem[] = [\r
    {label: 'خلاصه', content: 'سفارش ۱۰۴۲ شامل ۳ بسته کاغذ است و آمادهٔ ارسال از انبار تهران است.'},\r
    {label: 'پرداخت', disabled: true, content: 'اطلاعات پرداخت در این نمونه در دسترس نیست.'},\r
    {label: 'ارسال', content: 'پیک امروز بین ساعت ۱۴ تا ۱۶ سفارش را از انبار تحویل می‌گیرد.'},\r
    {label: 'یادداشت‌ها', content: 'گیرنده درخواست کرده است پیک پیش از تحویل تماس بگیرد.'},\r
  ];\r
}\r
`,ge=[{label:"Summary",content:"Order 1042 contains 3 packs of paper and is ready to ship from the Tehran warehouse."},{label:"Payment",disabled:!0,content:"Payment information is not available in this example."},{label:"Shipping",content:"The courier will pick up the order from the warehouse today between 14:00 and 16:00."},{label:"Notes",content:"The recipient asked the courier to call before delivery."}];function be(){const t=i.useId(),[s,l]=i.useState(0);return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"tabs",children:[e.jsx("p",{children:"Use the tabs to see details for order 1042. The Payment tab is unavailable in this example."}),e.jsx(le,{idPrefix:t,label:"Sections for order 1042",tabs:ge,selectedIndex:s,onSelectedIndexChange:l})]})}const ve=`import {useId, useState} from 'react';
import {BaftTabs, type BaftTabItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/presentation.css';

const tabs: readonly BaftTabItem[] = [
  {label: 'Summary', content: 'Order 1042 contains 3 packs of paper and is ready to ship from the Tehran warehouse.'},
  {label: 'Payment', disabled: true, content: 'Payment information is not available in this example.'},
  {label: 'Shipping', content: 'The courier will pick up the order from the warehouse today between 14:00 and 16:00.'},
  {label: 'Notes', content: 'The recipient asked the courier to call before delivery.'},
];

export function TabsDemo() {
  const idPrefix = useId();
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div lang="en" dir="ltr" data-example="tabs">
      <p>Use the tabs to see details for order 1042. The Payment tab is unavailable in this example.</p>
      <BaftTabs idPrefix={idPrefix} label="Sections for order 1042" tabs={tabs}
        selectedIndex={selectedIndex} onSelectedIndexChange={setSelectedIndex} />
    </div>
  );
}
`,ye=`import {Component, signal} from '@angular/core';
import {BaftTabsComponent, type BaftTabItem} from '../../angular';

let nextDemoId = 0;

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-tabs-demo',
  standalone: true,
  imports: [BaftTabsComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="tabs">
      <p>Use the tabs to see details for order 1042. The Payment tab is unavailable in this example.</p>
      <baft-tabs [idPrefix]="idPrefix" label="Sections for order 1042" [tabs]="tabs"
        [(selectedIndex)]="selectedIndex" />
    </div>
  \`,
})
export class TabsDemoComponent {
  readonly idPrefix = \`docs-tabs-demo-\${++nextDemoId}\`;
  readonly selectedIndex = signal(0);
  readonly tabs: readonly BaftTabItem[] = [
    {label: 'Summary', content: 'Order 1042 contains 3 packs of paper and is ready to ship from the Tehran warehouse.'},
    {label: 'Payment', disabled: true, content: 'Payment information is not available in this example.'},
    {label: 'Shipping', content: 'The courier will pick up the order from the warehouse today between 14:00 and 16:00.'},
    {label: 'Notes', content: 'The recipient asked the courier to call before delivery.'},
  ];
}
`,N=[{label:"بسته‌بندی",description:"سه بسته کاغذ آماده است و برچسب سفارش ۱۰۴۲ روی هر بسته نصب شده است."},{label:"هماهنگی پیک",description:"پیک در بازهٔ ۱۴ تا ۱۶ برای دریافت بسته‌ها به انبار تهران می‌آید."},{label:"بازبینی",description:"بسته‌ها و زمان تحویل به پیک را بررسی کنید. تأیید در این نمونه، پیک رزرو نمی‌کند."}];function xe(){const[t,s]=i.useState(0),[l,r]=i.useState(0),c=N.map(({label:d},f)=>({label:d,completed:f<l})),n=N[t],a=t===c.length-1,o=l===c.length;function u(){if(o){s(0),r(0);return}r(d=>Math.max(d,t+1)),a||s(t+1)}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"stepbar",children:[e.jsx("p",{children:"برای هماهنگی ارسال سفارش ۱۰۴۲، هر مرحله را تأیید کنید تا مرحلهٔ بعد در دسترس باشد."}),e.jsx(_,{label:"مراحل هماهنگی ارسال",steps:c,linear:!0,selectedIndex:t,onSelectedIndexChange:s}),e.jsxs("p",{role:"status",children:["مرحلهٔ جاری: ",n.label,o?"؛ هماهنگی ارسال در نمونه تکمیل شد.":"."]}),e.jsx("p",{children:n.description}),e.jsx(x,{type:"button",onClick:u,children:o?"شروع دوباره":a?"تأیید نهایی":"تأیید و ادامه"})]})}const we=`import {useState} from 'react';\r
import {BaftStepbar, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/presentation.css';\r
\r
const shipmentSteps = [\r
  {label: 'بسته‌بندی', description: 'سه بسته کاغذ آماده است و برچسب سفارش ۱۰۴۲ روی هر بسته نصب شده است.'},\r
  {label: 'هماهنگی پیک', description: 'پیک در بازهٔ ۱۴ تا ۱۶ برای دریافت بسته‌ها به انبار تهران می‌آید.'},\r
  {label: 'بازبینی', description: 'بسته‌ها و زمان تحویل به پیک را بررسی کنید. تأیید در این نمونه، پیک رزرو نمی‌کند.'},\r
];\r
\r
export function StepbarDemo() {\r
  const [selectedIndex, setSelectedIndex] = useState(0);\r
  const [completedCount, setCompletedCount] = useState(0);\r
  const steps = shipmentSteps.map(({label}, index) => ({label, completed: index < completedCount}));\r
  const currentStep = shipmentSteps[selectedIndex];\r
  const isLast = selectedIndex === steps.length - 1;\r
  const done = completedCount === steps.length;\r
\r
  function confirmStep() {\r
    if (done) {\r
      setSelectedIndex(0);\r
      setCompletedCount(0);\r
      return;\r
    }\r
\r
    setCompletedCount(count => Math.max(count, selectedIndex + 1));\r
    if (!isLast) setSelectedIndex(selectedIndex + 1);\r
  }\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="stepbar">\r
      <p>برای هماهنگی ارسال سفارش ۱۰۴۲، هر مرحله را تأیید کنید تا مرحلهٔ بعد در دسترس باشد.</p>\r
      <BaftStepbar label="مراحل هماهنگی ارسال" steps={steps} linear\r
        selectedIndex={selectedIndex} onSelectedIndexChange={setSelectedIndex} />\r
      <p role="status">\r
        مرحلهٔ جاری: {currentStep.label}{done ? '؛ هماهنگی ارسال در نمونه تکمیل شد.' : '.'}\r
      </p>\r
      <p>{currentStep.description}</p>\r
      <Button type="button" onClick={confirmStep}>\r
        {done ? 'شروع دوباره' : isLast ? 'تأیید نهایی' : 'تأیید و ادامه'}\r
      </Button>\r
    </div>\r
  );\r
}\r
`,ke=`import {Component, computed, signal} from '@angular/core';\r
import {BaftStepbarComponent, UiButtonComponent} from '../../angular';\r
\r
const shipmentSteps = [\r
  {label: 'بسته‌بندی', description: 'سه بسته کاغذ آماده است و برچسب سفارش ۱۰۴۲ روی هر بسته نصب شده است.'},\r
  {label: 'هماهنگی پیک', description: 'پیک در بازهٔ ۱۴ تا ۱۶ برای دریافت بسته‌ها به انبار تهران می‌آید.'},\r
  {label: 'بازبینی', description: 'بسته‌ها و زمان تحویل به پیک را بررسی کنید. تأیید در این نمونه، پیک رزرو نمی‌کند.'},\r
];\r
\r
// Load styles/tokens.css and styles/presentation.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-stepbar-demo',\r
  standalone: true,\r
  imports: [BaftStepbarComponent, UiButtonComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="stepbar">\r
      <p>برای هماهنگی ارسال سفارش ۱۰۴۲، هر مرحله را تأیید کنید تا مرحلهٔ بعد در دسترس باشد.</p>\r
      <baft-stepbar label="مراحل هماهنگی ارسال" [steps]="steps()" [linear]="true"\r
        [(selectedIndex)]="selectedIndex" />\r
      <p role="status">\r
        مرحلهٔ جاری: {{ currentStep().label }}{{ done() ? '؛ هماهنگی ارسال در نمونه تکمیل شد.' : '.' }}\r
      </p>\r
      <p>{{ currentStep().description }}</p>\r
      <button app-button type="button" (click)="confirmStep()">\r
        {{ done() ? 'شروع دوباره' : isLast() ? 'تأیید نهایی' : 'تأیید و ادامه' }}\r
      </button>\r
    </div>\r
  \`,\r
})\r
export class StepbarDemoComponent {\r
  readonly selectedIndex = signal(0);\r
  private readonly completedCount = signal(0);\r
  readonly steps = computed(() => shipmentSteps.map(({label}, index) => ({\r
    label, completed: index < this.completedCount(),\r
  })));\r
  readonly currentStep = computed(() => shipmentSteps[this.selectedIndex()]);\r
  readonly isLast = computed(() => this.selectedIndex() === shipmentSteps.length - 1);\r
  readonly done = computed(() => this.completedCount() === shipmentSteps.length);\r
\r
  confirmStep() {\r
    if (this.done()) {\r
      this.selectedIndex.set(0);\r
      this.completedCount.set(0);\r
      return;\r
    }\r
\r
    const index = this.selectedIndex();\r
    this.completedCount.update(count => Math.max(count, index + 1));\r
    if (!this.isLast()) this.selectedIndex.set(index + 1);\r
  }\r
}\r
`,$=[{label:"Packing",description:"Three packs of paper are ready, each labeled for order 1042."},{label:"Arrange courier pickup",description:"The courier will pick up the packages at the Tehran warehouse between 14:00 and 16:00."},{label:"Review",description:"Check the packages and pickup time. Confirming in this example does not book a courier."}];function Se(){const[t,s]=i.useState(0),[l,r]=i.useState(0),c=$.map(({label:d},f)=>({label:d,completed:f<l})),n=$[t],a=t===c.length-1,o=l===c.length;function u(){if(o){s(0),r(0);return}r(d=>Math.max(d,t+1)),a||s(t+1)}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"stepbar",children:[e.jsx("p",{children:"Confirm each step to unlock the next one and plan dispatch for order 1042."}),e.jsx(_,{label:"Dispatch planning steps",steps:c,linear:!0,selectedIndex:t,onSelectedIndexChange:s}),e.jsxs("p",{role:"status",children:["Current step: ",n.label,o?". Sample dispatch planning is complete.":"."]}),e.jsx("p",{children:n.description}),e.jsx(x,{type:"button",onClick:u,children:o?"Start over":a?"Final confirmation":"Confirm and continue"})]})}const Ce=`import {useState} from 'react';
import {BaftStepbar, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/presentation.css';

const shipmentSteps = [
  {label: 'Packing', description: 'Three packs of paper are ready, each labeled for order 1042.'},
  {label: 'Arrange courier pickup', description: 'The courier will pick up the packages at the Tehran warehouse between 14:00 and 16:00.'},
  {label: 'Review', description: 'Check the packages and pickup time. Confirming in this example does not book a courier.'},
];

export function StepbarDemo() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const steps = shipmentSteps.map(({label}, index) => ({label, completed: index < completedCount}));
  const currentStep = shipmentSteps[selectedIndex];
  const isLast = selectedIndex === steps.length - 1;
  const done = completedCount === steps.length;

  function confirmStep() {
    if (done) {
      setSelectedIndex(0);
      setCompletedCount(0);
      return;
    }

    setCompletedCount(count => Math.max(count, selectedIndex + 1));
    if (!isLast) setSelectedIndex(selectedIndex + 1);
  }

  return (
    <div lang="en" dir="ltr" data-example="stepbar">
      <p>Confirm each step to unlock the next one and plan dispatch for order 1042.</p>
      <BaftStepbar label="Dispatch planning steps" steps={steps} linear
        selectedIndex={selectedIndex} onSelectedIndexChange={setSelectedIndex} />
      <p role="status">
        Current step: {currentStep.label}{done ? '. Sample dispatch planning is complete.' : '.'}
      </p>
      <p>{currentStep.description}</p>
      <Button type="button" onClick={confirmStep}>
        {done ? 'Start over' : isLast ? 'Final confirmation' : 'Confirm and continue'}
      </Button>
    </div>
  );
}
`,Me=`import {Component, computed, signal} from '@angular/core';
import {BaftStepbarComponent, UiButtonComponent} from '../../angular';

const shipmentSteps = [
  {label: 'Packing', description: 'Three packs of paper are ready, each labeled for order 1042.'},
  {label: 'Arrange courier pickup', description: 'The courier will pick up the packages at the Tehran warehouse between 14:00 and 16:00.'},
  {label: 'Review', description: 'Check the packages and pickup time. Confirming in this example does not book a courier.'},
];

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-stepbar-demo',
  standalone: true,
  imports: [BaftStepbarComponent, UiButtonComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="stepbar">
      <p>Confirm each step to unlock the next one and plan dispatch for order 1042.</p>
      <baft-stepbar label="Dispatch planning steps" [steps]="steps()" [linear]="true"
        [(selectedIndex)]="selectedIndex" />
      <p role="status">
        Current step: {{ currentStep().label }}{{ done() ? '. Sample dispatch planning is complete.' : '.' }}
      </p>
      <p>{{ currentStep().description }}</p>
      <button app-button type="button" (click)="confirmStep()">
        {{ done() ? 'Start over' : isLast() ? 'Final confirmation' : 'Confirm and continue' }}
      </button>
    </div>
  \`,
})
export class StepbarDemoComponent {
  readonly selectedIndex = signal(0);
  private readonly completedCount = signal(0);
  readonly steps = computed(() => shipmentSteps.map(({label}, index) => ({
    label, completed: index < this.completedCount(),
  })));
  readonly currentStep = computed(() => shipmentSteps[this.selectedIndex()]);
  readonly isLast = computed(() => this.selectedIndex() === shipmentSteps.length - 1);
  readonly done = computed(() => this.completedCount() === shipmentSteps.length);

  confirmStep() {
    if (this.done()) {
      this.selectedIndex.set(0);
      this.completedCount.set(0);
      return;
    }

    const index = this.selectedIndex();
    this.completedCount.update(count => Math.max(count, index + 1));
    if (!this.isLast()) this.selectedIndex.set(index + 1);
  }
}
`,C="#/docs/components/breadcrumb",Te=[{label:"پنل فروش",link:C},{label:"سفارش‌ها",link:C},{label:"ارسال‌های تهران",link:C,disabled:!0},{label:"سفارش ۱۰۴۲",link:C}];function Ie(){const[t,s]=i.useState("");return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"breadcrumb",children:[e.jsx("p",{children:"پیوندهای مسیر فقط مقصد را در همین پیش‌نمایش نشان می‌دهند. بخش «ارسال‌های تهران» در دسترس نیست."}),e.jsx(Y,{items:Te,label:"مسیر سفارش ۱۰۴۲",onItemClick:(l,r)=>{r.preventDefault(),s(l.label)}}),e.jsx("p",{role:"status",children:t?`مقصد انتخاب‌شده: ${t}`:"هنوز پیوندی انتخاب نشده است."})]})}const je=`import {useState} from 'react';\r
import {BaftBreadcrumb, type BaftBreadcrumbItem} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/presentation.css';\r
\r
// Use the current guide as a safe href for link actions the preview does not handle.\r
const guideHref = '#/docs/components/breadcrumb';\r
const items: readonly BaftBreadcrumbItem[] = [\r
  {label: 'پنل فروش', link: guideHref},\r
  {label: 'سفارش‌ها', link: guideHref},\r
  {label: 'ارسال‌های تهران', link: guideHref, disabled: true},\r
  {label: 'سفارش ۱۰۴۲', link: guideHref},\r
];\r
\r
export function BreadcrumbDemo() {\r
  const [destination, setDestination] = useState('');\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="breadcrumb">\r
      <p>پیوندهای مسیر فقط مقصد را در همین پیش‌نمایش نشان می‌دهند. بخش «ارسال‌های تهران» در دسترس نیست.</p>\r
      <BaftBreadcrumb items={items} label="مسیر سفارش ۱۰۴۲" onItemClick={(item, event) => {\r
        event.preventDefault();\r
        setDestination(item.label);\r
      }} />\r
      <p role="status">{destination ? \`مقصد انتخاب‌شده: \${destination}\` : 'هنوز پیوندی انتخاب نشده است.'}</p>\r
    </div>\r
  );\r
}\r
`,Re=`import {Component, signal} from '@angular/core';\r
import {BaftBreadcrumbComponent, type BaftBreadcrumbItem} from '../../angular';\r
\r
// Use the current guide as a safe href for link actions the preview does not handle.\r
const guideHref = '#/docs/components/breadcrumb';\r
\r
// Load styles/tokens.css and styles/presentation.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-breadcrumb-demo',\r
  standalone: true,\r
  imports: [BaftBreadcrumbComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="breadcrumb">\r
      <p>پیوندهای مسیر فقط مقصد را در همین پیش‌نمایش نشان می‌دهند. بخش «ارسال‌های تهران» در دسترس نیست.</p>\r
      <baft-breadcrumb [items]="items" label="مسیر سفارش ۱۰۴۲" (itemClick)="showDestination($event)" />\r
      <p role="status">{{ destination() ? 'مقصد انتخاب‌شده: ' + destination() : 'هنوز پیوندی انتخاب نشده است.' }}</p>\r
    </div>\r
  \`,\r
})\r
export class BreadcrumbDemoComponent {\r
  readonly destination = signal('');\r
  readonly items: readonly BaftBreadcrumbItem[] = [\r
    {label: 'پنل فروش', link: guideHref},\r
    {label: 'سفارش‌ها', link: guideHref},\r
    {label: 'ارسال‌های تهران', link: guideHref, disabled: true},\r
    {label: 'سفارش ۱۰۴۲', link: guideHref},\r
  ];\r
\r
  showDestination({item, event}: {item: BaftBreadcrumbItem; event: MouseEvent}) {\r
    event.preventDefault();\r
    this.destination.set(item.label);\r
  }\r
}\r
`,M="#/docs/components/breadcrumb",Ae=[{label:"Sales dashboard",link:M},{label:"Orders",link:M},{label:"Tehran shipments",link:M,disabled:!0},{label:"Order 1042",link:M}];function Be(){const[t,s]=i.useState("");return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"breadcrumb",children:[e.jsx("p",{children:"Breadcrumb links show the destination in this preview only. Tehran shipments is unavailable."}),e.jsx(Y,{items:Ae,label:"Breadcrumb for order 1042",onItemClick:(l,r)=>{r.preventDefault(),s(l.label)}}),e.jsx("p",{role:"status",children:t?`Selected destination: ${t}`:"No link selected yet."})]})}const ze=`import {useState} from 'react';
import {BaftBreadcrumb, type BaftBreadcrumbItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/presentation.css';

// Use the current guide as a safe href for link actions the preview does not handle.
const guideHref = '#/docs/components/breadcrumb';
const items: readonly BaftBreadcrumbItem[] = [
  {label: 'Sales dashboard', link: guideHref},
  {label: 'Orders', link: guideHref},
  {label: 'Tehran shipments', link: guideHref, disabled: true},
  {label: 'Order 1042', link: guideHref},
];

export function BreadcrumbDemo() {
  const [destination, setDestination] = useState('');

  return (
    <div lang="en" dir="ltr" data-example="breadcrumb">
      <p>Breadcrumb links show the destination in this preview only. Tehran shipments is unavailable.</p>
      <BaftBreadcrumb items={items} label="Breadcrumb for order 1042" onItemClick={(item, event) => {
        event.preventDefault();
        setDestination(item.label);
      }} />
      <p role="status">{destination ? \`Selected destination: \${destination}\` : 'No link selected yet.'}</p>
    </div>
  );
}
`,De=`import {Component, signal} from '@angular/core';
import {BaftBreadcrumbComponent, type BaftBreadcrumbItem} from '../../angular';

// Use the current guide as a safe href for link actions the preview does not handle.
const guideHref = '#/docs/components/breadcrumb';

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-breadcrumb-demo',
  standalone: true,
  imports: [BaftBreadcrumbComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="breadcrumb">
      <p>Breadcrumb links show the destination in this preview only. Tehran shipments is unavailable.</p>
      <baft-breadcrumb [items]="items" label="Breadcrumb for order 1042" (itemClick)="showDestination($event)" />
      <p role="status">{{ destination() ? 'Selected destination: ' + destination() : 'No link selected yet.' }}</p>
    </div>
  \`,
})
export class BreadcrumbDemoComponent {
  readonly destination = signal('');
  readonly items: readonly BaftBreadcrumbItem[] = [
    {label: 'Sales dashboard', link: guideHref},
    {label: 'Orders', link: guideHref},
    {label: 'Tehran shipments', link: guideHref, disabled: true},
    {label: 'Order 1042', link: guideHref},
  ];

  showDestination({item, event}: {item: BaftBreadcrumbItem; event: MouseEvent}) {
    event.preventDefault();
    this.destination.set(item.label);
  }
}
`,Le=[{label:"راهنماها",icon:g.book,links:[],groups:[{label:"ناوبری و پوسته",icon:g.panel,defaultOpen:!1,links:[{label:"منوی ناوبری",href:"#/docs/components/menu",icon:g.menu},{label:"پوستهٔ برنامه",href:"#/docs/components/app-shell",icon:g.panel}]}]},{label:"منابع",icon:g.folder,defaultOpen:!1,links:[{label:"آیکن‌ها",href:"#/docs/icons",icon:g.shapes},{label:"گالری",href:"#/gallery",icon:g.grid}]}];function Ee(){const t=i.useId(),[s,l]=i.useState("open");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("label",{htmlFor:t+"-mode",children:"نمایش منو"}),e.jsxs(X,{id:t+"-mode",style:{maxInlineSize:"20rem"},"aria-controls":t,value:s,onChange:r=>l(r.currentTarget.value),children:[e.jsx("option",{value:"open",children:"باز (آیکن و متن)"}),e.jsx("option",{value:"icons",children:"فقط آیکن"}),e.jsx("option",{value:"closed",children:"بسته"})]}),e.jsx(J,{id:t,label:"نمونهٔ ناوبری",currentHref:"#/docs/components/menu",mode:s,groups:Le,style:{maxInlineSize:s==="icons"?"var(--ui-control-touch)":"20rem",marginBlockStart:"var(--ui-space-3)"}})]})}const Oe=`import {useId, useState} from 'react';
import {BaftMenu, Select, baftMenuIcons as icons, type BaftMenuGroup, type BaftMenuMode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/menu.css';

const groups: readonly BaftMenuGroup[] = [
  {
    label: 'راهنماها', icon: icons.book, links: [],
    groups: [
      {label: 'ناوبری و پوسته', icon: icons.panel, defaultOpen: false, links: [
        {label: 'منوی ناوبری', href: '#/docs/components/menu', icon: icons.menu},
        {label: 'پوستهٔ برنامه', href: '#/docs/components/app-shell', icon: icons.panel},
      ]},
    ],
  },
  {label: 'منابع', icon: icons.folder, defaultOpen: false, links: [
    {label: 'آیکن‌ها', href: '#/docs/icons', icon: icons.shapes},
    {label: 'گالری', href: '#/gallery', icon: icons.grid},
  ]},
];

export function MenuDemo() {
  const id = useId();
  const [mode, setMode] = useState<BaftMenuMode>('open');
  return <div lang="fa" dir="rtl">
    <label htmlFor={id + '-mode'}>نمایش منو</label>
    <Select id={id + '-mode'} style={{maxInlineSize: '20rem'}} aria-controls={id} value={mode}
      onChange={event => setMode(event.currentTarget.value as BaftMenuMode)}>
      <option value="open">باز (آیکن و متن)</option>
      <option value="icons">فقط آیکن</option>
      <option value="closed">بسته</option>
    </Select>
    <BaftMenu id={id} label="نمونهٔ ناوبری" currentHref="#/docs/components/menu" mode={mode} groups={groups}
      style={{maxInlineSize: mode === 'icons' ? 'var(--ui-control-touch)' : '20rem', marginBlockStart: 'var(--ui-space-3)'}} />
  </div>;
}
`,Ne=`import {Component, signal} from '@angular/core';
import {BaftMenuComponent, UiSelectDirective, baftMenuIcons as icons, type BaftMenuGroup, type BaftMenuMode} from '../../angular';

import {injectBaftId} from '../../angular/utilities/id';

// Load styles/tokens.css, styles/angular-controls.css and styles/menu.css globally.
@Component({
  selector: 'app-menu-demo',
  standalone: true,
  imports: [BaftMenuComponent, UiSelectDirective],
  host: {lang: 'fa', dir: 'rtl'},
  template: \`
    <label [for]="id + '-mode'">نمایش منو</label>
    <select #display app-select [id]="id + '-mode'" [attr.aria-controls]="id" [value]="mode()"
      style="max-inline-size:20rem" (change)="setMode(display.value)">
      <option value="open">باز (آیکن و متن)</option>
      <option value="icons">فقط آیکن</option>
      <option value="closed">بسته</option>
    </select>
    <nav baftMenu [id]="id" label="نمونهٔ ناوبری" currentHref="#/docs/components/menu" [mode]="mode()" [groups]="groups"
      style="margin-block-start:var(--ui-space-3)" [style.max-inline-size]="mode() === 'icons' ? 'var(--ui-control-touch)' : '20rem'"></nav>
  \`,
})
export class MenuDemoComponent {
  readonly id = injectBaftId('bf-menu-demo-');
  readonly mode = signal<BaftMenuMode>('open');
  readonly groups: readonly BaftMenuGroup[] = [
    {
      label: 'راهنماها', icon: icons.book, links: [],
      groups: [
        {label: 'ناوبری و پوسته', icon: icons.panel, defaultOpen: false, links: [
          {label: 'منوی ناوبری', href: '#/docs/components/menu', icon: icons.menu},
          {label: 'پوستهٔ برنامه', href: '#/docs/components/app-shell', icon: icons.panel},
        ]},
      ],
    },
    {label: 'منابع', icon: icons.folder, defaultOpen: false, links: [
      {label: 'آیکن‌ها', href: '#/docs/icons', icon: icons.shapes},
      {label: 'گالری', href: '#/gallery', icon: icons.grid},
    ]},
  ];

  setMode(value: string) {
    if (value === 'open' || value === 'icons' || value === 'closed') this.mode.set(value);
  }
}
`,$e=[{label:"Guides",icon:g.book,links:[],groups:[{label:"Navigation and shell",icon:g.panel,defaultOpen:!1,links:[{label:"Navigation menu",href:"#/docs/components/menu",icon:g.menu},{label:"App shell",href:"#/docs/components/app-shell",icon:g.panel}]}]},{label:"Resources",icon:g.folder,defaultOpen:!1,links:[{label:"Icons",href:"#/docs/icons",icon:g.shapes},{label:"Gallery",href:"#/gallery",icon:g.grid}]}];function Pe(){const t=i.useId(),[s,l]=i.useState("open");return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("label",{htmlFor:t+"-mode",children:"Menu display"}),e.jsxs(X,{id:t+"-mode",style:{maxInlineSize:"20rem"},"aria-controls":t,value:s,onChange:r=>l(r.currentTarget.value),children:[e.jsx("option",{value:"open",children:"Open (icons and labels)"}),e.jsx("option",{value:"icons",children:"Icons only"}),e.jsx("option",{value:"closed",children:"Closed"})]}),e.jsx(J,{id:t,label:"Sample navigation",currentHref:"#/docs/components/menu",mode:s,groups:$e,style:{maxInlineSize:s==="icons"?"var(--ui-control-touch)":"20rem",marginBlockStart:"var(--ui-space-3)"}})]})}const qe=`import {useId, useState} from 'react';
import {BaftMenu, Select, baftMenuIcons as icons, type BaftMenuGroup, type BaftMenuMode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/menu.css';

const groups: readonly BaftMenuGroup[] = [
  {
    label: 'Guides', icon: icons.book, links: [],
    groups: [
      {label: 'Navigation and shell', icon: icons.panel, defaultOpen: false, links: [
        {label: 'Navigation menu', href: '#/docs/components/menu', icon: icons.menu},
        {label: 'App shell', href: '#/docs/components/app-shell', icon: icons.panel},
      ]},
    ],
  },
  {label: 'Resources', icon: icons.folder, defaultOpen: false, links: [
    {label: 'Icons', href: '#/docs/icons', icon: icons.shapes},
    {label: 'Gallery', href: '#/gallery', icon: icons.grid},
  ]},
];

export function MenuDemo() {
  const id = useId();
  const [mode, setMode] = useState<BaftMenuMode>('open');
  return <div lang="en" dir="ltr">
    <label htmlFor={id + '-mode'}>Menu display</label>
    <Select id={id + '-mode'} style={{maxInlineSize: '20rem'}} aria-controls={id} value={mode}
      onChange={event => setMode(event.currentTarget.value as BaftMenuMode)}>
      <option value="open">Open (icons and labels)</option>
      <option value="icons">Icons only</option>
      <option value="closed">Closed</option>
    </Select>
    <BaftMenu id={id} label="Sample navigation" currentHref="#/docs/components/menu" mode={mode} groups={groups}
      style={{maxInlineSize: mode === 'icons' ? 'var(--ui-control-touch)' : '20rem', marginBlockStart: 'var(--ui-space-3)'}} />
  </div>;
}
`,He=`import {Component, signal} from '@angular/core';
import {BaftMenuComponent, UiSelectDirective, baftMenuIcons as icons, type BaftMenuGroup, type BaftMenuMode} from '../../angular';

import {injectBaftId} from '../../angular/utilities/id';

// Load styles/tokens.css, styles/angular-controls.css and styles/menu.css globally.
@Component({
  selector: 'app-menu-demo',
  standalone: true,
  imports: [BaftMenuComponent, UiSelectDirective],
  host: {lang: 'en', dir: 'ltr'},
  template: \`
    <label [for]="id + '-mode'">Menu display</label>
    <select #display app-select [id]="id + '-mode'" [attr.aria-controls]="id" [value]="mode()"
      style="max-inline-size:20rem" (change)="setMode(display.value)">
      <option value="open">Open (icons and labels)</option>
      <option value="icons">Icons only</option>
      <option value="closed">Closed</option>
    </select>
    <nav baftMenu [id]="id" label="Sample navigation" currentHref="#/docs/components/menu" [mode]="mode()" [groups]="groups"
      style="margin-block-start:var(--ui-space-3)" [style.max-inline-size]="mode() === 'icons' ? 'var(--ui-control-touch)' : '20rem'"></nav>
  \`,
})
export class MenuDemoComponent {
  readonly id = injectBaftId('bf-menu-demo-');
  readonly mode = signal<BaftMenuMode>('open');
  readonly groups: readonly BaftMenuGroup[] = [
    {
      label: 'Guides', icon: icons.book, links: [],
      groups: [
        {label: 'Navigation and shell', icon: icons.panel, defaultOpen: false, links: [
          {label: 'Navigation menu', href: '#/docs/components/menu', icon: icons.menu},
          {label: 'App shell', href: '#/docs/components/app-shell', icon: icons.panel},
        ]},
      ],
    },
    {label: 'Resources', icon: icons.folder, defaultOpen: false, links: [
      {label: 'Icons', href: '#/docs/icons', icon: icons.shapes},
      {label: 'Gallery', href: '#/gallery', icon: icons.grid},
    ]},
  ];

  setMode(value: string) {
    if (value === 'open' || value === 'icons' || value === 'closed') this.mode.set(value);
  }
}
`,P=[{id:"box",name:"جعبهٔ مقوایی متوسط",quantity:2,unitPrice:85e3},{id:"tape",name:"چسب بسته‌بندی",quantity:1,unitPrice:6e4}],Ge=new Intl.NumberFormat("fa-IR"),B=t=>`${Ge.format(t)} تومان`,We="برای دیدن اقلام سفارش آزمایشی، سبد خرید را باز کنید.";function Fe(){const[t,s]=i.useState(P),[l,r]=i.useState(We),c=i.useRef(null),n=t.reduce((o,u)=>o+u.unitPrice*u.quantity,0);function a(o){const u=t.find(d=>d.id===o);u&&(c.current?.querySelector("summary")?.focus(),s(d=>d.filter(f=>f.id!==o)),r(`«${u.name}» از سبد حذف شد.`))}return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("div",{ref:c,children:e.jsx(te,{items:t.map(o=>({...o,price:B(o.unitPrice)})),total:`جمع سبد: ${B(n)}`,onRemove:a,onCheckout:()=>r(`جمع سبد آزمایشی ${B(n)} است؛ خریدی ثبت نشد.`)})}),e.jsx("p",{role:"status",children:l}),e.jsx(x,{variant:"secondary",onClick:()=>{s(P),r("اقلام اولیه به سبد آزمایشی برگشتند.")},children:"بازنشانی سبد"})]})}const Ve=`import {useRef, useState} from 'react';\r
import {Button, CartMenu} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/navigation.css';\r
\r
const products = [\r
  {id: 'box', name: 'جعبهٔ مقوایی متوسط', quantity: 2, unitPrice: 85_000},\r
  {id: 'tape', name: 'چسب بسته‌بندی', quantity: 1, unitPrice: 60_000},\r
];\r
const number = new Intl.NumberFormat('fa-IR');\r
const price = (value: number) => \`\${number.format(value)} تومان\`;\r
const initialStatus = 'برای دیدن اقلام سفارش آزمایشی، سبد خرید را باز کنید.';\r
\r
export function CartMenuDemo() {\r
  const [cart, setCart] = useState(products);\r
  const [status, setStatus] = useState(initialStatus);\r
  const menu = useRef<HTMLDivElement>(null);\r
  const total = cart.reduce((sum, product) => sum + product.unitPrice * product.quantity, 0);\r
\r
  function remove(id: string) {\r
    const product = cart.find(item => item.id === id);\r
    if (!product) return;\r
    // Removing a row can remove the focused button; the disclosure remains available.\r
    menu.current?.querySelector('summary')?.focus();\r
    setCart(items => items.filter(item => item.id !== id));\r
    setStatus(\`«\${product.name}» از سبد حذف شد.\`);\r
  }\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <div ref={menu}>\r
        <CartMenu\r
          items={cart.map(product => ({...product, price: price(product.unitPrice)}))}\r
          total={\`جمع سبد: \${price(total)}\`}\r
          onRemove={remove}\r
          onCheckout={() => setStatus(\`جمع سبد آزمایشی \${price(total)} است؛ خریدی ثبت نشد.\`)}\r
        />\r
      </div>\r
      <p role="status">{status}</p>\r
      <Button variant="secondary" onClick={() => {\r
        setCart(products);\r
        setStatus('اقلام اولیه به سبد آزمایشی برگشتند.');\r
      }}>بازنشانی سبد</Button>\r
    </div>\r
  );\r
}\r
`,Qe=`import {Component, computed, signal, ViewEncapsulation} from '@angular/core';\r
import {UiButtonComponent, UiCartMenuComponent} from '../../angular';\r
\r
type Product = {id: string; name: string; quantity: number; unitPrice: number};\r
const products: readonly Product[] = [\r
  {id: 'box', name: 'جعبهٔ مقوایی متوسط', quantity: 2, unitPrice: 85_000},\r
  {id: 'tape', name: 'چسب بسته‌بندی', quantity: 1, unitPrice: 60_000},\r
];\r
const number = new Intl.NumberFormat('fa-IR');\r
const price = (value: number) => \`\${number.format(value)} تومان\`;\r
\r
// Load styles/tokens.css and styles/navigation.css globally.\r
@Component({\r
  selector: 'app-cart-menu-demo',\r
  standalone: true,\r
  imports: [UiButtonComponent, UiCartMenuComponent],\r
  host: {lang: 'fa', dir: 'rtl'},\r
  encapsulation: ViewEncapsulation.None,\r
  styles: [\`\r
    app-cart-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }\r
    app-cart-menu-demo .ui-nav > .ui-nav-panel {\r
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;\r
      margin-block-start: var(--ui-space-2); box-shadow: none;\r
    }\r
    app-cart-menu-demo .ui-nav :is(summary, button) { min-block-size: var(--ui-control-touch); }\r
    app-cart-menu-demo .ui-nav summary { align-content: center; }\r
  \`],\r
  template: \`\r
    <div #menu>\r
      <app-cart-menu [items]="items()" [total]="totalLabel()"\r
        (remove)="remove($event, menu)" (checkout)="checkout()" />\r
    </div>\r
    <p role="status">{{ status() }}</p>\r
    <button app-button variant="secondary" (click)="reset()">بازنشانی سبد</button>\r
  \`,\r
})\r
export class CartMenuDemoComponent {\r
  private readonly cart = signal(products);\r
  private readonly total = computed(() => this.cart().reduce((sum, product) => sum + product.unitPrice * product.quantity, 0));\r
  readonly items = computed(() => this.cart().map(product => ({...product, price: price(product.unitPrice)})));\r
  readonly totalLabel = computed(() => \`جمع سبد: \${price(this.total())}\`);\r
  readonly status = signal('برای دیدن اقلام سفارش آزمایشی، سبد خرید را باز کنید.');\r
\r
  remove(id: string, menu: HTMLElement) {\r
    const product = this.cart().find(item => item.id === id);\r
    if (!product) return;\r
    // Removing a row can remove the focused button; the disclosure remains available.\r
    menu.querySelector('summary')?.focus();\r
    this.cart.update(items => items.filter(item => item.id !== id));\r
    this.status.set(\`«\${product.name}» از سبد حذف شد.\`);\r
  }\r
\r
  checkout() {\r
    this.status.set(\`جمع سبد آزمایشی \${price(this.total())} است؛ خریدی ثبت نشد.\`);\r
  }\r
\r
  reset() {\r
    this.cart.set(products);\r
    this.status.set('اقلام اولیه به سبد آزمایشی برگشتند.');\r
  }\r
}\r
`,q=[{id:"box",name:"Medium cardboard box",quantity:2,unitPrice:85e3},{id:"tape",name:"Packing tape",quantity:1,unitPrice:6e4}],Ue=new Intl.NumberFormat("en"),z=t=>`${Ue.format(t)} tomans`,Ke="Open the cart to see the sample order items.";function _e(){const[t,s]=i.useState(q),[l,r]=i.useState(Ke),c=i.useRef(null),n=t.reduce((o,u)=>o+u.unitPrice*u.quantity,0);function a(o){const u=t.find(d=>d.id===o);u&&(c.current?.querySelector("summary")?.focus(),s(d=>d.filter(f=>f.id!==o)),r(`${u.name} was removed from the cart.`))}return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("div",{ref:c,children:e.jsx(te,{title:"Cart",emptyLabel:"Your cart is empty",removeLabel:"Remove",checkoutLabel:"View cart",items:t.map(o=>({...o,price:z(o.unitPrice)})),total:`Cart total: ${z(n)}`,onRemove:a,onCheckout:()=>r(`The sample cart total is ${z(n)}. No purchase was made.`)})}),e.jsx("p",{role:"status",children:l}),e.jsx(x,{variant:"secondary",onClick:()=>{s(q),r("The original items are back in the sample cart.")},children:"Reset cart"})]})}const Ye=`import {useRef, useState} from 'react';
import {Button, CartMenu} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/navigation.css';

const products = [
  {id: 'box', name: 'Medium cardboard box', quantity: 2, unitPrice: 85_000},
  {id: 'tape', name: 'Packing tape', quantity: 1, unitPrice: 60_000},
];
const number = new Intl.NumberFormat('en');
const price = (value: number) => \`\${number.format(value)} tomans\`;
const initialStatus = 'Open the cart to see the sample order items.';

export function CartMenuDemo() {
  const [cart, setCart] = useState(products);
  const [status, setStatus] = useState(initialStatus);
  const menu = useRef<HTMLDivElement>(null);
  const total = cart.reduce((sum, product) => sum + product.unitPrice * product.quantity, 0);

  function remove(id: string) {
    const product = cart.find(item => item.id === id);
    if (!product) return;
    // Removing a row can remove the focused button; the disclosure remains available.
    menu.current?.querySelector('summary')?.focus();
    setCart(items => items.filter(item => item.id !== id));
    setStatus(\`\${product.name} was removed from the cart.\`);
  }

  return (
    <div lang="en" dir="ltr">
      <div ref={menu}>
        <CartMenu title="Cart" emptyLabel="Your cart is empty" removeLabel="Remove" checkoutLabel="View cart"
          items={cart.map(product => ({...product, price: price(product.unitPrice)}))}
          total={\`Cart total: \${price(total)}\`}
          onRemove={remove}
          onCheckout={() => setStatus(\`The sample cart total is \${price(total)}. No purchase was made.\`)}
        />
      </div>
      <p role="status">{status}</p>
      <Button variant="secondary" onClick={() => {
        setCart(products);
        setStatus('The original items are back in the sample cart.');
      }}>Reset cart</Button>
    </div>
  );
}
`,Xe=`import {Component, computed, signal, ViewEncapsulation} from '@angular/core';
import {UiButtonComponent, UiCartMenuComponent} from '../../angular';

type Product = {id: string; name: string; quantity: number; unitPrice: number};
const products: readonly Product[] = [
  {id: 'box', name: 'Medium cardboard box', quantity: 2, unitPrice: 85_000},
  {id: 'tape', name: 'Packing tape', quantity: 1, unitPrice: 60_000},
];
const number = new Intl.NumberFormat('en');
const price = (value: number) => \`\${number.format(value)} tomans\`;

// Load styles/tokens.css and styles/navigation.css globally.
@Component({
  selector: 'app-cart-menu-demo',
  standalone: true,
  imports: [UiButtonComponent, UiCartMenuComponent],
  host: {lang: 'en', dir: 'ltr'},
  encapsulation: ViewEncapsulation.None,
  styles: [\`
    app-cart-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-cart-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-cart-menu-demo .ui-nav :is(summary, button) { min-block-size: var(--ui-control-touch); }
    app-cart-menu-demo .ui-nav summary { align-content: center; }
  \`],
  template: \`
    <div #menu>
      <app-cart-menu title="Cart" emptyLabel="Your cart is empty" removeLabel="Remove" checkoutLabel="View cart" [items]="items()" [total]="totalLabel()"
        (remove)="remove($event, menu)" (checkout)="checkout()" />
    </div>
    <p role="status">{{ status() }}</p>
    <button app-button variant="secondary" (click)="reset()">Reset cart</button>
  \`,
})
export class CartMenuDemoComponent {
  private readonly cart = signal(products);
  private readonly total = computed(() => this.cart().reduce((sum, product) => sum + product.unitPrice * product.quantity, 0));
  readonly items = computed(() => this.cart().map(product => ({...product, price: price(product.unitPrice)})));
  readonly totalLabel = computed(() => \`Cart total: \${price(this.total())}\`);
  readonly status = signal('Open the cart to see the sample order items.');

  remove(id: string, menu: HTMLElement) {
    const product = this.cart().find(item => item.id === id);
    if (!product) return;
    // Removing a row can remove the focused button; the disclosure remains available.
    menu.querySelector('summary')?.focus();
    this.cart.update(items => items.filter(item => item.id !== id));
    this.status.set(\`\${product.name} was removed from the cart.\`);
  }

  checkout() {
    this.status.set(\`The sample cart total is \${price(this.total())}. No purchase was made.\`);
  }

  reset() {
    this.cart.set(products);
    this.status.set('The original items are back in the sample cart.');
  }
}
`;function Je(){const t=`quick-access-order-${i.useId()}`,s=i.useRef(null),[l,r]=i.useState(!1),c=`#${t}`,n=[{id:"order",label:"خلاصهٔ سفارش",href:c},{id:"tracking",label:"نمایش کد رهگیری"},{id:"report",label:"گزارش مالی (در دسترس نیست)",disabled:!0}];function a(o){o.type==="auxclick"&&o.button!==1||!(o.target instanceof Element)||o.target.closest("a")?.getAttribute("href")!==c||(o.preventDefault(),o.type==="click"&&s.current?.focus())}return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("div",{onClick:a,onAuxClick:a,children:e.jsx(ae,{items:n,onAction:o=>{o.id==="tracking"&&r(!0)}})}),e.jsx("h3",{id:t,ref:s,tabIndex:-1,children:"خلاصهٔ سفارش آزمایشی"}),e.jsx("p",{children:"سفارش ۱۰۲۸ برای مریم کیانی؛ در مسیر تحویل به کرج."}),e.jsx("p",{role:"status",children:l?e.jsxs(e.Fragment,{children:["کد رهگیری آزمایشی: ",e.jsx("bdi",{dir:"ltr",children:"BFT-1028"})]}):"کد رهگیری را از منوی دسترسی سریع ببینید."})]})}const Ze=`import {useId, useRef, useState, type MouseEvent} from 'react';\r
import {QuickAccessMenu, type QuickAccessItem} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/navigation.css';\r
\r
export function QuickAccessMenuDemo() {\r
  const targetId = \`quick-access-order-\${useId()}\`;\r
  const heading = useRef<HTMLHeadingElement>(null);\r
  const [showTracking, setShowTracking] = useState(false);\r
  const href = \`#\${targetId}\`;\r
  const shortcuts: readonly QuickAccessItem[] = [\r
    {id: 'order', label: 'خلاصهٔ سفارش', href},\r
    {id: 'tracking', label: 'نمایش کد رهگیری'},\r
    {id: 'report', label: 'گزارش مالی (در دسترس نیست)', disabled: true},\r
  ];\r
\r
  function followShortcut(event: MouseEvent<HTMLDivElement>) {\r
    if (event.type === 'auxclick' && event.button !== 1) return;\r
    if (!(event.target instanceof Element) || event.target.closest('a')?.getAttribute('href') !== href) return;\r
    // Follow the demo's in-page link without changing the docs router's hash.\r
    event.preventDefault();\r
    if (event.type === 'click') heading.current?.focus();\r
  }\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <div onClick={followShortcut} onAuxClick={followShortcut}>\r
        <QuickAccessMenu items={shortcuts} onAction={item => {\r
          if (item.id === 'tracking') setShowTracking(true);\r
        }} />\r
      </div>\r
      <h3 id={targetId} ref={heading} tabIndex={-1}>خلاصهٔ سفارش آزمایشی</h3>\r
      <p>سفارش ۱۰۲۸ برای مریم کیانی؛ در مسیر تحویل به کرج.</p>\r
      <p role="status">\r
        {showTracking ? <>کد رهگیری آزمایشی: <bdi dir="ltr">BFT-1028</bdi></> : 'کد رهگیری را از منوی دسترسی سریع ببینید.'}\r
      </p>\r
    </div>\r
  );\r
}\r
`,et=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
import {UiQuickAccessMenuComponent, type QuickAccessItem} from '../../angular';\r
\r
// Load styles/tokens.css and styles/navigation.css globally.\r
@Component({\r
  selector: 'app-quick-access-menu-demo',\r
  standalone: true,\r
  imports: [UiQuickAccessMenuComponent],\r
  host: {lang: 'fa', dir: 'rtl'},\r
  encapsulation: ViewEncapsulation.None,\r
  styles: [\`\r
    app-quick-access-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }\r
    app-quick-access-menu-demo .ui-nav > .ui-nav-panel {\r
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;\r
      margin-block-start: var(--ui-space-2); box-shadow: none;\r
    }\r
    app-quick-access-menu-demo .ui-nav :is(summary, button, a) { min-block-size: var(--ui-control-touch); }\r
    app-quick-access-menu-demo .ui-nav :is(summary, a) { align-content: center; }\r
    app-quick-access-menu-demo .ui-nav button:disabled { cursor: default; }\r
  \`],\r
  template: \`\r
    <div (click)="followShortcut($event, heading)" (auxclick)="followShortcut($event, heading)">\r
      <app-quick-access-menu [items]="shortcuts" (action)="runShortcut($event)" />\r
    </div>\r
    <h3 #heading [id]="targetId" tabindex="-1">خلاصهٔ سفارش آزمایشی</h3>\r
    <p>سفارش ۱۰۲۸ برای مریم کیانی؛ در مسیر تحویل به کرج.</p>\r
    <p role="status">\r
      @if (showTracking()) {\r
        کد رهگیری آزمایشی: <bdi dir="ltr">BFT-1028</bdi>\r
      } @else {\r
        کد رهگیری را از منوی دسترسی سریع ببینید.\r
      }\r
    </p>\r
  \`,\r
})\r
export class QuickAccessMenuDemoComponent {\r
  private static nextId = 0;\r
  readonly targetId = \`quick-access-order-\${QuickAccessMenuDemoComponent.nextId++}\`;\r
  private readonly href = \`#\${this.targetId}\`;\r
  readonly shortcuts: readonly QuickAccessItem[] = [\r
    {id: 'order', label: 'خلاصهٔ سفارش', href: this.href},\r
    {id: 'tracking', label: 'نمایش کد رهگیری'},\r
    {id: 'report', label: 'گزارش مالی (در دسترس نیست)', disabled: true},\r
  ];\r
  readonly showTracking = signal(false);\r
\r
  followShortcut(event: MouseEvent, heading: HTMLHeadingElement) {\r
    if (event.type === 'auxclick' && event.button !== 1) return;\r
    if (!(event.target instanceof Element) || event.target.closest('a')?.getAttribute('href') !== this.href) return;\r
    // Follow the demo's in-page link without changing the docs router's hash.\r
    event.preventDefault();\r
    if (event.type === 'click') heading.focus();\r
  }\r
\r
  runShortcut(item: QuickAccessItem) {\r
    if (item.id === 'tracking') this.showTracking.set(true);\r
  }\r
}\r
`;function tt(){const t=`quick-access-order-${i.useId()}`,s=i.useRef(null),[l,r]=i.useState(!1),c=`#${t}`,n=[{id:"order",label:"Order summary",href:c},{id:"tracking",label:"Show tracking code"},{id:"report",label:"Financial report (unavailable)",disabled:!0}];function a(o){o.type==="auxclick"&&o.button!==1||!(o.target instanceof Element)||o.target.closest("a")?.getAttribute("href")!==c||(o.preventDefault(),o.type==="click"&&s.current?.focus())}return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("div",{onClick:a,onAuxClick:a,children:e.jsx(ae,{title:"Quick access",emptyLabel:"No shortcuts",items:n,onAction:o=>{o.id==="tracking"&&r(!0)}})}),e.jsx("h3",{id:t,ref:s,tabIndex:-1,children:"Sample order summary"}),e.jsx("p",{children:"Order 1028 for Maryam Kiani is on its way to Karaj."}),e.jsx("p",{role:"status",children:l?e.jsxs(e.Fragment,{children:["Sample tracking code: ",e.jsx("bdi",{dir:"ltr",children:"BFT-1028"})]}):"Find the tracking code in Quick access."})]})}const at=`import {useId, useRef, useState, type MouseEvent} from 'react';
import {QuickAccessMenu, type QuickAccessItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/navigation.css';

export function QuickAccessMenuDemo() {
  const targetId = \`quick-access-order-\${useId()}\`;
  const heading = useRef<HTMLHeadingElement>(null);
  const [showTracking, setShowTracking] = useState(false);
  const href = \`#\${targetId}\`;
  const shortcuts: readonly QuickAccessItem[] = [
    {id: 'order', label: 'Order summary', href},
    {id: 'tracking', label: 'Show tracking code'},
    {id: 'report', label: 'Financial report (unavailable)', disabled: true},
  ];

  function followShortcut(event: MouseEvent<HTMLDivElement>) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    if (!(event.target instanceof Element) || event.target.closest('a')?.getAttribute('href') !== href) return;
    // Follow the demo's in-page link without changing the docs router's hash.
    event.preventDefault();
    if (event.type === 'click') heading.current?.focus();
  }

  return (
    <div lang="en" dir="ltr">
      <div onClick={followShortcut} onAuxClick={followShortcut}>
        <QuickAccessMenu title="Quick access" emptyLabel="No shortcuts" items={shortcuts} onAction={item => {
          if (item.id === 'tracking') setShowTracking(true);
        }} />
      </div>
      <h3 id={targetId} ref={heading} tabIndex={-1}>Sample order summary</h3>
      <p>Order 1028 for Maryam Kiani is on its way to Karaj.</p>
      <p role="status">
        {showTracking ? <>Sample tracking code: <bdi dir="ltr">BFT-1028</bdi></> : 'Find the tracking code in Quick access.'}
      </p>
    </div>
  );
}
`,rt=`import {Component, signal, ViewEncapsulation} from '@angular/core';
import {UiQuickAccessMenuComponent, type QuickAccessItem} from '../../angular';

// Load styles/tokens.css and styles/navigation.css globally.
@Component({
  selector: 'app-quick-access-menu-demo',
  standalone: true,
  imports: [UiQuickAccessMenuComponent],
  host: {lang: 'en', dir: 'ltr'},
  encapsulation: ViewEncapsulation.None,
  styles: [\`
    app-quick-access-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-quick-access-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-quick-access-menu-demo .ui-nav :is(summary, button, a) { min-block-size: var(--ui-control-touch); }
    app-quick-access-menu-demo .ui-nav :is(summary, a) { align-content: center; }
    app-quick-access-menu-demo .ui-nav button:disabled { cursor: default; }
  \`],
  template: \`
    <div (click)="followShortcut($event, heading)" (auxclick)="followShortcut($event, heading)">
      <app-quick-access-menu title="Quick access" emptyLabel="No shortcuts" [items]="shortcuts" (action)="runShortcut($event)" />
    </div>
    <h3 #heading [id]="targetId" tabindex="-1">Sample order summary</h3>
    <p>Order 1028 for Maryam Kiani is on its way to Karaj.</p>
    <p role="status">
      @if (showTracking()) {
        Sample tracking code: <bdi dir="ltr">BFT-1028</bdi>
      } @else {
        Find the tracking code in Quick access.
      }
    </p>
  \`,
})
export class QuickAccessMenuDemoComponent {
  private static nextId = 0;
  readonly targetId = \`quick-access-order-\${QuickAccessMenuDemoComponent.nextId++}\`;
  private readonly href = \`#\${this.targetId}\`;
  readonly shortcuts: readonly QuickAccessItem[] = [
    {id: 'order', label: 'Order summary', href: this.href},
    {id: 'tracking', label: 'Show tracking code'},
    {id: 'report', label: 'Financial report (unavailable)', disabled: true},
  ];
  readonly showTracking = signal(false);

  followShortcut(event: MouseEvent, heading: HTMLHeadingElement) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    if (!(event.target instanceof Element) || event.target.closest('a')?.getAttribute('href') !== this.href) return;
    // Follow the demo's in-page link without changing the docs router's hash.
    event.preventDefault();
    if (event.type === 'click') heading.focus();
  }

  runShortcut(item: QuickAccessItem) {
    if (item.id === 'tracking') this.showTracking.set(true);
  }
}
`,H=[{id:"shipment",title:"آمادهٔ تحویل به پیک",message:"سفارش ۱۰۲۸ تا ساعت ۱۴ در انبار کرج آمادهٔ تحویل است.",workspaceName:"ارسال",time:"۱۰:۳۰",isRead:!1},{id:"inventory",title:"موجودی چسب بسته‌بندی کم است",message:"تنها ۸ حلقه در انبار مرکزی باقی مانده است.",workspaceName:"انبار",time:"۰۹:۱۵",isRead:!1},{id:"payment",title:"پرداخت سفارش تأیید شد",message:"پرداخت سفارش ۱۰۳۴ ثبت شد و سفارش به صف بسته‌بندی رفت.",workspaceName:"فروش",time:"دیروز",isRead:!0}],st="انتخاب هر اعلان، همان اعلان را در این نمونه خوانده‌شده می‌کند.";function nt(){const[t,s]=i.useState(H),[l,r]=i.useState(st),c=i.useRef(null);function n(o){s(u=>u.map(d=>d.id===o.id?{...d,isRead:!0}:d)),r(`اعلان «${o.title}» خوانده شد.`)}function a(){c.current?.querySelector("summary")?.focus(),s(o=>o.map(u=>({...u,isRead:!0}))),r("همهٔ اعلان‌های نمونه خوانده شدند.")}return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("div",{ref:c,children:e.jsx(re,{items:t,onSelectItem:n,onMarkAllRead:a})}),e.jsx("p",{role:"status",children:l}),e.jsx(x,{variant:"secondary",onClick:()=>{s(H),r("وضعیت اولیهٔ اعلان‌های نمونه برگشت.")},children:"بازنشانی اعلان‌ها"})]})}const it=`import {useRef, useState} from 'react';\r
import {Button, NotificationMenu, type NotificationItem} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/navigation.css';\r
\r
const notifications: readonly NotificationItem[] = [\r
  {id: 'shipment', title: 'آمادهٔ تحویل به پیک', message: 'سفارش ۱۰۲۸ تا ساعت ۱۴ در انبار کرج آمادهٔ تحویل است.', workspaceName: 'ارسال', time: '۱۰:۳۰', isRead: false},\r
  {id: 'inventory', title: 'موجودی چسب بسته‌بندی کم است', message: 'تنها ۸ حلقه در انبار مرکزی باقی مانده است.', workspaceName: 'انبار', time: '۰۹:۱۵', isRead: false},\r
  {id: 'payment', title: 'پرداخت سفارش تأیید شد', message: 'پرداخت سفارش ۱۰۳۴ ثبت شد و سفارش به صف بسته‌بندی رفت.', workspaceName: 'فروش', time: 'دیروز', isRead: true},\r
];\r
const initialStatus = 'انتخاب هر اعلان، همان اعلان را در این نمونه خوانده‌شده می‌کند.';\r
\r
export function NotificationMenuDemo() {\r
  const [items, setItems] = useState(notifications);\r
  const [status, setStatus] = useState(initialStatus);\r
  const menu = useRef<HTMLDivElement>(null);\r
\r
  function select(item: NotificationItem) {\r
    setItems(current => current.map(notice => notice.id === item.id ? {...notice, isRead: true} : notice));\r
    setStatus(\`اعلان «\${item.title}» خوانده شد.\`);\r
  }\r
\r
  function markAllRead() {\r
    // The mark-all button disappears when the unread count reaches zero.\r
    menu.current?.querySelector('summary')?.focus();\r
    setItems(current => current.map(item => ({...item, isRead: true})));\r
    setStatus('همهٔ اعلان‌های نمونه خوانده شدند.');\r
  }\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <div ref={menu}>\r
        <NotificationMenu items={items} onSelectItem={select} onMarkAllRead={markAllRead} />\r
      </div>\r
      <p role="status">{status}</p>\r
      <Button variant="secondary" onClick={() => {\r
        setItems(notifications);\r
        setStatus('وضعیت اولیهٔ اعلان‌های نمونه برگشت.');\r
      }}>بازنشانی اعلان‌ها</Button>\r
    </div>\r
  );\r
}\r
`,ot=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
import {UiButtonComponent, UiNotificationMenuComponent, type NotificationItem} from '../../angular';\r
\r
const notifications: readonly NotificationItem[] = [\r
  {id: 'shipment', title: 'آمادهٔ تحویل به پیک', message: 'سفارش ۱۰۲۸ تا ساعت ۱۴ در انبار کرج آمادهٔ تحویل است.', workspaceName: 'ارسال', time: '۱۰:۳۰', isRead: false},\r
  {id: 'inventory', title: 'موجودی چسب بسته‌بندی کم است', message: 'تنها ۸ حلقه در انبار مرکزی باقی مانده است.', workspaceName: 'انبار', time: '۰۹:۱۵', isRead: false},\r
  {id: 'payment', title: 'پرداخت سفارش تأیید شد', message: 'پرداخت سفارش ۱۰۳۴ ثبت شد و سفارش به صف بسته‌بندی رفت.', workspaceName: 'فروش', time: 'دیروز', isRead: true},\r
];\r
\r
// Load styles/tokens.css and styles/navigation.css globally.\r
@Component({\r
  selector: 'app-notification-menu-demo',\r
  standalone: true,\r
  imports: [UiButtonComponent, UiNotificationMenuComponent],\r
  host: {lang: 'fa', dir: 'rtl'},\r
  encapsulation: ViewEncapsulation.None,\r
  styles: [\`\r
    app-notification-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }\r
    app-notification-menu-demo .ui-nav > .ui-nav-panel {\r
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;\r
      margin-block-start: var(--ui-space-2); box-shadow: none;\r
    }\r
    app-notification-menu-demo .ui-nav :is(summary, button) { min-block-size: var(--ui-control-touch); }\r
    app-notification-menu-demo .ui-nav summary { align-content: center; }\r
  \`],\r
  template: \`\r
    <div #menu>\r
      <app-notification-menu [items]="items()" (selectItem)="select($event)" (markAllRead)="markAllRead(menu)" />\r
    </div>\r
    <p role="status">{{ status() }}</p>\r
    <button app-button variant="secondary" (click)="reset()">بازنشانی اعلان‌ها</button>\r
  \`,\r
})\r
export class NotificationMenuDemoComponent {\r
  readonly items = signal(notifications);\r
  readonly status = signal('انتخاب هر اعلان، همان اعلان را در این نمونه خوانده‌شده می‌کند.');\r
\r
  select(item: NotificationItem) {\r
    this.items.update(current => current.map(notice => notice.id === item.id ? {...notice, isRead: true} : notice));\r
    this.status.set(\`اعلان «\${item.title}» خوانده شد.\`);\r
  }\r
\r
  markAllRead(menu: HTMLElement) {\r
    // The mark-all button disappears when the unread count reaches zero.\r
    menu.querySelector('summary')?.focus();\r
    this.items.update(current => current.map(item => ({...item, isRead: true})));\r
    this.status.set('همهٔ اعلان‌های نمونه خوانده شدند.');\r
  }\r
\r
  reset() {\r
    this.items.set(notifications);\r
    this.status.set('وضعیت اولیهٔ اعلان‌های نمونه برگشت.');\r
  }\r
}\r
`,G=[{id:"shipment",title:"Ready for courier pickup",message:"Order 1028 is ready for pickup at the Karaj warehouse until 14:00.",workspaceName:"Shipping",time:"10:30",isRead:!1},{id:"inventory",title:"Packing tape is running low",message:"Only 8 rolls remain in the central warehouse.",workspaceName:"Warehouse",time:"09:15",isRead:!1},{id:"payment",title:"Order payment confirmed",message:"Payment for order 1034 was recorded and the order moved to the packing queue.",workspaceName:"Sales",time:"Yesterday",isRead:!0}],lt="Select a notification to mark it as read in this example.";function ct(){const[t,s]=i.useState(G),[l,r]=i.useState(lt),c=i.useRef(null);function n(o){s(u=>u.map(d=>d.id===o.id?{...d,isRead:!0}:d)),r(`Marked as read: ${o.title}.`)}function a(){c.current?.querySelector("summary")?.focus(),s(o=>o.map(u=>({...u,isRead:!0}))),r("All sample notifications are marked as read.")}return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("div",{ref:c,children:e.jsx(re,{title:"Notifications",markAllLabel:"Mark all as read",unreadLabel:"Unread",emptyLabel:"No notifications",loadingLabel:"Loading…",items:t,onSelectItem:n,onMarkAllRead:a})}),e.jsx("p",{role:"status",children:l}),e.jsx(x,{variant:"secondary",onClick:()=>{s(G),r("Sample notifications were reset.")},children:"Reset notifications"})]})}const dt=`import {useRef, useState} from 'react';
import {Button, NotificationMenu, type NotificationItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/navigation.css';

const notifications: readonly NotificationItem[] = [
  {id: 'shipment', title: 'Ready for courier pickup', message: 'Order 1028 is ready for pickup at the Karaj warehouse until 14:00.', workspaceName: 'Shipping', time: '10:30', isRead: false},
  {id: 'inventory', title: 'Packing tape is running low', message: 'Only 8 rolls remain in the central warehouse.', workspaceName: 'Warehouse', time: '09:15', isRead: false},
  {id: 'payment', title: 'Order payment confirmed', message: 'Payment for order 1034 was recorded and the order moved to the packing queue.', workspaceName: 'Sales', time: 'Yesterday', isRead: true},
];
const initialStatus = 'Select a notification to mark it as read in this example.';

export function NotificationMenuDemo() {
  const [items, setItems] = useState(notifications);
  const [status, setStatus] = useState(initialStatus);
  const menu = useRef<HTMLDivElement>(null);

  function select(item: NotificationItem) {
    setItems(current => current.map(notice => notice.id === item.id ? {...notice, isRead: true} : notice));
    setStatus(\`Marked as read: \${item.title}.\`);
  }

  function markAllRead() {
    // The mark-all button disappears when the unread count reaches zero.
    menu.current?.querySelector('summary')?.focus();
    setItems(current => current.map(item => ({...item, isRead: true})));
    setStatus('All sample notifications are marked as read.');
  }

  return (
    <div lang="en" dir="ltr">
      <div ref={menu}>
        <NotificationMenu title="Notifications" markAllLabel="Mark all as read" unreadLabel="Unread"
          emptyLabel="No notifications" loadingLabel="Loading…" items={items} onSelectItem={select} onMarkAllRead={markAllRead} />
      </div>
      <p role="status">{status}</p>
      <Button variant="secondary" onClick={() => {
        setItems(notifications);
        setStatus('Sample notifications were reset.');
      }}>Reset notifications</Button>
    </div>
  );
}
`,pt=`import {Component, signal, ViewEncapsulation} from '@angular/core';
import {UiButtonComponent, UiNotificationMenuComponent, type NotificationItem} from '../../angular';

const notifications: readonly NotificationItem[] = [
  {id: 'shipment', title: 'Ready for courier pickup', message: 'Order 1028 is ready for pickup at the Karaj warehouse until 14:00.', workspaceName: 'Shipping', time: '10:30', isRead: false},
  {id: 'inventory', title: 'Packing tape is running low', message: 'Only 8 rolls remain in the central warehouse.', workspaceName: 'Warehouse', time: '09:15', isRead: false},
  {id: 'payment', title: 'Order payment confirmed', message: 'Payment for order 1034 was recorded and the order moved to the packing queue.', workspaceName: 'Sales', time: 'Yesterday', isRead: true},
];

// Load styles/tokens.css and styles/navigation.css globally.
@Component({
  selector: 'app-notification-menu-demo',
  standalone: true,
  imports: [UiButtonComponent, UiNotificationMenuComponent],
  host: {lang: 'en', dir: 'ltr'},
  encapsulation: ViewEncapsulation.None,
  styles: [\`
    app-notification-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-notification-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-notification-menu-demo .ui-nav :is(summary, button) { min-block-size: var(--ui-control-touch); }
    app-notification-menu-demo .ui-nav summary { align-content: center; }
  \`],
  template: \`
    <div #menu>
      <app-notification-menu title="Notifications" markAllLabel="Mark all as read" unreadLabel="Unread"
        emptyLabel="No notifications" loadingLabel="Loading…" [items]="items()" (selectItem)="select($event)" (markAllRead)="markAllRead(menu)" />
    </div>
    <p role="status">{{ status() }}</p>
    <button app-button variant="secondary" (click)="reset()">Reset notifications</button>
  \`,
})
export class NotificationMenuDemoComponent {
  readonly items = signal(notifications);
  readonly status = signal('Select a notification to mark it as read in this example.');

  select(item: NotificationItem) {
    this.items.update(current => current.map(notice => notice.id === item.id ? {...notice, isRead: true} : notice));
    this.status.set(\`Marked as read: \${item.title}.\`);
  }

  markAllRead(menu: HTMLElement) {
    // The mark-all button disappears when the unread count reaches zero.
    menu.querySelector('summary')?.focus();
    this.items.update(current => current.map(item => ({...item, isRead: true})));
    this.status.set('All sample notifications are marked as read.');
  }

  reset() {
    this.items.set(notifications);
    this.status.set('Sample notifications were reset.');
  }
}
`,ut=[{id:"orders",label:"سفارش‌ها",results:[{id:"1024",label:"سفارش ۱۰۲۴؛ فروشگاه آبان",detail:"در انتظار هماهنگی ارسال"},{id:"1026",label:"سفارش ۱۰۲۶؛ کتاب‌فروشی باران",detail:"آمادهٔ ارسال به انبار غرب"}]},{id:"warehouses",label:"انبارها",results:[{id:"west",label:"انبار غرب",detail:"پذیرش بار در شیفت صبح"},{id:"central",label:"انبار مرکزی",detail:"پذیرش بار در دو شیفت"}]}],mt=`
  [data-example="global-search"] .ui-nav { max-inline-size: 26rem; }
  [data-example="global-search"] .ui-nav > .ui-nav-panel {
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;
    margin-block-start: var(--ui-space-2); box-shadow: none;
  }
  [data-example="global-search"] .ui-nav :is(input, button) { min-block-size: var(--ui-control-touch); }
  [data-example="global-search"] .ui-nav input { flex: 1 1 12rem; }
  [data-example="global-search"] .ui-nav-stack button { text-align: start; }
`;function ht(){const t=i.useRef(null),[s,l]=i.useState(""),[r,c]=i.useState(!0),[n,a]=i.useState(null),o=w(s.trim()),u=ut.map(m=>({...m,results:m.results.filter(y=>w(`${y.label} ${y.detail}`).includes(o))}));function d(){t.current?.querySelector('input[type="search"]')?.focus()}function f(m){l(m),m||d()}function v(m){a(m),d(),c(!1)}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"global-search",children:[e.jsx("style",{children:mt}),e.jsx("p",{children:"در داده‌های نمونه، «انبار» یا «۱۰۲۴» را جست‌وجو کنید. انتخاب نتیجه مسیر صفحه را تغییر نمی‌دهد."}),e.jsx("div",{ref:t,onKeyDown:m=>{m.key==="Escape"&&(m.preventDefault(),d(),c(!1))},children:e.jsx(se,{label:"جست‌وجوی سفارش و انبار",query:s,groups:u,open:r,prompt:"نام گیرنده، نام انبار یا شمارهٔ سفارش را وارد کنید.",emptyLabel:"نتیجه‌ای یافت نشد. نام یا شمارهٔ دیگری را امتحان کنید.",onQueryChange:f,onOpenChange:c,onSelectResult:v})}),e.jsx("p",{role:"status","data-example-status":"search-selection",children:n&&`نتیجهٔ انتخاب‌شده: ${n.result.label} — ${n.result.detail}`})]})}const ft=`import {useRef, useState} from 'react';\r
import {GlobalSearch, type SearchGroup, type SearchSelection} from '../../react';\r
import {normalizeText} from '../../grid/core';\r
import '../../styles/tokens.css';\r
import '../../styles/navigation.css';\r
\r
const catalog: readonly SearchGroup[] = [\r
  {id: 'orders', label: 'سفارش‌ها', results: [\r
    {id: '1024', label: 'سفارش ۱۰۲۴؛ فروشگاه آبان', detail: 'در انتظار هماهنگی ارسال'},\r
    {id: '1026', label: 'سفارش ۱۰۲۶؛ کتاب‌فروشی باران', detail: 'آمادهٔ ارسال به انبار غرب'},\r
  ]},\r
  {id: 'warehouses', label: 'انبارها', results: [\r
    {id: 'west', label: 'انبار غرب', detail: 'پذیرش بار در شیفت صبح'},\r
    {id: 'central', label: 'انبار مرکزی', detail: 'پذیرش بار در دو شیفت'},\r
  ]},\r
];\r
\r
const exampleStyles = \`\r
  [data-example="global-search"] .ui-nav { max-inline-size: 26rem; }\r
  [data-example="global-search"] .ui-nav > .ui-nav-panel {\r
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;\r
    margin-block-start: var(--ui-space-2); box-shadow: none;\r
  }\r
  [data-example="global-search"] .ui-nav :is(input, button) { min-block-size: var(--ui-control-touch); }\r
  [data-example="global-search"] .ui-nav input { flex: 1 1 12rem; }\r
  [data-example="global-search"] .ui-nav-stack button { text-align: start; }\r
\`;\r
\r
export function GlobalSearchDemo() {\r
  const search = useRef<HTMLDivElement>(null);\r
  const [query, setQuery] = useState('');\r
  const [open, setOpen] = useState(true);\r
  const [selection, setSelection] = useState<SearchSelection | null>(null);\r
  const term = normalizeText(query.trim());\r
  const groups = catalog.map(group => ({...group, results: group.results.filter(result =>\r
    normalizeText(\`\${result.label} \${result.detail}\`).includes(term))}));\r
\r
  function focusField() {\r
    search.current?.querySelector<HTMLInputElement>('input[type="search"]')?.focus();\r
  }\r
\r
  function updateQuery(value: string) {\r
    setQuery(value);\r
    // The clear button disappears with the query. Return focus to the input first.\r
    if (!value) focusField();\r
  }\r
\r
  function selectResult(value: SearchSelection) {\r
    setSelection(value);\r
    focusField();\r
    setOpen(false);\r
  }\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="global-search">\r
      <style>{exampleStyles}</style>\r
      <p>در داده‌های نمونه، «انبار» یا «۱۰۲۴» را جست‌وجو کنید. انتخاب نتیجه مسیر صفحه را تغییر نمی‌دهد.</p>\r
      <div ref={search} onKeyDown={event => {\r
        if (event.key !== 'Escape') return;\r
        event.preventDefault();\r
        focusField();\r
        setOpen(false);\r
      }}>\r
        <GlobalSearch label="جست‌وجوی سفارش و انبار" query={query} groups={groups} open={open}\r
          prompt="نام گیرنده، نام انبار یا شمارهٔ سفارش را وارد کنید."\r
          emptyLabel="نتیجه‌ای یافت نشد. نام یا شمارهٔ دیگری را امتحان کنید."\r
          onQueryChange={updateQuery} onOpenChange={setOpen} onSelectResult={selectResult} />\r
      </div>\r
      <p role="status" data-example-status="search-selection">{selection &&\r
        \`نتیجهٔ انتخاب‌شده: \${selection.result.label} — \${selection.result.detail}\`}</p>\r
    </div>\r
  );\r
}\r
`,gt=`import {ChangeDetectionStrategy, Component, computed, ElementRef, signal, viewChild, ViewEncapsulation} from '@angular/core';\r
import {UiGlobalSearchComponent, type SearchGroup, type SearchSelection} from '../../angular';\r
import {normalizeText} from '../../grid/core';\r
\r
const catalog: readonly SearchGroup[] = [\r
  {id: 'orders', label: 'سفارش‌ها', results: [\r
    {id: '1024', label: 'سفارش ۱۰۲۴؛ فروشگاه آبان', detail: 'در انتظار هماهنگی ارسال'},\r
    {id: '1026', label: 'سفارش ۱۰۲۶؛ کتاب‌فروشی باران', detail: 'آمادهٔ ارسال به انبار غرب'},\r
  ]},\r
  {id: 'warehouses', label: 'انبارها', results: [\r
    {id: 'west', label: 'انبار غرب', detail: 'پذیرش بار در شیفت صبح'},\r
    {id: 'central', label: 'انبار مرکزی', detail: 'پذیرش بار در دو شیفت'},\r
  ]},\r
];\r
\r
// Load styles/tokens.css and styles/navigation.css globally in the host application.\r
@Component({\r
  selector: 'app-global-search-demo',\r
  standalone: true,\r
  imports: [UiGlobalSearchComponent],\r
  changeDetection: ChangeDetectionStrategy.OnPush,\r
  encapsulation: ViewEncapsulation.None,\r
  styles: [\`\r
    [data-example="global-search"] .ui-nav { max-inline-size: 26rem; }\r
    [data-example="global-search"] .ui-nav > .ui-nav-panel {\r
      position: static; inline-size: 100%; max-block-size: none; overflow: visible;\r
      margin-block-start: var(--ui-space-2); box-shadow: none;\r
    }\r
    [data-example="global-search"] .ui-nav :is(input, button) { min-block-size: var(--ui-control-touch); }\r
    [data-example="global-search"] .ui-nav input { flex: 1 1 12rem; }\r
    [data-example="global-search"] .ui-nav-stack button { text-align: start; }\r
  \`],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="global-search">\r
      <p>در داده‌های نمونه، «انبار» یا «۱۰۲۴» را جست‌وجو کنید. انتخاب نتیجه مسیر صفحه را تغییر نمی‌دهد.</p>\r
      <div #search (keydown.escape)="closeWithEscape($event)">\r
        <app-global-search label="جست‌وجوی سفارش و انبار" [query]="query()" [groups]="groups()" [open]="open()"\r
          prompt="نام گیرنده، نام انبار یا شمارهٔ سفارش را وارد کنید."\r
          emptyLabel="نتیجه‌ای یافت نشد. نام یا شمارهٔ دیگری را امتحان کنید."\r
          (queryChange)="updateQuery($event)" (openChange)="open.set($event)" (selectResult)="selectResult($event)" />\r
      </div>\r
      <p role="status" data-example-status="search-selection">@if (selection(); as selected) {\r
        نتیجهٔ انتخاب‌شده: {{ selected.result.label }} — {{ selected.result.detail }}\r
      }</p>\r
    </div>\r
  \`,\r
})\r
export class GlobalSearchDemo {\r
  private readonly search = viewChild.required<ElementRef<HTMLDivElement>>('search');\r
  readonly query = signal('');\r
  readonly open = signal(true);\r
  readonly selection = signal<SearchSelection | null>(null);\r
  readonly groups = computed(() => {\r
    const term = normalizeText(this.query().trim());\r
    return catalog.map(group => ({...group, results: group.results.filter(result =>\r
      normalizeText(\`\${result.label} \${result.detail}\`).includes(term))}));\r
  });\r
\r
  updateQuery(value: string) {\r
    this.query.set(value);\r
    // The clear button disappears with the query. Return focus to the input first.\r
    if (!value) this.focusField();\r
  }\r
\r
  selectResult(value: SearchSelection) {\r
    this.selection.set(value);\r
    this.focusField();\r
    this.open.set(false);\r
  }\r
\r
  closeWithEscape(event: Event) {\r
    event.preventDefault();\r
    this.focusField();\r
    this.open.set(false);\r
  }\r
\r
  private focusField() {\r
    this.search().nativeElement.querySelector<HTMLInputElement>('input[type="search"]')?.focus();\r
  }\r
}\r
`,bt=[{id:"orders",label:"Orders",results:[{id:"1024",label:"Order 1024: Aban Store",detail:"Awaiting dispatch planning"},{id:"1026",label:"Order 1026: Baran Bookshop",detail:"Ready to ship to the West warehouse"}]},{id:"warehouses",label:"Warehouses",results:[{id:"west",label:"West warehouse",detail:"Accepts deliveries during the morning shift"},{id:"central",label:"Central warehouse",detail:"Accepts deliveries during both shifts"}]}],vt=`
  [data-example="global-search"] .ui-nav { max-inline-size: 26rem; }
  [data-example="global-search"] .ui-nav > .ui-nav-panel {
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;
    margin-block-start: var(--ui-space-2); box-shadow: none;
  }
  [data-example="global-search"] .ui-nav :is(input, button) { min-block-size: var(--ui-control-touch); }
  [data-example="global-search"] .ui-nav input { flex: 1 1 12rem; }
  [data-example="global-search"] .ui-nav-stack button { text-align: start; }
`;function yt(){const t=i.useRef(null),[s,l]=i.useState(""),[r,c]=i.useState(!0),[n,a]=i.useState(null),o=w(s.trim()),u=bt.map(m=>({...m,results:m.results.filter(y=>w(`${y.label} ${y.detail}`).includes(o))}));function d(){t.current?.querySelector('input[type="search"]')?.focus()}function f(m){l(m),m||d()}function v(m){a(m),d(),c(!1)}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"global-search",children:[e.jsx("style",{children:vt}),e.jsx("p",{children:"Search the sample data for “warehouse” or “1024”. Selecting a result does not change the page route."}),e.jsx("div",{ref:t,onKeyDown:m=>{m.key==="Escape"&&(m.preventDefault(),d(),c(!1))},children:e.jsx(se,{clearLabel:"Clear",loadingLabel:"Searching…",label:"Search orders and warehouses",query:s,groups:u,open:r,prompt:"Enter a recipient, warehouse, or order number.",emptyLabel:"No results found. Try another name or number.",onQueryChange:f,onOpenChange:c,onSelectResult:v})}),e.jsx("p",{role:"status","data-example-status":"search-selection",children:n&&`Selected result: ${n.result.label} — ${n.result.detail}`})]})}const xt=`import {useRef, useState} from 'react';
import {GlobalSearch, type SearchGroup, type SearchSelection} from '../../react';
import {normalizeText} from '../../grid/core';
import '../../styles/tokens.css';
import '../../styles/navigation.css';

const catalog: readonly SearchGroup[] = [
  {id: 'orders', label: 'Orders', results: [
    {id: '1024', label: 'Order 1024: Aban Store', detail: 'Awaiting dispatch planning'},
    {id: '1026', label: 'Order 1026: Baran Bookshop', detail: 'Ready to ship to the West warehouse'},
  ]},
  {id: 'warehouses', label: 'Warehouses', results: [
    {id: 'west', label: 'West warehouse', detail: 'Accepts deliveries during the morning shift'},
    {id: 'central', label: 'Central warehouse', detail: 'Accepts deliveries during both shifts'},
  ]},
];

const exampleStyles = \`
  [data-example="global-search"] .ui-nav { max-inline-size: 26rem; }
  [data-example="global-search"] .ui-nav > .ui-nav-panel {
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;
    margin-block-start: var(--ui-space-2); box-shadow: none;
  }
  [data-example="global-search"] .ui-nav :is(input, button) { min-block-size: var(--ui-control-touch); }
  [data-example="global-search"] .ui-nav input { flex: 1 1 12rem; }
  [data-example="global-search"] .ui-nav-stack button { text-align: start; }
\`;

export function GlobalSearchDemo() {
  const search = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(true);
  const [selection, setSelection] = useState<SearchSelection | null>(null);
  const term = normalizeText(query.trim());
  const groups = catalog.map(group => ({...group, results: group.results.filter(result =>
    normalizeText(\`\${result.label} \${result.detail}\`).includes(term))}));

  function focusField() {
    search.current?.querySelector<HTMLInputElement>('input[type="search"]')?.focus();
  }

  function updateQuery(value: string) {
    setQuery(value);
    // The clear button disappears with the query. Return focus to the input first.
    if (!value) focusField();
  }

  function selectResult(value: SearchSelection) {
    setSelection(value);
    focusField();
    setOpen(false);
  }

  return (
    <div lang="en" dir="ltr" data-example="global-search">
      <style>{exampleStyles}</style>
      <p>Search the sample data for “warehouse” or “1024”. Selecting a result does not change the page route.</p>
      <div ref={search} onKeyDown={event => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        focusField();
        setOpen(false);
      }}>
        <GlobalSearch clearLabel="Clear" loadingLabel="Searching…" label="Search orders and warehouses" query={query} groups={groups} open={open}
          prompt="Enter a recipient, warehouse, or order number."
          emptyLabel="No results found. Try another name or number."
          onQueryChange={updateQuery} onOpenChange={setOpen} onSelectResult={selectResult} />
      </div>
      <p role="status" data-example-status="search-selection">{selection &&
        \`Selected result: \${selection.result.label} — \${selection.result.detail}\`}</p>
    </div>
  );
}
`,wt=`import {ChangeDetectionStrategy, Component, computed, ElementRef, signal, viewChild, ViewEncapsulation} from '@angular/core';
import {UiGlobalSearchComponent, type SearchGroup, type SearchSelection} from '../../angular';
import {normalizeText} from '../../grid/core';

const catalog: readonly SearchGroup[] = [
  {id: 'orders', label: 'Orders', results: [
    {id: '1024', label: 'Order 1024: Aban Store', detail: 'Awaiting dispatch planning'},
    {id: '1026', label: 'Order 1026: Baran Bookshop', detail: 'Ready to ship to the West warehouse'},
  ]},
  {id: 'warehouses', label: 'Warehouses', results: [
    {id: 'west', label: 'West warehouse', detail: 'Accepts deliveries during the morning shift'},
    {id: 'central', label: 'Central warehouse', detail: 'Accepts deliveries during both shifts'},
  ]},
];

// Load styles/tokens.css and styles/navigation.css globally in the host application.
@Component({
  selector: 'app-global-search-demo',
  standalone: true,
  imports: [UiGlobalSearchComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styles: [\`
    [data-example="global-search"] .ui-nav { max-inline-size: 26rem; }
    [data-example="global-search"] .ui-nav > .ui-nav-panel {
      position: static; inline-size: 100%; max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    [data-example="global-search"] .ui-nav :is(input, button) { min-block-size: var(--ui-control-touch); }
    [data-example="global-search"] .ui-nav input { flex: 1 1 12rem; }
    [data-example="global-search"] .ui-nav-stack button { text-align: start; }
  \`],
  template: \`
    <div lang="en" dir="ltr" data-example="global-search">
      <p>Search the sample data for “warehouse” or “1024”. Selecting a result does not change the page route.</p>
      <div #search (keydown.escape)="closeWithEscape($event)">
        <app-global-search clearLabel="Clear" loadingLabel="Searching…" label="Search orders and warehouses" [query]="query()" [groups]="groups()" [open]="open()"
          prompt="Enter a recipient, warehouse, or order number."
          emptyLabel="No results found. Try another name or number."
          (queryChange)="updateQuery($event)" (openChange)="open.set($event)" (selectResult)="selectResult($event)" />
      </div>
      <p role="status" data-example-status="search-selection">@if (selection(); as selected) {
        Selected result: {{ selected.result.label }} — {{ selected.result.detail }}
      }</p>
    </div>
  \`,
})
export class GlobalSearchDemo {
  private readonly search = viewChild.required<ElementRef<HTMLDivElement>>('search');
  readonly query = signal('');
  readonly open = signal(true);
  readonly selection = signal<SearchSelection | null>(null);
  readonly groups = computed(() => {
    const term = normalizeText(this.query().trim());
    return catalog.map(group => ({...group, results: group.results.filter(result =>
      normalizeText(\`\${result.label} \${result.detail}\`).includes(term))}));
  });

  updateQuery(value: string) {
    this.query.set(value);
    // The clear button disappears with the query. Return focus to the input first.
    if (!value) this.focusField();
  }

  selectResult(value: SearchSelection) {
    this.selection.set(value);
    this.focusField();
    this.open.set(false);
  }

  closeWithEscape(event: Event) {
    event.preventDefault();
    this.focusField();
    this.open.set(false);
  }

  private focusField() {
    this.search().nativeElement.querySelector<HTMLInputElement>('input[type="search"]')?.focus();
  }
}
`,kt=[{id:"delivery-tour",label:"راهنمای هماهنگی ارسال",description:"مرور سه مرحلهٔ ثبت زمان تحویل"},{id:"track-order",label:"پیگیری سفارش ۱۰۲۶",description:"نمایش آخرین وضعیت ثبت‌شده"}],k=[{position:1,total:3,title:"سفارش را پیدا کنید",description:"در فهرست سفارش‌ها، شمارهٔ ۱۰۲۴ را جست‌وجو کنید و سفارش فروشگاه آبان را باز کنید."},{position:2,total:3,title:"مقصد و زمان تحویل را تعیین کنید",description:"انبار غرب را به‌عنوان مقصد انتخاب کنید و بازهٔ تحویل را با مسئول انبار هماهنگ کنید."},{position:3,total:3,title:"برنامهٔ ارسال را بازبینی کنید",description:"پیش از ثبت، مقصد و بازهٔ تحویل را بررسی کنید. پس از ثبت، سفارش در فهرست آمادهٔ ارسال دیده می‌شود."}],W="سفارش ۱۰۲۶ آمادهٔ ارسال به انبار غرب است.",St=`
  [data-example="smart-guide-assistant"] .ui-nav { max-inline-size: 26rem; }
  [data-example="smart-guide-assistant"] .ui-nav > .ui-nav-panel {
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;
    margin-block-start: var(--ui-space-2); box-shadow: none;
  }
  [data-example="smart-guide-assistant"] .ui-nav :is(button, input) { min-block-size: var(--ui-control-touch); }
  [data-example="smart-guide-assistant"] .ui-nav input { flex: 1 1 12rem; }
  [data-example="smart-guide-assistant"] .ui-nav-panel > button { text-align: start; }
`;function Ct(){const t=i.useRef(null),s=i.useRef(!1),[l,r]=i.useState(!1),[c,n]=i.useState(!0),[a,o]=i.useState(null),[u,d]=i.useState(""),[f,v]=i.useState("");i.useEffect(()=>{if(!s.current)return;s.current=!1;const h=a===null?".ui-nav-panel > button":'[aria-live="polite"] button';t.current?.querySelector(h)?.focus()},[a]);function m(){t.current?.querySelector("button[aria-expanded]")?.focus()}function y(h){h?n(!1):m(),r(h)}function I(h){h.id==="delivery-tour"?(d(""),s.current=!0,o(0)):d(W)}function j(){a===null||a>=k.length-1||(s.current=a===k.length-2,o(a+1))}function R(){d(a===k.length-1?"مرور مراحل هماهنگی ارسال کامل شد.":"مرور مراحل متوقف شد."),s.current=!0,o(null)}function A(h){d(["1026","وضعیت 1026"].includes(w(h))?W:"این فرمان در نمونه پشتیبانی نمی‌شود. برای پیگیری، «وضعیت ۱۰۲۶» را وارد کنید."),v(""),t.current?.querySelector("form input")?.focus()}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"smart-guide-assistant",children:[e.jsx("style",{children:St}),e.jsx("p",{children:"مراحل هماهنگی ارسال یا وضعیت سفارش را مرور کنید. فرمان «وضعیت ۱۰۲۶» را روی داده‌های نمونه امتحان کنید؛ چیزی به سرور فرستاده نمی‌شود."}),e.jsx("div",{ref:t,children:e.jsx(ne,{title:"راهنمای ارسال",open:l,message:u,actions:kt,welcome:c?"برای هماهنگی ارسال یا پیگیری سفارش ۱۰۲۶، راهنمای ارسال را باز کنید.":"",step:a===null?void 0:k[a],command:f,commandLabel:"فرمان دستیار",closeLabel:"بستن",nextLabel:"مرحلهٔ بعد",finishLabel:a===k.length-1?"پایان راهنما":"خروج از راهنما",onOpenChange:y,onDismissWelcome:()=>{m(),n(!1)},onAction:I,onNextStep:j,onEndTour:R,onCommandChange:v,onSendCommand:A})})]})}const Mt=`import {useEffect, useRef, useState} from 'react';\r
import {SmartGuideAssistant, type GuideAction, type GuideStep} from '../../react';\r
import {normalizeText} from '../../grid/core';\r
import '../../styles/tokens.css';\r
import '../../styles/navigation.css';\r
\r
const actions: readonly GuideAction[] = [\r
  {id: 'delivery-tour', label: 'راهنمای هماهنگی ارسال', description: 'مرور سه مرحلهٔ ثبت زمان تحویل'},\r
  {id: 'track-order', label: 'پیگیری سفارش ۱۰۲۶', description: 'نمایش آخرین وضعیت ثبت‌شده'},\r
];\r
\r
const steps: readonly GuideStep[] = [\r
  {position: 1, total: 3, title: 'سفارش را پیدا کنید', description: 'در فهرست سفارش‌ها، شمارهٔ ۱۰۲۴ را جست‌وجو کنید و سفارش فروشگاه آبان را باز کنید.'},\r
  {position: 2, total: 3, title: 'مقصد و زمان تحویل را تعیین کنید', description: 'انبار غرب را به‌عنوان مقصد انتخاب کنید و بازهٔ تحویل را با مسئول انبار هماهنگ کنید.'},\r
  {position: 3, total: 3, title: 'برنامهٔ ارسال را بازبینی کنید', description: 'پیش از ثبت، مقصد و بازهٔ تحویل را بررسی کنید. پس از ثبت، سفارش در فهرست آمادهٔ ارسال دیده می‌شود.'},\r
];\r
\r
const trackingMessage = 'سفارش ۱۰۲۶ آمادهٔ ارسال به انبار غرب است.';\r
\r
const exampleStyles = \`\r
  [data-example="smart-guide-assistant"] .ui-nav { max-inline-size: 26rem; }\r
  [data-example="smart-guide-assistant"] .ui-nav > .ui-nav-panel {\r
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;\r
    margin-block-start: var(--ui-space-2); box-shadow: none;\r
  }\r
  [data-example="smart-guide-assistant"] .ui-nav :is(button, input) { min-block-size: var(--ui-control-touch); }\r
  [data-example="smart-guide-assistant"] .ui-nav input { flex: 1 1 12rem; }\r
  [data-example="smart-guide-assistant"] .ui-nav-panel > button { text-align: start; }\r
\`;\r
\r
export function SmartGuideAssistantDemo() {\r
  const guide = useRef<HTMLDivElement>(null);\r
  const moveTourFocus = useRef(false);\r
  const [open, setOpen] = useState(false);\r
  const [showWelcome, setShowWelcome] = useState(true);\r
  const [stepIndex, setStepIndex] = useState<number | null>(null);\r
  const [message, setMessage] = useState('');\r
  const [command, setCommand] = useState('');\r
\r
  useEffect(() => {\r
    if (!moveTourFocus.current) return;\r
    moveTourFocus.current = false;\r
    // Starting or ending the tour replaces the focused button. So does the final step.\r
    const selector = stepIndex === null ? '.ui-nav-panel > button' : '[aria-live="polite"] button';\r
    guide.current?.querySelector<HTMLButtonElement>(selector)?.focus();\r
  }, [stepIndex]);\r
\r
  function focusTrigger() {\r
    guide.current?.querySelector<HTMLButtonElement>('button[aria-expanded]')?.focus();\r
  }\r
\r
  function setGuideOpen(value: boolean) {\r
    if (value) setShowWelcome(false);\r
    else focusTrigger();\r
    setOpen(value);\r
  }\r
\r
  function handleAction(action: GuideAction) {\r
    if (action.id === 'delivery-tour') {\r
      setMessage('');\r
      moveTourFocus.current = true;\r
      setStepIndex(0);\r
    } else {\r
      setMessage(trackingMessage);\r
    }\r
  }\r
\r
  function nextStep() {\r
    if (stepIndex === null || stepIndex >= steps.length - 1) return;\r
    moveTourFocus.current = stepIndex === steps.length - 2;\r
    setStepIndex(stepIndex + 1);\r
  }\r
\r
  function endTour() {\r
    setMessage(stepIndex === steps.length - 1 ? 'مرور مراحل هماهنگی ارسال کامل شد.' : 'مرور مراحل متوقف شد.');\r
    moveTourFocus.current = true;\r
    setStepIndex(null);\r
  }\r
\r
  function sendCommand(value: string) {\r
    setMessage(['1026', 'وضعیت 1026'].includes(normalizeText(value)) ? trackingMessage :\r
      'این فرمان در نمونه پشتیبانی نمی‌شود. برای پیگیری، «وضعیت ۱۰۲۶» را وارد کنید.');\r
    setCommand('');\r
    // Submitting with the button disables it when the field clears.\r
    guide.current?.querySelector<HTMLInputElement>('form input')?.focus();\r
  }\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="smart-guide-assistant">\r
      <style>{exampleStyles}</style>\r
      <p>مراحل هماهنگی ارسال یا وضعیت سفارش را مرور کنید. فرمان «وضعیت ۱۰۲۶» را روی داده‌های نمونه امتحان کنید؛ چیزی به سرور فرستاده نمی‌شود.</p>\r
      <div ref={guide}>\r
        <SmartGuideAssistant title="راهنمای ارسال" open={open} message={message} actions={actions}\r
          welcome={showWelcome ? 'برای هماهنگی ارسال یا پیگیری سفارش ۱۰۲۶، راهنمای ارسال را باز کنید.' : ''}\r
          step={stepIndex === null ? undefined : steps[stepIndex]} command={command} commandLabel="فرمان دستیار"\r
          closeLabel="بستن" nextLabel="مرحلهٔ بعد" finishLabel={stepIndex === steps.length - 1 ? 'پایان راهنما' : 'خروج از راهنما'}\r
          onOpenChange={setGuideOpen} onDismissWelcome={() => { focusTrigger(); setShowWelcome(false); }}\r
          onAction={handleAction} onNextStep={nextStep} onEndTour={endTour}\r
          onCommandChange={setCommand} onSendCommand={sendCommand} />\r
      </div>\r
    </div>\r
  );\r
}\r
`,Tt=`import {afterNextRender, ChangeDetectionStrategy, Component, ElementRef, inject, Injector, signal, viewChild, ViewEncapsulation} from '@angular/core';\r
import {UiSmartGuideAssistantComponent, type GuideAction, type GuideStep} from '../../angular';\r
import {normalizeText} from '../../grid/core';\r
\r
const actions: readonly GuideAction[] = [\r
  {id: 'delivery-tour', label: 'راهنمای هماهنگی ارسال', description: 'مرور سه مرحلهٔ ثبت زمان تحویل'},\r
  {id: 'track-order', label: 'پیگیری سفارش ۱۰۲۶', description: 'نمایش آخرین وضعیت ثبت‌شده'},\r
];\r
\r
const steps: readonly GuideStep[] = [\r
  {position: 1, total: 3, title: 'سفارش را پیدا کنید', description: 'در فهرست سفارش‌ها، شمارهٔ ۱۰۲۴ را جست‌وجو کنید و سفارش فروشگاه آبان را باز کنید.'},\r
  {position: 2, total: 3, title: 'مقصد و زمان تحویل را تعیین کنید', description: 'انبار غرب را به‌عنوان مقصد انتخاب کنید و بازهٔ تحویل را با مسئول انبار هماهنگ کنید.'},\r
  {position: 3, total: 3, title: 'برنامهٔ ارسال را بازبینی کنید', description: 'پیش از ثبت، مقصد و بازهٔ تحویل را بررسی کنید. پس از ثبت، سفارش در فهرست آمادهٔ ارسال دیده می‌شود.'},\r
];\r
\r
const trackingMessage = 'سفارش ۱۰۲۶ آمادهٔ ارسال به انبار غرب است.';\r
\r
// Load styles/tokens.css and styles/navigation.css globally in the host application.\r
@Component({\r
  selector: 'app-smart-guide-assistant-demo',\r
  standalone: true,\r
  imports: [UiSmartGuideAssistantComponent],\r
  changeDetection: ChangeDetectionStrategy.OnPush,\r
  encapsulation: ViewEncapsulation.None,\r
  styles: [\`\r
    [data-example="smart-guide-assistant"] .ui-nav { max-inline-size: 26rem; }\r
    [data-example="smart-guide-assistant"] .ui-nav > .ui-nav-panel {\r
      position: static; inline-size: 100%; max-block-size: none; overflow: visible;\r
      margin-block-start: var(--ui-space-2); box-shadow: none;\r
    }\r
    [data-example="smart-guide-assistant"] .ui-nav :is(button, input) { min-block-size: var(--ui-control-touch); }\r
    [data-example="smart-guide-assistant"] .ui-nav input { flex: 1 1 12rem; }\r
    [data-example="smart-guide-assistant"] .ui-nav-panel > button { text-align: start; }\r
  \`],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="smart-guide-assistant">\r
      <p>مراحل هماهنگی ارسال یا وضعیت سفارش را مرور کنید. فرمان «وضعیت ۱۰۲۶» را روی داده‌های نمونه امتحان کنید؛ چیزی به سرور فرستاده نمی‌شود.</p>\r
      <div #guide>\r
        <app-smart-guide-assistant title="راهنمای ارسال" [open]="open()" [message]="message()" [actions]="actions"\r
          [welcome]="showWelcome() ? 'برای هماهنگی ارسال یا پیگیری سفارش ۱۰۲۶، راهنمای ارسال را باز کنید.' : ''"\r
          [step]="steps[stepIndex() ?? -1]" [command]="command()" commandLabel="فرمان دستیار"\r
          closeLabel="بستن" nextLabel="مرحلهٔ بعد" [finishLabel]="stepIndex() === steps.length - 1 ? 'پایان راهنما' : 'خروج از راهنما'"\r
          (openChange)="setGuideOpen($event)" (dismissWelcome)="dismissWelcome()"\r
          (action)="handleAction($event)" (nextStep)="nextStep()" (endTour)="endTour()"\r
          (commandChange)="command.set($event)" (sendCommand)="sendCommand($event)" />\r
      </div>\r
    </div>\r
  \`,\r
})\r
export class SmartGuideAssistantDemo {\r
  private readonly guide = viewChild.required<ElementRef<HTMLDivElement>>('guide');\r
  private readonly injector = inject(Injector);\r
  readonly actions = actions;\r
  readonly steps = steps;\r
  readonly open = signal(false);\r
  readonly showWelcome = signal(true);\r
  readonly stepIndex = signal<number | null>(null);\r
  readonly message = signal('');\r
  readonly command = signal('');\r
\r
  setGuideOpen(value: boolean) {\r
    if (value) this.showWelcome.set(false);\r
    else this.focusControl('button[aria-expanded]');\r
    this.open.set(value);\r
  }\r
\r
  dismissWelcome() {\r
    this.focusControl('button[aria-expanded]');\r
    this.showWelcome.set(false);\r
  }\r
\r
  handleAction(action: GuideAction) {\r
    if (action.id === 'delivery-tour') {\r
      this.message.set('');\r
      this.stepIndex.set(0);\r
      this.focusAfterRender('[aria-live="polite"] button');\r
    } else {\r
      this.message.set(trackingMessage);\r
    }\r
  }\r
\r
  nextStep() {\r
    const stepIndex = this.stepIndex();\r
    if (stepIndex === null || stepIndex >= steps.length - 1) return;\r
    this.stepIndex.set(stepIndex + 1);\r
    if (stepIndex === steps.length - 2) this.focusAfterRender('[aria-live="polite"] button');\r
  }\r
\r
  endTour() {\r
    this.message.set(this.stepIndex() === steps.length - 1 ? 'مرور مراحل هماهنگی ارسال کامل شد.' : 'مرور مراحل متوقف شد.');\r
    this.stepIndex.set(null);\r
    this.focusAfterRender('.ui-nav-panel > button');\r
  }\r
\r
  sendCommand(value: string) {\r
    this.message.set(['1026', 'وضعیت 1026'].includes(normalizeText(value)) ? trackingMessage :\r
      'این فرمان در نمونه پشتیبانی نمی‌شود. برای پیگیری، «وضعیت ۱۰۲۶» را وارد کنید.');\r
    this.command.set('');\r
    this.focusControl('form input');\r
  }\r
\r
  private focusAfterRender(selector: string) {\r
    // The focused button was removed. Find its replacement in the rendered guide.\r
    afterNextRender({write: () => this.focusControl(selector)}, {injector: this.injector});\r
  }\r
\r
  private focusControl(selector: string) {\r
    this.guide().nativeElement.querySelector<HTMLElement>(selector)?.focus();\r
  }\r
}\r
`,It=[{id:"delivery-tour",label:"Dispatch planning guide",description:"Review the three steps for scheduling delivery"},{id:"track-order",label:"Track order 1026",description:"Show the latest recorded status"}],S=[{position:1,total:3,title:"Find the order",description:"In the order list, search for 1024 and open the order for Aban Store."},{position:2,total:3,title:"Set the destination and delivery window",description:"Select the West warehouse as the destination and coordinate a delivery window with the warehouse manager."},{position:3,total:3,title:"Review the dispatch plan",description:"Check the destination and delivery window before saving. Once saved, the order appears in the ready-to-ship list."}],F="Order 1026 is ready to ship to the West warehouse.",jt=`
  [data-example="smart-guide-assistant"] .ui-nav { max-inline-size: 26rem; }
  [data-example="smart-guide-assistant"] .ui-nav > .ui-nav-panel {
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;
    margin-block-start: var(--ui-space-2); box-shadow: none;
  }
  [data-example="smart-guide-assistant"] .ui-nav :is(button, input) { min-block-size: var(--ui-control-touch); }
  [data-example="smart-guide-assistant"] .ui-nav input { flex: 1 1 12rem; }
  [data-example="smart-guide-assistant"] .ui-nav-panel > button { text-align: start; }
`;function Rt(){const t=i.useRef(null),s=i.useRef(!1),[l,r]=i.useState(!1),[c,n]=i.useState(!0),[a,o]=i.useState(null),[u,d]=i.useState(""),[f,v]=i.useState("");i.useEffect(()=>{if(!s.current)return;s.current=!1;const h=a===null?".ui-nav-panel > button":'[aria-live="polite"] button';t.current?.querySelector(h)?.focus()},[a]);function m(){t.current?.querySelector("button[aria-expanded]")?.focus()}function y(h){h?n(!1):m(),r(h)}function I(h){h.id==="delivery-tour"?(d(""),s.current=!0,o(0)):d(F)}function j(){a===null||a>=S.length-1||(s.current=a===S.length-2,o(a+1))}function R(){d(a===S.length-1?"Dispatch planning tour completed.":"Tour stopped."),s.current=!0,o(null)}function A(h){d(["1026","status 1026"].includes(w(h))?F:"This example does not support that command. Enter “status 1026” to track the order."),v(""),t.current?.querySelector("form input")?.focus()}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"smart-guide-assistant",children:[e.jsx("style",{children:jt}),e.jsx("p",{children:"Review the dispatch steps or check an order’s status. Try “status 1026” with the sample data. Nothing is sent to a server."}),e.jsx("div",{ref:t,children:e.jsx(ne,{sendLabel:"Send",voiceLabel:"Voice command",title:"Shipping guide",open:l,message:u,actions:It,welcome:c?"Open the shipping guide to plan dispatch or track order 1026.":"",step:a===null?void 0:S[a],command:f,commandLabel:"Assistant command",closeLabel:"Close",nextLabel:"Next step",finishLabel:a===S.length-1?"Finish tour":"Exit tour",onOpenChange:y,onDismissWelcome:()=>{m(),n(!1)},onAction:I,onNextStep:j,onEndTour:R,onCommandChange:v,onSendCommand:A})})]})}const At=`import {useEffect, useRef, useState} from 'react';
import {SmartGuideAssistant, type GuideAction, type GuideStep} from '../../react';
import {normalizeText} from '../../grid/core';
import '../../styles/tokens.css';
import '../../styles/navigation.css';

const actions: readonly GuideAction[] = [
  {id: 'delivery-tour', label: 'Dispatch planning guide', description: 'Review the three steps for scheduling delivery'},
  {id: 'track-order', label: 'Track order 1026', description: 'Show the latest recorded status'},
];

const steps: readonly GuideStep[] = [
  {position: 1, total: 3, title: 'Find the order', description: 'In the order list, search for 1024 and open the order for Aban Store.'},
  {position: 2, total: 3, title: 'Set the destination and delivery window', description: 'Select the West warehouse as the destination and coordinate a delivery window with the warehouse manager.'},
  {position: 3, total: 3, title: 'Review the dispatch plan', description: 'Check the destination and delivery window before saving. Once saved, the order appears in the ready-to-ship list.'},
];

const trackingMessage = 'Order 1026 is ready to ship to the West warehouse.';

const exampleStyles = \`
  [data-example="smart-guide-assistant"] .ui-nav { max-inline-size: 26rem; }
  [data-example="smart-guide-assistant"] .ui-nav > .ui-nav-panel {
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;
    margin-block-start: var(--ui-space-2); box-shadow: none;
  }
  [data-example="smart-guide-assistant"] .ui-nav :is(button, input) { min-block-size: var(--ui-control-touch); }
  [data-example="smart-guide-assistant"] .ui-nav input { flex: 1 1 12rem; }
  [data-example="smart-guide-assistant"] .ui-nav-panel > button { text-align: start; }
\`;

export function SmartGuideAssistantDemo() {
  const guide = useRef<HTMLDivElement>(null);
  const moveTourFocus = useRef(false);
  const [open, setOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [stepIndex, setStepIndex] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [command, setCommand] = useState('');

  useEffect(() => {
    if (!moveTourFocus.current) return;
    moveTourFocus.current = false;
    // Starting or ending the tour replaces the focused button. So does the final step.
    const selector = stepIndex === null ? '.ui-nav-panel > button' : '[aria-live="polite"] button';
    guide.current?.querySelector<HTMLButtonElement>(selector)?.focus();
  }, [stepIndex]);

  function focusTrigger() {
    guide.current?.querySelector<HTMLButtonElement>('button[aria-expanded]')?.focus();
  }

  function setGuideOpen(value: boolean) {
    if (value) setShowWelcome(false);
    else focusTrigger();
    setOpen(value);
  }

  function handleAction(action: GuideAction) {
    if (action.id === 'delivery-tour') {
      setMessage('');
      moveTourFocus.current = true;
      setStepIndex(0);
    } else {
      setMessage(trackingMessage);
    }
  }

  function nextStep() {
    if (stepIndex === null || stepIndex >= steps.length - 1) return;
    moveTourFocus.current = stepIndex === steps.length - 2;
    setStepIndex(stepIndex + 1);
  }

  function endTour() {
    setMessage(stepIndex === steps.length - 1 ? 'Dispatch planning tour completed.' : 'Tour stopped.');
    moveTourFocus.current = true;
    setStepIndex(null);
  }

  function sendCommand(value: string) {
    setMessage(['1026', 'status 1026'].includes(normalizeText(value)) ? trackingMessage :
      'This example does not support that command. Enter “status 1026” to track the order.');
    setCommand('');
    // Submitting with the button disables it when the field clears.
    guide.current?.querySelector<HTMLInputElement>('form input')?.focus();
  }

  return (
    <div lang="en" dir="ltr" data-example="smart-guide-assistant">
      <style>{exampleStyles}</style>
      <p>Review the dispatch steps or check an order’s status. Try “status 1026” with the sample data. Nothing is sent to a server.</p>
      <div ref={guide}>
        <SmartGuideAssistant sendLabel="Send" voiceLabel="Voice command" title="Shipping guide" open={open} message={message} actions={actions}
          welcome={showWelcome ? 'Open the shipping guide to plan dispatch or track order 1026.' : ''}
          step={stepIndex === null ? undefined : steps[stepIndex]} command={command} commandLabel="Assistant command"
          closeLabel="Close" nextLabel="Next step" finishLabel={stepIndex === steps.length - 1 ? 'Finish tour' : 'Exit tour'}
          onOpenChange={setGuideOpen} onDismissWelcome={() => { focusTrigger(); setShowWelcome(false); }}
          onAction={handleAction} onNextStep={nextStep} onEndTour={endTour}
          onCommandChange={setCommand} onSendCommand={sendCommand} />
      </div>
    </div>
  );
}
`,Bt=`import {afterNextRender, ChangeDetectionStrategy, Component, ElementRef, inject, Injector, signal, viewChild, ViewEncapsulation} from '@angular/core';
import {UiSmartGuideAssistantComponent, type GuideAction, type GuideStep} from '../../angular';
import {normalizeText} from '../../grid/core';

const actions: readonly GuideAction[] = [
  {id: 'delivery-tour', label: 'Dispatch planning guide', description: 'Review the three steps for scheduling delivery'},
  {id: 'track-order', label: 'Track order 1026', description: 'Show the latest recorded status'},
];

const steps: readonly GuideStep[] = [
  {position: 1, total: 3, title: 'Find the order', description: 'In the order list, search for 1024 and open the order for Aban Store.'},
  {position: 2, total: 3, title: 'Set the destination and delivery window', description: 'Select the West warehouse as the destination and coordinate a delivery window with the warehouse manager.'},
  {position: 3, total: 3, title: 'Review the dispatch plan', description: 'Check the destination and delivery window before saving. Once saved, the order appears in the ready-to-ship list.'},
];

const trackingMessage = 'Order 1026 is ready to ship to the West warehouse.';

// Load styles/tokens.css and styles/navigation.css globally in the host application.
@Component({
  selector: 'app-smart-guide-assistant-demo',
  standalone: true,
  imports: [UiSmartGuideAssistantComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styles: [\`
    [data-example="smart-guide-assistant"] .ui-nav { max-inline-size: 26rem; }
    [data-example="smart-guide-assistant"] .ui-nav > .ui-nav-panel {
      position: static; inline-size: 100%; max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    [data-example="smart-guide-assistant"] .ui-nav :is(button, input) { min-block-size: var(--ui-control-touch); }
    [data-example="smart-guide-assistant"] .ui-nav input { flex: 1 1 12rem; }
    [data-example="smart-guide-assistant"] .ui-nav-panel > button { text-align: start; }
  \`],
  template: \`
    <div lang="en" dir="ltr" data-example="smart-guide-assistant">
      <p>Review the dispatch steps or check an order’s status. Try “status 1026” with the sample data. Nothing is sent to a server.</p>
      <div #guide>
        <app-smart-guide-assistant sendLabel="Send" voiceLabel="Voice command" title="Shipping guide" [open]="open()" [message]="message()" [actions]="actions"
          [welcome]="showWelcome() ? 'Open the shipping guide to plan dispatch or track order 1026.' : ''"
          [step]="steps[stepIndex() ?? -1]" [command]="command()" commandLabel="Assistant command"
          closeLabel="Close" nextLabel="Next step" [finishLabel]="stepIndex() === steps.length - 1 ? 'Finish tour' : 'Exit tour'"
          (openChange)="setGuideOpen($event)" (dismissWelcome)="dismissWelcome()"
          (action)="handleAction($event)" (nextStep)="nextStep()" (endTour)="endTour()"
          (commandChange)="command.set($event)" (sendCommand)="sendCommand($event)" />
      </div>
    </div>
  \`,
})
export class SmartGuideAssistantDemo {
  private readonly guide = viewChild.required<ElementRef<HTMLDivElement>>('guide');
  private readonly injector = inject(Injector);
  readonly actions = actions;
  readonly steps = steps;
  readonly open = signal(false);
  readonly showWelcome = signal(true);
  readonly stepIndex = signal<number | null>(null);
  readonly message = signal('');
  readonly command = signal('');

  setGuideOpen(value: boolean) {
    if (value) this.showWelcome.set(false);
    else this.focusControl('button[aria-expanded]');
    this.open.set(value);
  }

  dismissWelcome() {
    this.focusControl('button[aria-expanded]');
    this.showWelcome.set(false);
  }

  handleAction(action: GuideAction) {
    if (action.id === 'delivery-tour') {
      this.message.set('');
      this.stepIndex.set(0);
      this.focusAfterRender('[aria-live="polite"] button');
    } else {
      this.message.set(trackingMessage);
    }
  }

  nextStep() {
    const stepIndex = this.stepIndex();
    if (stepIndex === null || stepIndex >= steps.length - 1) return;
    this.stepIndex.set(stepIndex + 1);
    if (stepIndex === steps.length - 2) this.focusAfterRender('[aria-live="polite"] button');
  }

  endTour() {
    this.message.set(this.stepIndex() === steps.length - 1 ? 'Dispatch planning tour completed.' : 'Tour stopped.');
    this.stepIndex.set(null);
    this.focusAfterRender('.ui-nav-panel > button');
  }

  sendCommand(value: string) {
    this.message.set(['1026', 'status 1026'].includes(normalizeText(value)) ? trackingMessage :
      'This example does not support that command. Enter “status 1026” to track the order.');
    this.command.set('');
    this.focusControl('form input');
  }

  private focusAfterRender(selector: string) {
    // The focused button was removed. Find its replacement in the rendered guide.
    afterNextRender({write: () => this.focusControl(selector)}, {injector: this.injector});
  }

  private focusControl(selector: string) {
    this.guide().nativeElement.querySelector<HTMLElement>(selector)?.focus();
  }
}
`,D={orders:{label:"سفارش‌ها",summary:"سفارش‌های منتظر هماهنگی ارسال را مرور کنید."},shipments:{label:"برنامهٔ ارسال",summary:"بازه‌های تحویل ثبت‌شده برای انبارها را مرور کنید."},access:{label:"مدیریت دسترسی‌ها",summary:"این نمای نمونه فقط برای نقش مدیر فضای کاری نمایش داده می‌شود."}},zt=`
  [data-example="workspace-menu"] .ui-nav { max-inline-size: 26rem; }
  [data-example="workspace-menu"] .workspace-role {
    display: flex; align-items: center; gap: var(--ui-space-2);
    min-block-size: var(--ui-control-touch); cursor: pointer;
  }
  [data-example="workspace-menu"] .workspace-role input { margin: 0; accent-color: var(--ui-primary); }
  [data-example="workspace-menu"] nav { justify-content: flex-start; }
  [data-example="workspace-menu"] nav button { min-block-size: var(--ui-control-touch); }
  [data-example="workspace-menu"] button[aria-current="true"] {
    border-color: var(--ui-primary); background: var(--ui-surface-muted); font-weight: 600;
  }
`;function Dt(){const[t,s]=i.useState(!1),[l,r]=i.useState("orders");function c(a){s(a),!a&&l==="access"&&r("orders")}function n(a){return e.jsx("button",{type:"button","aria-current":l===a?"true":void 0,"data-workspace-view":a,onClick:()=>r(a),children:D[a].label})}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"workspace-menu",children:[e.jsx("style",{children:zt}),e.jsx("p",{children:"در فضای کاری «عملیات ارسال»، نقش مدیر فقط در همین نمونه تغییر می‌کند. این نمایش جایگزین کنترل دسترسی نیست."}),e.jsxs("div",{className:"ui-nav",children:[e.jsxs("label",{className:"workspace-role",children:[e.jsx("input",{type:"checkbox",checked:t,onChange:a=>c(a.currentTarget.checked)}),"نقش مدیر فضای کاری"]}),e.jsxs("nav",{className:"ui-nav-row","aria-label":"گزینه‌های فضای کاری عملیات ارسال",children:[n("orders"),n("shipments"),e.jsx(ie,{allowed:t,children:n("access")})]}),e.jsxs("p",{role:"status","data-example-status":"workspace-view",children:[e.jsxs("strong",{children:[D[l].label,":"]})," ",D[l].summary]})]})]})}const Lt=`import {useState} from 'react';\r
import {WorkspaceMenu} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/navigation.css';\r
\r
const views = {\r
  orders: {label: 'سفارش‌ها', summary: 'سفارش‌های منتظر هماهنگی ارسال را مرور کنید.'},\r
  shipments: {label: 'برنامهٔ ارسال', summary: 'بازه‌های تحویل ثبت‌شده برای انبارها را مرور کنید.'},\r
  access: {label: 'مدیریت دسترسی‌ها', summary: 'این نمای نمونه فقط برای نقش مدیر فضای کاری نمایش داده می‌شود.'},\r
} as const;\r
type WorkspaceView = keyof typeof views;\r
\r
const exampleStyles = \`\r
  [data-example="workspace-menu"] .ui-nav { max-inline-size: 26rem; }\r
  [data-example="workspace-menu"] .workspace-role {\r
    display: flex; align-items: center; gap: var(--ui-space-2);\r
    min-block-size: var(--ui-control-touch); cursor: pointer;\r
  }\r
  [data-example="workspace-menu"] .workspace-role input { margin: 0; accent-color: var(--ui-primary); }\r
  [data-example="workspace-menu"] nav { justify-content: flex-start; }\r
  [data-example="workspace-menu"] nav button { min-block-size: var(--ui-control-touch); }\r
  [data-example="workspace-menu"] button[aria-current="true"] {\r
    border-color: var(--ui-primary); background: var(--ui-surface-muted); font-weight: 600;\r
  }\r
\`;\r
\r
export function WorkspaceMenuDemo() {\r
  const [canManage, setCanManage] = useState(false);\r
  const [view, setView] = useState<WorkspaceView>('orders');\r
\r
  function changeRole(isManager: boolean) {\r
    setCanManage(isManager);\r
    if (!isManager && view === 'access') setView('orders');\r
  }\r
\r
  function viewButton(key: WorkspaceView) {\r
    return <button type="button" aria-current={view === key ? 'true' : undefined}\r
      data-workspace-view={key} onClick={() => setView(key)}>{views[key].label}</button>;\r
  }\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="workspace-menu">\r
      <style>{exampleStyles}</style>\r
      <p>در فضای کاری «عملیات ارسال»، نقش مدیر فقط در همین نمونه تغییر می‌کند. این نمایش جایگزین کنترل دسترسی نیست.</p>\r
      <div className="ui-nav">\r
        <label className="workspace-role">\r
          <input type="checkbox" checked={canManage} onChange={event => changeRole(event.currentTarget.checked)} />\r
          نقش مدیر فضای کاری\r
        </label>\r
        <nav className="ui-nav-row" aria-label="گزینه‌های فضای کاری عملیات ارسال">\r
          {viewButton('orders')}\r
          {viewButton('shipments')}\r
          <WorkspaceMenu allowed={canManage}>{viewButton('access')}</WorkspaceMenu>\r
        </nav>\r
        <p role="status" data-example-status="workspace-view"><strong>{views[view].label}:</strong> {views[view].summary}</p>\r
      </div>\r
    </div>\r
  );\r
}\r
`,Et=`import {ChangeDetectionStrategy, Component, signal} from '@angular/core';\r
import {UiWorkspaceMenuDirective} from '../../angular';\r
\r
const views = {\r
  orders: {label: 'سفارش‌ها', summary: 'سفارش‌های منتظر هماهنگی ارسال را مرور کنید.'},\r
  shipments: {label: 'برنامهٔ ارسال', summary: 'بازه‌های تحویل ثبت‌شده برای انبارها را مرور کنید.'},\r
  access: {label: 'مدیریت دسترسی‌ها', summary: 'این نمای نمونه فقط برای نقش مدیر فضای کاری نمایش داده می‌شود.'},\r
} as const;\r
type WorkspaceView = keyof typeof views;\r
\r
// Load styles/tokens.css and styles/navigation.css globally in the host application.\r
@Component({\r
  selector: 'app-workspace-menu-demo',\r
  standalone: true,\r
  imports: [UiWorkspaceMenuDirective],\r
  changeDetection: ChangeDetectionStrategy.OnPush,\r
  styles: [\`\r
    .ui-nav { max-inline-size: 26rem; }\r
    .workspace-role {\r
      display: flex; align-items: center; gap: var(--ui-space-2);\r
      min-block-size: var(--ui-control-touch); cursor: pointer;\r
    }\r
    .workspace-role input { margin: 0; accent-color: var(--ui-primary); }\r
    nav { justify-content: flex-start; }\r
    nav button { min-block-size: var(--ui-control-touch); }\r
    button[aria-current="true"] {\r
      border-color: var(--ui-primary); background: var(--ui-surface-muted); font-weight: 600;\r
    }\r
  \`],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="workspace-menu">\r
      <p>در فضای کاری «عملیات ارسال»، نقش مدیر فقط در همین نمونه تغییر می‌کند. این نمایش جایگزین کنترل دسترسی نیست.</p>\r
      <div class="ui-nav">\r
        <label class="workspace-role">\r
          <input #role type="checkbox" [checked]="canManage()" (change)="changeRole(role.checked)" />\r
          نقش مدیر فضای کاری\r
        </label>\r
        <nav class="ui-nav-row" aria-label="گزینه‌های فضای کاری عملیات ارسال">\r
          <button type="button" data-workspace-view="orders" [attr.aria-current]="view() === 'orders' ? 'true' : null"\r
            (click)="view.set('orders')">{{ views.orders.label }}</button>\r
          <button type="button" data-workspace-view="shipments" [attr.aria-current]="view() === 'shipments' ? 'true' : null"\r
            (click)="view.set('shipments')">{{ views.shipments.label }}</button>\r
          <button type="button" data-workspace-view="access" [appWorkspaceMenu]="canManage()"\r
            [attr.aria-current]="view() === 'access' ? 'true' : null" (click)="view.set('access')">{{ views.access.label }}</button>\r
        </nav>\r
        <p role="status" data-example-status="workspace-view"><strong>{{ views[view()].label }}:</strong> {{ views[view()].summary }}</p>\r
      </div>\r
    </div>\r
  \`,\r
})\r
export class WorkspaceMenuDemo {\r
  readonly views = views;\r
  readonly canManage = signal(false);\r
  readonly view = signal<WorkspaceView>('orders');\r
\r
  changeRole(isManager: boolean) {\r
    this.canManage.set(isManager);\r
    if (!isManager && this.view() === 'access') this.view.set('orders');\r
  }\r
}\r
`,L={orders:{label:"Orders",summary:"Review orders awaiting dispatch planning."},shipments:{label:"Dispatch schedule",summary:"Review the delivery windows scheduled for the warehouses."},access:{label:"Manage access",summary:"Only users in the workspace manager role can see this sample view."}},Ot=`
  [data-example="workspace-menu"] .ui-nav { max-inline-size: 26rem; }
  [data-example="workspace-menu"] .workspace-role {
    display: flex; align-items: center; gap: var(--ui-space-2);
    min-block-size: var(--ui-control-touch); cursor: pointer;
  }
  [data-example="workspace-menu"] .workspace-role input { margin: 0; accent-color: var(--ui-primary); }
  [data-example="workspace-menu"] nav { justify-content: flex-start; }
  [data-example="workspace-menu"] nav button { min-block-size: var(--ui-control-touch); }
  [data-example="workspace-menu"] button[aria-current="true"] {
    border-color: var(--ui-primary); background: var(--ui-surface-muted); font-weight: 600;
  }
`;function Nt(){const[t,s]=i.useState(!1),[l,r]=i.useState("orders");function c(a){s(a),!a&&l==="access"&&r("orders")}function n(a){return e.jsx("button",{type:"button","aria-current":l===a?"true":void 0,"data-workspace-view":a,onClick:()=>r(a),children:L[a].label})}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"workspace-menu",children:[e.jsx("style",{children:Ot}),e.jsx("p",{children:"Switching roles in the Shipping Operations workspace affects this example only. It does not enforce access control."}),e.jsxs("div",{className:"ui-nav",children:[e.jsxs("label",{className:"workspace-role",children:[e.jsx("input",{type:"checkbox",checked:t,onChange:a=>c(a.currentTarget.checked)}),"Workspace manager role"]}),e.jsxs("nav",{className:"ui-nav-row","aria-label":"Shipping Operations workspace options",children:[n("orders"),n("shipments"),e.jsx(ie,{allowed:t,children:n("access")})]}),e.jsxs("p",{role:"status","data-example-status":"workspace-view",children:[e.jsxs("strong",{children:[L[l].label,":"]})," ",L[l].summary]})]})]})}const $t=`import {useState} from 'react';
import {WorkspaceMenu} from '../../react';
import '../../styles/tokens.css';
import '../../styles/navigation.css';

const views = {
  orders: {label: 'Orders', summary: 'Review orders awaiting dispatch planning.'},
  shipments: {label: 'Dispatch schedule', summary: 'Review the delivery windows scheduled for the warehouses.'},
  access: {label: 'Manage access', summary: 'Only users in the workspace manager role can see this sample view.'},
} as const;
type WorkspaceView = keyof typeof views;

const exampleStyles = \`
  [data-example="workspace-menu"] .ui-nav { max-inline-size: 26rem; }
  [data-example="workspace-menu"] .workspace-role {
    display: flex; align-items: center; gap: var(--ui-space-2);
    min-block-size: var(--ui-control-touch); cursor: pointer;
  }
  [data-example="workspace-menu"] .workspace-role input { margin: 0; accent-color: var(--ui-primary); }
  [data-example="workspace-menu"] nav { justify-content: flex-start; }
  [data-example="workspace-menu"] nav button { min-block-size: var(--ui-control-touch); }
  [data-example="workspace-menu"] button[aria-current="true"] {
    border-color: var(--ui-primary); background: var(--ui-surface-muted); font-weight: 600;
  }
\`;

export function WorkspaceMenuDemo() {
  const [canManage, setCanManage] = useState(false);
  const [view, setView] = useState<WorkspaceView>('orders');

  function changeRole(isManager: boolean) {
    setCanManage(isManager);
    if (!isManager && view === 'access') setView('orders');
  }

  function viewButton(key: WorkspaceView) {
    return <button type="button" aria-current={view === key ? 'true' : undefined}
      data-workspace-view={key} onClick={() => setView(key)}>{views[key].label}</button>;
  }

  return (
    <div lang="en" dir="ltr" data-example="workspace-menu">
      <style>{exampleStyles}</style>
      <p>Switching roles in the Shipping Operations workspace affects this example only. It does not enforce access control.</p>
      <div className="ui-nav">
        <label className="workspace-role">
          <input type="checkbox" checked={canManage} onChange={event => changeRole(event.currentTarget.checked)} />
          Workspace manager role
        </label>
        <nav className="ui-nav-row" aria-label="Shipping Operations workspace options">
          {viewButton('orders')}
          {viewButton('shipments')}
          <WorkspaceMenu allowed={canManage}>{viewButton('access')}</WorkspaceMenu>
        </nav>
        <p role="status" data-example-status="workspace-view"><strong>{views[view].label}:</strong> {views[view].summary}</p>
      </div>
    </div>
  );
}
`,Pt=`import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {UiWorkspaceMenuDirective} from '../../angular';

const views = {
  orders: {label: 'Orders', summary: 'Review orders awaiting dispatch planning.'},
  shipments: {label: 'Dispatch schedule', summary: 'Review the delivery windows scheduled for the warehouses.'},
  access: {label: 'Manage access', summary: 'Only users in the workspace manager role can see this sample view.'},
} as const;
type WorkspaceView = keyof typeof views;

// Load styles/tokens.css and styles/navigation.css globally in the host application.
@Component({
  selector: 'app-workspace-menu-demo',
  standalone: true,
  imports: [UiWorkspaceMenuDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [\`
    .ui-nav { max-inline-size: 26rem; }
    .workspace-role {
      display: flex; align-items: center; gap: var(--ui-space-2);
      min-block-size: var(--ui-control-touch); cursor: pointer;
    }
    .workspace-role input { margin: 0; accent-color: var(--ui-primary); }
    nav { justify-content: flex-start; }
    nav button { min-block-size: var(--ui-control-touch); }
    button[aria-current="true"] {
      border-color: var(--ui-primary); background: var(--ui-surface-muted); font-weight: 600;
    }
  \`],
  template: \`
    <div lang="en" dir="ltr" data-example="workspace-menu">
      <p>Switching roles in the Shipping Operations workspace affects this example only. It does not enforce access control.</p>
      <div class="ui-nav">
        <label class="workspace-role">
          <input #role type="checkbox" [checked]="canManage()" (change)="changeRole(role.checked)" />
          Workspace manager role
        </label>
        <nav class="ui-nav-row" aria-label="Shipping Operations workspace options">
          <button type="button" data-workspace-view="orders" [attr.aria-current]="view() === 'orders' ? 'true' : null"
            (click)="view.set('orders')">{{ views.orders.label }}</button>
          <button type="button" data-workspace-view="shipments" [attr.aria-current]="view() === 'shipments' ? 'true' : null"
            (click)="view.set('shipments')">{{ views.shipments.label }}</button>
          <button type="button" data-workspace-view="access" [appWorkspaceMenu]="canManage()"
            [attr.aria-current]="view() === 'access' ? 'true' : null" (click)="view.set('access')">{{ views.access.label }}</button>
        </nav>
        <p role="status" data-example-status="workspace-view"><strong>{{ views[view()].label }}:</strong> {{ views[view()].summary }}</p>
      </div>
    </div>
  \`,
})
export class WorkspaceMenuDemo {
  readonly views = views;
  readonly canManage = signal(false);
  readonly view = signal<WorkspaceView>('orders');

  changeRole(isManager: boolean) {
    this.canManage.set(isManager);
    if (!isManager && this.view() === 'access') this.view.set('orders');
  }
}
`;function qt(){const[t,s]=i.useState("system"),[l,r]=i.useState(!1);i.useEffect(()=>{const n=window.matchMedia("(prefers-color-scheme: dark)"),a=()=>r(n.matches);return a(),n.addEventListener("change",a),()=>n.removeEventListener("change",a)},[]);const c=t==="system"?l?"dark":"light":t;return e.jsxs("div",{dir:"rtl",lang:"fa","data-theme":c,className:"ref-theme-sample",children:[e.jsx(Z,{value:t,onValueChange:s}),e.jsx("p",{children:"این انتخاب فقط در همین نمونه اعمال می‌شود."})]})}const Ht=`import {useEffect, useState} from 'react';
import {BaftThemeToggle, type BaftThemeMode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/theme-toggle.css';

export function ThemeToggleDemo() {
  const [mode, setMode] = useState<BaftThemeMode>('system');
  const [systemDark, setSystemDark] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => setSystemDark(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  const theme = mode === 'system' ? (systemDark ? 'dark' : 'light') : mode;
  return <div dir="rtl" lang="fa" data-theme={theme} className="ref-theme-sample">
    <BaftThemeToggle value={mode} onValueChange={setMode} />
    <p>این انتخاب فقط در همین نمونه اعمال می‌شود.</p>
  </div>;
}
`,Gt=`import {Component, computed, signal} from '@angular/core';
import {BaftThemeToggleComponent, type BaftThemeMode} from '../../angular';
import {injectMediaQuery} from '../../angular/utilities/media-query';

// Load styles/tokens.css and styles/theme-toggle.css globally.
@Component({
  selector: 'app-theme-toggle-demo', standalone: true, imports: [BaftThemeToggleComponent],
  template: \`
    <div dir="rtl" lang="fa" [attr.data-theme]="theme()">
      <baft-theme-toggle [(value)]="mode" />
      <p>این انتخاب فقط در همین نمونه اعمال می‌شود.</p>
    </div>
  \`,
})
export class ThemeToggleDemoComponent {
  readonly mode = signal<BaftThemeMode>('system');
  private readonly systemDark = injectMediaQuery('(prefers-color-scheme: dark)');
  readonly theme = computed(() => this.mode() === 'system' ? (this.systemDark() ? 'dark' : 'light') : this.mode());
}
`;function Wt(){const[t,s]=i.useState("system"),[l,r]=i.useState(!1);i.useEffect(()=>{const n=window.matchMedia("(prefers-color-scheme: dark)"),a=()=>r(n.matches);return a(),n.addEventListener("change",a),()=>n.removeEventListener("change",a)},[]);const c=t==="system"?l?"dark":"light":t;return e.jsxs("div",{dir:"ltr",lang:"en","data-theme":c,className:"ref-theme-sample",children:[e.jsx(Z,{label:"Theme",labels:{light:"Light",dark:"Dark",system:"System"},value:t,onValueChange:s}),e.jsx("p",{children:"This choice applies only to this example."})]})}const Ft=`import {useEffect, useState} from 'react';
import {BaftThemeToggle, type BaftThemeMode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/theme-toggle.css';

export function ThemeToggleDemo() {
  const [mode, setMode] = useState<BaftThemeMode>('system');
  const [systemDark, setSystemDark] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => setSystemDark(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  const theme = mode === 'system' ? (systemDark ? 'dark' : 'light') : mode;
  return <div dir="ltr" lang="en" data-theme={theme} className="ref-theme-sample">
    <BaftThemeToggle label="Theme" labels={{light: 'Light', dark: 'Dark', system: 'System'}} value={mode} onValueChange={setMode} />
    <p>This choice applies only to this example.</p>
  </div>;
}
`,Vt=`import {Component, computed, signal} from '@angular/core';
import {BaftThemeToggleComponent, type BaftThemeMode} from '../../angular';
import {injectMediaQuery} from '../../angular/utilities/media-query';

// Load styles/tokens.css and styles/theme-toggle.css globally.
@Component({
  selector: 'app-theme-toggle-demo', standalone: true, imports: [BaftThemeToggleComponent],
  template: \`
    <div dir="ltr" lang="en" [attr.data-theme]="theme()">
      <baft-theme-toggle label="Theme" [labels]="labels" [(value)]="mode" />
      <p>This choice applies only to this example.</p>
    </div>
  \`,
})
export class ThemeToggleDemoComponent {
  readonly labels = {light: 'Light', dark: 'Dark', system: 'System'};
  readonly mode = signal<BaftThemeMode>('system');
  private readonly systemDark = injectMediaQuery('(prefers-color-scheme: dark)');
  readonly theme = computed(() => this.mode() === 'system' ? (this.systemDark() ? 'dark' : 'light') : this.mode());
}
`,E=[{href:"#shell-demo-overview",label:"نمای کلی",summary:"وضعیت شیفت صبح انبار تهران",rows:["۶ سفارش در حال بسته‌بندی","۳ بسته آمادهٔ تحویل به پیک"]},{href:"#shell-demo-orders",label:"سفارش‌ها",summary:"آخرین سفارش‌های ثبت‌شده در این شیفت",rows:["سفارش ۱۰۴۲، مریم کیانی؛ آمادهٔ ارسال","سفارش ۱۰۴۵، علی رضایی؛ در حال بسته‌بندی"]},{href:"#shell-demo-dispatch",label:"هماهنگی ارسال",summary:"برنامهٔ تحویل بسته‌ها به پیک امروز",rows:["تهران؛ ساعت ۱۴ تا ۱۶","کرج؛ ساعت ۱۶ تا ۱۸"]}],Qt=[{label:"عملیات انبار",links:E}],Ut=`
  .docs-app-shell-preview { container: app-shell-demo / inline-size; min-inline-size: 0; }
  .docs-app-shell-preview .bf-shell { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); isolation: isolate; }
  .docs-app-shell-preview .bf-shell-layout { min-block-size: 15rem; }
  .docs-app-shell-preview .bf-shell-header { border-radius: var(--ui-radius-md) var(--ui-radius-md) 0 0; }
  .docs-app-shell-preview .bf-shell-side { inline-size: min(12rem, 30vw); }
  .docs-app-shell-preview .bf-shell-main { padding: var(--ui-space-4); }
  .docs-app-shell-preview .bf-shell-main:focus-visible { outline-offset: -3px; }
  .docs-app-shell-preview .bf-shell-main :is(h3, p) { margin: 0 0 var(--ui-space-2); }
  .docs-app-shell-preview .bf-shell-main p { color: var(--ui-text-muted); }
  .docs-app-shell-preview .bf-shell-main ul { margin: 0; padding-inline-start: var(--ui-space-6); }
  .docs-app-shell-preview .bf-shell-actions > button:is(:hover, [aria-pressed='true']),
  .docs-app-shell-preview .bf-shell-toggle:hover { background: var(--ui-surface-muted); }
  @container app-shell-demo (max-width: 34rem) {
    .docs-app-shell-preview .bf-shell-layout { grid-template-columns: minmax(0, 1fr); }
    .docs-app-shell-preview .bf-shell-side, .docs-app-shell-preview .bf-shell-side + .bf-shell-main { grid-column: 1; }
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; border-inline-end: 0; border-block-end: 1px solid var(--ui-border); }
    .docs-app-shell-preview .bf-shell-toggle { display: inline-block; }
    .docs-app-shell-preview .bf-shell-side nav[data-expanded='false'] { display: none; }
  }
  @media (max-width: 48rem) {
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; }
  }
`;function Kt(){const[t,s]=i.useState(E[0]);function l(r){const c=r.target.closest(".bf-shell-side a"),n=E.find(a=>a.href===c?.getAttribute("href"));n&&(r.preventDefault(),!(r.type==="auxclick"||r.ctrlKey||r.metaKey||r.shiftKey||r.altKey)&&(s(n),r.currentTarget.querySelector(".bf-shell-main")?.focus()))}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"app-shell",className:"docs-app-shell-preview",onClick:l,onAuxClick:l,children:[e.jsx("style",{children:Ut}),e.jsxs(ee,{groups:Qt,currentRoute:t.href,navigationLabel:"ناوبری انبار",skipLabel:"رفتن به محتوای نمونه",themeLabel:"حالت نمایش نمونه",brand:e.jsx("strong",{children:"میز عملیات ارسال"}),toolbar:e.jsx("span",{children:"انبار تهران"}),children:[e.jsx("h3",{children:t.label}),e.jsx("p",{children:t.summary}),e.jsx("ul",{children:t.rows.map(r=>e.jsx("li",{children:r},r))})]})]})}const _t=`import {useState, type MouseEvent} from 'react';\r
import {BaftAppShell, type BaftShellGroup} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/shell.css';\r
\r
const views = [\r
  {href: '#shell-demo-overview', label: 'نمای کلی', summary: 'وضعیت شیفت صبح انبار تهران', rows: ['۶ سفارش در حال بسته‌بندی', '۳ بسته آمادهٔ تحویل به پیک']},\r
  {href: '#shell-demo-orders', label: 'سفارش‌ها', summary: 'آخرین سفارش‌های ثبت‌شده در این شیفت', rows: ['سفارش ۱۰۴۲، مریم کیانی؛ آمادهٔ ارسال', 'سفارش ۱۰۴۵، علی رضایی؛ در حال بسته‌بندی']},\r
  {href: '#shell-demo-dispatch', label: 'هماهنگی ارسال', summary: 'برنامهٔ تحویل بسته‌ها به پیک امروز', rows: ['تهران؛ ساعت ۱۴ تا ۱۶', 'کرج؛ ساعت ۱۶ تا ۱۸']},\r
] as const;\r
const groups: readonly BaftShellGroup[] = [{label: 'عملیات انبار', links: views}];\r
\r
const exampleStyles = \`\r
  .docs-app-shell-preview { container: app-shell-demo / inline-size; min-inline-size: 0; }\r
  .docs-app-shell-preview .bf-shell { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); isolation: isolate; }\r
  .docs-app-shell-preview .bf-shell-layout { min-block-size: 15rem; }\r
  .docs-app-shell-preview .bf-shell-header { border-radius: var(--ui-radius-md) var(--ui-radius-md) 0 0; }\r
  .docs-app-shell-preview .bf-shell-side { inline-size: min(12rem, 30vw); }\r
  .docs-app-shell-preview .bf-shell-main { padding: var(--ui-space-4); }\r
  .docs-app-shell-preview .bf-shell-main:focus-visible { outline-offset: -3px; }\r
  .docs-app-shell-preview .bf-shell-main :is(h3, p) { margin: 0 0 var(--ui-space-2); }\r
  .docs-app-shell-preview .bf-shell-main p { color: var(--ui-text-muted); }\r
  .docs-app-shell-preview .bf-shell-main ul { margin: 0; padding-inline-start: var(--ui-space-6); }\r
  .docs-app-shell-preview .bf-shell-actions > button:is(:hover, [aria-pressed='true']),\r
  .docs-app-shell-preview .bf-shell-toggle:hover { background: var(--ui-surface-muted); }\r
  @container app-shell-demo (max-width: 34rem) {\r
    .docs-app-shell-preview .bf-shell-layout { grid-template-columns: minmax(0, 1fr); }\r
    .docs-app-shell-preview .bf-shell-side, .docs-app-shell-preview .bf-shell-side + .bf-shell-main { grid-column: 1; }\r
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; border-inline-end: 0; border-block-end: 1px solid var(--ui-border); }\r
    .docs-app-shell-preview .bf-shell-toggle { display: inline-block; }\r
    .docs-app-shell-preview .bf-shell-side nav[data-expanded='false'] { display: none; }\r
  }\r
  @media (max-width: 48rem) {\r
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; }\r
  }\r
\`;\r
\r
export function AppShellDemo() {\r
  const [view, setView] = useState<(typeof views)[number]>(views[0]);\r
\r
  function selectView(event: MouseEvent<HTMLDivElement>) {\r
    const link = (event.target as Element).closest('.bf-shell-side a');\r
    const next = views.find(item => item.href === link?.getAttribute('href'));\r
    if (!next) return;\r
    // The preview hosts its own routes; do not navigate the enclosing docs site.\r
    event.preventDefault();\r
    if (event.type === 'auxclick' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;\r
    setView(next);\r
    event.currentTarget.querySelector<HTMLElement>('.bf-shell-main')?.focus();\r
  }\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="app-shell" className="docs-app-shell-preview"\r
      onClick={selectView} onAuxClick={selectView}>\r
      <style>{exampleStyles}</style>\r
      <BaftAppShell groups={groups} currentRoute={view.href} navigationLabel="ناوبری انبار"\r
        skipLabel="رفتن به محتوای نمونه" themeLabel="حالت نمایش نمونه"\r
        brand={<strong>میز عملیات ارسال</strong>} toolbar={<span>انبار تهران</span>}>\r
        <h3>{view.label}</h3>\r
        <p>{view.summary}</p>\r
        <ul>{view.rows.map(row => <li key={row}>{row}</li>)}</ul>\r
      </BaftAppShell>\r
    </div>\r
  );\r
}\r
`,Yt=`import {Component, signal, ViewEncapsulation} from '@angular/core';
import {BaftAppShell, type BaftShellGroup} from '../../angular';

const views = [
  {href: '#shell-demo-overview', label: 'نمای کلی', summary: 'وضعیت شیفت صبح انبار تهران', rows: ['۶ سفارش در حال بسته‌بندی', '۳ بسته آمادهٔ تحویل به پیک']},
  {href: '#shell-demo-orders', label: 'سفارش‌ها', summary: 'آخرین سفارش‌های ثبت‌شده در این شیفت', rows: ['سفارش ۱۰۴۲، مریم کیانی؛ آمادهٔ ارسال', 'سفارش ۱۰۴۵، علی رضایی؛ در حال بسته‌بندی']},
  {href: '#shell-demo-dispatch', label: 'هماهنگی ارسال', summary: 'برنامهٔ تحویل بسته‌ها به پیک امروز', rows: ['تهران؛ ساعت ۱۴ تا ۱۶', 'کرج؛ ساعت ۱۶ تا ۱۸']},
] as const;

const exampleStyles = \`
  .docs-app-shell-preview { container: app-shell-demo / inline-size; min-inline-size: 0; }
  .docs-app-shell-preview .bf-shell { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); isolation: isolate; }
  .docs-app-shell-preview .bf-shell-layout { min-block-size: 15rem; }
  .docs-app-shell-preview .bf-shell-header { border-radius: var(--ui-radius-md) var(--ui-radius-md) 0 0; }
  .docs-app-shell-preview .bf-shell-side { inline-size: min(12rem, 30vw); }
  .docs-app-shell-preview .bf-shell-main { padding: var(--ui-space-4); }
  .docs-app-shell-preview .bf-shell-main:focus-visible { outline-offset: -3px; }
  .docs-app-shell-preview .bf-shell-main :is(h3, p) { margin: 0 0 var(--ui-space-2); }
  .docs-app-shell-preview .bf-shell-main p { color: var(--ui-text-muted); }
  .docs-app-shell-preview .bf-shell-main ul { margin: 0; padding-inline-start: var(--ui-space-6); }
  .docs-app-shell-preview .bf-shell-actions > button:is(:hover, [aria-pressed='true']),
  .docs-app-shell-preview .bf-shell-toggle:hover { background: var(--ui-surface-muted); }
  @container app-shell-demo (max-width: 34rem) {
    .docs-app-shell-preview .bf-shell-layout { grid-template-columns: minmax(0, 1fr); }
    .docs-app-shell-preview .bf-shell-side, .docs-app-shell-preview .bf-shell-side + .bf-shell-main { grid-column: 1; }
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; border-inline-end: 0; border-block-end: 1px solid var(--ui-border); }
    .docs-app-shell-preview .bf-shell-toggle { display: inline-block; }
    .docs-app-shell-preview .bf-shell-side nav[data-expanded='false'] { display: none; }
  }
  @media (max-width: 48rem) {
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; }
  }
\`;

// Load styles/tokens.css and styles/shell.css globally in the host application.
@Component({
  selector: 'app-docs-app-shell-demo',
  standalone: true,
  imports: [BaftAppShell],
  host: {style: 'display: block; min-inline-size: 0'},
  // The scoped preview styles reach the library component's layout.
  encapsulation: ViewEncapsulation.None,
  styles: [exampleStyles],
  template: \`
    <div lang="fa" dir="rtl" data-example="app-shell" class="docs-app-shell-preview"
      (click)="selectView($event)" (auxclick)="selectView($event)">
      <baft-app-shell [groups]="groups" [currentRoute]="view().href" navigationLabel="ناوبری انبار"
        skipLabel="رفتن به محتوای نمونه" themeLabel="حالت نمایش نمونه">
        <strong baftShellBrand>میز عملیات ارسال</strong>
        <span baftShellToolbar>انبار تهران</span>
        <h3>{{ view().label }}</h3>
        <p>{{ view().summary }}</p>
        <ul>@for (row of view().rows; track row) { <li>{{ row }}</li> }</ul>
      </baft-app-shell>
    </div>
  \`,
})
export class AppShellDemo {
  readonly groups: readonly BaftShellGroup[] = [{label: 'عملیات انبار', links: views}];
  readonly view = signal<(typeof views)[number]>(views[0]);

  selectView(event: MouseEvent) {
    const link = (event.target as Element).closest('a');
    const content = (event.currentTarget as HTMLElement).querySelector<HTMLElement>('.bf-shell-main');
    const next = views.find(item => item.href === link?.getAttribute('href'));
    if (!next) return;
    event.preventDefault();
    if (event.type === 'auxclick' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    this.view.set(next);
    content?.focus();
  }
}
`,O=[{href:"#shell-demo-overview",label:"Overview",summary:"Morning shift at the Tehran warehouse",rows:["6 orders being packed","3 packages ready for courier pickup"]},{href:"#shell-demo-orders",label:"Orders",summary:"Latest orders from this shift",rows:["Order 1042, Maryam Kiani: Ready to ship","Order 1045, Ali Rezaei: Packing in progress"]},{href:"#shell-demo-dispatch",label:"Dispatch planning",summary:"Today’s courier pickup schedule",rows:["Tehran: 14:00–16:00","Karaj: 16:00–18:00"]}],Xt=[{label:"Warehouse operations",links:O}],Jt=`
  .docs-app-shell-preview { container: app-shell-demo / inline-size; min-inline-size: 0; }
  .docs-app-shell-preview .bf-shell { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); isolation: isolate; }
  .docs-app-shell-preview .bf-shell-layout { min-block-size: 15rem; }
  .docs-app-shell-preview .bf-shell-header { border-radius: var(--ui-radius-md) var(--ui-radius-md) 0 0; }
  .docs-app-shell-preview .bf-shell-side { inline-size: min(12rem, 30vw); }
  .docs-app-shell-preview .bf-shell-main { padding: var(--ui-space-4); }
  .docs-app-shell-preview .bf-shell-main:focus-visible { outline-offset: -3px; }
  .docs-app-shell-preview .bf-shell-main :is(h3, p) { margin: 0 0 var(--ui-space-2); }
  .docs-app-shell-preview .bf-shell-main p { color: var(--ui-text-muted); }
  .docs-app-shell-preview .bf-shell-main ul { margin: 0; padding-inline-start: var(--ui-space-6); }
  .docs-app-shell-preview .bf-shell-actions > button:is(:hover, [aria-pressed='true']),
  .docs-app-shell-preview .bf-shell-toggle:hover { background: var(--ui-surface-muted); }
  @container app-shell-demo (max-width: 34rem) {
    .docs-app-shell-preview .bf-shell-layout { grid-template-columns: minmax(0, 1fr); }
    .docs-app-shell-preview .bf-shell-side, .docs-app-shell-preview .bf-shell-side + .bf-shell-main { grid-column: 1; }
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; border-inline-end: 0; border-block-end: 1px solid var(--ui-border); }
    .docs-app-shell-preview .bf-shell-toggle { display: inline-block; }
    .docs-app-shell-preview .bf-shell-side nav[data-expanded='false'] { display: none; }
  }
  @media (max-width: 48rem) {
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; }
  }
`;function Zt(){const[t,s]=i.useState(O[0]);function l(r){const c=r.target.closest(".bf-shell-side a"),n=O.find(a=>a.href===c?.getAttribute("href"));n&&(r.preventDefault(),!(r.type==="auxclick"||r.ctrlKey||r.metaKey||r.shiftKey||r.altKey)&&(s(n),r.currentTarget.querySelector(".bf-shell-main")?.focus()))}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"app-shell",className:"docs-app-shell-preview",onClick:l,onAuxClick:l,children:[e.jsx("style",{children:Jt}),e.jsxs(ee,{themeModeLabels:{light:"Light",dark:"Dark",system:"System"},groups:Xt,currentRoute:t.href,navigationLabel:"Warehouse navigation",skipLabel:"Skip to example content",themeLabel:"Example theme",brand:e.jsx("strong",{children:"Shipping Operations Desk"}),toolbar:e.jsx("span",{children:"Tehran warehouse"}),children:[e.jsx("h3",{children:t.label}),e.jsx("p",{children:t.summary}),e.jsx("ul",{children:t.rows.map(r=>e.jsx("li",{children:r},r))})]})]})}const ea=`import {useState, type MouseEvent} from 'react';
import {BaftAppShell, type BaftShellGroup} from '../../react';
import '../../styles/tokens.css';
import '../../styles/shell.css';

const views = [
  {href: '#shell-demo-overview', label: 'Overview', summary: 'Morning shift at the Tehran warehouse', rows: ['6 orders being packed', '3 packages ready for courier pickup']},
  {href: '#shell-demo-orders', label: 'Orders', summary: 'Latest orders from this shift', rows: ['Order 1042, Maryam Kiani: Ready to ship', 'Order 1045, Ali Rezaei: Packing in progress']},
  {href: '#shell-demo-dispatch', label: 'Dispatch planning', summary: 'Today’s courier pickup schedule', rows: ['Tehran: 14:00–16:00', 'Karaj: 16:00–18:00']},
] as const;
const groups: readonly BaftShellGroup[] = [{label: 'Warehouse operations', links: views}];

const exampleStyles = \`
  .docs-app-shell-preview { container: app-shell-demo / inline-size; min-inline-size: 0; }
  .docs-app-shell-preview .bf-shell { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); isolation: isolate; }
  .docs-app-shell-preview .bf-shell-layout { min-block-size: 15rem; }
  .docs-app-shell-preview .bf-shell-header { border-radius: var(--ui-radius-md) var(--ui-radius-md) 0 0; }
  .docs-app-shell-preview .bf-shell-side { inline-size: min(12rem, 30vw); }
  .docs-app-shell-preview .bf-shell-main { padding: var(--ui-space-4); }
  .docs-app-shell-preview .bf-shell-main:focus-visible { outline-offset: -3px; }
  .docs-app-shell-preview .bf-shell-main :is(h3, p) { margin: 0 0 var(--ui-space-2); }
  .docs-app-shell-preview .bf-shell-main p { color: var(--ui-text-muted); }
  .docs-app-shell-preview .bf-shell-main ul { margin: 0; padding-inline-start: var(--ui-space-6); }
  .docs-app-shell-preview .bf-shell-actions > button:is(:hover, [aria-pressed='true']),
  .docs-app-shell-preview .bf-shell-toggle:hover { background: var(--ui-surface-muted); }
  @container app-shell-demo (max-width: 34rem) {
    .docs-app-shell-preview .bf-shell-layout { grid-template-columns: minmax(0, 1fr); }
    .docs-app-shell-preview .bf-shell-side, .docs-app-shell-preview .bf-shell-side + .bf-shell-main { grid-column: 1; }
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; border-inline-end: 0; border-block-end: 1px solid var(--ui-border); }
    .docs-app-shell-preview .bf-shell-toggle { display: inline-block; }
    .docs-app-shell-preview .bf-shell-side nav[data-expanded='false'] { display: none; }
  }
  @media (max-width: 48rem) {
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; }
  }
\`;

export function AppShellDemo() {
  const [view, setView] = useState<(typeof views)[number]>(views[0]);

  function selectView(event: MouseEvent<HTMLDivElement>) {
    const link = (event.target as Element).closest('.bf-shell-side a');
    const next = views.find(item => item.href === link?.getAttribute('href'));
    if (!next) return;
    // The preview hosts its own routes; do not navigate the enclosing docs site.
    event.preventDefault();
    if (event.type === 'auxclick' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    setView(next);
    event.currentTarget.querySelector<HTMLElement>('.bf-shell-main')?.focus();
  }

  return (
    <div lang="en" dir="ltr" data-example="app-shell" className="docs-app-shell-preview"
      onClick={selectView} onAuxClick={selectView}>
      <style>{exampleStyles}</style>
      <BaftAppShell themeModeLabels={{light: 'Light', dark: 'Dark', system: 'System'}} groups={groups} currentRoute={view.href} navigationLabel="Warehouse navigation"
        skipLabel="Skip to example content" themeLabel="Example theme"
        brand={<strong>Shipping Operations Desk</strong>} toolbar={<span>Tehran warehouse</span>}>
        <h3>{view.label}</h3>
        <p>{view.summary}</p>
        <ul>{view.rows.map(row => <li key={row}>{row}</li>)}</ul>
      </BaftAppShell>
    </div>
  );
}
`,ta=`import {Component, signal, ViewEncapsulation} from '@angular/core';
import {BaftAppShell, type BaftShellGroup} from '../../angular';

const views = [
  {href: '#shell-demo-overview', label: 'Overview', summary: 'Morning shift at the Tehran warehouse', rows: ['6 orders being packed', '3 packages ready for courier pickup']},
  {href: '#shell-demo-orders', label: 'Orders', summary: 'Latest orders from this shift', rows: ['Order 1042, Maryam Kiani: Ready to ship', 'Order 1045, Ali Rezaei: Packing in progress']},
  {href: '#shell-demo-dispatch', label: 'Dispatch planning', summary: 'Today’s courier pickup schedule', rows: ['Tehran: 14:00–16:00', 'Karaj: 16:00–18:00']},
] as const;

const exampleStyles = \`
  .docs-app-shell-preview { container: app-shell-demo / inline-size; min-inline-size: 0; }
  .docs-app-shell-preview .bf-shell { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); isolation: isolate; }
  .docs-app-shell-preview .bf-shell-layout { min-block-size: 15rem; }
  .docs-app-shell-preview .bf-shell-header { border-radius: var(--ui-radius-md) var(--ui-radius-md) 0 0; }
  .docs-app-shell-preview .bf-shell-side { inline-size: min(12rem, 30vw); }
  .docs-app-shell-preview .bf-shell-main { padding: var(--ui-space-4); }
  .docs-app-shell-preview .bf-shell-main:focus-visible { outline-offset: -3px; }
  .docs-app-shell-preview .bf-shell-main :is(h3, p) { margin: 0 0 var(--ui-space-2); }
  .docs-app-shell-preview .bf-shell-main p { color: var(--ui-text-muted); }
  .docs-app-shell-preview .bf-shell-main ul { margin: 0; padding-inline-start: var(--ui-space-6); }
  .docs-app-shell-preview .bf-shell-actions > button:is(:hover, [aria-pressed='true']),
  .docs-app-shell-preview .bf-shell-toggle:hover { background: var(--ui-surface-muted); }
  @container app-shell-demo (max-width: 34rem) {
    .docs-app-shell-preview .bf-shell-layout { grid-template-columns: minmax(0, 1fr); }
    .docs-app-shell-preview .bf-shell-side, .docs-app-shell-preview .bf-shell-side + .bf-shell-main { grid-column: 1; }
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; border-inline-end: 0; border-block-end: 1px solid var(--ui-border); }
    .docs-app-shell-preview .bf-shell-toggle { display: inline-block; }
    .docs-app-shell-preview .bf-shell-side nav[data-expanded='false'] { display: none; }
  }
  @media (max-width: 48rem) {
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; }
  }
\`;

// Load styles/tokens.css and styles/shell.css globally in the host application.
@Component({
  selector: 'app-docs-app-shell-demo',
  standalone: true,
  imports: [BaftAppShell],
  host: {style: 'display: block; min-inline-size: 0'},
  // The scoped preview styles reach the library component's layout.
  encapsulation: ViewEncapsulation.None,
  styles: [exampleStyles],
  template: \`
    <div lang="en" dir="ltr" data-example="app-shell" class="docs-app-shell-preview"
      (click)="selectView($event)" (auxclick)="selectView($event)">
      <baft-app-shell [themeModeLabels]="themeModeLabels" [groups]="groups" [currentRoute]="view().href" navigationLabel="Warehouse navigation"
        skipLabel="Skip to example content" themeLabel="Example theme">
        <strong baftShellBrand>Shipping Operations Desk</strong>
        <span baftShellToolbar>Tehran warehouse</span>
        <h3>{{ view().label }}</h3>
        <p>{{ view().summary }}</p>
        <ul>@for (row of view().rows; track row) { <li>{{ row }}</li> }</ul>
      </baft-app-shell>
    </div>
  \`,
})
export class AppShellDemo {
  readonly themeModeLabels = {light: 'Light', dark: 'Dark', system: 'System'};
  readonly groups: readonly BaftShellGroup[] = [{label: 'Warehouse operations', links: views}];
  readonly view = signal<(typeof views)[number]>(views[0]);

  selectView(event: MouseEvent) {
    const link = (event.target as Element).closest('a');
    const content = (event.currentTarget as HTMLElement).querySelector<HTMLElement>('.bf-shell-main');
    const next = views.find(item => item.href === link?.getAttribute('href'));
    if (!next) return;
    event.preventDefault();
    if (event.type === 'auxclick' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    this.view.set(next);
    content?.focus();
  }
}
`,V="مدیریت ارسال سفارش‌ها",Q=[{id:"۱۰۴۲",city:"تهران",recipient:"مریم کیانی",ready:!0},{id:"۱۰۴۵",city:"رشت",recipient:"علی رضایی",ready:!1},{id:"۱۰۴۸",city:"شیراز",recipient:"سارا محمدی",ready:!0}],aa=new Intl.NumberFormat("fa-IR"),ra=`
  [data-example='platform-admin-page-shell'] .docs-admin-header-option {
    display: flex; align-items: center; gap: var(--ui-space-2); width: fit-content;
    min-block-size: var(--ui-control-touch); margin-block-end: var(--ui-space-3); cursor: pointer;
  }
  [data-example='platform-admin-page-shell'] .docs-admin-header-option input {
    margin: 0; accent-color: var(--ui-primary);
  }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin {
    margin: 0; border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md);
  }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin header { margin-block-end: var(--ui-space-4); }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin header > div { min-inline-size: 0; }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin h1 { font-size: var(--ui-font-lg); }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin svg { display: block; color: var(--ui-info); }
  [data-example='platform-admin-page-shell'] button[aria-pressed='true'] {
    background: var(--ui-info-surface); color: var(--ui-info); border-color: currentColor;
  }
  [data-example='platform-admin-page-shell'] .docs-admin-count { margin: 0 0 var(--ui-space-2); color: var(--ui-text-muted); }
  [data-example='platform-admin-page-shell'] .docs-admin-orders { margin: 0; padding: 0; list-style: none; }
  [data-example='platform-admin-page-shell'] .docs-admin-orders li { border-block-start: 1px solid var(--ui-border); }
  [data-example='platform-admin-page-shell'] summary {
    min-block-size: var(--ui-control-touch); align-content: center; padding-block: var(--ui-space-2); cursor: pointer;
  }
  [data-example='platform-admin-page-shell'] summary:hover { text-decoration: underline; }
  [data-example='platform-admin-page-shell'] summary span { color: var(--ui-text-muted); }
  [data-example='platform-admin-page-shell'] details p { margin: 0 0 var(--ui-space-3); }
  [data-example='platform-admin-page-shell'] :is(input, summary):focus-visible {
    outline: 2px solid var(--ui-primary); outline-offset: 2px;
  }
`;function sa(){const[t,s]=i.useState(!0),[l,r]=i.useState(!1),c=l?Q.filter(n=>n.ready):Q;return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"platform-admin-page-shell",children:[e.jsx("style",{children:ra}),e.jsxs("label",{className:"docs-admin-header-option",children:[e.jsx("input",{type:"checkbox",checked:t,onChange:n=>{s(n.currentTarget.checked),r(!1)}}),"نمایش سربرگ صفحه"]}),e.jsxs(oe,{title:V,eyebrow:"",description:"مقصد و وضعیت بسته‌های این نوبت را بررسی کنید.",showHeader:t,icon:e.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",focusable:"false",children:e.jsx("path",{d:"M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5"})}),actions:e.jsx(x,{variant:"secondary",size:"lg","aria-pressed":l,onClick:()=>r(n=>!n),children:"فقط آمادهٔ ارسال"}),children:[!t&&e.jsx("h3",{children:V}),e.jsxs("p",{className:"docs-admin-count",role:"status",children:[aa.format(c.length)," سفارش در فهرست"]}),e.jsx("ul",{className:"docs-admin-orders","aria-label":"سفارش‌های این نوبت",role:"list",children:c.map(({id:n,city:a,recipient:o,ready:u})=>e.jsx("li",{children:e.jsxs("details",{children:[e.jsxs("summary",{children:["سفارش ",e.jsx("bdi",{children:n}),"، ",a,"؛ ",e.jsx("span",{children:u?"آمادهٔ ارسال":"در حال بسته‌بندی"})]}),e.jsxs("p",{children:["گیرنده: ",o]})]})},n))})]})]})}const na=`import {useState} from 'react';\r
import {Button, PlatformAdminPageShell} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/pattern-admin.css';\r
\r
const title = 'مدیریت ارسال سفارش‌ها';\r
const shipments = [\r
  {id: '۱۰۴۲', city: 'تهران', recipient: 'مریم کیانی', ready: true},\r
  {id: '۱۰۴۵', city: 'رشت', recipient: 'علی رضایی', ready: false},\r
  {id: '۱۰۴۸', city: 'شیراز', recipient: 'سارا محمدی', ready: true},\r
];\r
const digits = new Intl.NumberFormat('fa-IR');\r
\r
const exampleStyles = \`\r
  [data-example='platform-admin-page-shell'] .docs-admin-header-option {\r
    display: flex; align-items: center; gap: var(--ui-space-2); width: fit-content;\r
    min-block-size: var(--ui-control-touch); margin-block-end: var(--ui-space-3); cursor: pointer;\r
  }\r
  [data-example='platform-admin-page-shell'] .docs-admin-header-option input {\r
    margin: 0; accent-color: var(--ui-primary);\r
  }\r
  [data-example='platform-admin-page-shell'] .baft-pattern-admin {\r
    margin: 0; border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md);\r
  }\r
  [data-example='platform-admin-page-shell'] .baft-pattern-admin header { margin-block-end: var(--ui-space-4); }\r
  [data-example='platform-admin-page-shell'] .baft-pattern-admin header > div { min-inline-size: 0; }\r
  [data-example='platform-admin-page-shell'] .baft-pattern-admin h1 { font-size: var(--ui-font-lg); }\r
  [data-example='platform-admin-page-shell'] .baft-pattern-admin svg { display: block; color: var(--ui-info); }\r
  [data-example='platform-admin-page-shell'] button[aria-pressed='true'] {\r
    background: var(--ui-info-surface); color: var(--ui-info); border-color: currentColor;\r
  }\r
  [data-example='platform-admin-page-shell'] .docs-admin-count { margin: 0 0 var(--ui-space-2); color: var(--ui-text-muted); }\r
  [data-example='platform-admin-page-shell'] .docs-admin-orders { margin: 0; padding: 0; list-style: none; }\r
  [data-example='platform-admin-page-shell'] .docs-admin-orders li { border-block-start: 1px solid var(--ui-border); }\r
  [data-example='platform-admin-page-shell'] summary {\r
    min-block-size: var(--ui-control-touch); align-content: center; padding-block: var(--ui-space-2); cursor: pointer;\r
  }\r
  [data-example='platform-admin-page-shell'] summary:hover { text-decoration: underline; }\r
  [data-example='platform-admin-page-shell'] summary span { color: var(--ui-text-muted); }\r
  [data-example='platform-admin-page-shell'] details p { margin: 0 0 var(--ui-space-3); }\r
  [data-example='platform-admin-page-shell'] :is(input, summary):focus-visible {\r
    outline: 2px solid var(--ui-primary); outline-offset: 2px;\r
  }\r
\`;\r
\r
export function PlatformAdminPageShellDemo() {\r
  const [showHeader, setShowHeader] = useState(true);\r
  const [readyOnly, setReadyOnly] = useState(false);\r
  const visibleShipments = readyOnly ? shipments.filter(shipment => shipment.ready) : shipments;\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="platform-admin-page-shell">\r
      <style>{exampleStyles}</style>\r
      <label className="docs-admin-header-option">\r
        <input type="checkbox" checked={showHeader} onChange={event => {\r
          setShowHeader(event.currentTarget.checked);\r
          setReadyOnly(false);\r
        }} />\r
        نمایش سربرگ صفحه\r
      </label>\r
      <PlatformAdminPageShell title={title} eyebrow="" description="مقصد و وضعیت بسته‌های این نوبت را بررسی کنید."\r
        showHeader={showHeader}\r
        icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" focusable="false">\r
          <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5" />\r
        </svg>}\r
        actions={<Button variant="secondary" size="lg" aria-pressed={readyOnly} onClick={() => setReadyOnly(value => !value)}>\r
          فقط آمادهٔ ارسال\r
        </Button>}>\r
        {!showHeader && <h3>{title}</h3>}\r
        <p className="docs-admin-count" role="status">{digits.format(visibleShipments.length)} سفارش در فهرست</p>\r
        <ul className="docs-admin-orders" aria-label="سفارش‌های این نوبت" role="list">\r
          {visibleShipments.map(({id, city, recipient, ready}) => (\r
            <li key={id}>\r
              <details>\r
                <summary>سفارش <bdi>{id}</bdi>، {city}؛ <span>{ready ? 'آمادهٔ ارسال' : 'در حال بسته‌بندی'}</span></summary>\r
                <p>گیرنده: {recipient}</p>\r
              </details>\r
            </li>\r
          ))}\r
        </ul>\r
      </PlatformAdminPageShell>\r
    </div>\r
  );\r
}\r
`,ia=`import {Component, computed, signal, ViewEncapsulation} from '@angular/core';\r
import {PlatformAdminPageShellComponent, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/pattern-admin.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-platform-admin-page-shell-demo',\r
  standalone: true,\r
  imports: [PlatformAdminPageShellComponent, UiButtonComponent],\r
  host: {style: 'display: block; min-inline-size: 0'},\r
  // Scoped to this demo, including the library component's projected header and body.\r
  encapsulation: ViewEncapsulation.None,\r
  styles: [\`\r
    [data-example='platform-admin-page-shell'] .docs-admin-header-option {\r
      display: flex; align-items: center; gap: var(--ui-space-2); width: fit-content;\r
      min-block-size: var(--ui-control-touch); margin-block-end: var(--ui-space-3); cursor: pointer;\r
    }\r
    [data-example='platform-admin-page-shell'] .docs-admin-header-option input {\r
      margin: 0; accent-color: var(--ui-primary);\r
    }\r
    [data-example='platform-admin-page-shell'] .baft-pattern-admin {\r
      margin: 0; border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md);\r
    }\r
    [data-example='platform-admin-page-shell'] .baft-pattern-admin header { margin-block-end: var(--ui-space-4); }\r
    [data-example='platform-admin-page-shell'] .baft-pattern-admin header > div { min-inline-size: 0; }\r
    [data-example='platform-admin-page-shell'] .baft-pattern-admin h1 { font-size: var(--ui-font-lg); }\r
    [data-example='platform-admin-page-shell'] .baft-pattern-admin svg { display: block; color: var(--ui-info); }\r
    [data-example='platform-admin-page-shell'] button[aria-pressed='true'] {\r
      background: var(--ui-info-surface); color: var(--ui-info); border-color: currentColor;\r
    }\r
    [data-example='platform-admin-page-shell'] .docs-admin-count { margin: 0 0 var(--ui-space-2); color: var(--ui-text-muted); }\r
    [data-example='platform-admin-page-shell'] .docs-admin-orders { margin: 0; padding: 0; list-style: none; }\r
    [data-example='platform-admin-page-shell'] .docs-admin-orders li { border-block-start: 1px solid var(--ui-border); }\r
    [data-example='platform-admin-page-shell'] summary {\r
      min-block-size: var(--ui-control-touch); align-content: center; padding-block: var(--ui-space-2); cursor: pointer;\r
    }\r
    [data-example='platform-admin-page-shell'] summary:hover { text-decoration: underline; }\r
    [data-example='platform-admin-page-shell'] summary span { color: var(--ui-text-muted); }\r
    [data-example='platform-admin-page-shell'] details p { margin: 0 0 var(--ui-space-3); }\r
    [data-example='platform-admin-page-shell'] :is(input, summary):focus-visible {\r
      outline: 2px solid var(--ui-primary); outline-offset: 2px;\r
    }\r
  \`],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="platform-admin-page-shell">\r
      <label class="docs-admin-header-option">\r
        <input #header type="checkbox" [checked]="showHeader()" (change)="setHeader(header.checked)" />\r
        نمایش سربرگ صفحه\r
      </label>\r
      <app-platform-admin-page-shell [title]="title" eyebrow="" description="مقصد و وضعیت بسته‌های این نوبت را بررسی کنید."\r
        [showHeader]="showHeader()">\r
        <svg page-icon width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" focusable="false">\r
          <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5" />\r
        </svg>\r
        <button page-actions app-button variant="secondary" size="lg" [attr.aria-pressed]="readyOnly()"\r
          (click)="readyOnly.set(!readyOnly())">فقط آمادهٔ ارسال</button>\r
        @if (!showHeader()) { <h3>{{ title }}</h3> }\r
        <p class="docs-admin-count" role="status">{{ digits.format(visibleShipments().length) }} سفارش در فهرست</p>\r
        <ul class="docs-admin-orders" aria-label="سفارش‌های این نوبت" role="list">\r
          @for (shipment of visibleShipments(); track shipment.id) {\r
            <li>\r
              <details>\r
                <summary>سفارش <bdi>{{ shipment.id }}</bdi>، {{ shipment.city }}؛\r
                  <span>{{ shipment.ready ? 'آمادهٔ ارسال' : 'در حال بسته‌بندی' }}</span></summary>\r
                <p>گیرنده: {{ shipment.recipient }}</p>\r
              </details>\r
            </li>\r
          }\r
        </ul>\r
      </app-platform-admin-page-shell>\r
    </div>\r
  \`,\r
})\r
export class PlatformAdminPageShellDemo {\r
  readonly title = 'مدیریت ارسال سفارش‌ها';\r
  readonly digits = new Intl.NumberFormat('fa-IR');\r
  readonly shipments = [\r
    {id: '۱۰۴۲', city: 'تهران', recipient: 'مریم کیانی', ready: true},\r
    {id: '۱۰۴۵', city: 'رشت', recipient: 'علی رضایی', ready: false},\r
    {id: '۱۰۴۸', city: 'شیراز', recipient: 'سارا محمدی', ready: true},\r
  ];\r
  readonly showHeader = signal(true);\r
  readonly readyOnly = signal(false);\r
  readonly visibleShipments = computed(() => this.readyOnly() ? this.shipments.filter(shipment => shipment.ready) : this.shipments);\r
\r
  setHeader(show: boolean) {\r
    this.showHeader.set(show);\r
    this.readyOnly.set(false);\r
  }\r
}\r
`,U="Manage order shipments",K=[{id:"1042",city:"Tehran",recipient:"Maryam Kiani",ready:!0},{id:"1045",city:"Rasht",recipient:"Ali Rezaei",ready:!1},{id:"1048",city:"Shiraz",recipient:"Sara Mohammadi",ready:!0}],oa=new Intl.NumberFormat("en"),la=`
  [data-example='platform-admin-page-shell'] .docs-admin-header-option {
    display: flex; align-items: center; gap: var(--ui-space-2); width: fit-content;
    min-block-size: var(--ui-control-touch); margin-block-end: var(--ui-space-3); cursor: pointer;
  }
  [data-example='platform-admin-page-shell'] .docs-admin-header-option input {
    margin: 0; accent-color: var(--ui-primary);
  }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin {
    margin: 0; border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md);
  }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin header { margin-block-end: var(--ui-space-4); }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin header > div { min-inline-size: 0; }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin h1 { font-size: var(--ui-font-lg); }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin svg { display: block; color: var(--ui-info); }
  [data-example='platform-admin-page-shell'] button[aria-pressed='true'] {
    background: var(--ui-info-surface); color: var(--ui-info); border-color: currentColor;
  }
  [data-example='platform-admin-page-shell'] .docs-admin-count { margin: 0 0 var(--ui-space-2); color: var(--ui-text-muted); }
  [data-example='platform-admin-page-shell'] .docs-admin-orders { margin: 0; padding: 0; list-style: none; }
  [data-example='platform-admin-page-shell'] .docs-admin-orders li { border-block-start: 1px solid var(--ui-border); }
  [data-example='platform-admin-page-shell'] summary {
    min-block-size: var(--ui-control-touch); align-content: center; padding-block: var(--ui-space-2); cursor: pointer;
  }
  [data-example='platform-admin-page-shell'] summary:hover { text-decoration: underline; }
  [data-example='platform-admin-page-shell'] summary span { color: var(--ui-text-muted); }
  [data-example='platform-admin-page-shell'] details p { margin: 0 0 var(--ui-space-3); }
  [data-example='platform-admin-page-shell'] :is(input, summary):focus-visible {
    outline: 2px solid var(--ui-primary); outline-offset: 2px;
  }
`;function ca(){const[t,s]=i.useState(!0),[l,r]=i.useState(!1),c=l?K.filter(n=>n.ready):K;return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"platform-admin-page-shell",children:[e.jsx("style",{children:la}),e.jsxs("label",{className:"docs-admin-header-option",children:[e.jsx("input",{type:"checkbox",checked:t,onChange:n=>{s(n.currentTarget.checked),r(!1)}}),"Show page header"]}),e.jsxs(oe,{title:U,eyebrow:"",description:"Check destinations and package status for this shift.",showHeader:t,icon:e.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",focusable:"false",children:e.jsx("path",{d:"M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5"})}),actions:e.jsx(x,{variant:"secondary",size:"lg","aria-pressed":l,onClick:()=>r(n=>!n),children:"Ready to ship only"}),children:[!t&&e.jsx("h3",{children:U}),e.jsxs("p",{className:"docs-admin-count",role:"status",children:[oa.format(c.length)," orders in the list"]}),e.jsx("ul",{className:"docs-admin-orders","aria-label":"Orders in this shift",role:"list",children:c.map(({id:n,city:a,recipient:o,ready:u})=>e.jsx("li",{children:e.jsxs("details",{children:[e.jsxs("summary",{children:["Order ",e.jsx("bdi",{children:n}),", ",a,"; ",e.jsx("span",{children:u?"Ready to ship":"Packing in progress"})]}),e.jsxs("p",{children:["Recipient: ",o]})]})},n))})]})]})}const da=`import {useState} from 'react';
import {Button, PlatformAdminPageShell} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/pattern-admin.css';

const title = 'Manage order shipments';
const shipments = [
  {id: '1042', city: 'Tehran', recipient: 'Maryam Kiani', ready: true},
  {id: '1045', city: 'Rasht', recipient: 'Ali Rezaei', ready: false},
  {id: '1048', city: 'Shiraz', recipient: 'Sara Mohammadi', ready: true},
];
const digits = new Intl.NumberFormat('en');

const exampleStyles = \`
  [data-example='platform-admin-page-shell'] .docs-admin-header-option {
    display: flex; align-items: center; gap: var(--ui-space-2); width: fit-content;
    min-block-size: var(--ui-control-touch); margin-block-end: var(--ui-space-3); cursor: pointer;
  }
  [data-example='platform-admin-page-shell'] .docs-admin-header-option input {
    margin: 0; accent-color: var(--ui-primary);
  }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin {
    margin: 0; border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md);
  }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin header { margin-block-end: var(--ui-space-4); }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin header > div { min-inline-size: 0; }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin h1 { font-size: var(--ui-font-lg); }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin svg { display: block; color: var(--ui-info); }
  [data-example='platform-admin-page-shell'] button[aria-pressed='true'] {
    background: var(--ui-info-surface); color: var(--ui-info); border-color: currentColor;
  }
  [data-example='platform-admin-page-shell'] .docs-admin-count { margin: 0 0 var(--ui-space-2); color: var(--ui-text-muted); }
  [data-example='platform-admin-page-shell'] .docs-admin-orders { margin: 0; padding: 0; list-style: none; }
  [data-example='platform-admin-page-shell'] .docs-admin-orders li { border-block-start: 1px solid var(--ui-border); }
  [data-example='platform-admin-page-shell'] summary {
    min-block-size: var(--ui-control-touch); align-content: center; padding-block: var(--ui-space-2); cursor: pointer;
  }
  [data-example='platform-admin-page-shell'] summary:hover { text-decoration: underline; }
  [data-example='platform-admin-page-shell'] summary span { color: var(--ui-text-muted); }
  [data-example='platform-admin-page-shell'] details p { margin: 0 0 var(--ui-space-3); }
  [data-example='platform-admin-page-shell'] :is(input, summary):focus-visible {
    outline: 2px solid var(--ui-primary); outline-offset: 2px;
  }
\`;

export function PlatformAdminPageShellDemo() {
  const [showHeader, setShowHeader] = useState(true);
  const [readyOnly, setReadyOnly] = useState(false);
  const visibleShipments = readyOnly ? shipments.filter(shipment => shipment.ready) : shipments;

  return (
    <div lang="en" dir="ltr" data-example="platform-admin-page-shell">
      <style>{exampleStyles}</style>
      <label className="docs-admin-header-option">
        <input type="checkbox" checked={showHeader} onChange={event => {
          setShowHeader(event.currentTarget.checked);
          setReadyOnly(false);
        }} />
        Show page header
      </label>
      <PlatformAdminPageShell title={title} eyebrow="" description="Check destinations and package status for this shift."
        showHeader={showHeader}
        icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" focusable="false">
          <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5" />
        </svg>}
        actions={<Button variant="secondary" size="lg" aria-pressed={readyOnly} onClick={() => setReadyOnly(value => !value)}>
          Ready to ship only
        </Button>}>
        {!showHeader && <h3>{title}</h3>}
        <p className="docs-admin-count" role="status">{digits.format(visibleShipments.length)} orders in the list</p>
        <ul className="docs-admin-orders" aria-label="Orders in this shift" role="list">
          {visibleShipments.map(({id, city, recipient, ready}) => (
            <li key={id}>
              <details>
                <summary>Order <bdi>{id}</bdi>, {city}; <span>{ready ? 'Ready to ship' : 'Packing in progress'}</span></summary>
                <p>Recipient: {recipient}</p>
              </details>
            </li>
          ))}
        </ul>
      </PlatformAdminPageShell>
    </div>
  );
}
`,pa=`import {Component, computed, signal, ViewEncapsulation} from '@angular/core';
import {PlatformAdminPageShellComponent, UiButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/pattern-admin.css globally in the host application.
@Component({
  selector: 'app-docs-platform-admin-page-shell-demo',
  standalone: true,
  imports: [PlatformAdminPageShellComponent, UiButtonComponent],
  host: {style: 'display: block; min-inline-size: 0'},
  // Scoped to this demo, including the library component's projected header and body.
  encapsulation: ViewEncapsulation.None,
  styles: [\`
    [data-example='platform-admin-page-shell'] .docs-admin-header-option {
      display: flex; align-items: center; gap: var(--ui-space-2); width: fit-content;
      min-block-size: var(--ui-control-touch); margin-block-end: var(--ui-space-3); cursor: pointer;
    }
    [data-example='platform-admin-page-shell'] .docs-admin-header-option input {
      margin: 0; accent-color: var(--ui-primary);
    }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin {
      margin: 0; border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md);
    }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin header { margin-block-end: var(--ui-space-4); }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin header > div { min-inline-size: 0; }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin h1 { font-size: var(--ui-font-lg); }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin svg { display: block; color: var(--ui-info); }
    [data-example='platform-admin-page-shell'] button[aria-pressed='true'] {
      background: var(--ui-info-surface); color: var(--ui-info); border-color: currentColor;
    }
    [data-example='platform-admin-page-shell'] .docs-admin-count { margin: 0 0 var(--ui-space-2); color: var(--ui-text-muted); }
    [data-example='platform-admin-page-shell'] .docs-admin-orders { margin: 0; padding: 0; list-style: none; }
    [data-example='platform-admin-page-shell'] .docs-admin-orders li { border-block-start: 1px solid var(--ui-border); }
    [data-example='platform-admin-page-shell'] summary {
      min-block-size: var(--ui-control-touch); align-content: center; padding-block: var(--ui-space-2); cursor: pointer;
    }
    [data-example='platform-admin-page-shell'] summary:hover { text-decoration: underline; }
    [data-example='platform-admin-page-shell'] summary span { color: var(--ui-text-muted); }
    [data-example='platform-admin-page-shell'] details p { margin: 0 0 var(--ui-space-3); }
    [data-example='platform-admin-page-shell'] :is(input, summary):focus-visible {
      outline: 2px solid var(--ui-primary); outline-offset: 2px;
    }
  \`],
  template: \`
    <div lang="en" dir="ltr" data-example="platform-admin-page-shell">
      <label class="docs-admin-header-option">
        <input #header type="checkbox" [checked]="showHeader()" (change)="setHeader(header.checked)" />
        Show page header
      </label>
      <app-platform-admin-page-shell [title]="title" eyebrow="" description="Check destinations and package status for this shift."
        [showHeader]="showHeader()">
        <svg page-icon width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" focusable="false">
          <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5" />
        </svg>
        <button page-actions app-button variant="secondary" size="lg" [attr.aria-pressed]="readyOnly()"
          (click)="readyOnly.set(!readyOnly())">Ready to ship only</button>
        @if (!showHeader()) { <h3>{{ title }}</h3> }
        <p class="docs-admin-count" role="status">{{ digits.format(visibleShipments().length) }} orders in the list</p>
        <ul class="docs-admin-orders" aria-label="Orders in this shift" role="list">
          @for (shipment of visibleShipments(); track shipment.id) {
            <li>
              <details>
                <summary>Order <bdi>{{ shipment.id }}</bdi>, {{ shipment.city }};
                  <span>{{ shipment.ready ? 'Ready to ship' : 'Packing in progress' }}</span></summary>
                <p>Recipient: {{ shipment.recipient }}</p>
              </details>
            </li>
          }
        </ul>
      </app-platform-admin-page-shell>
    </div>
  \`,
})
export class PlatformAdminPageShellDemo {
  readonly title = 'Manage order shipments';
  readonly digits = new Intl.NumberFormat('en');
  readonly shipments = [
    {id: '1042', city: 'Tehran', recipient: 'Maryam Kiani', ready: true},
    {id: '1045', city: 'Rasht', recipient: 'Ali Rezaei', ready: false},
    {id: '1048', city: 'Shiraz', recipient: 'Sara Mohammadi', ready: true},
  ];
  readonly showHeader = signal(true);
  readonly readyOnly = signal(false);
  readonly visibleShipments = computed(() => this.readyOnly() ? this.shipments.filter(shipment => shipment.ready) : this.shipments);

  setHeader(show: boolean) {
    this.showHeader.set(show);
    this.readyOnly.set(false);
  }
}
`;function b(t,s,l,r,c,n){return{preview:e.jsx("div",{className:"ref-docs-navigation-example",dir:"rtl",children:e.jsx(t,{})}),snippets:[{framework:"React",code:s},{framework:"Angular",code:l}],english:{preview:e.jsx("div",{className:"ref-docs-navigation-example",lang:"en",dir:"ltr",children:e.jsx(r,{})}),snippets:[{framework:"React",code:c},{framework:"Angular",code:n}]}}}function ua(){return e.jsx(ce,{english:!0})}function ce({english:t=!1}){const s=t?"App shell example":"نمونهٔ پوستهٔ برنامه",[l,r]=i.useState(null),c=l?.contentDocument?.body;i.useLayoutEffect(()=>{if(!l||!c)return;const a=()=>{l.style.height=`${Math.ceil(c.getBoundingClientRect().height)}px`},o=new ResizeObserver(a);return o.observe(c),a(),()=>o.disconnect()},[l,c]);const[n]=i.useState(()=>{const a=Array.from(document.head.querySelectorAll('style, link[rel="stylesheet"]'),o=>o.outerHTML).join("");return`<!doctype html><html lang="${t?"en":"fa"}" dir="${t?"ltr":"rtl"}"><head><meta charset="utf-8"><title>${s}</title>
      ${a}<style>body { margin: 0; } :focus-visible { outline-offset: -2px; }</style></head><body></body></html>`});return e.jsxs(e.Fragment,{children:[e.jsx("iframe",{className:"ref-docs-shell-frame",title:s,srcDoc:n,onLoad:a=>r(a.currentTarget)}),c&&de.createPortal(t?e.jsx(Zt,{}):e.jsx(Kt,{}),c)]})}function p({children:t}){return e.jsx("kbd",{lang:"en",dir:"ltr",children:t})}const T=e.jsxs(e.Fragment,{children:["با ",e.jsx(p,{children:"Tab"})," روی عنوان منو بروید. با ",e.jsx(p,{children:"Enter"})," یا ",e.jsx(p,{children:"Space"})," آن را باز و بسته کنید؛ پس از باز شدن، با ",e.jsx(p,{children:"Tab"})," به کنترل‌های فعال بروید. این الگو با کلیدهای جهت‌نما جابه‌جا نمی‌شود و ",e.jsx(p,{children:"Escape"})," آن را نمی‌بندد."]}),ma={tabs:{usage:"از زبانه‌ها برای جابه‌جایی میان نماهای یک موضوع استفاده کنید. تغییر زبانه محتوای همان صفحه را عوض می‌کند، نه مسیر آن را.",example:b(me,he,fe,be,ve,ye),api:[{name:"tabs / label / idPrefix",values:"BaftTabItem[] / string / string",description:"برچسب و محتوای زبانه‌ها، نام گروه و پیشوند یکتای اتصال هر زبانه به پنلش را بدهید."},{name:"selectedIndex / onSelectedIndexChange",values:"number / callback",description:"در حالت کنترل‌شده، شمارهٔ زبانهٔ فعال را در برنامه نگه دارید و با رویداد انتخاب به‌روز کنید."}],accessibility:e.jsxs(e.Fragment,{children:[e.jsx(p,{children:"Tab"})," روی زبانهٔ فعال می‌ایستد. در راست‌به‌چپ، ",e.jsx(p,{children:"ArrowLeft"})," زبانهٔ بعدی و ",e.jsx(p,{children:"ArrowRight"})," زبانهٔ قبلی را هم فوکوس می‌کنند و هم انتخاب؛ در چپ‌به‌راست جهت برعکس است. حرکت از ابتدا و انتها می‌چرخد و زبانهٔ غیرفعال رد می‌شود. ",e.jsx(p,{children:"Home"})," و ",e.jsx(p,{children:"End"})," به اولین و آخرین زبانهٔ فعال می‌روند. ",e.jsx(p,{children:"Tab"})," بعدی وارد پنل می‌شود."]})},stepbar:{usage:"نوار مراحل جای فعلی کاربر را در یک فرایند نشان می‌دهد. اعتبارسنجی و علامت‌دادن مراحل تکمیل‌شده بر عهدهٔ برنامهٔ میزبان است.",example:b(xe,we,ke,Se,Ce,Me),api:[{name:"steps / linear",values:"BaftStep[] / boolean",description:"مرحله‌های تکمیل‌شده و غیرفعال را مشخص کنید. در حالت خطی، مرحله‌های بعد از نخستین مرحلهٔ ناتمام و قابل انتخاب، در مسیر پیش‌رو قفل می‌شوند."},{name:"selectedIndex / onSelectedIndexChange",values:"number / callback",description:"مرحلهٔ جاری از مدل برنامه خوانده می‌شود. درخواست جابه‌جایی را در برنامه پردازش کنید."}],accessibility:e.jsxs(e.Fragment,{children:["مراحل دکمه‌اند: با ",e.jsx(p,{children:"Tab"})," بین مرحله‌های قابل انتخاب حرکت کنید و با ",e.jsx(p,{children:"Enter"})," یا ",e.jsx(p,{children:"Space"})," یکی را انتخاب کنید. مرحله‌های غیرفعال از ترتیب فوکوس رد می‌شوند و مرحلهٔ جاری با ",e.jsx("code",{dir:"ltr",children:'aria-current="step"'})," مشخص است."]})},breadcrumb:{usage:"مسیر صفحه به کاربر می‌گوید کجاست و از کدام پیوند می‌تواند به سطح بالاتر برگردد. در نمونه، انتخاب پیوند فقط نام مقصد را نشان می‌دهد.",example:b(Ie,je,Re,Be,ze,De),api:[{name:"items / label",values:"BaftBreadcrumbItem[] / string",description:"سطوح مسیر را از کلی به جزئی و با نام قابل فهم در یک ناحیهٔ ناوبری مشخص کنید."},{name:"clickableLastItem / onItemClick",values:"boolean / callback",description:"به‌طور پیش‌فرض آخرین بخش متن است. اگر مسیریاب دارید، فعال‌شدن پیوند را با رفتار عادی پیوند هماهنگ کنید."}],accessibility:e.jsxs(e.Fragment,{children:["با ",e.jsx(p,{children:"Tab"})," بین پیوندها جابه‌جا شوید و با ",e.jsx(p,{children:"Enter"})," یکی را باز کنید. جداکننده‌ها به فناوری کمکی اعلام نمی‌شوند. بخش جاری به‌طور پیش‌فرض پیوند نیست و ",e.jsx("code",{dir:"ltr",children:'aria-current="page"'})," دارد."]})},menu:{usage:"پیوندهای اصلی را افقی بچینید یا در منوی کناری از گروه‌ها و زیرگروه‌های بازشونده استفاده کنید. از فهرست «نمایش منو» می‌توانید هر سه حالت را امتحان کنید.",example:b(Ee,Oe,Ne,Pe,qe,He),api:[{name:"label / orientation",values:"string / vertical | horizontal",description:"نام ناحیهٔ ناوبری و چیدمان پیوندهای اصلی را مشخص کنید؛ گروه‌ها همیشه عمودی‌اند."},{name:"links / groups",values:"BaftMenuLink[] / BaftMenuGroup[]",description:"هر گروه می‌تواند پیوند و زیرگروه (groups) داشته باشد. badge شمارنده یا متن تکمیلی پیوند یا گروه و defaultOpen وضعیت اولیهٔ گروه است."},{name:"mode",values:"open | icons | closed",description:"باز: آیکن و متن؛ فقط آیکن: نمایش فشرده؛ بسته: پنهان از صفحه و ترتیب Tab. کنترل تغییر حالت را بیرون منو بگذارید."},{name:"icon / baftMenuIcons",values:"SVG path / collection",description:"برای هر پیوند یا گروه یکی از آیکن‌های آماده یا مسیر SVG سفارشی در شبکهٔ ۲۴×۲۴ را بدهید. حالت فقط آیکن برای موارد بدون آیکن، نشانهٔ پیش‌فرض دارد."},{name:"currentHref / sectionHref",values:"string",description:"با تغییر صفحهٔ جاری، گروه‌های مسیر آن باز می‌شوند. فقط خود پیوند با aria-current مشخص می‌شود و وضعیت بقیهٔ شاخه‌ها تغییری نمی‌کند."},{name:"onLinkClick / linkClick",values:"React callback / Angular output",description:"در صورت نیاز به مسیریاب برنامه، پیوند و رویداد کلیک اصلی آن را دریافت کنید."}],accessibility:e.jsxs(e.Fragment,{children:[T," پیوندها با ",e.jsx(p,{children:"Enter"})," باز می‌شوند. در حالت فقط آیکن، نام پیوند و گروه هنگام فوکوس دیده می‌شود و برای صفحه‌خوان هم باقی می‌ماند."]})},"cart-menu":{usage:"سبد را برای مرور سریع اقلام و اجرای عملیات مربوط به آن باز کنید. تعداد از جمع تعداد اقلام به دست می‌آید؛ مبلغ کل و عملیات خرید را برنامهٔ میزبان تعیین می‌کند.",example:b(Fe,Ve,Qe,_e,Ye,Xe),api:[{name:"items / total",values:"CartMenuItem[] / string",description:"نام، تعداد و قیمت نمایشی هر قلم را همراه مبلغ کل قالب‌بندی‌شده بدهید."},{name:"onRemove / onCheckout",values:"callbacks",description:"شناسهٔ قلم حذف‌شده یا درخواست مشاهدهٔ سبد را دریافت کنید؛ خود کامپوننت دادهٔ سبد را تغییر نمی‌دهد."}],accessibility:e.jsxs(e.Fragment,{children:[T," نام دسترس‌پذیر دکمهٔ حذف شامل نام همان قلم است. در نمونه، پس از حذف قلم، فوکوس به عنوان سبد برمی‌گردد تا روی دکمه‌ای که دیگر وجود ندارد نماند."]})},"quick-access-menu":{usage:"کارهای پرتکرار را در دسترسی سریع قرار دهید. مقصد قابل بازکردن پیوند است؛ عملی که در نمای فعلی انجام می‌شود دکمه است.",example:b(Je,Ze,et,tt,at,rt),api:[{name:"items",values:"QuickAccessItem[]",description:"با href یک پیوند بسازید و با disabled میان‌بر موقتاً ناموجود را غیرفعال کنید."},{name:"onAction",values:"(item) => void",description:"عملیات میان‌برِ بدون پیوند را در برنامه انجام دهید."}],accessibility:e.jsxs(e.Fragment,{children:[T," پیوند با ",e.jsx(p,{children:"Enter"})," و دکمه با ",e.jsx(p,{children:"Enter"})," یا ",e.jsx(p,{children:"Space"})," فعال می‌شود. گزینهٔ غیرفعال در ترتیب فوکوس نیست."]})},"notification-menu":{usage:"اعلان‌های اخیر و شمار خوانده‌نشده‌ها را نشان دهید. انتخاب اعلان و ثبت خواندن همه، وضعیت را از طریق برنامهٔ میزبان تغییر می‌دهد.",example:b(nt,it,ot,ct,dt,pt),api:[{name:"items / unreadCount / loading",values:"NotificationItem[] / number / boolean",description:"شمار از اقلام خوانده‌نشده محاسبه می‌شود، مگر اینکه شمار کل جداگانه داده شود؛ بارگیری هم وضعیت جداگانه‌ای دارد."},{name:"onSelectItem / onMarkAllRead",values:"callbacks",description:"آیتم انتخاب‌شده یا درخواست خواندن همه را بگیرید و فهرست ورودی را به‌روز کنید."}],accessibility:e.jsxs(e.Fragment,{children:[T," خوانده‌نشده‌بودن اعلان علاوه بر شمار، در متن هر اعلان هم مشخص می‌شود. در نمونه، با «خواندن همه» خود دکمه حذف می‌شود و فوکوس به عنوان اعلان‌ها برمی‌گردد."]})},"global-search":{usage:"نتیجه‌های جست‌وجو را بر اساس نوع داده گروه‌بندی کنید. فیلتر، درخواست شبکه یا بازکردن نتیجه به برنامهٔ میزبان مربوط است؛ این نمونه فقط دادهٔ محلی دارد.",example:b(ht,ft,gt,yt,xt,wt),api:[{name:"query / groups / loading",values:"string / SearchGroup[] / boolean",description:"متن جست‌وجو و گروه‌های حاصل را به کامپوننت بدهید. برای دادهٔ راه‌دور، وضعیت بارگیری را جدا نگه دارید."},{name:"open / onOpenChange",values:"boolean / callback",description:"باز بودن نتیجه‌ها را کنترل کنید؛ فوکوس و تایپ در ورودی درخواست بازشدن، و Escape و خروج فوکوس درخواست بسته‌شدن می‌دهند."},{name:"onQueryChange / onSelectResult",values:"callbacks",description:"رشتهٔ جدید یا نتیجهٔ انتخاب‌شده همراه شناسهٔ گروه را دریافت کنید."}],accessibility:e.jsxs(e.Fragment,{children:["نتیجه‌ها با کلیدهای جهت‌نما انتخاب نمی‌شوند. از فیلد با ",e.jsx(p,{children:"Tab"})," به دکمهٔ پاک‌کردن و سپس به دکمه‌های نتیجه بروید؛ با ",e.jsx(p,{children:"Enter"})," یا ",e.jsx(p,{children:"Space"})," دکمهٔ نتیجه را فعال کنید.",e.jsx(p,{children:"Escape"})," درخواست بستن نتیجه‌ها را می‌دهد. در نمونه، بستن با این کلید یا انتخاب یک نتیجه، فوکوس را به فیلد برمی‌گرداند."]})},"smart-guide-assistant":{usage:"از راهنما برای ارائهٔ کارهای پیشنهادی و معرفی مرحله‌به‌مرحلهٔ یک فرایند استفاده کنید. این نمونه محلی است و فرمانی به سرویس خارجی ارسال نمی‌شود.",example:b(Ct,Mt,Tt,Rt,At,Bt),api:[{name:"open / actions / step",values:"boolean / GuideAction[] / GuideStep",description:"در حالت باز، یا گزینه‌های پیشنهادی یا یک مرحلهٔ مشخص را نشان دهید. ترتیب مراحل در برنامه نگه داشته می‌شود."},{name:"onOpenChange / onNextStep / onSendCommand",values:"callbacks",description:"باز و بسته شدن، مرحلهٔ بعد و ثبت فرمان را در برنامه مدیریت کنید."}],accessibility:e.jsxs(e.Fragment,{children:["با ",e.jsx(p,{children:"Enter"})," یا ",e.jsx(p,{children:"Space"})," راهنما را باز کنید، با ",e.jsx(p,{children:"Tab"})," به دکمهٔ بستن یا کنترل‌های داخل آن بروید و با ",e.jsx(p,{children:"Enter"})," در فیلد فرمانِ پر، آن را ثبت کنید. پنل مودال نیست؛ فوکوس را به دام نمی‌اندازد و میان‌بر ",e.jsx(p,{children:"Escape"})," ندارد. در نمونه، دکمهٔ «بستن» فوکوس را به دکمهٔ بازکننده برمی‌گرداند."]})},"workspace-menu":{usage:"این کامپوننت یک منوی آماده نیست. دور گزینه‌های وابسته به دسترسی قرار می‌گیرد و محتوای غیرمجاز را از رابط حذف می‌کند؛ کنترل واقعی دسترسی باید خارج از رابط هم اعمال شود.",example:b(Dt,Lt,Et,Nt,$t,Pt),api:[{name:"allowed / children",values:"boolean / ReactNode",description:"در React محتوای غیرمجاز رندر نمی‌شود. در Angular، دستور appWorkspaceMenu آن را با display: none پنهان می‌کند، اما عنصر در DOM می‌ماند."}],accessibility:e.jsxs(e.Fragment,{children:["با ",e.jsx(p,{children:"Tab"})," فقط به کنترل‌های نمایش‌داده‌شده می‌رسید. قطعهٔ شرطی نه توقف فوکوس اضافه می‌کند، نه میان‌بر جهت‌نما؛ کلید فعال‌سازی به نوع پیوند یا دکمهٔ داخل آن بستگی دارد."]})},"theme-toggle":{usage:"سه گزینهٔ روشن، تیره و مطابق سیستم را مستقیم انتخاب کنید. نمونه فقط ظاهر خودش را عوض می‌کند؛ برای تغییر ظاهر کل سایت از کنترل هدر استفاده کنید.",example:b(qt,Ht,Gt,Wt,Ft,Vt),api:[{name:"value / modelValue",values:"light | dark | system",description:"ترجیح کاربر؛ مقدار system را جدا از تم اعمال‌شده نگه دارید."},{name:"onValueChange / valueChange / update:modelValue",values:"event",description:"ترجیح انتخاب‌شده را دریافت کنید. BaftAppShell تم را اعمال می‌کند؛ برای استفادهٔ مستقل، اعمال و ذخیرهٔ تم با برنامهٔ میزبان است."},{name:"label / labels",values:"string / BaftThemeModeLabels",description:"نام گروه و نام هریک از گزینه‌ها برای نمایش یا ترجمه."},{name:"iconsOnly / disabled",values:"boolean",description:"نمایش فشردهٔ آیکن‌ها یا غیرفعال کردن گروه؛ نام گزینه‌ها در حالت آیکن برای صفحه‌خوان باقی می‌ماند."}],accessibility:e.jsxs(e.Fragment,{children:["با ",e.jsx(p,{children:"Tab"})," به گزینهٔ انتخاب‌شده بروید و با کلیدهای جهت بین گزینه‌ها جابه‌جا شوید."]})},"app-shell":{usage:"پوستهٔ برنامه، ناوبری اصلی، نوار بالا و محتوای مسیر جاری را کنار هم قرار می‌دهد. در نمونه می‌توانید بخش جاری را عوض کنید، بدون اینکه صفحهٔ مستندات تغییر کند.",example:b(ce,_t,Yt,ua,ea,ta),api:[{name:"groups / currentRoute",values:"BaftShellGroup[] / string",description:"پیوندها را گروه‌بندی کنید و نشانی دقیق مسیر جاری را بدهید تا پیوند مناسب به‌عنوان صفحهٔ جاری مشخص شود."},{name:"collapsibleNavigation / navigationModeLabels",values:"boolean / Record<BaftMenuMode, string>",description:"کنترل سه‌حالتهٔ منوی کناری را فعال کنید. در دسکتاپ کنترل در سربرگ و در موبایل کنار دکمهٔ ناوبری است؛ عنوان کنترل‌ها قابل ترجمه است."},{name:"desktopNavigationControl",values:"header | sidebar (React)",description:"با sidebar، کنترل سه‌حالتهٔ دسکتاپ به پایین منوی کناری منتقل می‌شود و بعد از بستن منو در نوار باریک باقی می‌ماند. پیش‌فرض header است."},{name:"brand / toolbar / children",values:"ReactNode",description:"نشان، کنترل‌های نوار بالا و محتوای هر مسیر را از برنامه وارد کنید."},{name:"theme / onThemeChange",values:"light | dark | system / callback",description:"تم پوسته را کنترل کنید. در حالت system پوسته با تغییر تنظیمات سیستم، تم را به‌روز می‌کند."}],accessibility:e.jsxs(e.Fragment,{children:["پیوند «رفتن به محتوا» با ",e.jsx(p,{children:"Tab"})," در دسترس است و هنگام فوکوس دیده می‌شود و با ",e.jsx(p,{children:"Enter"})," از سربرگ و ناوبری عبور می‌کند. در عرض کم، دکمهٔ ناوبری را با ",e.jsx(p,{children:"Enter"})," یا ",e.jsx(p,{children:"Space"})," باز کنید و با ",e.jsx(p,{children:"Tab"})," به عنوان گروه‌ها و پیوندها بروید. ",e.jsx(p,{children:"Escape"})," داخل ناوبریِ باز، آن را می‌بندد و فوکوس را به دکمهٔ ناوبری برمی‌گرداند."]})},"platform-admin-page-shell":{usage:"از این پوسته درون محتوای یک مسیر مدیریتی استفاده کنید. عنوان، توضیح و عملیات صفحه را کنار هم می‌چیند و جایگزین ناوبری اصلی برنامه نیست.",example:b(sa,na,ia,ca,da,pa),api:[{name:"title / description / showHeader",values:"string / string / boolean",description:"نام و توضیح صفحه را مشخص کنید و در صورت داشتن عنوان بیرونی، سربرگ داخلی را با showHeader حذف کنید."},{name:"actions / children",values:"ReactNode",description:"عملیات مربوط به همین صفحه و محتوای اصلی آن را وارد کنید."}],accessibility:e.jsxs(e.Fragment,{children:["پوسته فوکوس و میان‌بر اضافه نمی‌کند. با ",e.jsx(p,{children:"Tab"})," به عملیات سربرگ و سپس کنترل‌های محتوا بروید. عنوان، نام عملیات و ترتیب کنترل‌ها را متناسب با کار همان صفحه انتخاب کنید."]})}};function xa({id:t}){return e.jsx(pe,{guide:ma[t]})}export{xa as default};
