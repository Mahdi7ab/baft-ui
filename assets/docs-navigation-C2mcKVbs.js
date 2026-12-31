import{r as i,j as e,x as Y,B as x,a as _,S as X,t as J,v as g,a6 as k,q as Z,X as ee}from"./index-DVBAIjbM.js";import{p as de,c as pe,n as ue}from"./docs-schedule-command-BbO7LqAi.js";import{t as me}from"./docs-filter-tree-v5BR6tsQ.js";import{a as he}from"./docs-action-inline-Bvx_FOHX.js";import{e as fe}from"./docs-extra-oJwpi0eJ.js";import{r as ge}from"./index-wueXaWri.js";import{D as be}from"./docs-component-guide-CfLqguxu.js";import"./report-locales-CEI7TTaw.js";import{B as re}from"./tabs-DJGkKCeE.js";import"./toolbar-DfyMbQAm.js";import{C as te,Q as ae,N as se,G as ne,S as ie,W as oe,P as le}from"./platform-admin-page-shell-y06je44R.js";/* empty css                   */import"./split-pane-CODupUPo.js";import"./page-outline-CPPjDEIA.js";import"./control-locale-D8vC6jRV.js";import"./clipboard-BakZGZ_t.js";import"./tree-view-lApQNK_T.js";import"./tree-view-CgP7uUAO.js";import"./filter-builder-Cr6R_K1p.js";import"./filter-builder-BCUqAo1H.js";import"./action-menu-Bq7zLmsE.js";import"./action-menu-BMFR6-6Q.js";import"./anchored-panel-D2T039uY.js";import"./progress-ring-BG92tIvz.js";import"./progress-ring-Ba13ejUI.js";import"./tabs-DYBoRfFy.js";import"./position-Dol2gQaN.js";const ve=[{label:"خلاصه",content:"سفارش ۱۰۴۲ شامل ۳ بسته کاغذ است و آمادهٔ ارسال از انبار تهران است."},{label:"پرداخت",disabled:!0,content:"اطلاعات پرداخت در این نمونه در دسترس نیست."},{label:"ارسال",content:"پیک امروز بین ساعت ۱۴ تا ۱۶ سفارش را از انبار تحویل می‌گیرد."},{label:"یادداشت‌ها",content:"گیرنده درخواست کرده است پیک پیش از تحویل تماس بگیرد."}];function ye(){const r=i.useId(),[s,l]=i.useState(0);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"tabs",children:[e.jsx("p",{children:"جزئیات سفارش ۱۰۴۲ را در زبانه‌ها ببینید. زبانهٔ «پرداخت» در این نمونه در دسترس نیست."}),e.jsx(re,{idPrefix:r,label:"بخش‌های سفارش ۱۰۴۲",tabs:ve,selectedIndex:s,onSelectedIndexChange:l})]})}const xe=`import {useId, useState} from 'react';\r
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
`,ke=`import {Component, signal} from '@angular/core';\r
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
`,we=[{label:"Summary",content:"Order 1042 contains 3 packs of paper and is ready to ship from the Tehran warehouse."},{label:"Payment",disabled:!0,content:"Payment information is not available in this example."},{label:"Shipping",content:"The courier will pick up the order from the warehouse today between 14:00 and 16:00."},{label:"Notes",content:"The recipient asked the courier to call before delivery."}];function Se(){const r=i.useId(),[s,l]=i.useState(0);return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"tabs",children:[e.jsx("p",{children:"Use the tabs to see details for order 1042. The Payment tab is unavailable in this example."}),e.jsx(re,{idPrefix:r,label:"Sections for order 1042",tabs:we,selectedIndex:s,onSelectedIndexChange:l})]})}const Ce=`import {useId, useState} from 'react';\r
import {BaftTabs, type BaftTabItem} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/presentation.css';\r
\r
const tabs: readonly BaftTabItem[] = [\r
  {label: 'Summary', content: 'Order 1042 contains 3 packs of paper and is ready to ship from the Tehran warehouse.'},\r
  {label: 'Payment', disabled: true, content: 'Payment information is not available in this example.'},\r
  {label: 'Shipping', content: 'The courier will pick up the order from the warehouse today between 14:00 and 16:00.'},\r
  {label: 'Notes', content: 'The recipient asked the courier to call before delivery.'},\r
];\r
\r
export function TabsDemo() {\r
  const idPrefix = useId();\r
  const [selectedIndex, setSelectedIndex] = useState(0);\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="tabs">\r
      <p>Use the tabs to see details for order 1042. The Payment tab is unavailable in this example.</p>\r
      <BaftTabs idPrefix={idPrefix} label="Sections for order 1042" tabs={tabs}\r
        selectedIndex={selectedIndex} onSelectedIndexChange={setSelectedIndex} />\r
    </div>\r
  );\r
}\r
`,Me=`import {Component, signal} from '@angular/core';\r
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
    <div lang="en" dir="ltr" data-example="tabs">\r
      <p>Use the tabs to see details for order 1042. The Payment tab is unavailable in this example.</p>\r
      <baft-tabs [idPrefix]="idPrefix" label="Sections for order 1042" [tabs]="tabs"\r
        [(selectedIndex)]="selectedIndex" />\r
    </div>\r
  \`,\r
})\r
export class TabsDemoComponent {\r
  readonly idPrefix = \`docs-tabs-demo-\${++nextDemoId}\`;\r
  readonly selectedIndex = signal(0);\r
  readonly tabs: readonly BaftTabItem[] = [\r
    {label: 'Summary', content: 'Order 1042 contains 3 packs of paper and is ready to ship from the Tehran warehouse.'},\r
    {label: 'Payment', disabled: true, content: 'Payment information is not available in this example.'},\r
    {label: 'Shipping', content: 'The courier will pick up the order from the warehouse today between 14:00 and 16:00.'},\r
    {label: 'Notes', content: 'The recipient asked the courier to call before delivery.'},\r
  ];\r
}\r
`,N=[{label:"بسته‌بندی",description:"سه بسته کاغذ آماده است و برچسب سفارش ۱۰۴۲ روی هر بسته نصب شده است."},{label:"هماهنگی پیک",description:"پیک در بازهٔ ۱۴ تا ۱۶ برای دریافت بسته‌ها به انبار تهران می‌آید."},{label:"بازبینی",description:"بسته‌ها و زمان تحویل به پیک را بررسی کنید. تأیید در این نمونه، پیک رزرو نمی‌کند."}];function Te(){const[r,s]=i.useState(0),[l,a]=i.useState(0),c=N.map(({label:d},f)=>({label:d,completed:f<l})),n=N[r],t=r===c.length-1,o=l===c.length;function u(){if(o){s(0),a(0);return}a(d=>Math.max(d,r+1)),t||s(r+1)}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"stepbar",children:[e.jsx("p",{children:"برای هماهنگی ارسال سفارش ۱۰۴۲، هر مرحله را تأیید کنید تا مرحلهٔ بعد در دسترس باشد."}),e.jsx(Y,{label:"مراحل هماهنگی ارسال",steps:c,linear:!0,selectedIndex:r,onSelectedIndexChange:s}),e.jsxs("p",{role:"status",children:["مرحلهٔ جاری: ",n.label,o?"؛ هماهنگی ارسال در نمونه تکمیل شد.":"."]}),e.jsx("p",{children:n.description}),e.jsx(x,{type:"button",onClick:u,children:o?"شروع دوباره":t?"تأیید نهایی":"تأیید و ادامه"})]})}const Ie=`import {useState} from 'react';\r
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
`,je=`import {Component, computed, signal} from '@angular/core';\r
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
`,$=[{label:"Packing",description:"Three packs of paper are ready, each labeled for order 1042."},{label:"Arrange courier pickup",description:"The courier will pick up the packages at the Tehran warehouse between 14:00 and 16:00."},{label:"Review",description:"Check the packages and pickup time. Confirming in this example does not book a courier."}];function Re(){const[r,s]=i.useState(0),[l,a]=i.useState(0),c=$.map(({label:d},f)=>({label:d,completed:f<l})),n=$[r],t=r===c.length-1,o=l===c.length;function u(){if(o){s(0),a(0);return}a(d=>Math.max(d,r+1)),t||s(r+1)}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"stepbar",children:[e.jsx("p",{children:"Confirm each step to unlock the next one and plan dispatch for order 1042."}),e.jsx(Y,{label:"Dispatch planning steps",steps:c,linear:!0,selectedIndex:r,onSelectedIndexChange:s}),e.jsxs("p",{role:"status",children:["Current step: ",n.label,o?". Sample dispatch planning is complete.":"."]}),e.jsx("p",{children:n.description}),e.jsx(x,{type:"button",onClick:u,children:o?"Start over":t?"Final confirmation":"Confirm and continue"})]})}const Ae=`import {useState} from 'react';\r
import {BaftStepbar, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/presentation.css';\r
\r
const shipmentSteps = [\r
  {label: 'Packing', description: 'Three packs of paper are ready, each labeled for order 1042.'},\r
  {label: 'Arrange courier pickup', description: 'The courier will pick up the packages at the Tehran warehouse between 14:00 and 16:00.'},\r
  {label: 'Review', description: 'Check the packages and pickup time. Confirming in this example does not book a courier.'},\r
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
    <div lang="en" dir="ltr" data-example="stepbar">\r
      <p>Confirm each step to unlock the next one and plan dispatch for order 1042.</p>\r
      <BaftStepbar label="Dispatch planning steps" steps={steps} linear\r
        selectedIndex={selectedIndex} onSelectedIndexChange={setSelectedIndex} />\r
      <p role="status">\r
        Current step: {currentStep.label}{done ? '. Sample dispatch planning is complete.' : '.'}\r
      </p>\r
      <p>{currentStep.description}</p>\r
      <Button type="button" onClick={confirmStep}>\r
        {done ? 'Start over' : isLast ? 'Final confirmation' : 'Confirm and continue'}\r
      </Button>\r
    </div>\r
  );\r
}\r
`,Be=`import {Component, computed, signal} from '@angular/core';\r
import {BaftStepbarComponent, UiButtonComponent} from '../../angular';\r
\r
const shipmentSteps = [\r
  {label: 'Packing', description: 'Three packs of paper are ready, each labeled for order 1042.'},\r
  {label: 'Arrange courier pickup', description: 'The courier will pick up the packages at the Tehran warehouse between 14:00 and 16:00.'},\r
  {label: 'Review', description: 'Check the packages and pickup time. Confirming in this example does not book a courier.'},\r
];\r
\r
// Load styles/tokens.css and styles/presentation.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-stepbar-demo',\r
  standalone: true,\r
  imports: [BaftStepbarComponent, UiButtonComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="stepbar">\r
      <p>Confirm each step to unlock the next one and plan dispatch for order 1042.</p>\r
      <baft-stepbar label="Dispatch planning steps" [steps]="steps()" [linear]="true"\r
        [(selectedIndex)]="selectedIndex" />\r
      <p role="status">\r
        Current step: {{ currentStep().label }}{{ done() ? '. Sample dispatch planning is complete.' : '.' }}\r
      </p>\r
      <p>{{ currentStep().description }}</p>\r
      <button app-button type="button" (click)="confirmStep()">\r
        {{ done() ? 'Start over' : isLast() ? 'Final confirmation' : 'Confirm and continue' }}\r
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
`,C="#/docs/components/breadcrumb",Ee=[{label:"پنل فروش",link:C},{label:"سفارش‌ها",link:C},{label:"ارسال‌های تهران",link:C,disabled:!0},{label:"سفارش ۱۰۴۲",link:C}];function De(){const[r,s]=i.useState("");return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"breadcrumb",children:[e.jsx("p",{children:"پیوندهای مسیر فقط مقصد را در همین پیش‌نمایش نشان می‌دهند. بخش «ارسال‌های تهران» در دسترس نیست."}),e.jsx(_,{items:Ee,label:"مسیر سفارش ۱۰۴۲",onItemClick:(l,a)=>{a.preventDefault(),s(l.label)}}),e.jsx("p",{role:"status",children:r?`مقصد انتخاب‌شده: ${r}`:"هنوز پیوندی انتخاب نشده است."})]})}const ze=`import {useState} from 'react';\r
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
`,Le=`import {Component, signal} from '@angular/core';\r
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
`,M="#/docs/components/breadcrumb",Oe=[{label:"Sales dashboard",link:M},{label:"Orders",link:M},{label:"Tehran shipments",link:M,disabled:!0},{label:"Order 1042",link:M}];function Ne(){const[r,s]=i.useState("");return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"breadcrumb",children:[e.jsx("p",{children:"Breadcrumb links show the destination in this preview only. Tehran shipments is unavailable."}),e.jsx(_,{items:Oe,label:"Breadcrumb for order 1042",onItemClick:(l,a)=>{a.preventDefault(),s(l.label)}}),e.jsx("p",{role:"status",children:r?`Selected destination: ${r}`:"No link selected yet."})]})}const $e=`import {useState} from 'react';\r
import {BaftBreadcrumb, type BaftBreadcrumbItem} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/presentation.css';\r
\r
// Use the current guide as a safe href for link actions the preview does not handle.\r
const guideHref = '#/docs/components/breadcrumb';\r
const items: readonly BaftBreadcrumbItem[] = [\r
  {label: 'Sales dashboard', link: guideHref},\r
  {label: 'Orders', link: guideHref},\r
  {label: 'Tehran shipments', link: guideHref, disabled: true},\r
  {label: 'Order 1042', link: guideHref},\r
];\r
\r
export function BreadcrumbDemo() {\r
  const [destination, setDestination] = useState('');\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="breadcrumb">\r
      <p>Breadcrumb links show the destination in this preview only. Tehran shipments is unavailable.</p>\r
      <BaftBreadcrumb items={items} label="Breadcrumb for order 1042" onItemClick={(item, event) => {\r
        event.preventDefault();\r
        setDestination(item.label);\r
      }} />\r
      <p role="status">{destination ? \`Selected destination: \${destination}\` : 'No link selected yet.'}</p>\r
    </div>\r
  );\r
}\r
`,Pe=`import {Component, signal} from '@angular/core';\r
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
    <div lang="en" dir="ltr" data-example="breadcrumb">\r
      <p>Breadcrumb links show the destination in this preview only. Tehran shipments is unavailable.</p>\r
      <baft-breadcrumb [items]="items" label="Breadcrumb for order 1042" (itemClick)="showDestination($event)" />\r
      <p role="status">{{ destination() ? 'Selected destination: ' + destination() : 'No link selected yet.' }}</p>\r
    </div>\r
  \`,\r
})\r
export class BreadcrumbDemoComponent {\r
  readonly destination = signal('');\r
  readonly items: readonly BaftBreadcrumbItem[] = [\r
    {label: 'Sales dashboard', link: guideHref},\r
    {label: 'Orders', link: guideHref},\r
    {label: 'Tehran shipments', link: guideHref, disabled: true},\r
    {label: 'Order 1042', link: guideHref},\r
  ];\r
\r
  showDestination({item, event}: {item: BaftBreadcrumbItem; event: MouseEvent}) {\r
    event.preventDefault();\r
    this.destination.set(item.label);\r
  }\r
}\r
`,qe=[{label:"راهنماها",icon:g.book,links:[],groups:[{label:"ناوبری و پوسته",icon:g.panel,defaultOpen:!1,links:[{label:"منوی ناوبری",href:"#/docs/components/menu",icon:g.menu},{label:"پوستهٔ برنامه",href:"#/docs/components/app-shell",icon:g.panel}]}]},{label:"منابع",icon:g.folder,defaultOpen:!1,links:[{label:"آیکن‌ها",href:"#/docs/icons",icon:g.shapes},{label:"گالری",href:"#/gallery",icon:g.grid}]}];function Ge(){const r=i.useId(),[s,l]=i.useState("open");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("label",{htmlFor:r+"-mode",children:"نمایش منو"}),e.jsxs(X,{id:r+"-mode",style:{maxInlineSize:"20rem"},"aria-controls":r,value:s,onChange:a=>l(a.currentTarget.value),children:[e.jsx("option",{value:"open",children:"باز (آیکن و متن)"}),e.jsx("option",{value:"icons",children:"فقط آیکن"}),e.jsx("option",{value:"closed",children:"بسته"})]}),e.jsx(J,{id:r,label:"نمونهٔ ناوبری",currentHref:"#/docs/components/menu",mode:s,groups:qe,style:{maxInlineSize:s==="icons"?"var(--ui-control-touch)":"20rem",marginBlockStart:"var(--ui-space-3)"}})]})}const He=`import {useId, useState} from 'react';\r
import {BaftMenu, Select, baftMenuIcons as icons, type BaftMenuGroup, type BaftMenuMode} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/menu.css';\r
\r
const groups: readonly BaftMenuGroup[] = [\r
  {\r
    label: 'راهنماها', icon: icons.book, links: [],\r
    groups: [\r
      {label: 'ناوبری و پوسته', icon: icons.panel, defaultOpen: false, links: [\r
        {label: 'منوی ناوبری', href: '#/docs/components/menu', icon: icons.menu},\r
        {label: 'پوستهٔ برنامه', href: '#/docs/components/app-shell', icon: icons.panel},\r
      ]},\r
    ],\r
  },\r
  {label: 'منابع', icon: icons.folder, defaultOpen: false, links: [\r
    {label: 'آیکن‌ها', href: '#/docs/icons', icon: icons.shapes},\r
    {label: 'گالری', href: '#/gallery', icon: icons.grid},\r
  ]},\r
];\r
\r
export function MenuDemo() {\r
  const id = useId();\r
  const [mode, setMode] = useState<BaftMenuMode>('open');\r
  return <div lang="fa" dir="rtl">\r
    <label htmlFor={id + '-mode'}>نمایش منو</label>\r
    <Select id={id + '-mode'} style={{maxInlineSize: '20rem'}} aria-controls={id} value={mode}\r
      onChange={event => setMode(event.currentTarget.value as BaftMenuMode)}>\r
      <option value="open">باز (آیکن و متن)</option>\r
      <option value="icons">فقط آیکن</option>\r
      <option value="closed">بسته</option>\r
    </Select>\r
    <BaftMenu id={id} label="نمونهٔ ناوبری" currentHref="#/docs/components/menu" mode={mode} groups={groups}\r
      style={{maxInlineSize: mode === 'icons' ? 'var(--ui-control-touch)' : '20rem', marginBlockStart: 'var(--ui-space-3)'}} />\r
  </div>;\r
}\r
`,We=`import {Component, signal} from '@angular/core';\r
import {BaftMenuComponent, UiSelectDirective, baftMenuIcons as icons, type BaftMenuGroup, type BaftMenuMode} from '../../angular';\r
\r
import {injectBaftId} from '../../angular/utilities/id';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/menu.css globally.\r
@Component({\r
  selector: 'app-menu-demo',\r
  standalone: true,\r
  imports: [BaftMenuComponent, UiSelectDirective],\r
  host: {lang: 'fa', dir: 'rtl'},\r
  template: \`\r
    <label [for]="id + '-mode'">نمایش منو</label>\r
    <select #display app-select [id]="id + '-mode'" [attr.aria-controls]="id" [value]="mode()"\r
      style="max-inline-size:20rem" (change)="setMode(display.value)">\r
      <option value="open">باز (آیکن و متن)</option>\r
      <option value="icons">فقط آیکن</option>\r
      <option value="closed">بسته</option>\r
    </select>\r
    <nav baftMenu [id]="id" label="نمونهٔ ناوبری" currentHref="#/docs/components/menu" [mode]="mode()" [groups]="groups"\r
      style="margin-block-start:var(--ui-space-3)" [style.max-inline-size]="mode() === 'icons' ? 'var(--ui-control-touch)' : '20rem'"></nav>\r
  \`,\r
})\r
export class MenuDemoComponent {\r
  readonly id = injectBaftId('bf-menu-demo-');\r
  readonly mode = signal<BaftMenuMode>('open');\r
  readonly groups: readonly BaftMenuGroup[] = [\r
    {\r
      label: 'راهنماها', icon: icons.book, links: [],\r
      groups: [\r
        {label: 'ناوبری و پوسته', icon: icons.panel, defaultOpen: false, links: [\r
          {label: 'منوی ناوبری', href: '#/docs/components/menu', icon: icons.menu},\r
          {label: 'پوستهٔ برنامه', href: '#/docs/components/app-shell', icon: icons.panel},\r
        ]},\r
      ],\r
    },\r
    {label: 'منابع', icon: icons.folder, defaultOpen: false, links: [\r
      {label: 'آیکن‌ها', href: '#/docs/icons', icon: icons.shapes},\r
      {label: 'گالری', href: '#/gallery', icon: icons.grid},\r
    ]},\r
  ];\r
\r
  setMode(value: string) {\r
    if (value === 'open' || value === 'icons' || value === 'closed') this.mode.set(value);\r
  }\r
}\r
`,Fe=[{label:"Guides",icon:g.book,links:[],groups:[{label:"Navigation and shell",icon:g.panel,defaultOpen:!1,links:[{label:"Navigation menu",href:"#/docs/components/menu",icon:g.menu},{label:"App shell",href:"#/docs/components/app-shell",icon:g.panel}]}]},{label:"Resources",icon:g.folder,defaultOpen:!1,links:[{label:"Icons",href:"#/docs/icons",icon:g.shapes},{label:"Gallery",href:"#/gallery",icon:g.grid}]}];function Ve(){const r=i.useId(),[s,l]=i.useState("open");return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("label",{htmlFor:r+"-mode",children:"Menu display"}),e.jsxs(X,{id:r+"-mode",style:{maxInlineSize:"20rem"},"aria-controls":r,value:s,onChange:a=>l(a.currentTarget.value),children:[e.jsx("option",{value:"open",children:"Open (icons and labels)"}),e.jsx("option",{value:"icons",children:"Icons only"}),e.jsx("option",{value:"closed",children:"Closed"})]}),e.jsx(J,{id:r,label:"Sample navigation",currentHref:"#/docs/components/menu",mode:s,groups:Fe,style:{maxInlineSize:s==="icons"?"var(--ui-control-touch)":"20rem",marginBlockStart:"var(--ui-space-3)"}})]})}const Qe=`import {useId, useState} from 'react';\r
import {BaftMenu, Select, baftMenuIcons as icons, type BaftMenuGroup, type BaftMenuMode} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/menu.css';\r
\r
const groups: readonly BaftMenuGroup[] = [\r
  {\r
    label: 'Guides', icon: icons.book, links: [],\r
    groups: [\r
      {label: 'Navigation and shell', icon: icons.panel, defaultOpen: false, links: [\r
        {label: 'Navigation menu', href: '#/docs/components/menu', icon: icons.menu},\r
        {label: 'App shell', href: '#/docs/components/app-shell', icon: icons.panel},\r
      ]},\r
    ],\r
  },\r
  {label: 'Resources', icon: icons.folder, defaultOpen: false, links: [\r
    {label: 'Icons', href: '#/docs/icons', icon: icons.shapes},\r
    {label: 'Gallery', href: '#/gallery', icon: icons.grid},\r
  ]},\r
];\r
\r
export function MenuDemo() {\r
  const id = useId();\r
  const [mode, setMode] = useState<BaftMenuMode>('open');\r
  return <div lang="en" dir="ltr">\r
    <label htmlFor={id + '-mode'}>Menu display</label>\r
    <Select id={id + '-mode'} style={{maxInlineSize: '20rem'}} aria-controls={id} value={mode}\r
      onChange={event => setMode(event.currentTarget.value as BaftMenuMode)}>\r
      <option value="open">Open (icons and labels)</option>\r
      <option value="icons">Icons only</option>\r
      <option value="closed">Closed</option>\r
    </Select>\r
    <BaftMenu id={id} label="Sample navigation" currentHref="#/docs/components/menu" mode={mode} groups={groups}\r
      style={{maxInlineSize: mode === 'icons' ? 'var(--ui-control-touch)' : '20rem', marginBlockStart: 'var(--ui-space-3)'}} />\r
  </div>;\r
}\r
`,Ue=`import {Component, signal} from '@angular/core';\r
import {BaftMenuComponent, UiSelectDirective, baftMenuIcons as icons, type BaftMenuGroup, type BaftMenuMode} from '../../angular';\r
\r
import {injectBaftId} from '../../angular/utilities/id';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/menu.css globally.\r
@Component({\r
  selector: 'app-menu-demo',\r
  standalone: true,\r
  imports: [BaftMenuComponent, UiSelectDirective],\r
  host: {lang: 'en', dir: 'ltr'},\r
  template: \`\r
    <label [for]="id + '-mode'">Menu display</label>\r
    <select #display app-select [id]="id + '-mode'" [attr.aria-controls]="id" [value]="mode()"\r
      style="max-inline-size:20rem" (change)="setMode(display.value)">\r
      <option value="open">Open (icons and labels)</option>\r
      <option value="icons">Icons only</option>\r
      <option value="closed">Closed</option>\r
    </select>\r
    <nav baftMenu [id]="id" label="Sample navigation" currentHref="#/docs/components/menu" [mode]="mode()" [groups]="groups"\r
      style="margin-block-start:var(--ui-space-3)" [style.max-inline-size]="mode() === 'icons' ? 'var(--ui-control-touch)' : '20rem'"></nav>\r
  \`,\r
})\r
export class MenuDemoComponent {\r
  readonly id = injectBaftId('bf-menu-demo-');\r
  readonly mode = signal<BaftMenuMode>('open');\r
  readonly groups: readonly BaftMenuGroup[] = [\r
    {\r
      label: 'Guides', icon: icons.book, links: [],\r
      groups: [\r
        {label: 'Navigation and shell', icon: icons.panel, defaultOpen: false, links: [\r
          {label: 'Navigation menu', href: '#/docs/components/menu', icon: icons.menu},\r
          {label: 'App shell', href: '#/docs/components/app-shell', icon: icons.panel},\r
        ]},\r
      ],\r
    },\r
    {label: 'Resources', icon: icons.folder, defaultOpen: false, links: [\r
      {label: 'Icons', href: '#/docs/icons', icon: icons.shapes},\r
      {label: 'Gallery', href: '#/gallery', icon: icons.grid},\r
    ]},\r
  ];\r
\r
  setMode(value: string) {\r
    if (value === 'open' || value === 'icons' || value === 'closed') this.mode.set(value);\r
  }\r
}\r
`,P=[{id:"box",name:"جعبهٔ مقوایی متوسط",quantity:2,unitPrice:85e3},{id:"tape",name:"چسب بسته‌بندی",quantity:1,unitPrice:6e4}],Ke=new Intl.NumberFormat("fa-IR"),B=r=>`${Ke.format(r)} تومان`,Ye="برای دیدن اقلام سفارش آزمایشی، سبد خرید را باز کنید.";function _e(){const[r,s]=i.useState(P),[l,a]=i.useState(Ye),c=i.useRef(null),n=r.reduce((o,u)=>o+u.unitPrice*u.quantity,0);function t(o){const u=r.find(d=>d.id===o);u&&(c.current?.querySelector("summary")?.focus(),s(d=>d.filter(f=>f.id!==o)),a(`«${u.name}» از سبد حذف شد.`))}return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("div",{ref:c,children:e.jsx(te,{items:r.map(o=>({...o,price:B(o.unitPrice)})),total:`جمع سبد: ${B(n)}`,onRemove:t,onCheckout:()=>a(`جمع سبد آزمایشی ${B(n)} است؛ خریدی ثبت نشد.`)})}),e.jsx("p",{role:"status",children:l}),e.jsx(x,{variant:"secondary",onClick:()=>{s(P),a("اقلام اولیه به سبد آزمایشی برگشتند.")},children:"بازنشانی سبد"})]})}const Xe=`import {useRef, useState} from 'react';\r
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
`,Je=`import {Component, computed, signal, ViewEncapsulation} from '@angular/core';\r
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
`,q=[{id:"box",name:"Medium cardboard box",quantity:2,unitPrice:85e3},{id:"tape",name:"Packing tape",quantity:1,unitPrice:6e4}],Ze=new Intl.NumberFormat("en"),E=r=>`${Ze.format(r)} tomans`,er="Open the cart to see the sample order items.";function rr(){const[r,s]=i.useState(q),[l,a]=i.useState(er),c=i.useRef(null),n=r.reduce((o,u)=>o+u.unitPrice*u.quantity,0);function t(o){const u=r.find(d=>d.id===o);u&&(c.current?.querySelector("summary")?.focus(),s(d=>d.filter(f=>f.id!==o)),a(`${u.name} was removed from the cart.`))}return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("div",{ref:c,children:e.jsx(te,{title:"Cart",emptyLabel:"Your cart is empty",removeLabel:"Remove",checkoutLabel:"View cart",items:r.map(o=>({...o,price:E(o.unitPrice)})),total:`Cart total: ${E(n)}`,onRemove:t,onCheckout:()=>a(`The sample cart total is ${E(n)}. No purchase was made.`)})}),e.jsx("p",{role:"status",children:l}),e.jsx(x,{variant:"secondary",onClick:()=>{s(q),a("The original items are back in the sample cart.")},children:"Reset cart"})]})}const tr=`import {useRef, useState} from 'react';\r
import {Button, CartMenu} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/navigation.css';\r
\r
const products = [\r
  {id: 'box', name: 'Medium cardboard box', quantity: 2, unitPrice: 85_000},\r
  {id: 'tape', name: 'Packing tape', quantity: 1, unitPrice: 60_000},\r
];\r
const number = new Intl.NumberFormat('en');\r
const price = (value: number) => \`\${number.format(value)} tomans\`;\r
const initialStatus = 'Open the cart to see the sample order items.';\r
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
    setStatus(\`\${product.name} was removed from the cart.\`);\r
  }\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <div ref={menu}>\r
        <CartMenu title="Cart" emptyLabel="Your cart is empty" removeLabel="Remove" checkoutLabel="View cart"\r
          items={cart.map(product => ({...product, price: price(product.unitPrice)}))}\r
          total={\`Cart total: \${price(total)}\`}\r
          onRemove={remove}\r
          onCheckout={() => setStatus(\`The sample cart total is \${price(total)}. No purchase was made.\`)}\r
        />\r
      </div>\r
      <p role="status">{status}</p>\r
      <Button variant="secondary" onClick={() => {\r
        setCart(products);\r
        setStatus('The original items are back in the sample cart.');\r
      }}>Reset cart</Button>\r
    </div>\r
  );\r
}\r
`,ar=`import {Component, computed, signal, ViewEncapsulation} from '@angular/core';\r
import {UiButtonComponent, UiCartMenuComponent} from '../../angular';\r
\r
type Product = {id: string; name: string; quantity: number; unitPrice: number};\r
const products: readonly Product[] = [\r
  {id: 'box', name: 'Medium cardboard box', quantity: 2, unitPrice: 85_000},\r
  {id: 'tape', name: 'Packing tape', quantity: 1, unitPrice: 60_000},\r
];\r
const number = new Intl.NumberFormat('en');\r
const price = (value: number) => \`\${number.format(value)} tomans\`;\r
\r
// Load styles/tokens.css and styles/navigation.css globally.\r
@Component({\r
  selector: 'app-cart-menu-demo',\r
  standalone: true,\r
  imports: [UiButtonComponent, UiCartMenuComponent],\r
  host: {lang: 'en', dir: 'ltr'},\r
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
      <app-cart-menu title="Cart" emptyLabel="Your cart is empty" removeLabel="Remove" checkoutLabel="View cart" [items]="items()" [total]="totalLabel()"\r
        (remove)="remove($event, menu)" (checkout)="checkout()" />\r
    </div>\r
    <p role="status">{{ status() }}</p>\r
    <button app-button variant="secondary" (click)="reset()">Reset cart</button>\r
  \`,\r
})\r
export class CartMenuDemoComponent {\r
  private readonly cart = signal(products);\r
  private readonly total = computed(() => this.cart().reduce((sum, product) => sum + product.unitPrice * product.quantity, 0));\r
  readonly items = computed(() => this.cart().map(product => ({...product, price: price(product.unitPrice)})));\r
  readonly totalLabel = computed(() => \`Cart total: \${price(this.total())}\`);\r
  readonly status = signal('Open the cart to see the sample order items.');\r
\r
  remove(id: string, menu: HTMLElement) {\r
    const product = this.cart().find(item => item.id === id);\r
    if (!product) return;\r
    // Removing a row can remove the focused button; the disclosure remains available.\r
    menu.querySelector('summary')?.focus();\r
    this.cart.update(items => items.filter(item => item.id !== id));\r
    this.status.set(\`\${product.name} was removed from the cart.\`);\r
  }\r
\r
  checkout() {\r
    this.status.set(\`The sample cart total is \${price(this.total())}. No purchase was made.\`);\r
  }\r
\r
  reset() {\r
    this.cart.set(products);\r
    this.status.set('The original items are back in the sample cart.');\r
  }\r
}\r
`;function sr(){const r=`quick-access-order-${i.useId()}`,s=i.useRef(null),[l,a]=i.useState(!1),c=`#${r}`,n=[{id:"order",label:"خلاصهٔ سفارش",href:c},{id:"tracking",label:"نمایش کد رهگیری"},{id:"report",label:"گزارش مالی (در دسترس نیست)",disabled:!0}];function t(o){o.type==="auxclick"&&o.button!==1||!(o.target instanceof Element)||o.target.closest("a")?.getAttribute("href")!==c||(o.preventDefault(),o.type==="click"&&s.current?.focus())}return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("div",{onClick:t,onAuxClick:t,children:e.jsx(ae,{items:n,onAction:o=>{o.id==="tracking"&&a(!0)}})}),e.jsx("h3",{id:r,ref:s,tabIndex:-1,children:"خلاصهٔ سفارش آزمایشی"}),e.jsx("p",{children:"سفارش ۱۰۲۸ برای مریم کیانی؛ در مسیر تحویل به کرج."}),e.jsx("p",{role:"status",children:l?e.jsxs(e.Fragment,{children:["کد رهگیری آزمایشی: ",e.jsx("bdi",{dir:"ltr",children:"BFT-1028"})]}):"کد رهگیری را از منوی دسترسی سریع ببینید."})]})}const nr=`import {useId, useRef, useState, type MouseEvent} from 'react';\r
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
`,ir=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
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
`;function or(){const r=`quick-access-order-${i.useId()}`,s=i.useRef(null),[l,a]=i.useState(!1),c=`#${r}`,n=[{id:"order",label:"Order summary",href:c},{id:"tracking",label:"Show tracking code"},{id:"report",label:"Financial report (unavailable)",disabled:!0}];function t(o){o.type==="auxclick"&&o.button!==1||!(o.target instanceof Element)||o.target.closest("a")?.getAttribute("href")!==c||(o.preventDefault(),o.type==="click"&&s.current?.focus())}return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("div",{onClick:t,onAuxClick:t,children:e.jsx(ae,{title:"Quick access",emptyLabel:"No shortcuts",items:n,onAction:o=>{o.id==="tracking"&&a(!0)}})}),e.jsx("h3",{id:r,ref:s,tabIndex:-1,children:"Sample order summary"}),e.jsx("p",{children:"Order 1028 for Maryam Kiani is on its way to Karaj."}),e.jsx("p",{role:"status",children:l?e.jsxs(e.Fragment,{children:["Sample tracking code: ",e.jsx("bdi",{dir:"ltr",children:"BFT-1028"})]}):"Find the tracking code in Quick access."})]})}const lr=`import {useId, useRef, useState, type MouseEvent} from 'react';\r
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
    {id: 'order', label: 'Order summary', href},\r
    {id: 'tracking', label: 'Show tracking code'},\r
    {id: 'report', label: 'Financial report (unavailable)', disabled: true},\r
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
    <div lang="en" dir="ltr">\r
      <div onClick={followShortcut} onAuxClick={followShortcut}>\r
        <QuickAccessMenu title="Quick access" emptyLabel="No shortcuts" items={shortcuts} onAction={item => {\r
          if (item.id === 'tracking') setShowTracking(true);\r
        }} />\r
      </div>\r
      <h3 id={targetId} ref={heading} tabIndex={-1}>Sample order summary</h3>\r
      <p>Order 1028 for Maryam Kiani is on its way to Karaj.</p>\r
      <p role="status">\r
        {showTracking ? <>Sample tracking code: <bdi dir="ltr">BFT-1028</bdi></> : 'Find the tracking code in Quick access.'}\r
      </p>\r
    </div>\r
  );\r
}\r
`,cr=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
import {UiQuickAccessMenuComponent, type QuickAccessItem} from '../../angular';\r
\r
// Load styles/tokens.css and styles/navigation.css globally.\r
@Component({\r
  selector: 'app-quick-access-menu-demo',\r
  standalone: true,\r
  imports: [UiQuickAccessMenuComponent],\r
  host: {lang: 'en', dir: 'ltr'},\r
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
      <app-quick-access-menu title="Quick access" emptyLabel="No shortcuts" [items]="shortcuts" (action)="runShortcut($event)" />\r
    </div>\r
    <h3 #heading [id]="targetId" tabindex="-1">Sample order summary</h3>\r
    <p>Order 1028 for Maryam Kiani is on its way to Karaj.</p>\r
    <p role="status">\r
      @if (showTracking()) {\r
        Sample tracking code: <bdi dir="ltr">BFT-1028</bdi>\r
      } @else {\r
        Find the tracking code in Quick access.\r
      }\r
    </p>\r
  \`,\r
})\r
export class QuickAccessMenuDemoComponent {\r
  private static nextId = 0;\r
  readonly targetId = \`quick-access-order-\${QuickAccessMenuDemoComponent.nextId++}\`;\r
  private readonly href = \`#\${this.targetId}\`;\r
  readonly shortcuts: readonly QuickAccessItem[] = [\r
    {id: 'order', label: 'Order summary', href: this.href},\r
    {id: 'tracking', label: 'Show tracking code'},\r
    {id: 'report', label: 'Financial report (unavailable)', disabled: true},\r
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
`,G=[{id:"shipment",title:"آمادهٔ تحویل به پیک",message:"سفارش ۱۰۲۸ تا ساعت ۱۴ در انبار کرج آمادهٔ تحویل است.",workspaceName:"ارسال",time:"۱۰:۳۰",isRead:!1},{id:"inventory",title:"موجودی چسب بسته‌بندی کم است",message:"تنها ۸ حلقه در انبار مرکزی باقی مانده است.",workspaceName:"انبار",time:"۰۹:۱۵",isRead:!1},{id:"payment",title:"پرداخت سفارش تأیید شد",message:"پرداخت سفارش ۱۰۳۴ ثبت شد و سفارش به صف بسته‌بندی رفت.",workspaceName:"فروش",time:"دیروز",isRead:!0}],dr="انتخاب هر اعلان، همان اعلان را در این نمونه خوانده‌شده می‌کند.";function pr(){const[r,s]=i.useState(G),[l,a]=i.useState(dr),c=i.useRef(null);function n(o){s(u=>u.map(d=>d.id===o.id?{...d,isRead:!0}:d)),a(`اعلان «${o.title}» خوانده شد.`)}function t(){c.current?.querySelector("summary")?.focus(),s(o=>o.map(u=>({...u,isRead:!0}))),a("همهٔ اعلان‌های نمونه خوانده شدند.")}return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("div",{ref:c,children:e.jsx(se,{items:r,onSelectItem:n,onMarkAllRead:t})}),e.jsx("p",{role:"status",children:l}),e.jsx(x,{variant:"secondary",onClick:()=>{s(G),a("وضعیت اولیهٔ اعلان‌های نمونه برگشت.")},children:"بازنشانی اعلان‌ها"})]})}const ur=`import {useRef, useState} from 'react';\r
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
`,mr=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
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
`,H=[{id:"shipment",title:"Ready for courier pickup",message:"Order 1028 is ready for pickup at the Karaj warehouse until 14:00.",workspaceName:"Shipping",time:"10:30",isRead:!1},{id:"inventory",title:"Packing tape is running low",message:"Only 8 rolls remain in the central warehouse.",workspaceName:"Warehouse",time:"09:15",isRead:!1},{id:"payment",title:"Order payment confirmed",message:"Payment for order 1034 was recorded and the order moved to the packing queue.",workspaceName:"Sales",time:"Yesterday",isRead:!0}],hr="Select a notification to mark it as read in this example.";function fr(){const[r,s]=i.useState(H),[l,a]=i.useState(hr),c=i.useRef(null);function n(o){s(u=>u.map(d=>d.id===o.id?{...d,isRead:!0}:d)),a(`Marked as read: ${o.title}.`)}function t(){c.current?.querySelector("summary")?.focus(),s(o=>o.map(u=>({...u,isRead:!0}))),a("All sample notifications are marked as read.")}return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("div",{ref:c,children:e.jsx(se,{title:"Notifications",markAllLabel:"Mark all as read",unreadLabel:"Unread",emptyLabel:"No notifications",loadingLabel:"Loading…",items:r,onSelectItem:n,onMarkAllRead:t})}),e.jsx("p",{role:"status",children:l}),e.jsx(x,{variant:"secondary",onClick:()=>{s(H),a("Sample notifications were reset.")},children:"Reset notifications"})]})}const gr=`import {useRef, useState} from 'react';\r
import {Button, NotificationMenu, type NotificationItem} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/navigation.css';\r
\r
const notifications: readonly NotificationItem[] = [\r
  {id: 'shipment', title: 'Ready for courier pickup', message: 'Order 1028 is ready for pickup at the Karaj warehouse until 14:00.', workspaceName: 'Shipping', time: '10:30', isRead: false},\r
  {id: 'inventory', title: 'Packing tape is running low', message: 'Only 8 rolls remain in the central warehouse.', workspaceName: 'Warehouse', time: '09:15', isRead: false},\r
  {id: 'payment', title: 'Order payment confirmed', message: 'Payment for order 1034 was recorded and the order moved to the packing queue.', workspaceName: 'Sales', time: 'Yesterday', isRead: true},\r
];\r
const initialStatus = 'Select a notification to mark it as read in this example.';\r
\r
export function NotificationMenuDemo() {\r
  const [items, setItems] = useState(notifications);\r
  const [status, setStatus] = useState(initialStatus);\r
  const menu = useRef<HTMLDivElement>(null);\r
\r
  function select(item: NotificationItem) {\r
    setItems(current => current.map(notice => notice.id === item.id ? {...notice, isRead: true} : notice));\r
    setStatus(\`Marked as read: \${item.title}.\`);\r
  }\r
\r
  function markAllRead() {\r
    // The mark-all button disappears when the unread count reaches zero.\r
    menu.current?.querySelector('summary')?.focus();\r
    setItems(current => current.map(item => ({...item, isRead: true})));\r
    setStatus('All sample notifications are marked as read.');\r
  }\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <div ref={menu}>\r
        <NotificationMenu title="Notifications" markAllLabel="Mark all as read" unreadLabel="Unread"\r
          emptyLabel="No notifications" loadingLabel="Loading…" items={items} onSelectItem={select} onMarkAllRead={markAllRead} />\r
      </div>\r
      <p role="status">{status}</p>\r
      <Button variant="secondary" onClick={() => {\r
        setItems(notifications);\r
        setStatus('Sample notifications were reset.');\r
      }}>Reset notifications</Button>\r
    </div>\r
  );\r
}\r
`,br=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
import {UiButtonComponent, UiNotificationMenuComponent, type NotificationItem} from '../../angular';\r
\r
const notifications: readonly NotificationItem[] = [\r
  {id: 'shipment', title: 'Ready for courier pickup', message: 'Order 1028 is ready for pickup at the Karaj warehouse until 14:00.', workspaceName: 'Shipping', time: '10:30', isRead: false},\r
  {id: 'inventory', title: 'Packing tape is running low', message: 'Only 8 rolls remain in the central warehouse.', workspaceName: 'Warehouse', time: '09:15', isRead: false},\r
  {id: 'payment', title: 'Order payment confirmed', message: 'Payment for order 1034 was recorded and the order moved to the packing queue.', workspaceName: 'Sales', time: 'Yesterday', isRead: true},\r
];\r
\r
// Load styles/tokens.css and styles/navigation.css globally.\r
@Component({\r
  selector: 'app-notification-menu-demo',\r
  standalone: true,\r
  imports: [UiButtonComponent, UiNotificationMenuComponent],\r
  host: {lang: 'en', dir: 'ltr'},\r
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
      <app-notification-menu title="Notifications" markAllLabel="Mark all as read" unreadLabel="Unread"\r
        emptyLabel="No notifications" loadingLabel="Loading…" [items]="items()" (selectItem)="select($event)" (markAllRead)="markAllRead(menu)" />\r
    </div>\r
    <p role="status">{{ status() }}</p>\r
    <button app-button variant="secondary" (click)="reset()">Reset notifications</button>\r
  \`,\r
})\r
export class NotificationMenuDemoComponent {\r
  readonly items = signal(notifications);\r
  readonly status = signal('Select a notification to mark it as read in this example.');\r
\r
  select(item: NotificationItem) {\r
    this.items.update(current => current.map(notice => notice.id === item.id ? {...notice, isRead: true} : notice));\r
    this.status.set(\`Marked as read: \${item.title}.\`);\r
  }\r
\r
  markAllRead(menu: HTMLElement) {\r
    // The mark-all button disappears when the unread count reaches zero.\r
    menu.querySelector('summary')?.focus();\r
    this.items.update(current => current.map(item => ({...item, isRead: true})));\r
    this.status.set('All sample notifications are marked as read.');\r
  }\r
\r
  reset() {\r
    this.items.set(notifications);\r
    this.status.set('Sample notifications were reset.');\r
  }\r
}\r
`,vr=[{id:"orders",label:"سفارش‌ها",results:[{id:"1024",label:"سفارش ۱۰۲۴؛ فروشگاه آبان",detail:"در انتظار هماهنگی ارسال"},{id:"1026",label:"سفارش ۱۰۲۶؛ کتاب‌فروشی باران",detail:"آمادهٔ ارسال به انبار غرب"}]},{id:"warehouses",label:"انبارها",results:[{id:"west",label:"انبار غرب",detail:"پذیرش بار در شیفت صبح"},{id:"central",label:"انبار مرکزی",detail:"پذیرش بار در دو شیفت"}]}],yr=`
  [data-example="global-search"] .ui-nav { max-inline-size: 26rem; }
  [data-example="global-search"] .ui-nav > .ui-nav-panel {
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;
    margin-block-start: var(--ui-space-2); box-shadow: none;
  }
  [data-example="global-search"] .ui-nav :is(input, button) { min-block-size: var(--ui-control-touch); }
  [data-example="global-search"] .ui-nav input { flex: 1 1 12rem; }
  [data-example="global-search"] .ui-nav-stack button { text-align: start; }
`;function xr(){const r=i.useRef(null),[s,l]=i.useState(""),[a,c]=i.useState(!0),[n,t]=i.useState(null),o=k(s.trim()),u=vr.map(m=>({...m,results:m.results.filter(y=>k(`${y.label} ${y.detail}`).includes(o))}));function d(){r.current?.querySelector('input[type="search"]')?.focus()}function f(m){l(m),m||d()}function v(m){t(m),d(),c(!1)}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"global-search",children:[e.jsx("style",{children:yr}),e.jsx("p",{children:"در داده‌های نمونه، «انبار» یا «۱۰۲۴» را جست‌وجو کنید. انتخاب نتیجه مسیر صفحه را تغییر نمی‌دهد."}),e.jsx("div",{ref:r,onKeyDown:m=>{m.key==="Escape"&&(m.preventDefault(),d(),c(!1))},children:e.jsx(ne,{label:"جست‌وجوی سفارش و انبار",query:s,groups:u,open:a,prompt:"نام گیرنده، نام انبار یا شمارهٔ سفارش را وارد کنید.",emptyLabel:"نتیجه‌ای یافت نشد. نام یا شمارهٔ دیگری را امتحان کنید.",onQueryChange:f,onOpenChange:c,onSelectResult:v})}),e.jsx("p",{role:"status","data-example-status":"search-selection",children:n&&`نتیجهٔ انتخاب‌شده: ${n.result.label} — ${n.result.detail}`})]})}const kr=`import {useRef, useState} from 'react';\r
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
`,wr=`import {ChangeDetectionStrategy, Component, computed, ElementRef, signal, viewChild, ViewEncapsulation} from '@angular/core';\r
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
`,Sr=[{id:"orders",label:"Orders",results:[{id:"1024",label:"Order 1024: Aban Store",detail:"Awaiting dispatch planning"},{id:"1026",label:"Order 1026: Baran Bookshop",detail:"Ready to ship to the West warehouse"}]},{id:"warehouses",label:"Warehouses",results:[{id:"west",label:"West warehouse",detail:"Accepts deliveries during the morning shift"},{id:"central",label:"Central warehouse",detail:"Accepts deliveries during both shifts"}]}],Cr=`
  [data-example="global-search"] .ui-nav { max-inline-size: 26rem; }
  [data-example="global-search"] .ui-nav > .ui-nav-panel {
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;
    margin-block-start: var(--ui-space-2); box-shadow: none;
  }
  [data-example="global-search"] .ui-nav :is(input, button) { min-block-size: var(--ui-control-touch); }
  [data-example="global-search"] .ui-nav input { flex: 1 1 12rem; }
  [data-example="global-search"] .ui-nav-stack button { text-align: start; }
`;function Mr(){const r=i.useRef(null),[s,l]=i.useState(""),[a,c]=i.useState(!0),[n,t]=i.useState(null),o=k(s.trim()),u=Sr.map(m=>({...m,results:m.results.filter(y=>k(`${y.label} ${y.detail}`).includes(o))}));function d(){r.current?.querySelector('input[type="search"]')?.focus()}function f(m){l(m),m||d()}function v(m){t(m),d(),c(!1)}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"global-search",children:[e.jsx("style",{children:Cr}),e.jsx("p",{children:"Search the sample data for “warehouse” or “1024”. Selecting a result does not change the page route."}),e.jsx("div",{ref:r,onKeyDown:m=>{m.key==="Escape"&&(m.preventDefault(),d(),c(!1))},children:e.jsx(ne,{clearLabel:"Clear",loadingLabel:"Searching…",label:"Search orders and warehouses",query:s,groups:u,open:a,prompt:"Enter a recipient, warehouse, or order number.",emptyLabel:"No results found. Try another name or number.",onQueryChange:f,onOpenChange:c,onSelectResult:v})}),e.jsx("p",{role:"status","data-example-status":"search-selection",children:n&&`Selected result: ${n.result.label} — ${n.result.detail}`})]})}const Tr=`import {useRef, useState} from 'react';\r
import {GlobalSearch, type SearchGroup, type SearchSelection} from '../../react';\r
import {normalizeText} from '../../grid/core';\r
import '../../styles/tokens.css';\r
import '../../styles/navigation.css';\r
\r
const catalog: readonly SearchGroup[] = [\r
  {id: 'orders', label: 'Orders', results: [\r
    {id: '1024', label: 'Order 1024: Aban Store', detail: 'Awaiting dispatch planning'},\r
    {id: '1026', label: 'Order 1026: Baran Bookshop', detail: 'Ready to ship to the West warehouse'},\r
  ]},\r
  {id: 'warehouses', label: 'Warehouses', results: [\r
    {id: 'west', label: 'West warehouse', detail: 'Accepts deliveries during the morning shift'},\r
    {id: 'central', label: 'Central warehouse', detail: 'Accepts deliveries during both shifts'},\r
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
    <div lang="en" dir="ltr" data-example="global-search">\r
      <style>{exampleStyles}</style>\r
      <p>Search the sample data for “warehouse” or “1024”. Selecting a result does not change the page route.</p>\r
      <div ref={search} onKeyDown={event => {\r
        if (event.key !== 'Escape') return;\r
        event.preventDefault();\r
        focusField();\r
        setOpen(false);\r
      }}>\r
        <GlobalSearch clearLabel="Clear" loadingLabel="Searching…" label="Search orders and warehouses" query={query} groups={groups} open={open}\r
          prompt="Enter a recipient, warehouse, or order number."\r
          emptyLabel="No results found. Try another name or number."\r
          onQueryChange={updateQuery} onOpenChange={setOpen} onSelectResult={selectResult} />\r
      </div>\r
      <p role="status" data-example-status="search-selection">{selection &&\r
        \`Selected result: \${selection.result.label} — \${selection.result.detail}\`}</p>\r
    </div>\r
  );\r
}\r
`,Ir=`import {ChangeDetectionStrategy, Component, computed, ElementRef, signal, viewChild, ViewEncapsulation} from '@angular/core';\r
import {UiGlobalSearchComponent, type SearchGroup, type SearchSelection} from '../../angular';\r
import {normalizeText} from '../../grid/core';\r
\r
const catalog: readonly SearchGroup[] = [\r
  {id: 'orders', label: 'Orders', results: [\r
    {id: '1024', label: 'Order 1024: Aban Store', detail: 'Awaiting dispatch planning'},\r
    {id: '1026', label: 'Order 1026: Baran Bookshop', detail: 'Ready to ship to the West warehouse'},\r
  ]},\r
  {id: 'warehouses', label: 'Warehouses', results: [\r
    {id: 'west', label: 'West warehouse', detail: 'Accepts deliveries during the morning shift'},\r
    {id: 'central', label: 'Central warehouse', detail: 'Accepts deliveries during both shifts'},\r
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
    <div lang="en" dir="ltr" data-example="global-search">\r
      <p>Search the sample data for “warehouse” or “1024”. Selecting a result does not change the page route.</p>\r
      <div #search (keydown.escape)="closeWithEscape($event)">\r
        <app-global-search clearLabel="Clear" loadingLabel="Searching…" label="Search orders and warehouses" [query]="query()" [groups]="groups()" [open]="open()"\r
          prompt="Enter a recipient, warehouse, or order number."\r
          emptyLabel="No results found. Try another name or number."\r
          (queryChange)="updateQuery($event)" (openChange)="open.set($event)" (selectResult)="selectResult($event)" />\r
      </div>\r
      <p role="status" data-example-status="search-selection">@if (selection(); as selected) {\r
        Selected result: {{ selected.result.label }} — {{ selected.result.detail }}\r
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
`,jr=[{id:"delivery-tour",label:"راهنمای هماهنگی ارسال",description:"مرور سه مرحلهٔ ثبت زمان تحویل"},{id:"track-order",label:"پیگیری سفارش ۱۰۲۶",description:"نمایش آخرین وضعیت ثبت‌شده"}],w=[{position:1,total:3,title:"سفارش را پیدا کنید",description:"در فهرست سفارش‌ها، شمارهٔ ۱۰۲۴ را جست‌وجو کنید و سفارش فروشگاه آبان را باز کنید."},{position:2,total:3,title:"مقصد و زمان تحویل را تعیین کنید",description:"انبار غرب را به‌عنوان مقصد انتخاب کنید و بازهٔ تحویل را با مسئول انبار هماهنگ کنید."},{position:3,total:3,title:"برنامهٔ ارسال را بازبینی کنید",description:"پیش از ثبت، مقصد و بازهٔ تحویل را بررسی کنید. پس از ثبت، سفارش در فهرست آمادهٔ ارسال دیده می‌شود."}],W="سفارش ۱۰۲۶ آمادهٔ ارسال به انبار غرب است.",Rr=`
  [data-example="smart-guide-assistant"] .ui-nav { max-inline-size: 26rem; }
  [data-example="smart-guide-assistant"] .ui-nav > .ui-nav-panel {
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;
    margin-block-start: var(--ui-space-2); box-shadow: none;
  }
  [data-example="smart-guide-assistant"] .ui-nav :is(button, input) { min-block-size: var(--ui-control-touch); }
  [data-example="smart-guide-assistant"] .ui-nav input { flex: 1 1 12rem; }
  [data-example="smart-guide-assistant"] .ui-nav-panel > button { text-align: start; }
`;function Ar(){const r=i.useRef(null),s=i.useRef(!1),[l,a]=i.useState(!1),[c,n]=i.useState(!0),[t,o]=i.useState(null),[u,d]=i.useState(""),[f,v]=i.useState("");i.useEffect(()=>{if(!s.current)return;s.current=!1;const h=t===null?".ui-nav-panel > button":'[aria-live="polite"] button';r.current?.querySelector(h)?.focus()},[t]);function m(){r.current?.querySelector("button[aria-expanded]")?.focus()}function y(h){h?n(!1):m(),a(h)}function I(h){h.id==="delivery-tour"?(d(""),s.current=!0,o(0)):d(W)}function j(){t===null||t>=w.length-1||(s.current=t===w.length-2,o(t+1))}function R(){d(t===w.length-1?"مرور مراحل هماهنگی ارسال کامل شد.":"مرور مراحل متوقف شد."),s.current=!0,o(null)}function A(h){d(["1026","وضعیت 1026"].includes(k(h))?W:"این فرمان در نمونه پشتیبانی نمی‌شود. برای پیگیری، «وضعیت ۱۰۲۶» را وارد کنید."),v(""),r.current?.querySelector("form input")?.focus()}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"smart-guide-assistant",children:[e.jsx("style",{children:Rr}),e.jsx("p",{children:"مراحل هماهنگی ارسال یا وضعیت سفارش را مرور کنید. فرمان «وضعیت ۱۰۲۶» را روی داده‌های نمونه امتحان کنید؛ چیزی به سرور فرستاده نمی‌شود."}),e.jsx("div",{ref:r,children:e.jsx(ie,{title:"راهنمای ارسال",open:l,message:u,actions:jr,welcome:c?"برای هماهنگی ارسال یا پیگیری سفارش ۱۰۲۶، راهنمای ارسال را باز کنید.":"",step:t===null?void 0:w[t],command:f,commandLabel:"فرمان دستیار",closeLabel:"بستن",nextLabel:"مرحلهٔ بعد",finishLabel:t===w.length-1?"پایان راهنما":"خروج از راهنما",onOpenChange:y,onDismissWelcome:()=>{m(),n(!1)},onAction:I,onNextStep:j,onEndTour:R,onCommandChange:v,onSendCommand:A})})]})}const Br=`import {useEffect, useRef, useState} from 'react';\r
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
`,Er=`import {afterNextRender, ChangeDetectionStrategy, Component, ElementRef, inject, Injector, signal, viewChild, ViewEncapsulation} from '@angular/core';\r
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
`,Dr=[{id:"delivery-tour",label:"Dispatch planning guide",description:"Review the three steps for scheduling delivery"},{id:"track-order",label:"Track order 1026",description:"Show the latest recorded status"}],S=[{position:1,total:3,title:"Find the order",description:"In the order list, search for 1024 and open the order for Aban Store."},{position:2,total:3,title:"Set the destination and delivery window",description:"Select the West warehouse as the destination and coordinate a delivery window with the warehouse manager."},{position:3,total:3,title:"Review the dispatch plan",description:"Check the destination and delivery window before saving. Once saved, the order appears in the ready-to-ship list."}],F="Order 1026 is ready to ship to the West warehouse.",zr=`
  [data-example="smart-guide-assistant"] .ui-nav { max-inline-size: 26rem; }
  [data-example="smart-guide-assistant"] .ui-nav > .ui-nav-panel {
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;
    margin-block-start: var(--ui-space-2); box-shadow: none;
  }
  [data-example="smart-guide-assistant"] .ui-nav :is(button, input) { min-block-size: var(--ui-control-touch); }
  [data-example="smart-guide-assistant"] .ui-nav input { flex: 1 1 12rem; }
  [data-example="smart-guide-assistant"] .ui-nav-panel > button { text-align: start; }
`;function Lr(){const r=i.useRef(null),s=i.useRef(!1),[l,a]=i.useState(!1),[c,n]=i.useState(!0),[t,o]=i.useState(null),[u,d]=i.useState(""),[f,v]=i.useState("");i.useEffect(()=>{if(!s.current)return;s.current=!1;const h=t===null?".ui-nav-panel > button":'[aria-live="polite"] button';r.current?.querySelector(h)?.focus()},[t]);function m(){r.current?.querySelector("button[aria-expanded]")?.focus()}function y(h){h?n(!1):m(),a(h)}function I(h){h.id==="delivery-tour"?(d(""),s.current=!0,o(0)):d(F)}function j(){t===null||t>=S.length-1||(s.current=t===S.length-2,o(t+1))}function R(){d(t===S.length-1?"Dispatch planning tour completed.":"Tour stopped."),s.current=!0,o(null)}function A(h){d(["1026","status 1026"].includes(k(h))?F:"This example does not support that command. Enter “status 1026” to track the order."),v(""),r.current?.querySelector("form input")?.focus()}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"smart-guide-assistant",children:[e.jsx("style",{children:zr}),e.jsx("p",{children:"Review the dispatch steps or check an order’s status. Try “status 1026” with the sample data. Nothing is sent to a server."}),e.jsx("div",{ref:r,children:e.jsx(ie,{sendLabel:"Send",voiceLabel:"Voice command",title:"Shipping guide",open:l,message:u,actions:Dr,welcome:c?"Open the shipping guide to plan dispatch or track order 1026.":"",step:t===null?void 0:S[t],command:f,commandLabel:"Assistant command",closeLabel:"Close",nextLabel:"Next step",finishLabel:t===S.length-1?"Finish tour":"Exit tour",onOpenChange:y,onDismissWelcome:()=>{m(),n(!1)},onAction:I,onNextStep:j,onEndTour:R,onCommandChange:v,onSendCommand:A})})]})}const Or=`import {useEffect, useRef, useState} from 'react';\r
import {SmartGuideAssistant, type GuideAction, type GuideStep} from '../../react';\r
import {normalizeText} from '../../grid/core';\r
import '../../styles/tokens.css';\r
import '../../styles/navigation.css';\r
\r
const actions: readonly GuideAction[] = [\r
  {id: 'delivery-tour', label: 'Dispatch planning guide', description: 'Review the three steps for scheduling delivery'},\r
  {id: 'track-order', label: 'Track order 1026', description: 'Show the latest recorded status'},\r
];\r
\r
const steps: readonly GuideStep[] = [\r
  {position: 1, total: 3, title: 'Find the order', description: 'In the order list, search for 1024 and open the order for Aban Store.'},\r
  {position: 2, total: 3, title: 'Set the destination and delivery window', description: 'Select the West warehouse as the destination and coordinate a delivery window with the warehouse manager.'},\r
  {position: 3, total: 3, title: 'Review the dispatch plan', description: 'Check the destination and delivery window before saving. Once saved, the order appears in the ready-to-ship list.'},\r
];\r
\r
const trackingMessage = 'Order 1026 is ready to ship to the West warehouse.';\r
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
    setMessage(stepIndex === steps.length - 1 ? 'Dispatch planning tour completed.' : 'Tour stopped.');\r
    moveTourFocus.current = true;\r
    setStepIndex(null);\r
  }\r
\r
  function sendCommand(value: string) {\r
    setMessage(['1026', 'status 1026'].includes(normalizeText(value)) ? trackingMessage :\r
      'This example does not support that command. Enter “status 1026” to track the order.');\r
    setCommand('');\r
    // Submitting with the button disables it when the field clears.\r
    guide.current?.querySelector<HTMLInputElement>('form input')?.focus();\r
  }\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="smart-guide-assistant">\r
      <style>{exampleStyles}</style>\r
      <p>Review the dispatch steps or check an order’s status. Try “status 1026” with the sample data. Nothing is sent to a server.</p>\r
      <div ref={guide}>\r
        <SmartGuideAssistant sendLabel="Send" voiceLabel="Voice command" title="Shipping guide" open={open} message={message} actions={actions}\r
          welcome={showWelcome ? 'Open the shipping guide to plan dispatch or track order 1026.' : ''}\r
          step={stepIndex === null ? undefined : steps[stepIndex]} command={command} commandLabel="Assistant command"\r
          closeLabel="Close" nextLabel="Next step" finishLabel={stepIndex === steps.length - 1 ? 'Finish tour' : 'Exit tour'}\r
          onOpenChange={setGuideOpen} onDismissWelcome={() => { focusTrigger(); setShowWelcome(false); }}\r
          onAction={handleAction} onNextStep={nextStep} onEndTour={endTour}\r
          onCommandChange={setCommand} onSendCommand={sendCommand} />\r
      </div>\r
    </div>\r
  );\r
}\r
`,Nr=`import {afterNextRender, ChangeDetectionStrategy, Component, ElementRef, inject, Injector, signal, viewChild, ViewEncapsulation} from '@angular/core';\r
import {UiSmartGuideAssistantComponent, type GuideAction, type GuideStep} from '../../angular';\r
import {normalizeText} from '../../grid/core';\r
\r
const actions: readonly GuideAction[] = [\r
  {id: 'delivery-tour', label: 'Dispatch planning guide', description: 'Review the three steps for scheduling delivery'},\r
  {id: 'track-order', label: 'Track order 1026', description: 'Show the latest recorded status'},\r
];\r
\r
const steps: readonly GuideStep[] = [\r
  {position: 1, total: 3, title: 'Find the order', description: 'In the order list, search for 1024 and open the order for Aban Store.'},\r
  {position: 2, total: 3, title: 'Set the destination and delivery window', description: 'Select the West warehouse as the destination and coordinate a delivery window with the warehouse manager.'},\r
  {position: 3, total: 3, title: 'Review the dispatch plan', description: 'Check the destination and delivery window before saving. Once saved, the order appears in the ready-to-ship list.'},\r
];\r
\r
const trackingMessage = 'Order 1026 is ready to ship to the West warehouse.';\r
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
    <div lang="en" dir="ltr" data-example="smart-guide-assistant">\r
      <p>Review the dispatch steps or check an order’s status. Try “status 1026” with the sample data. Nothing is sent to a server.</p>\r
      <div #guide>\r
        <app-smart-guide-assistant sendLabel="Send" voiceLabel="Voice command" title="Shipping guide" [open]="open()" [message]="message()" [actions]="actions"\r
          [welcome]="showWelcome() ? 'Open the shipping guide to plan dispatch or track order 1026.' : ''"\r
          [step]="steps[stepIndex() ?? -1]" [command]="command()" commandLabel="Assistant command"\r
          closeLabel="Close" nextLabel="Next step" [finishLabel]="stepIndex() === steps.length - 1 ? 'Finish tour' : 'Exit tour'"\r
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
    this.message.set(this.stepIndex() === steps.length - 1 ? 'Dispatch planning tour completed.' : 'Tour stopped.');\r
    this.stepIndex.set(null);\r
    this.focusAfterRender('.ui-nav-panel > button');\r
  }\r
\r
  sendCommand(value: string) {\r
    this.message.set(['1026', 'status 1026'].includes(normalizeText(value)) ? trackingMessage :\r
      'This example does not support that command. Enter “status 1026” to track the order.');\r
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
`,D={orders:{label:"سفارش‌ها",summary:"سفارش‌های منتظر هماهنگی ارسال را مرور کنید."},shipments:{label:"برنامهٔ ارسال",summary:"بازه‌های تحویل ثبت‌شده برای انبارها را مرور کنید."},access:{label:"مدیریت دسترسی‌ها",summary:"این نمای نمونه فقط برای نقش مدیر فضای کاری نمایش داده می‌شود."}},$r=`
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
`;function Pr(){const[r,s]=i.useState(!1),[l,a]=i.useState("orders");function c(t){s(t),!t&&l==="access"&&a("orders")}function n(t){return e.jsx("button",{type:"button","aria-current":l===t?"true":void 0,"data-workspace-view":t,onClick:()=>a(t),children:D[t].label})}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"workspace-menu",children:[e.jsx("style",{children:$r}),e.jsx("p",{children:"در فضای کاری «عملیات ارسال»، نقش مدیر فقط در همین نمونه تغییر می‌کند. این نمایش جایگزین کنترل دسترسی نیست."}),e.jsxs("div",{className:"ui-nav",children:[e.jsxs("label",{className:"workspace-role",children:[e.jsx("input",{type:"checkbox",checked:r,onChange:t=>c(t.currentTarget.checked)}),"نقش مدیر فضای کاری"]}),e.jsxs("nav",{className:"ui-nav-row","aria-label":"گزینه‌های فضای کاری عملیات ارسال",children:[n("orders"),n("shipments"),e.jsx(oe,{allowed:r,children:n("access")})]}),e.jsxs("p",{role:"status","data-example-status":"workspace-view",children:[e.jsxs("strong",{children:[D[l].label,":"]})," ",D[l].summary]})]})]})}const qr=`import {useState} from 'react';\r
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
`,Gr=`import {ChangeDetectionStrategy, Component, signal} from '@angular/core';\r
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
`,z={orders:{label:"Orders",summary:"Review orders awaiting dispatch planning."},shipments:{label:"Dispatch schedule",summary:"Review the delivery windows scheduled for the warehouses."},access:{label:"Manage access",summary:"Only users in the workspace manager role can see this sample view."}},Hr=`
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
`;function Wr(){const[r,s]=i.useState(!1),[l,a]=i.useState("orders");function c(t){s(t),!t&&l==="access"&&a("orders")}function n(t){return e.jsx("button",{type:"button","aria-current":l===t?"true":void 0,"data-workspace-view":t,onClick:()=>a(t),children:z[t].label})}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"workspace-menu",children:[e.jsx("style",{children:Hr}),e.jsx("p",{children:"Switching roles in the Shipping Operations workspace affects this example only. It does not enforce access control."}),e.jsxs("div",{className:"ui-nav",children:[e.jsxs("label",{className:"workspace-role",children:[e.jsx("input",{type:"checkbox",checked:r,onChange:t=>c(t.currentTarget.checked)}),"Workspace manager role"]}),e.jsxs("nav",{className:"ui-nav-row","aria-label":"Shipping Operations workspace options",children:[n("orders"),n("shipments"),e.jsx(oe,{allowed:r,children:n("access")})]}),e.jsxs("p",{role:"status","data-example-status":"workspace-view",children:[e.jsxs("strong",{children:[z[l].label,":"]})," ",z[l].summary]})]})]})}const Fr=`import {useState} from 'react';\r
import {WorkspaceMenu} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/navigation.css';\r
\r
const views = {\r
  orders: {label: 'Orders', summary: 'Review orders awaiting dispatch planning.'},\r
  shipments: {label: 'Dispatch schedule', summary: 'Review the delivery windows scheduled for the warehouses.'},\r
  access: {label: 'Manage access', summary: 'Only users in the workspace manager role can see this sample view.'},\r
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
    <div lang="en" dir="ltr" data-example="workspace-menu">\r
      <style>{exampleStyles}</style>\r
      <p>Switching roles in the Shipping Operations workspace affects this example only. It does not enforce access control.</p>\r
      <div className="ui-nav">\r
        <label className="workspace-role">\r
          <input type="checkbox" checked={canManage} onChange={event => changeRole(event.currentTarget.checked)} />\r
          Workspace manager role\r
        </label>\r
        <nav className="ui-nav-row" aria-label="Shipping Operations workspace options">\r
          {viewButton('orders')}\r
          {viewButton('shipments')}\r
          <WorkspaceMenu allowed={canManage}>{viewButton('access')}</WorkspaceMenu>\r
        </nav>\r
        <p role="status" data-example-status="workspace-view"><strong>{views[view].label}:</strong> {views[view].summary}</p>\r
      </div>\r
    </div>\r
  );\r
}\r
`,Vr=`import {ChangeDetectionStrategy, Component, signal} from '@angular/core';\r
import {UiWorkspaceMenuDirective} from '../../angular';\r
\r
const views = {\r
  orders: {label: 'Orders', summary: 'Review orders awaiting dispatch planning.'},\r
  shipments: {label: 'Dispatch schedule', summary: 'Review the delivery windows scheduled for the warehouses.'},\r
  access: {label: 'Manage access', summary: 'Only users in the workspace manager role can see this sample view.'},\r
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
    <div lang="en" dir="ltr" data-example="workspace-menu">\r
      <p>Switching roles in the Shipping Operations workspace affects this example only. It does not enforce access control.</p>\r
      <div class="ui-nav">\r
        <label class="workspace-role">\r
          <input #role type="checkbox" [checked]="canManage()" (change)="changeRole(role.checked)" />\r
          Workspace manager role\r
        </label>\r
        <nav class="ui-nav-row" aria-label="Shipping Operations workspace options">\r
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
`;function Qr(){const[r,s]=i.useState("system"),[l,a]=i.useState(!1);i.useEffect(()=>{const n=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>a(n.matches);return t(),n.addEventListener("change",t),()=>n.removeEventListener("change",t)},[]);const c=r==="system"?l?"dark":"light":r;return e.jsxs("div",{dir:"rtl",lang:"fa","data-theme":c,className:"ref-theme-sample",children:[e.jsx(Z,{value:r,onValueChange:s}),e.jsx("p",{children:"این انتخاب فقط در همین نمونه اعمال می‌شود."})]})}const Ur=`import {useEffect, useState} from 'react';\r
import {BaftThemeToggle, type BaftThemeMode} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/theme-toggle.css';\r
\r
export function ThemeToggleDemo() {\r
  const [mode, setMode] = useState<BaftThemeMode>('system');\r
  const [systemDark, setSystemDark] = useState(false);\r
  useEffect(() => {\r
    const media = window.matchMedia('(prefers-color-scheme: dark)');\r
    const sync = () => setSystemDark(media.matches);\r
    sync();\r
    media.addEventListener('change', sync);\r
    return () => media.removeEventListener('change', sync);\r
  }, []);\r
  const theme = mode === 'system' ? (systemDark ? 'dark' : 'light') : mode;\r
  return <div dir="rtl" lang="fa" data-theme={theme} className="ref-theme-sample">\r
    <BaftThemeToggle value={mode} onValueChange={setMode} />\r
    <p>این انتخاب فقط در همین نمونه اعمال می‌شود.</p>\r
  </div>;\r
}\r
`,Kr=`import {Component, computed, signal} from '@angular/core';\r
import {BaftThemeToggleComponent, type BaftThemeMode} from '../../angular';\r
import {injectMediaQuery} from '../../angular/utilities/media-query';\r
\r
// Load styles/tokens.css and styles/theme-toggle.css globally.\r
@Component({\r
  selector: 'app-theme-toggle-demo', standalone: true, imports: [BaftThemeToggleComponent],\r
  template: \`\r
    <div dir="rtl" lang="fa" [attr.data-theme]="theme()">\r
      <baft-theme-toggle [(value)]="mode" />\r
      <p>این انتخاب فقط در همین نمونه اعمال می‌شود.</p>\r
    </div>\r
  \`,\r
})\r
export class ThemeToggleDemoComponent {\r
  readonly mode = signal<BaftThemeMode>('system');\r
  private readonly systemDark = injectMediaQuery('(prefers-color-scheme: dark)');\r
  readonly theme = computed(() => this.mode() === 'system' ? (this.systemDark() ? 'dark' : 'light') : this.mode());\r
}\r
`;function Yr(){const[r,s]=i.useState("system"),[l,a]=i.useState(!1);i.useEffect(()=>{const n=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>a(n.matches);return t(),n.addEventListener("change",t),()=>n.removeEventListener("change",t)},[]);const c=r==="system"?l?"dark":"light":r;return e.jsxs("div",{dir:"ltr",lang:"en","data-theme":c,className:"ref-theme-sample",children:[e.jsx(Z,{label:"Theme",labels:{light:"Light",dark:"Dark",system:"System"},value:r,onValueChange:s}),e.jsx("p",{children:"This choice applies only to this example."})]})}const _r=`import {useEffect, useState} from 'react';\r
import {BaftThemeToggle, type BaftThemeMode} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/theme-toggle.css';\r
\r
export function ThemeToggleDemo() {\r
  const [mode, setMode] = useState<BaftThemeMode>('system');\r
  const [systemDark, setSystemDark] = useState(false);\r
  useEffect(() => {\r
    const media = window.matchMedia('(prefers-color-scheme: dark)');\r
    const sync = () => setSystemDark(media.matches);\r
    sync();\r
    media.addEventListener('change', sync);\r
    return () => media.removeEventListener('change', sync);\r
  }, []);\r
  const theme = mode === 'system' ? (systemDark ? 'dark' : 'light') : mode;\r
  return <div dir="ltr" lang="en" data-theme={theme} className="ref-theme-sample">\r
    <BaftThemeToggle label="Theme" labels={{light: 'Light', dark: 'Dark', system: 'System'}} value={mode} onValueChange={setMode} />\r
    <p>This choice applies only to this example.</p>\r
  </div>;\r
}\r
`,Xr=`import {Component, computed, signal} from '@angular/core';\r
import {BaftThemeToggleComponent, type BaftThemeMode} from '../../angular';\r
import {injectMediaQuery} from '../../angular/utilities/media-query';\r
\r
// Load styles/tokens.css and styles/theme-toggle.css globally.\r
@Component({\r
  selector: 'app-theme-toggle-demo', standalone: true, imports: [BaftThemeToggleComponent],\r
  template: \`\r
    <div dir="ltr" lang="en" [attr.data-theme]="theme()">\r
      <baft-theme-toggle label="Theme" [labels]="labels" [(value)]="mode" />\r
      <p>This choice applies only to this example.</p>\r
    </div>\r
  \`,\r
})\r
export class ThemeToggleDemoComponent {\r
  readonly labels = {light: 'Light', dark: 'Dark', system: 'System'};\r
  readonly mode = signal<BaftThemeMode>('system');\r
  private readonly systemDark = injectMediaQuery('(prefers-color-scheme: dark)');\r
  readonly theme = computed(() => this.mode() === 'system' ? (this.systemDark() ? 'dark' : 'light') : this.mode());\r
}\r
`,L=[{href:"#shell-demo-overview",label:"نمای کلی",summary:"وضعیت شیفت صبح انبار تهران",rows:["۶ سفارش در حال بسته‌بندی","۳ بسته آمادهٔ تحویل به پیک"]},{href:"#shell-demo-orders",label:"سفارش‌ها",summary:"آخرین سفارش‌های ثبت‌شده در این شیفت",rows:["سفارش ۱۰۴۲، مریم کیانی؛ آمادهٔ ارسال","سفارش ۱۰۴۵، علی رضایی؛ در حال بسته‌بندی"]},{href:"#shell-demo-dispatch",label:"هماهنگی ارسال",summary:"برنامهٔ تحویل بسته‌ها به پیک امروز",rows:["تهران؛ ساعت ۱۴ تا ۱۶","کرج؛ ساعت ۱۶ تا ۱۸"]}],Jr=[{label:"عملیات انبار",links:L}],Zr=`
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
`;function et(){const[r,s]=i.useState(L[0]);function l(a){const c=a.target.closest(".bf-shell-side a"),n=L.find(t=>t.href===c?.getAttribute("href"));n&&(a.preventDefault(),!(a.type==="auxclick"||a.ctrlKey||a.metaKey||a.shiftKey||a.altKey)&&(s(n),a.currentTarget.querySelector(".bf-shell-main")?.focus()))}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"app-shell",className:"docs-app-shell-preview",onClick:l,onAuxClick:l,children:[e.jsx("style",{children:Zr}),e.jsxs(ee,{groups:Jr,currentRoute:r.href,navigationLabel:"ناوبری انبار",skipLabel:"رفتن به محتوای نمونه",themeLabel:"حالت نمایش نمونه",brand:e.jsx("strong",{children:"میز عملیات ارسال"}),toolbar:e.jsx("span",{children:"انبار تهران"}),children:[e.jsx("h3",{children:r.label}),e.jsx("p",{children:r.summary}),e.jsx("ul",{children:r.rows.map(a=>e.jsx("li",{children:a},a))})]})]})}const rt=`import {useState, type MouseEvent} from 'react';\r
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
`,tt=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
import {BaftAppShell, type BaftShellGroup} from '../../angular';\r
\r
const views = [\r
  {href: '#shell-demo-overview', label: 'نمای کلی', summary: 'وضعیت شیفت صبح انبار تهران', rows: ['۶ سفارش در حال بسته‌بندی', '۳ بسته آمادهٔ تحویل به پیک']},\r
  {href: '#shell-demo-orders', label: 'سفارش‌ها', summary: 'آخرین سفارش‌های ثبت‌شده در این شیفت', rows: ['سفارش ۱۰۴۲، مریم کیانی؛ آمادهٔ ارسال', 'سفارش ۱۰۴۵، علی رضایی؛ در حال بسته‌بندی']},\r
  {href: '#shell-demo-dispatch', label: 'هماهنگی ارسال', summary: 'برنامهٔ تحویل بسته‌ها به پیک امروز', rows: ['تهران؛ ساعت ۱۴ تا ۱۶', 'کرج؛ ساعت ۱۶ تا ۱۸']},\r
] as const;\r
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
// Load styles/tokens.css and styles/shell.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-app-shell-demo',\r
  standalone: true,\r
  imports: [BaftAppShell],\r
  host: {style: 'display: block; min-inline-size: 0'},\r
  // The scoped preview styles reach the library component's layout.\r
  encapsulation: ViewEncapsulation.None,\r
  styles: [exampleStyles],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="app-shell" class="docs-app-shell-preview"\r
      (click)="selectView($event)" (auxclick)="selectView($event)">\r
      <baft-app-shell [groups]="groups" [currentRoute]="view().href" navigationLabel="ناوبری انبار"\r
        skipLabel="رفتن به محتوای نمونه" themeLabel="حالت نمایش نمونه">\r
        <strong baftShellBrand>میز عملیات ارسال</strong>\r
        <span baftShellToolbar>انبار تهران</span>\r
        <h3>{{ view().label }}</h3>\r
        <p>{{ view().summary }}</p>\r
        <ul>@for (row of view().rows; track row) { <li>{{ row }}</li> }</ul>\r
      </baft-app-shell>\r
    </div>\r
  \`,\r
})\r
export class AppShellDemo {\r
  readonly groups: readonly BaftShellGroup[] = [{label: 'عملیات انبار', links: views}];\r
  readonly view = signal<(typeof views)[number]>(views[0]);\r
\r
  selectView(event: MouseEvent) {\r
    const link = (event.target as Element).closest('a');\r
    const content = (event.currentTarget as HTMLElement).querySelector<HTMLElement>('.bf-shell-main');\r
    const next = views.find(item => item.href === link?.getAttribute('href'));\r
    if (!next) return;\r
    event.preventDefault();\r
    if (event.type === 'auxclick' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;\r
    this.view.set(next);\r
    content?.focus();\r
  }\r
}\r
`,O=[{href:"#shell-demo-overview",label:"Overview",summary:"Morning shift at the Tehran warehouse",rows:["6 orders being packed","3 packages ready for courier pickup"]},{href:"#shell-demo-orders",label:"Orders",summary:"Latest orders from this shift",rows:["Order 1042, Maryam Kiani: Ready to ship","Order 1045, Ali Rezaei: Packing in progress"]},{href:"#shell-demo-dispatch",label:"Dispatch planning",summary:"Today’s courier pickup schedule",rows:["Tehran: 14:00–16:00","Karaj: 16:00–18:00"]}],at=[{label:"Warehouse operations",links:O}],st=`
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
`;function nt(){const[r,s]=i.useState(O[0]);function l(a){const c=a.target.closest(".bf-shell-side a"),n=O.find(t=>t.href===c?.getAttribute("href"));n&&(a.preventDefault(),!(a.type==="auxclick"||a.ctrlKey||a.metaKey||a.shiftKey||a.altKey)&&(s(n),a.currentTarget.querySelector(".bf-shell-main")?.focus()))}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"app-shell",className:"docs-app-shell-preview",onClick:l,onAuxClick:l,children:[e.jsx("style",{children:st}),e.jsxs(ee,{themeModeLabels:{light:"Light",dark:"Dark",system:"System"},groups:at,currentRoute:r.href,navigationLabel:"Warehouse navigation",skipLabel:"Skip to example content",themeLabel:"Example theme",brand:e.jsx("strong",{children:"Shipping Operations Desk"}),toolbar:e.jsx("span",{children:"Tehran warehouse"}),children:[e.jsx("h3",{children:r.label}),e.jsx("p",{children:r.summary}),e.jsx("ul",{children:r.rows.map(a=>e.jsx("li",{children:a},a))})]})]})}const it=`import {useState, type MouseEvent} from 'react';\r
import {BaftAppShell, type BaftShellGroup} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/shell.css';\r
\r
const views = [\r
  {href: '#shell-demo-overview', label: 'Overview', summary: 'Morning shift at the Tehran warehouse', rows: ['6 orders being packed', '3 packages ready for courier pickup']},\r
  {href: '#shell-demo-orders', label: 'Orders', summary: 'Latest orders from this shift', rows: ['Order 1042, Maryam Kiani: Ready to ship', 'Order 1045, Ali Rezaei: Packing in progress']},\r
  {href: '#shell-demo-dispatch', label: 'Dispatch planning', summary: 'Today’s courier pickup schedule', rows: ['Tehran: 14:00–16:00', 'Karaj: 16:00–18:00']},\r
] as const;\r
const groups: readonly BaftShellGroup[] = [{label: 'Warehouse operations', links: views}];\r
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
    <div lang="en" dir="ltr" data-example="app-shell" className="docs-app-shell-preview"\r
      onClick={selectView} onAuxClick={selectView}>\r
      <style>{exampleStyles}</style>\r
      <BaftAppShell themeModeLabels={{light: 'Light', dark: 'Dark', system: 'System'}} groups={groups} currentRoute={view.href} navigationLabel="Warehouse navigation"\r
        skipLabel="Skip to example content" themeLabel="Example theme"\r
        brand={<strong>Shipping Operations Desk</strong>} toolbar={<span>Tehran warehouse</span>}>\r
        <h3>{view.label}</h3>\r
        <p>{view.summary}</p>\r
        <ul>{view.rows.map(row => <li key={row}>{row}</li>)}</ul>\r
      </BaftAppShell>\r
    </div>\r
  );\r
}\r
`,ot=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
import {BaftAppShell, type BaftShellGroup} from '../../angular';\r
\r
const views = [\r
  {href: '#shell-demo-overview', label: 'Overview', summary: 'Morning shift at the Tehran warehouse', rows: ['6 orders being packed', '3 packages ready for courier pickup']},\r
  {href: '#shell-demo-orders', label: 'Orders', summary: 'Latest orders from this shift', rows: ['Order 1042, Maryam Kiani: Ready to ship', 'Order 1045, Ali Rezaei: Packing in progress']},\r
  {href: '#shell-demo-dispatch', label: 'Dispatch planning', summary: 'Today’s courier pickup schedule', rows: ['Tehran: 14:00–16:00', 'Karaj: 16:00–18:00']},\r
] as const;\r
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
// Load styles/tokens.css and styles/shell.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-app-shell-demo',\r
  standalone: true,\r
  imports: [BaftAppShell],\r
  host: {style: 'display: block; min-inline-size: 0'},\r
  // The scoped preview styles reach the library component's layout.\r
  encapsulation: ViewEncapsulation.None,\r
  styles: [exampleStyles],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="app-shell" class="docs-app-shell-preview"\r
      (click)="selectView($event)" (auxclick)="selectView($event)">\r
      <baft-app-shell [themeModeLabels]="themeModeLabels" [groups]="groups" [currentRoute]="view().href" navigationLabel="Warehouse navigation"\r
        skipLabel="Skip to example content" themeLabel="Example theme">\r
        <strong baftShellBrand>Shipping Operations Desk</strong>\r
        <span baftShellToolbar>Tehran warehouse</span>\r
        <h3>{{ view().label }}</h3>\r
        <p>{{ view().summary }}</p>\r
        <ul>@for (row of view().rows; track row) { <li>{{ row }}</li> }</ul>\r
      </baft-app-shell>\r
    </div>\r
  \`,\r
})\r
export class AppShellDemo {\r
  readonly themeModeLabels = {light: 'Light', dark: 'Dark', system: 'System'};\r
  readonly groups: readonly BaftShellGroup[] = [{label: 'Warehouse operations', links: views}];\r
  readonly view = signal<(typeof views)[number]>(views[0]);\r
\r
  selectView(event: MouseEvent) {\r
    const link = (event.target as Element).closest('a');\r
    const content = (event.currentTarget as HTMLElement).querySelector<HTMLElement>('.bf-shell-main');\r
    const next = views.find(item => item.href === link?.getAttribute('href'));\r
    if (!next) return;\r
    event.preventDefault();\r
    if (event.type === 'auxclick' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;\r
    this.view.set(next);\r
    content?.focus();\r
  }\r
}\r
`,V="مدیریت ارسال سفارش‌ها",Q=[{id:"۱۰۴۲",city:"تهران",recipient:"مریم کیانی",ready:!0},{id:"۱۰۴۵",city:"رشت",recipient:"علی رضایی",ready:!1},{id:"۱۰۴۸",city:"شیراز",recipient:"سارا محمدی",ready:!0}],lt=new Intl.NumberFormat("fa-IR"),ct=`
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
`;function dt(){const[r,s]=i.useState(!0),[l,a]=i.useState(!1),c=l?Q.filter(n=>n.ready):Q;return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"platform-admin-page-shell",children:[e.jsx("style",{children:ct}),e.jsxs("label",{className:"docs-admin-header-option",children:[e.jsx("input",{type:"checkbox",checked:r,onChange:n=>{s(n.currentTarget.checked),a(!1)}}),"نمایش سربرگ صفحه"]}),e.jsxs(le,{title:V,eyebrow:"",description:"مقصد و وضعیت بسته‌های این نوبت را بررسی کنید.",showHeader:r,icon:e.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",focusable:"false",children:e.jsx("path",{d:"M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5"})}),actions:e.jsx(x,{variant:"secondary",size:"lg","aria-pressed":l,onClick:()=>a(n=>!n),children:"فقط آمادهٔ ارسال"}),children:[!r&&e.jsx("h3",{children:V}),e.jsxs("p",{className:"docs-admin-count",role:"status",children:[lt.format(c.length)," سفارش در فهرست"]}),e.jsx("ul",{className:"docs-admin-orders","aria-label":"سفارش‌های این نوبت",role:"list",children:c.map(({id:n,city:t,recipient:o,ready:u})=>e.jsx("li",{children:e.jsxs("details",{children:[e.jsxs("summary",{children:["سفارش ",e.jsx("bdi",{children:n}),"، ",t,"؛ ",e.jsx("span",{children:u?"آمادهٔ ارسال":"در حال بسته‌بندی"})]}),e.jsxs("p",{children:["گیرنده: ",o]})]})},n))})]})]})}const pt=`import {useState} from 'react';\r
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
`,ut=`import {Component, computed, signal, ViewEncapsulation} from '@angular/core';\r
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
`,U="Manage order shipments",K=[{id:"1042",city:"Tehran",recipient:"Maryam Kiani",ready:!0},{id:"1045",city:"Rasht",recipient:"Ali Rezaei",ready:!1},{id:"1048",city:"Shiraz",recipient:"Sara Mohammadi",ready:!0}],mt=new Intl.NumberFormat("en"),ht=`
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
`;function ft(){const[r,s]=i.useState(!0),[l,a]=i.useState(!1),c=l?K.filter(n=>n.ready):K;return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"platform-admin-page-shell",children:[e.jsx("style",{children:ht}),e.jsxs("label",{className:"docs-admin-header-option",children:[e.jsx("input",{type:"checkbox",checked:r,onChange:n=>{s(n.currentTarget.checked),a(!1)}}),"Show page header"]}),e.jsxs(le,{title:U,eyebrow:"",description:"Check destinations and package status for this shift.",showHeader:r,icon:e.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",focusable:"false",children:e.jsx("path",{d:"M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5"})}),actions:e.jsx(x,{variant:"secondary",size:"lg","aria-pressed":l,onClick:()=>a(n=>!n),children:"Ready to ship only"}),children:[!r&&e.jsx("h3",{children:U}),e.jsxs("p",{className:"docs-admin-count",role:"status",children:[mt.format(c.length)," orders in the list"]}),e.jsx("ul",{className:"docs-admin-orders","aria-label":"Orders in this shift",role:"list",children:c.map(({id:n,city:t,recipient:o,ready:u})=>e.jsx("li",{children:e.jsxs("details",{children:[e.jsxs("summary",{children:["Order ",e.jsx("bdi",{children:n}),", ",t,"; ",e.jsx("span",{children:u?"Ready to ship":"Packing in progress"})]}),e.jsxs("p",{children:["Recipient: ",o]})]})},n))})]})]})}const gt=`import {useState} from 'react';\r
import {Button, PlatformAdminPageShell} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/pattern-admin.css';\r
\r
const title = 'Manage order shipments';\r
const shipments = [\r
  {id: '1042', city: 'Tehran', recipient: 'Maryam Kiani', ready: true},\r
  {id: '1045', city: 'Rasht', recipient: 'Ali Rezaei', ready: false},\r
  {id: '1048', city: 'Shiraz', recipient: 'Sara Mohammadi', ready: true},\r
];\r
const digits = new Intl.NumberFormat('en');\r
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
    <div lang="en" dir="ltr" data-example="platform-admin-page-shell">\r
      <style>{exampleStyles}</style>\r
      <label className="docs-admin-header-option">\r
        <input type="checkbox" checked={showHeader} onChange={event => {\r
          setShowHeader(event.currentTarget.checked);\r
          setReadyOnly(false);\r
        }} />\r
        Show page header\r
      </label>\r
      <PlatformAdminPageShell title={title} eyebrow="" description="Check destinations and package status for this shift."\r
        showHeader={showHeader}\r
        icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" focusable="false">\r
          <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5" />\r
        </svg>}\r
        actions={<Button variant="secondary" size="lg" aria-pressed={readyOnly} onClick={() => setReadyOnly(value => !value)}>\r
          Ready to ship only\r
        </Button>}>\r
        {!showHeader && <h3>{title}</h3>}\r
        <p className="docs-admin-count" role="status">{digits.format(visibleShipments.length)} orders in the list</p>\r
        <ul className="docs-admin-orders" aria-label="Orders in this shift" role="list">\r
          {visibleShipments.map(({id, city, recipient, ready}) => (\r
            <li key={id}>\r
              <details>\r
                <summary>Order <bdi>{id}</bdi>, {city}; <span>{ready ? 'Ready to ship' : 'Packing in progress'}</span></summary>\r
                <p>Recipient: {recipient}</p>\r
              </details>\r
            </li>\r
          ))}\r
        </ul>\r
      </PlatformAdminPageShell>\r
    </div>\r
  );\r
}\r
`,bt=`import {Component, computed, signal, ViewEncapsulation} from '@angular/core';\r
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
    <div lang="en" dir="ltr" data-example="platform-admin-page-shell">\r
      <label class="docs-admin-header-option">\r
        <input #header type="checkbox" [checked]="showHeader()" (change)="setHeader(header.checked)" />\r
        Show page header\r
      </label>\r
      <app-platform-admin-page-shell [title]="title" eyebrow="" description="Check destinations and package status for this shift."\r
        [showHeader]="showHeader()">\r
        <svg page-icon width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" focusable="false">\r
          <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5" />\r
        </svg>\r
        <button page-actions app-button variant="secondary" size="lg" [attr.aria-pressed]="readyOnly()"\r
          (click)="readyOnly.set(!readyOnly())">Ready to ship only</button>\r
        @if (!showHeader()) { <h3>{{ title }}</h3> }\r
        <p class="docs-admin-count" role="status">{{ digits.format(visibleShipments().length) }} orders in the list</p>\r
        <ul class="docs-admin-orders" aria-label="Orders in this shift" role="list">\r
          @for (shipment of visibleShipments(); track shipment.id) {\r
            <li>\r
              <details>\r
                <summary>Order <bdi>{{ shipment.id }}</bdi>, {{ shipment.city }};\r
                  <span>{{ shipment.ready ? 'Ready to ship' : 'Packing in progress' }}</span></summary>\r
                <p>Recipient: {{ shipment.recipient }}</p>\r
              </details>\r
            </li>\r
          }\r
        </ul>\r
      </app-platform-admin-page-shell>\r
    </div>\r
  \`,\r
})\r
export class PlatformAdminPageShellDemo {\r
  readonly title = 'Manage order shipments';\r
  readonly digits = new Intl.NumberFormat('en');\r
  readonly shipments = [\r
    {id: '1042', city: 'Tehran', recipient: 'Maryam Kiani', ready: true},\r
    {id: '1045', city: 'Rasht', recipient: 'Ali Rezaei', ready: false},\r
    {id: '1048', city: 'Shiraz', recipient: 'Sara Mohammadi', ready: true},\r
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
`;function b(r,s,l,a,c,n){return{preview:e.jsx("div",{className:"ref-docs-navigation-example",dir:"rtl",children:e.jsx(r,{})}),snippets:[{framework:"React",code:s},{framework:"Angular",code:l}],english:{preview:e.jsx("div",{className:"ref-docs-navigation-example",lang:"en",dir:"ltr",children:e.jsx(a,{})}),snippets:[{framework:"React",code:c},{framework:"Angular",code:n}]}}}function vt(){return e.jsx(ce,{english:!0})}function ce({english:r=!1}){const s=r?"App shell example":"نمونهٔ پوستهٔ برنامه",[l,a]=i.useState(null),c=l?.contentDocument?.body;i.useLayoutEffect(()=>{if(!l||!c)return;const t=()=>{l.style.height=`${Math.ceil(c.getBoundingClientRect().height)}px`},o=new ResizeObserver(t);return o.observe(c),t(),()=>o.disconnect()},[l,c]);const[n]=i.useState(()=>{const t=Array.from(document.head.querySelectorAll('style, link[rel="stylesheet"]'),o=>o.outerHTML).join("");return`<!doctype html><html lang="${r?"en":"fa"}" dir="${r?"ltr":"rtl"}"><head><meta charset="utf-8"><title>${s}</title>
      ${t}<style>body { margin: 0; } :focus-visible { outline-offset: -2px; }</style></head><body></body></html>`});return e.jsxs(e.Fragment,{children:[e.jsx("iframe",{className:"ref-docs-shell-frame",title:s,srcDoc:n,onLoad:t=>a(t.currentTarget)}),c&&ge.createPortal(r?e.jsx(nt,{}):e.jsx(et,{}),c)]})}function p({children:r}){return e.jsx("kbd",{lang:"en",dir:"ltr",children:r})}const T=e.jsxs(e.Fragment,{children:["با ",e.jsx(p,{children:"Tab"})," روی عنوان منو بروید. با ",e.jsx(p,{children:"Enter"})," یا ",e.jsx(p,{children:"Space"})," آن را باز و بسته کنید؛ پس از باز شدن، با ",e.jsx(p,{children:"Tab"})," به کنترل‌های فعال بروید. این الگو با کلیدهای جهت‌نما جابه‌جا نمی‌شود و ",e.jsx(p,{children:"Escape"})," آن را نمی‌بندد."]}),yt={"tree-select":me,...ue,"action-menu":he,"command-palette":pe,pagination:fe.pagination,tabs:{usage:"از زبانه‌ها برای جابه‌جایی میان نماهای یک موضوع استفاده کنید. تغییر زبانه محتوای همان صفحه را عوض می‌کند، نه مسیر آن را.",example:b(ye,xe,ke,Se,Ce,Me),api:[{name:"tabs / label / idPrefix",values:"BaftTabItem[] / string / string",description:"برچسب و محتوای زبانه‌ها، نام گروه و پیشوند یکتای اتصال هر زبانه به پنلش را بدهید.",descriptionEn:"Supply the label and content of each tab, a name for the group and a unique ID prefix that links each tab to its panel."},{name:"selectedIndex / onSelectedIndexChange",values:"number / callback",description:"در حالت کنترل‌شده، شمارهٔ زبانهٔ فعال را در برنامه نگه دارید و با رویداد انتخاب به‌روز کنید.",descriptionEn:"For controlled tabs, keep the active index in your app and update it when the selection changes."}],accessibility:e.jsxs(e.Fragment,{children:[e.jsx(p,{children:"Tab"})," روی زبانهٔ فعال می‌ایستد. در راست‌به‌چپ، ",e.jsx(p,{children:"ArrowLeft"})," زبانهٔ بعدی و ",e.jsx(p,{children:"ArrowRight"})," زبانهٔ قبلی را هم فوکوس می‌کنند و هم انتخاب؛ در چپ‌به‌راست جهت برعکس است. حرکت از ابتدا و انتها می‌چرخد و زبانهٔ غیرفعال رد می‌شود. ",e.jsx(p,{children:"Home"})," و ",e.jsx(p,{children:"End"})," به اولین و آخرین زبانهٔ فعال می‌روند. ",e.jsx(p,{children:"Tab"})," بعدی وارد پنل می‌شود."]})},stepbar:{usage:"نوار مراحل جای فعلی کاربر را در یک فرایند نشان می‌دهد. اعتبارسنجی و علامت‌دادن مراحل تکمیل‌شده بر عهدهٔ برنامهٔ میزبان است.",example:b(Te,Ie,je,Re,Ae,Be),api:[{name:"steps / linear",values:"BaftStep[] / boolean",description:"مرحله‌های تکمیل‌شده و غیرفعال را مشخص کنید. در حالت خطی، مرحله‌های بعد از نخستین مرحلهٔ ناتمام و قابل انتخاب، در مسیر پیش‌رو قفل می‌شوند.",descriptionEn:"Mark completed and disabled steps. In linear mode, users cannot advance beyond the first incomplete step they can select."},{name:"selectedIndex / onSelectedIndexChange",values:"number / callback",description:"مرحلهٔ جاری از مدل برنامه خوانده می‌شود. درخواست جابه‌جایی را در برنامه پردازش کنید.",descriptionEn:"The current step comes from your application state. Handle requests to change steps in your app."}],accessibility:e.jsxs(e.Fragment,{children:["مراحل دکمه‌اند: با ",e.jsx(p,{children:"Tab"})," بین مرحله‌های قابل انتخاب حرکت کنید و با ",e.jsx(p,{children:"Enter"})," یا ",e.jsx(p,{children:"Space"})," یکی را انتخاب کنید. مرحله‌های غیرفعال از ترتیب فوکوس رد می‌شوند و مرحلهٔ جاری با ",e.jsx("code",{dir:"ltr",children:'aria-current="step"'})," مشخص است."]})},"page-outline":de,breadcrumb:{usage:"مسیر صفحه به کاربر می‌گوید کجاست و از کدام پیوند می‌تواند به سطح بالاتر برگردد. در نمونه، انتخاب پیوند فقط نام مقصد را نشان می‌دهد.",example:b(De,ze,Le,Ne,$e,Pe),api:[{name:"items / label",values:"BaftBreadcrumbItem[] / string",description:"سطوح مسیر را از کلی به جزئی و با نام قابل فهم در یک ناحیهٔ ناوبری مشخص کنید.",descriptionEn:"List the path from the most general level to the most specific. Give the navigation region a clear name."},{name:"clickableLastItem / onItemClick",values:"boolean / callback",description:"به‌طور پیش‌فرض آخرین بخش متن است. اگر مسیریاب دارید، فعال‌شدن پیوند را با رفتار عادی پیوند هماهنگ کنید.",descriptionEn:"The last item is plain text by default. If you use a router, preserve normal link behavior when handling activation."}],accessibility:e.jsxs(e.Fragment,{children:["با ",e.jsx(p,{children:"Tab"})," بین پیوندها جابه‌جا شوید و با ",e.jsx(p,{children:"Enter"})," یکی را باز کنید. جداکننده‌ها به فناوری کمکی اعلام نمی‌شوند. بخش جاری به‌طور پیش‌فرض پیوند نیست و ",e.jsx("code",{dir:"ltr",children:'aria-current="page"'})," دارد."]})},menu:{usage:"پیوندهای اصلی را افقی بچینید یا در منوی کناری از گروه‌ها و زیرگروه‌های بازشونده استفاده کنید. از فهرست «نمایش منو» می‌توانید هر سه حالت را امتحان کنید.",example:b(Ge,He,We,Ve,Qe,Ue),api:[{name:"label / orientation",values:"string / vertical | horizontal",description:"نام ناحیهٔ ناوبری و چیدمان پیوندهای اصلی را مشخص کنید؛ گروه‌ها همیشه عمودی‌اند.",descriptionEn:"Name the navigation region and set the layout of the main links. Groups always stack vertically."},{name:"links / groups",values:"BaftMenuLink[] / BaftMenuGroup[]",description:"هر گروه می‌تواند پیوند و زیرگروه (groups) داشته باشد. badge شمارنده یا متن تکمیلی پیوند یا گروه و defaultOpen وضعیت اولیهٔ گروه است.",descriptionEn:"Each group can contain links and nested groups. Use badge for a count or extra text on a link or group, and defaultOpen for the initial state of a group."},{name:"mode",values:"open | icons | closed",description:"باز: آیکن و متن؛ فقط آیکن: نمایش فشرده؛ بسته: پنهان از صفحه و ترتیب Tab. کنترل تغییر حالت را بیرون منو بگذارید.",descriptionEn:"Use “open” for icons and text, “icons” for a compact view, or “closed” to hide the menu and remove it from the tab order. Keep the mode control outside the menu."},{name:"icon / baftMenuIcons",values:"SVG path / collection",description:"برای هر پیوند یا گروه یکی از آیکن‌های آماده یا مسیر SVG سفارشی در شبکهٔ ۲۴×۲۴ را بدهید. حالت فقط آیکن برای موارد بدون آیکن، نشانهٔ پیش‌فرض دارد.",descriptionEn:"Give each link or group a built-in icon or a custom SVG path on a 24 × 24 grid. Icon-only mode provides a fallback for items without an icon."},{name:"currentHref / sectionHref",values:"string",description:"با تغییر صفحهٔ جاری، گروه‌های مسیر آن باز می‌شوند. فقط خود پیوند با aria-current مشخص می‌شود و وضعیت بقیهٔ شاخه‌ها تغییری نمی‌کند.",descriptionEn:"When the current page changes, its ancestor groups open. Only the current link gets aria-current. Other branches keep their state."},{name:"onLinkClick / linkClick",values:"React callback / Angular output",description:"در صورت نیاز به مسیریاب برنامه، پیوند و رویداد کلیک اصلی آن را دریافت کنید.",descriptionEn:"Receive the link and its original click event to handle navigation with your app’s router."}],accessibility:e.jsxs(e.Fragment,{children:[T," پیوندها با ",e.jsx(p,{children:"Enter"})," باز می‌شوند. در حالت فقط آیکن، نام پیوند و گروه هنگام فوکوس دیده می‌شود و برای صفحه‌خوان هم باقی می‌ماند."]})},"cart-menu":{usage:"سبد را برای مرور سریع اقلام و اجرای عملیات مربوط به آن باز کنید. تعداد از جمع تعداد اقلام به دست می‌آید؛ مبلغ کل و عملیات خرید را برنامهٔ میزبان تعیین می‌کند.",example:b(_e,Xe,Je,rr,tr,ar),api:[{name:"items / total",values:"CartMenuItem[] / string",description:"نام، تعداد و قیمت نمایشی هر قلم را همراه مبلغ کل قالب‌بندی‌شده بدهید.",descriptionEn:"Provide the name, quantity and display price for each item, along with the formatted cart total."},{name:"onRemove / onCheckout",values:"callbacks",description:"شناسهٔ قلم حذف‌شده یا درخواست مشاهدهٔ سبد را دریافت کنید؛ خود کامپوننت دادهٔ سبد را تغییر نمی‌دهد.",descriptionEn:"Receive the ID of the item to remove or a request to view the cart. The component does not change the cart data."}],accessibility:e.jsxs(e.Fragment,{children:[T," نام دسترس‌پذیر دکمهٔ حذف شامل نام همان قلم است. در نمونه، پس از حذف قلم، فوکوس به عنوان سبد برمی‌گردد تا روی دکمه‌ای که دیگر وجود ندارد نماند."]})},"quick-access-menu":{usage:"کارهای پرتکرار را در دسترسی سریع قرار دهید. مقصد قابل بازکردن پیوند است؛ عملی که در نمای فعلی انجام می‌شود دکمه است.",example:b(sr,nr,ir,or,lr,cr),api:[{name:"items",values:"QuickAccessItem[]",description:"با href یک پیوند بسازید و با disabled میان‌بر موقتاً ناموجود را غیرفعال کنید.",descriptionEn:"Use href to create a link and disabled to mark a shortcut as temporarily unavailable."},{name:"onAction",values:"(item) => void",description:"عملیات میان‌برِ بدون پیوند را در برنامه انجام دهید.",descriptionEn:"Handle shortcuts without a link in your app."}],accessibility:e.jsxs(e.Fragment,{children:[T," پیوند با ",e.jsx(p,{children:"Enter"})," و دکمه با ",e.jsx(p,{children:"Enter"})," یا ",e.jsx(p,{children:"Space"})," فعال می‌شود. گزینهٔ غیرفعال در ترتیب فوکوس نیست."]})},"notification-menu":{usage:"اعلان‌های اخیر و شمار خوانده‌نشده‌ها را نشان دهید. انتخاب اعلان و ثبت خواندن همه، وضعیت را از طریق برنامهٔ میزبان تغییر می‌دهد.",example:b(pr,ur,mr,fr,gr,br),api:[{name:"items / unreadCount / loading",values:"NotificationItem[] / number / boolean",description:"شمار از اقلام خوانده‌نشده محاسبه می‌شود، مگر اینکه شمار کل جداگانه داده شود؛ بارگیری هم وضعیت جداگانه‌ای دارد.",descriptionEn:"The menu counts unread items unless you supply a separate total. Set the loading state independently."},{name:"onSelectItem / onMarkAllRead",values:"callbacks",description:"آیتم انتخاب‌شده یا درخواست خواندن همه را بگیرید و فهرست ورودی را به‌روز کنید.",descriptionEn:"Update the supplied list when the user selects a notification or asks to mark all notifications as read."}],accessibility:e.jsxs(e.Fragment,{children:[T," خوانده‌نشده‌بودن اعلان علاوه بر شمار، در متن هر اعلان هم مشخص می‌شود. در نمونه، با «خواندن همه» خود دکمه حذف می‌شود و فوکوس به عنوان اعلان‌ها برمی‌گردد."]})},"global-search":{usage:"نتیجه‌های جست‌وجو را بر اساس نوع داده گروه‌بندی کنید. فیلتر، درخواست شبکه یا بازکردن نتیجه به برنامهٔ میزبان مربوط است؛ این نمونه فقط دادهٔ محلی دارد.",example:b(xr,kr,wr,Mr,Tr,Ir),api:[{name:"query / groups / loading",values:"string / SearchGroup[] / boolean",description:"متن جست‌وجو و گروه‌های حاصل را به کامپوننت بدهید. برای دادهٔ راه‌دور، وضعیت بارگیری را جدا نگه دارید.",descriptionEn:"Provide the search text and grouped results. For remote searches, track loading separately."},{name:"open / onOpenChange",values:"boolean / callback",description:"باز بودن نتیجه‌ها را کنترل کنید؛ فوکوس و تایپ در ورودی درخواست بازشدن، و Escape و خروج فوکوس درخواست بسته‌شدن می‌دهند.",descriptionEn:"Control whether results are visible. Focus or typing in the input requests that the panel open. Pressing Escape or leaving the search control requests that it close."},{name:"onQueryChange / onSelectResult",values:"callbacks",description:"رشتهٔ جدید یا نتیجهٔ انتخاب‌شده همراه شناسهٔ گروه را دریافت کنید.",descriptionEn:"Receive the updated search text or the selected result and its group ID."}],accessibility:e.jsxs(e.Fragment,{children:["نتیجه‌ها با کلیدهای جهت‌نما انتخاب نمی‌شوند. از فیلد با ",e.jsx(p,{children:"Tab"})," به دکمهٔ پاک‌کردن و سپس به دکمه‌های نتیجه بروید؛ با ",e.jsx(p,{children:"Enter"})," یا ",e.jsx(p,{children:"Space"})," دکمهٔ نتیجه را فعال کنید.",e.jsx(p,{children:"Escape"})," درخواست بستن نتیجه‌ها را می‌دهد. در نمونه، بستن با این کلید یا انتخاب یک نتیجه، فوکوس را به فیلد برمی‌گرداند."]})},"smart-guide-assistant":{usage:"از راهنما برای ارائهٔ کارهای پیشنهادی و معرفی مرحله‌به‌مرحلهٔ یک فرایند استفاده کنید. این نمونه محلی است و فرمانی به سرویس خارجی ارسال نمی‌شود.",example:b(Ar,Br,Er,Lr,Or,Nr),api:[{name:"open / actions / step",values:"boolean / GuideAction[] / GuideStep",description:"در حالت باز، یا گزینه‌های پیشنهادی یا یک مرحلهٔ مشخص را نشان دهید. ترتیب مراحل در برنامه نگه داشته می‌شود.",descriptionEn:"When open, show either suggested actions or a specific step. Your app manages the step order."},{name:"onOpenChange / onNextStep / onSendCommand",values:"callbacks",description:"باز و بسته شدن، مرحلهٔ بعد و ثبت فرمان را در برنامه مدیریت کنید.",descriptionEn:"Handle opening and closing the guide, advancing to the next step and submitting commands in your app."}],accessibility:e.jsxs(e.Fragment,{children:["با ",e.jsx(p,{children:"Enter"})," یا ",e.jsx(p,{children:"Space"})," راهنما را باز کنید، با ",e.jsx(p,{children:"Tab"})," به دکمهٔ بستن یا کنترل‌های داخل آن بروید و با ",e.jsx(p,{children:"Enter"})," در فیلد فرمانِ پر، آن را ثبت کنید. پنل مودال نیست؛ فوکوس را به دام نمی‌اندازد و میان‌بر ",e.jsx(p,{children:"Escape"})," ندارد. در نمونه، دکمهٔ «بستن» فوکوس را به دکمهٔ بازکننده برمی‌گرداند."]})},"workspace-menu":{usage:"این کامپوننت یک منوی آماده نیست. دور گزینه‌های وابسته به دسترسی قرار می‌گیرد و محتوای غیرمجاز را از رابط حذف می‌کند؛ کنترل واقعی دسترسی باید خارج از رابط هم اعمال شود.",example:b(Pr,qr,Gr,Wr,Fr,Vr),api:[{name:"allowed / children",values:"boolean / ReactNode",description:"در React محتوای غیرمجاز رندر نمی‌شود. در Angular، دستور appWorkspaceMenu آن را با display: none پنهان می‌کند، اما عنصر در DOM می‌ماند.",descriptionEn:"React omits unauthorized content. The Angular appWorkspaceMenu directive hides it with display: none but keeps the element in the DOM."}],accessibility:e.jsxs(e.Fragment,{children:["با ",e.jsx(p,{children:"Tab"})," فقط به کنترل‌های نمایش‌داده‌شده می‌رسید. قطعهٔ شرطی نه توقف فوکوس اضافه می‌کند، نه میان‌بر جهت‌نما؛ کلید فعال‌سازی به نوع پیوند یا دکمهٔ داخل آن بستگی دارد."]})},"theme-toggle":{usage:"سه گزینهٔ روشن، تیره و مطابق سیستم را مستقیم انتخاب کنید. نمونه فقط ظاهر خودش را عوض می‌کند؛ برای تغییر ظاهر کل سایت از کنترل هدر استفاده کنید.",example:b(Qr,Ur,Kr,Yr,_r,Xr),api:[{name:"value / modelValue",values:"light | dark | system",description:"ترجیح کاربر؛ مقدار system را جدا از تم اعمال‌شده نگه دارید.",descriptionEn:"Keep the user’s preference separate from the active theme so that “system” remains a distinct choice."},{name:"onValueChange / valueChange / update:modelValue",values:"event",description:"ترجیح انتخاب‌شده را دریافت کنید. BaftAppShell تم را اعمال می‌کند؛ برای استفادهٔ مستقل، اعمال و ذخیرهٔ تم با برنامهٔ میزبان است.",descriptionEn:"Receive the selected preference. BaftAppShell applies the theme. When using the toggle on its own, your app applies and saves the preference."},{name:"label / labels",values:"string / BaftThemeModeLabels",description:"نام گروه و نام هریک از گزینه‌ها برای نمایش یا ترجمه.",descriptionEn:"Set or translate the group name and the label for each choice."},{name:"iconsOnly / disabled",values:"boolean",description:"نمایش فشردهٔ آیکن‌ها یا غیرفعال کردن گروه؛ نام گزینه‌ها در حالت آیکن برای صفحه‌خوان باقی می‌ماند.",descriptionEn:"Show a compact row of icons or disable the group. In icon-only mode, screen readers can still read the option names."}],accessibility:e.jsxs(e.Fragment,{children:["با ",e.jsx(p,{children:"Tab"})," به گزینهٔ انتخاب‌شده بروید و با کلیدهای جهت بین گزینه‌ها جابه‌جا شوید."]})},"app-shell":{usage:"پوستهٔ برنامه، ناوبری اصلی، نوار بالا و محتوای مسیر جاری را کنار هم قرار می‌دهد. در نمونه می‌توانید بخش جاری را عوض کنید، بدون اینکه صفحهٔ مستندات تغییر کند.",example:b(ce,rt,tt,vt,it,ot),api:[{name:"groups / currentRoute",values:"BaftShellGroup[] / string",description:"پیوندها را گروه‌بندی کنید و نشانی دقیق مسیر جاری را بدهید تا پیوند مناسب به‌عنوان صفحهٔ جاری مشخص شود.",descriptionEn:"Group the links and supply the exact current route so the shell can mark the matching link as the current page."},{name:"collapsibleNavigation / navigationModeLabels",values:"boolean / Record<BaftMenuMode, string>",description:"کنترل سه‌حالتهٔ منوی کناری را فعال کنید. در دسکتاپ کنترل در سربرگ و در موبایل کنار دکمهٔ ناوبری است؛ عنوان کنترل‌ها قابل ترجمه است.",descriptionEn:"Enable the three-mode sidebar control. It appears in the header on desktop and beside the navigation button on mobile. You can translate the control labels."},{name:"desktopNavigationControl",values:"header | sidebar (React)",description:"با sidebar، کنترل سه‌حالتهٔ دسکتاپ به پایین منوی کناری منتقل می‌شود و بعد از بستن منو در نوار باریک باقی می‌ماند. پیش‌فرض header است.",descriptionEn:"Defaults to “header”. Set it to “sidebar” to move the desktop mode control to the bottom of the sidebar. It stays in a narrow strip when the menu closes."},{name:"brand / toolbar / children",values:"ReactNode",description:"نشان، کنترل‌های نوار بالا و محتوای هر مسیر را از برنامه وارد کنید.",descriptionEn:"Supply your app’s branding, toolbar controls and content for each route."},{name:"theme / onThemeChange",values:"light | dark | system / callback",description:"تم پوسته را کنترل کنید. در حالت system پوسته با تغییر تنظیمات سیستم، تم را به‌روز می‌کند.",descriptionEn:"Control the shell theme. In “system” mode, the shell updates the theme when the system preference changes."}],accessibility:e.jsxs(e.Fragment,{children:["پیوند «رفتن به محتوا» با ",e.jsx(p,{children:"Tab"})," در دسترس است و هنگام فوکوس دیده می‌شود و با ",e.jsx(p,{children:"Enter"})," از سربرگ و ناوبری عبور می‌کند. در عرض کم، دکمهٔ ناوبری را با ",e.jsx(p,{children:"Enter"})," یا ",e.jsx(p,{children:"Space"})," باز کنید و با ",e.jsx(p,{children:"Tab"})," به عنوان گروه‌ها و پیوندها بروید. ",e.jsx(p,{children:"Escape"})," داخل ناوبریِ باز، آن را می‌بندد و فوکوس را به دکمهٔ ناوبری برمی‌گرداند."]})},"platform-admin-page-shell":{usage:"از این پوسته درون محتوای یک مسیر مدیریتی استفاده کنید. عنوان، توضیح و عملیات صفحه را کنار هم می‌چیند و جایگزین ناوبری اصلی برنامه نیست.",example:b(dt,pt,ut,ft,gt,bt),api:[{name:"title / description / showHeader",values:"string / string / boolean",description:"نام و توضیح صفحه را مشخص کنید و در صورت داشتن عنوان بیرونی، سربرگ داخلی را با showHeader حذف کنید.",descriptionEn:"Provide the page title and description. Set showHeader to false to omit the built-in header if the title already appears elsewhere."},{name:"actions / children",values:"ReactNode",description:"عملیات مربوط به همین صفحه و محتوای اصلی آن را وارد کنید.",descriptionEn:"Provide the actions specific to this page and its main content."}],accessibility:e.jsxs(e.Fragment,{children:["پوسته فوکوس و میان‌بر اضافه نمی‌کند. با ",e.jsx(p,{children:"Tab"})," به عملیات سربرگ و سپس کنترل‌های محتوا بروید. عنوان، نام عملیات و ترتیب کنترل‌ها را متناسب با کار همان صفحه انتخاب کنید."]})}};function Ut({id:r}){return e.jsx(be,{guide:yt[r]})}export{Ut as default};
