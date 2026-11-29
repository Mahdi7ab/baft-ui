import{x as o,j as e,h as $,w,g as q,E as j,f as H}from"./index-bDX4mtkg.js";import{C as P,Q as G,N as F,G as W,S as O,W as V,P as Q,r as U}from"./index-9EkIbFQQ.js";import{D as K}from"./docs-component-guide-BUXIrfyJ.js";import{B as _}from"./tabs-DKvvYGFC.js";import"./toolbar-DfyMbQAm.js";/* empty css                   */const J=[{label:"خلاصه",content:"سفارش ۱۰۴۲ شامل ۳ بسته کاغذ است و آمادهٔ ارسال از انبار تهران است."},{label:"پرداخت",disabled:!0,content:"اطلاعات پرداخت در این نمونه در دسترس نیست."},{label:"ارسال",content:"پیک امروز بین ساعت ۱۴ تا ۱۶ سفارش را از انبار تحویل می‌گیرد."},{label:"یادداشت‌ها",content:"گیرنده درخواست کرده است پیک پیش از تحویل تماس بگیرد."}];function X(){const r=o.useId(),[s,n]=o.useState(0);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"tabs",children:[e.jsx("p",{children:"جزئیات سفارش ۱۰۴۲ را در زبانه‌ها ببینید. زبانهٔ «پرداخت» در این نمونه در دسترس نیست."}),e.jsx(_,{idPrefix:r,label:"بخش‌های سفارش ۱۰۴۲",tabs:J,selectedIndex:s,onSelectedIndexChange:n})]})}const Y=`import {useId, useState} from 'react';\r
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
`,Z=`import {Component, signal} from '@angular/core';\r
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
`,M=[{label:"بسته‌بندی",description:"سه بسته کاغذ آماده است و برچسب سفارش ۱۰۴۲ روی هر بسته نصب شده است."},{label:"هماهنگی پیک",description:"پیک در بازهٔ ۱۴ تا ۱۶ برای دریافت بسته‌ها به انبار تهران می‌آید."},{label:"بازبینی",description:"بسته‌ها و زمان تحویل به پیک را بررسی کنید. تأیید در این نمونه، پیک رزرو نمی‌کند."}];function ee(){const[r,s]=o.useState(0),[n,t]=o.useState(0),d=M.map(({label:p},b)=>({label:p,completed:b<n})),a=M[r],i=r===d.length-1,c=n===d.length;function u(){if(c){s(0),t(0);return}t(p=>Math.max(p,r+1)),i||s(r+1)}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"stepbar",children:[e.jsx("p",{children:"برای هماهنگی ارسال سفارش ۱۰۴۲، هر مرحله را تأیید کنید تا مرحلهٔ بعد در دسترس باشد."}),e.jsx($,{label:"مراحل هماهنگی ارسال",steps:d,linear:!0,selectedIndex:r,onSelectedIndexChange:s}),e.jsxs("p",{role:"status",children:["مرحلهٔ جاری: ",a.label,c?"؛ هماهنگی ارسال در نمونه تکمیل شد.":"."]}),e.jsx("p",{children:a.description}),e.jsx(w,{type:"button",onClick:u,children:c?"شروع دوباره":i?"تأیید نهایی":"تأیید و ادامه"})]})}const re=`import {useState} from 'react';\r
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
`,te=`import {Component, computed, signal} from '@angular/core';\r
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
`,y="#/docs/components/breadcrumb",ae=[{label:"پنل فروش",link:y},{label:"سفارش‌ها",link:y},{label:"ارسال‌های تهران",link:y,disabled:!0},{label:"سفارش ۱۰۴۲",link:y}];function se(){const[r,s]=o.useState("");return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"breadcrumb",children:[e.jsx("p",{children:"پیوندهای مسیر فقط مقصد را در همین پیش‌نمایش نشان می‌دهند. بخش «ارسال‌های تهران» در دسترس نیست."}),e.jsx(q,{items:ae,label:"مسیر سفارش ۱۰۴۲",onItemClick:(n,t)=>{t.preventDefault(),s(n.label)}}),e.jsx("p",{role:"status",children:r?`مقصد انتخاب‌شده: ${r}`:"هنوز پیوندی انتخاب نشده است."})]})}const ne=`import {useState} from 'react';\r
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
`,ie=`import {Component, signal} from '@angular/core';\r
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
`,T=[{id:"box",name:"جعبهٔ مقوایی متوسط",quantity:2,unitPrice:85e3},{id:"tape",name:"چسب بسته‌بندی",quantity:1,unitPrice:6e4}],le=new Intl.NumberFormat("fa-IR"),k=r=>`${le.format(r)} تومان`,oe="برای دیدن اقلام سفارش آزمایشی، سبد خرید را باز کنید.";function ce(){const[r,s]=o.useState(T),[n,t]=o.useState(oe),d=o.useRef(null),a=r.reduce((c,u)=>c+u.unitPrice*u.quantity,0);function i(c){const u=r.find(p=>p.id===c);u&&(d.current?.querySelector("summary")?.focus(),s(p=>p.filter(b=>b.id!==c)),t(`«${u.name}» از سبد حذف شد.`))}return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("div",{ref:d,children:e.jsx(P,{items:r.map(c=>({...c,price:k(c.unitPrice)})),total:`جمع سبد: ${k(a)}`,onRemove:i,onCheckout:()=>t(`جمع سبد آزمایشی ${k(a)} است؛ خریدی ثبت نشد.`)})}),e.jsx("p",{role:"status",children:n}),e.jsx(w,{variant:"secondary",onClick:()=>{s(T),t("اقلام اولیه به سبد آزمایشی برگشتند.")},children:"بازنشانی سبد"})]})}const de=`import {useRef, useState} from 'react';\r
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
`,pe=`import {Component, computed, signal, ViewEncapsulation} from '@angular/core';\r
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
`;function ue(){const r=`quick-access-order-${o.useId()}`,s=o.useRef(null),[n,t]=o.useState(!1),d=`#${r}`,a=[{id:"order",label:"خلاصهٔ سفارش",href:d},{id:"tracking",label:"نمایش کد رهگیری"},{id:"report",label:"گزارش مالی (در دسترس نیست)",disabled:!0}];function i(c){c.type==="auxclick"&&c.button!==1||!(c.target instanceof Element)||c.target.closest("a")?.getAttribute("href")!==d||(c.preventDefault(),c.type==="click"&&s.current?.focus())}return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("div",{onClick:i,onAuxClick:i,children:e.jsx(G,{items:a,onAction:c=>{c.id==="tracking"&&t(!0)}})}),e.jsx("h3",{id:r,ref:s,tabIndex:-1,children:"خلاصهٔ سفارش آزمایشی"}),e.jsx("p",{children:"سفارش ۱۰۲۸ برای مریم کیانی؛ در مسیر تحویل به کرج."}),e.jsx("p",{role:"status",children:n?e.jsxs(e.Fragment,{children:["کد رهگیری آزمایشی: ",e.jsx("bdi",{dir:"ltr",children:"BFT-1028"})]}):"کد رهگیری را از منوی دسترسی سریع ببینید."})]})}const me=`import {useId, useRef, useState, type MouseEvent} from 'react';\r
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
`,he=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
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
`,R=[{id:"shipment",title:"آمادهٔ تحویل به پیک",message:"سفارش ۱۰۲۸ تا ساعت ۱۴ در انبار کرج آمادهٔ تحویل است.",workspaceName:"ارسال",time:"۱۰:۳۰",isRead:!1},{id:"inventory",title:"موجودی چسب بسته‌بندی کم است",message:"تنها ۸ حلقه در انبار مرکزی باقی مانده است.",workspaceName:"انبار",time:"۰۹:۱۵",isRead:!1},{id:"payment",title:"پرداخت سفارش تأیید شد",message:"پرداخت سفارش ۱۰۳۴ ثبت شد و سفارش به صف بسته‌بندی رفت.",workspaceName:"فروش",time:"دیروز",isRead:!0}],fe="انتخاب هر اعلان، همان اعلان را در این نمونه خوانده‌شده می‌کند.";function be(){const[r,s]=o.useState(R),[n,t]=o.useState(fe),d=o.useRef(null);function a(c){s(u=>u.map(p=>p.id===c.id?{...p,isRead:!0}:p)),t(`اعلان «${c.title}» خوانده شد.`)}function i(){d.current?.querySelector("summary")?.focus(),s(c=>c.map(u=>({...u,isRead:!0}))),t("همهٔ اعلان‌های نمونه خوانده شدند.")}return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("div",{ref:d,children:e.jsx(F,{items:r,onSelectItem:a,onMarkAllRead:i})}),e.jsx("p",{role:"status",children:n}),e.jsx(w,{variant:"secondary",onClick:()=>{s(R),t("وضعیت اولیهٔ اعلان‌های نمونه برگشت.")},children:"بازنشانی اعلان‌ها"})]})}const ge=`import {useRef, useState} from 'react';\r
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
`,ve=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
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
`,xe=[{id:"orders",label:"سفارش‌ها",results:[{id:"1024",label:"سفارش ۱۰۲۴؛ فروشگاه آبان",detail:"در انتظار هماهنگی ارسال"},{id:"1026",label:"سفارش ۱۰۲۶؛ کتاب‌فروشی باران",detail:"آمادهٔ ارسال به انبار غرب"}]},{id:"warehouses",label:"انبارها",results:[{id:"west",label:"انبار غرب",detail:"پذیرش بار در شیفت صبح"},{id:"central",label:"انبار مرکزی",detail:"پذیرش بار در دو شیفت"}]}],ye=`
  [data-example="global-search"] .ui-nav { max-inline-size: 26rem; }
  [data-example="global-search"] .ui-nav > .ui-nav-panel {
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;
    margin-block-start: var(--ui-space-2); box-shadow: none;
  }
  [data-example="global-search"] .ui-nav :is(input, button) { min-block-size: var(--ui-control-touch); }
  [data-example="global-search"] .ui-nav input { flex: 1 1 12rem; }
  [data-example="global-search"] .ui-nav-stack button { text-align: start; }
`;function we(){const r=o.useRef(null),[s,n]=o.useState(""),[t,d]=o.useState(!0),[a,i]=o.useState(null),c=j(s.trim()),u=xe.map(m=>({...m,results:m.results.filter(x=>j(`${x.label} ${x.detail}`).includes(c))}));function p(){r.current?.querySelector('input[type="search"]')?.focus()}function b(m){n(m),m||p()}function v(m){i(m),p(),d(!1)}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"global-search",children:[e.jsx("style",{children:ye}),e.jsx("p",{children:"در داده‌های نمونه، «انبار» یا «۱۰۲۴» را جست‌وجو کنید. انتخاب نتیجه مسیر صفحه را تغییر نمی‌دهد."}),e.jsx("div",{ref:r,onKeyDown:m=>{m.key==="Escape"&&(m.preventDefault(),p(),d(!1))},children:e.jsx(W,{label:"جست‌وجوی سفارش و انبار",query:s,groups:u,open:t,prompt:"نام گیرنده، نام انبار یا شمارهٔ سفارش را وارد کنید.",emptyLabel:"نتیجه‌ای یافت نشد. نام یا شمارهٔ دیگری را امتحان کنید.",onQueryChange:b,onOpenChange:d,onSelectResult:v})}),e.jsx("p",{role:"status","data-example-status":"search-selection",children:a&&`نتیجهٔ انتخاب‌شده: ${a.result.label} — ${a.result.detail}`})]})}const ke=`import {useRef, useState} from 'react';\r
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
`,Se=`import {ChangeDetectionStrategy, Component, computed, ElementRef, signal, viewChild, ViewEncapsulation} from '@angular/core';\r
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
`,Ce=[{id:"delivery-tour",label:"راهنمای هماهنگی ارسال",description:"مرور سه مرحلهٔ ثبت زمان تحویل"},{id:"track-order",label:"پیگیری سفارش ۱۰۲۶",description:"نمایش آخرین وضعیت ثبت‌شده"}],g=[{position:1,total:3,title:"سفارش را پیدا کنید",description:"در فهرست سفارش‌ها، شمارهٔ ۱۰۲۴ را جست‌وجو کنید و سفارش فروشگاه آبان را باز کنید."},{position:2,total:3,title:"مقصد و زمان تحویل را تعیین کنید",description:"انبار غرب را به‌عنوان مقصد انتخاب کنید و بازهٔ تحویل را با مسئول انبار هماهنگ کنید."},{position:3,total:3,title:"برنامهٔ ارسال را بازبینی کنید",description:"پیش از ثبت، مقصد و بازهٔ تحویل را بررسی کنید. پس از ثبت، سفارش در فهرست آمادهٔ ارسال دیده می‌شود."}],A="سفارش ۱۰۲۶ آمادهٔ ارسال به انبار غرب است.",je=`
  [data-example="smart-guide-assistant"] .ui-nav { max-inline-size: 26rem; }
  [data-example="smart-guide-assistant"] .ui-nav > .ui-nav-panel {
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;
    margin-block-start: var(--ui-space-2); box-shadow: none;
  }
  [data-example="smart-guide-assistant"] .ui-nav :is(button, input) { min-block-size: var(--ui-control-touch); }
  [data-example="smart-guide-assistant"] .ui-nav input { flex: 1 1 12rem; }
  [data-example="smart-guide-assistant"] .ui-nav-panel > button { text-align: start; }
`;function Ie(){const r=o.useRef(null),s=o.useRef(!1),[n,t]=o.useState(!1),[d,a]=o.useState(!0),[i,c]=o.useState(null),[u,p]=o.useState(""),[b,v]=o.useState("");o.useEffect(()=>{if(!s.current)return;s.current=!1;const f=i===null?".ui-nav-panel > button":'[aria-live="polite"] button';r.current?.querySelector(f)?.focus()},[i]);function m(){r.current?.querySelector("button[aria-expanded]")?.focus()}function x(f){f?a(!1):m(),t(f)}function E(f){f.id==="delivery-tour"?(p(""),s.current=!0,c(0)):p(A)}function D(){i===null||i>=g.length-1||(s.current=i===g.length-2,c(i+1))}function L(){p(i===g.length-1?"مرور مراحل هماهنگی ارسال کامل شد.":"مرور مراحل متوقف شد."),s.current=!0,c(null)}function N(f){p(["1026","وضعیت 1026"].includes(j(f))?A:"این فرمان در نمونه پشتیبانی نمی‌شود. برای پیگیری، «وضعیت ۱۰۲۶» را وارد کنید."),v(""),r.current?.querySelector("form input")?.focus()}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"smart-guide-assistant",children:[e.jsx("style",{children:je}),e.jsx("p",{children:"مراحل هماهنگی ارسال یا وضعیت سفارش را مرور کنید. فرمان «وضعیت ۱۰۲۶» را روی داده‌های نمونه امتحان کنید؛ چیزی به سرور فرستاده نمی‌شود."}),e.jsx("div",{ref:r,children:e.jsx(O,{title:"راهنمای ارسال",open:n,message:u,actions:Ce,welcome:d?"برای هماهنگی ارسال یا پیگیری سفارش ۱۰۲۶، راهنمای ارسال را باز کنید.":"",step:i===null?void 0:g[i],command:b,commandLabel:"فرمان دستیار",closeLabel:"بستن",nextLabel:"مرحلهٔ بعد",finishLabel:i===g.length-1?"پایان راهنما":"خروج از راهنما",onOpenChange:x,onDismissWelcome:()=>{m(),a(!1)},onAction:E,onNextStep:D,onEndTour:L,onCommandChange:v,onSendCommand:N})})]})}const Me=`import {useEffect, useRef, useState} from 'react';\r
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
`,Te=`import {afterNextRender, ChangeDetectionStrategy, Component, ElementRef, inject, Injector, signal, viewChild, ViewEncapsulation} from '@angular/core';\r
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
`,S={orders:{label:"سفارش‌ها",summary:"سفارش‌های منتظر هماهنگی ارسال را مرور کنید."},shipments:{label:"برنامهٔ ارسال",summary:"بازه‌های تحویل ثبت‌شده برای انبارها را مرور کنید."},access:{label:"مدیریت دسترسی‌ها",summary:"این نمای نمونه فقط برای نقش مدیر فضای کاری نمایش داده می‌شود."}},Re=`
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
`;function Ae(){const[r,s]=o.useState(!1),[n,t]=o.useState("orders");function d(i){s(i),!i&&n==="access"&&t("orders")}function a(i){return e.jsx("button",{type:"button","aria-current":n===i?"true":void 0,"data-workspace-view":i,onClick:()=>t(i),children:S[i].label})}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"workspace-menu",children:[e.jsx("style",{children:Re}),e.jsx("p",{children:"در فضای کاری «عملیات ارسال»، نقش مدیر فقط در همین نمونه تغییر می‌کند. این نمایش جایگزین کنترل دسترسی نیست."}),e.jsxs("div",{className:"ui-nav",children:[e.jsxs("label",{className:"workspace-role",children:[e.jsx("input",{type:"checkbox",checked:r,onChange:i=>d(i.currentTarget.checked)}),"نقش مدیر فضای کاری"]}),e.jsxs("nav",{className:"ui-nav-row","aria-label":"گزینه‌های فضای کاری عملیات ارسال",children:[a("orders"),a("shipments"),e.jsx(V,{allowed:r,children:a("access")})]}),e.jsxs("p",{role:"status","data-example-status":"workspace-view",children:[e.jsxs("strong",{children:[S[n].label,":"]})," ",S[n].summary]})]})]})}const ze=`import {useState} from 'react';\r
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
`,Be=`import {ChangeDetectionStrategy, Component, signal} from '@angular/core';\r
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
`,I=[{href:"#shell-demo-overview",label:"نمای کلی",summary:"وضعیت شیفت صبح انبار تهران",rows:["۶ سفارش در حال بسته‌بندی","۳ بسته آمادهٔ تحویل به پیک"]},{href:"#shell-demo-orders",label:"سفارش‌ها",summary:"آخرین سفارش‌های ثبت‌شده در این شیفت",rows:["سفارش ۱۰۴۲، مریم کیانی؛ آمادهٔ ارسال","سفارش ۱۰۴۵، علی رضایی؛ در حال بسته‌بندی"]},{href:"#shell-demo-dispatch",label:"هماهنگی ارسال",summary:"برنامهٔ تحویل بسته‌ها به پیک امروز",rows:["تهران؛ ساعت ۱۴ تا ۱۶","کرج؛ ساعت ۱۶ تا ۱۸"]}],Ee=[{label:"عملیات انبار",links:I}],De=`
  .docs-app-shell-preview { container: app-shell-demo / inline-size; min-inline-size: 0; }
  .docs-app-shell-preview .bf-shell { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); isolation: isolate; }
  /* Light is also selectable inside an otherwise dark host. */
  .docs-app-shell-preview .bf-shell[data-theme='light'] {
    --ui-page: #f8fafc; --ui-surface: #fff; --ui-surface-muted: #f1f5f9;
    --ui-text: #172033; --ui-text-muted: #526176;
    --ui-border: #dbe3ee; --ui-border-strong: #c4d0df;
    --ui-primary: #2563eb; --ui-info: #1e40af; --ui-info-surface: #eff6ff;
  }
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
`;function Le(){const[r,s]=o.useState(I[0]);function n(t){const d=t.target.closest(".bf-shell-side a"),a=I.find(i=>i.href===d?.getAttribute("href"));a&&(t.preventDefault(),!(t.type==="auxclick"||t.ctrlKey||t.metaKey||t.shiftKey||t.altKey)&&(s(a),t.currentTarget.querySelector(".bf-shell-main")?.focus()))}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"app-shell",className:"docs-app-shell-preview",onClick:n,onAuxClick:n,children:[e.jsx("style",{children:De}),e.jsxs(H,{groups:Ee,currentRoute:r.href,navigationLabel:"ناوبری انبار",skipLabel:"رفتن به محتوای نمونه",themeLabel:"حالت تیرهٔ نمونه",brand:e.jsx("strong",{children:"میز عملیات ارسال"}),toolbar:e.jsx("span",{children:"انبار تهران"}),children:[e.jsx("h3",{children:r.label}),e.jsx("p",{children:r.summary}),e.jsx("ul",{children:r.rows.map(t=>e.jsx("li",{children:t},t))})]})]})}const Ne=`import {useState, type MouseEvent} from 'react';\r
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
  /* Light is also selectable inside an otherwise dark host. */\r
  .docs-app-shell-preview .bf-shell[data-theme='light'] {\r
    --ui-page: #f8fafc; --ui-surface: #fff; --ui-surface-muted: #f1f5f9;\r
    --ui-text: #172033; --ui-text-muted: #526176;\r
    --ui-border: #dbe3ee; --ui-border-strong: #c4d0df;\r
    --ui-primary: #2563eb; --ui-info: #1e40af; --ui-info-surface: #eff6ff;\r
  }\r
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
        skipLabel="رفتن به محتوای نمونه" themeLabel="حالت تیرهٔ نمونه"\r
        brand={<strong>میز عملیات ارسال</strong>} toolbar={<span>انبار تهران</span>}>\r
        <h3>{view.label}</h3>\r
        <p>{view.summary}</p>\r
        <ul>{view.rows.map(row => <li key={row}>{row}</li>)}</ul>\r
      </BaftAppShell>\r
    </div>\r
  );\r
}\r
`,$e=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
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
  /* Light is also selectable inside an otherwise dark host. */\r
  .docs-app-shell-preview .bf-shell[data-theme='light'] {\r
    --ui-page: #f8fafc; --ui-surface: #fff; --ui-surface-muted: #f1f5f9;\r
    --ui-text: #172033; --ui-text-muted: #526176;\r
    --ui-border: #dbe3ee; --ui-border-strong: #c4d0df;\r
    --ui-primary: #2563eb; --ui-info: #1e40af; --ui-info-surface: #eff6ff;\r
  }\r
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
        skipLabel="رفتن به محتوای نمونه" themeLabel="حالت تیرهٔ نمونه">\r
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
    if (link?.matches('.bf-shell-skip')) {\r
      // The library normally uses a fragment URL; keep the host router's fragment intact here.\r
      event.preventDefault();\r
      content?.focus();\r
      return;\r
    }\r
    const next = views.find(item => item.href === link?.getAttribute('href'));\r
    if (!next) return;\r
    event.preventDefault();\r
    if (event.type === 'auxclick' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;\r
    this.view.set(next);\r
    content?.focus();\r
  }\r
}\r
`,z="مدیریت ارسال سفارش‌ها",B=[{id:"۱۰۴۲",city:"تهران",recipient:"مریم کیانی",ready:!0},{id:"۱۰۴۵",city:"رشت",recipient:"علی رضایی",ready:!1},{id:"۱۰۴۸",city:"شیراز",recipient:"سارا محمدی",ready:!0}],qe=new Intl.NumberFormat("fa-IR"),He=`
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
`;function Pe(){const[r,s]=o.useState(!0),[n,t]=o.useState(!1),d=n?B.filter(a=>a.ready):B;return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"platform-admin-page-shell",children:[e.jsx("style",{children:He}),e.jsxs("label",{className:"docs-admin-header-option",children:[e.jsx("input",{type:"checkbox",checked:r,onChange:a=>{s(a.currentTarget.checked),t(!1)}}),"نمایش سربرگ صفحه"]}),e.jsxs(Q,{title:z,eyebrow:"",description:"مقصد و وضعیت بسته‌های این نوبت را بررسی کنید.",showHeader:r,icon:e.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",focusable:"false",children:e.jsx("path",{d:"M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5"})}),actions:e.jsx(w,{variant:"secondary",size:"lg","aria-pressed":n,onClick:()=>t(a=>!a),children:"فقط آمادهٔ ارسال"}),children:[!r&&e.jsx("h3",{children:z}),e.jsxs("p",{className:"docs-admin-count",role:"status",children:[qe.format(d.length)," سفارش در فهرست"]}),e.jsx("ul",{className:"docs-admin-orders","aria-label":"سفارش‌های این نوبت",role:"list",children:d.map(({id:a,city:i,recipient:c,ready:u})=>e.jsx("li",{children:e.jsxs("details",{children:[e.jsxs("summary",{children:["سفارش ",e.jsx("bdi",{children:a}),"، ",i,"؛ ",e.jsx("span",{children:u?"آمادهٔ ارسال":"در حال بسته‌بندی"})]}),e.jsxs("p",{children:["گیرنده: ",c]})]})},a))})]})]})}const Ge=`import {useState} from 'react';\r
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
`,Fe=`import {Component, computed, signal, ViewEncapsulation} from '@angular/core';\r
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
`;function h(r,s,n){return{preview:e.jsx("div",{className:"ref-docs-navigation-example",dir:"rtl",children:e.jsx(r,{})}),snippets:[{framework:"React",code:s},{framework:"Angular",code:n}]}}function We(){const[r,s]=o.useState(null),n=r?.contentDocument?.body;o.useLayoutEffect(()=>{if(!r||!n)return;const d=()=>{r.style.height=`${Math.ceil(n.getBoundingClientRect().height)}px`},a=new ResizeObserver(d);return a.observe(n),d(),()=>a.disconnect()},[r,n]);const[t]=o.useState(()=>`<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>نمونهٔ پوستهٔ برنامه</title>
      ${Array.from(document.head.querySelectorAll('style, link[rel="stylesheet"]'),a=>a.outerHTML).join("")}<style>body { margin: 0; } :focus-visible { outline-offset: -2px; }</style></head><body></body></html>`);return e.jsxs(e.Fragment,{children:[e.jsx("iframe",{className:"ref-docs-shell-frame",title:"نمونهٔ پوستهٔ برنامه",srcDoc:t,onLoad:d=>s(d.currentTarget)}),n&&U.createPortal(e.jsx(Le,{}),n)]})}function l({children:r}){return e.jsx("kbd",{lang:"en",dir:"ltr",children:r})}const C=e.jsxs(e.Fragment,{children:["با ",e.jsx(l,{children:"Tab"})," روی عنوان منو بروید. با ",e.jsx(l,{children:"Enter"})," یا ",e.jsx(l,{children:"Space"})," آن را باز و بسته کنید؛ پس از باز شدن، با ",e.jsx(l,{children:"Tab"})," به کنترل‌های فعال بروید. این الگو با کلیدهای جهت‌نما جابه‌جا نمی‌شود و ",e.jsx(l,{children:"Escape"})," آن را نمی‌بندد."]}),Oe={tabs:{usage:"از زبانه‌ها برای جابه‌جایی میان نماهای یک موضوع استفاده کنید. تغییر زبانه محتوای همان صفحه را عوض می‌کند، نه مسیر آن را.",example:h(X,Y,Z),api:[{name:"tabs / label / idPrefix",values:"BaftTabItem[] / string / string",description:"برچسب و محتوای زبانه‌ها، نام گروه و پیشوند یکتای اتصال هر زبانه به پنلش را بدهید."},{name:"selectedIndex / onSelectedIndexChange",values:"number / callback",description:"در حالت کنترل‌شده، شمارهٔ زبانهٔ فعال را در برنامه نگه دارید و با رویداد انتخاب به‌روز کنید."}],accessibility:e.jsxs(e.Fragment,{children:[e.jsx(l,{children:"Tab"})," روی زبانهٔ فعال می‌ایستد. در راست‌به‌چپ، ",e.jsx(l,{children:"ArrowLeft"})," زبانهٔ بعدی و ",e.jsx(l,{children:"ArrowRight"})," زبانهٔ قبلی را هم فوکوس می‌کنند و هم انتخاب؛ در چپ‌به‌راست جهت برعکس است. حرکت از ابتدا و انتها می‌چرخد و زبانهٔ غیرفعال رد می‌شود. ",e.jsx(l,{children:"Home"})," و ",e.jsx(l,{children:"End"})," به اولین و آخرین زبانهٔ فعال می‌روند. ",e.jsx(l,{children:"Tab"})," بعدی وارد پنل می‌شود."]})},stepbar:{usage:"نوار مراحل جای فعلی کاربر را در یک فرایند نشان می‌دهد. اعتبارسنجی و علامت‌دادن مراحل تکمیل‌شده بر عهدهٔ برنامهٔ میزبان است.",example:h(ee,re,te),api:[{name:"steps / linear",values:"BaftStep[] / boolean",description:"مرحله‌های تکمیل‌شده و غیرفعال را مشخص کنید. در حالت خطی، مرحله‌های بعد از نخستین مرحلهٔ ناتمام و قابل انتخاب، در مسیر پیش‌رو قفل می‌شوند."},{name:"selectedIndex / onSelectedIndexChange",values:"number / callback",description:"مرحلهٔ جاری از مدل برنامه خوانده می‌شود. درخواست جابه‌جایی را در برنامه پردازش کنید."}],accessibility:e.jsxs(e.Fragment,{children:["مراحل دکمه‌اند: با ",e.jsx(l,{children:"Tab"})," بین مرحله‌های قابل انتخاب حرکت کنید و با ",e.jsx(l,{children:"Enter"})," یا ",e.jsx(l,{children:"Space"})," یکی را انتخاب کنید. مرحله‌های غیرفعال از ترتیب فوکوس رد می‌شوند و مرحلهٔ جاری با ",e.jsx("code",{dir:"ltr",children:'aria-current="step"'})," مشخص است."]})},breadcrumb:{usage:"مسیر صفحه به کاربر می‌گوید کجاست و از کدام پیوند می‌تواند به سطح بالاتر برگردد. در نمونه، انتخاب پیوند فقط نام مقصد را نشان می‌دهد.",example:h(se,ne,ie),api:[{name:"items / label",values:"BaftBreadcrumbItem[] / string",description:"سطوح مسیر را از کلی به جزئی و با نام قابل فهم در یک ناحیهٔ ناوبری مشخص کنید."},{name:"clickableLastItem / onItemClick",values:"boolean / callback",description:"به‌طور پیش‌فرض آخرین بخش متن است. اگر مسیریاب دارید، فعال‌شدن پیوند را با رفتار عادی پیوند هماهنگ کنید."}],accessibility:e.jsxs(e.Fragment,{children:["با ",e.jsx(l,{children:"Tab"})," بین پیوندها جابه‌جا شوید و با ",e.jsx(l,{children:"Enter"})," یکی را باز کنید. جداکننده‌ها به فناوری کمکی اعلام نمی‌شوند. بخش جاری به‌طور پیش‌فرض پیوند نیست و ",e.jsx("code",{dir:"ltr",children:'aria-current="page"'})," دارد."]})},"cart-menu":{usage:"سبد را برای مرور سریع اقلام و اجرای عملیات مربوط به آن باز کنید. تعداد از جمع تعداد اقلام به دست می‌آید؛ مبلغ کل و عملیات خرید را برنامهٔ میزبان تعیین می‌کند.",example:h(ce,de,pe),api:[{name:"items / total",values:"CartMenuItem[] / string",description:"نام، تعداد و قیمت نمایشی هر قلم را همراه مبلغ کل قالب‌بندی‌شده بدهید."},{name:"onRemove / onCheckout",values:"callbacks",description:"شناسهٔ قلم حذف‌شده یا درخواست مشاهدهٔ سبد را دریافت کنید؛ خود کامپوننت دادهٔ سبد را تغییر نمی‌دهد."}],accessibility:e.jsxs(e.Fragment,{children:[C," نام دسترس‌پذیر دکمهٔ حذف شامل نام همان قلم است. در نمونه، پس از حذف قلم، فوکوس به عنوان سبد برمی‌گردد تا روی دکمه‌ای که دیگر وجود ندارد نماند."]})},"quick-access-menu":{usage:"کارهای پرتکرار را در دسترسی سریع قرار دهید. مقصد قابل بازکردن پیوند است؛ عملی که در نمای فعلی انجام می‌شود دکمه است.",example:h(ue,me,he),api:[{name:"items",values:"QuickAccessItem[]",description:"با href یک پیوند بسازید و با disabled میان‌بر موقتاً ناموجود را غیرفعال کنید."},{name:"onAction",values:"(item) => void",description:"عملیات میان‌برِ بدون پیوند را در برنامه انجام دهید."}],accessibility:e.jsxs(e.Fragment,{children:[C," پیوند با ",e.jsx(l,{children:"Enter"})," و دکمه با ",e.jsx(l,{children:"Enter"})," یا ",e.jsx(l,{children:"Space"})," فعال می‌شود. گزینهٔ غیرفعال در ترتیب فوکوس نیست."]})},"notification-menu":{usage:"اعلان‌های اخیر و شمار خوانده‌نشده‌ها را نشان دهید. انتخاب اعلان و ثبت خواندن همه، وضعیت را از طریق برنامهٔ میزبان تغییر می‌دهد.",example:h(be,ge,ve),api:[{name:"items / unreadCount / loading",values:"NotificationItem[] / number / boolean",description:"شمار از اقلام خوانده‌نشده محاسبه می‌شود، مگر اینکه شمار کل جداگانه داده شود؛ بارگیری هم وضعیت جداگانه‌ای دارد."},{name:"onSelectItem / onMarkAllRead",values:"callbacks",description:"آیتم انتخاب‌شده یا درخواست خواندن همه را بگیرید و فهرست ورودی را به‌روز کنید."}],accessibility:e.jsxs(e.Fragment,{children:[C," خوانده‌نشده‌بودن اعلان علاوه بر شمار، در متن هر اعلان هم مشخص می‌شود. در نمونه، با «خواندن همه» خود دکمه حذف می‌شود و فوکوس به عنوان اعلان‌ها برمی‌گردد."]})},"global-search":{usage:"نتیجه‌های جست‌وجو را بر اساس نوع داده گروه‌بندی کنید. فیلتر، درخواست شبکه یا بازکردن نتیجه به برنامهٔ میزبان مربوط است؛ این نمونه فقط دادهٔ محلی دارد.",example:h(we,ke,Se),api:[{name:"query / groups / loading",values:"string / SearchGroup[] / boolean",description:"متن جست‌وجو و گروه‌های حاصل را به کامپوننت بدهید. برای دادهٔ راه‌دور، وضعیت بارگیری را جدا نگه دارید."},{name:"open / onOpenChange",values:"boolean / callback",description:"باز بودن نتیجه‌ها را کنترل کنید؛ فوکوس و تایپ در ورودی درخواست بازشدن، و Escape و خروج فوکوس درخواست بسته‌شدن می‌دهند."},{name:"onQueryChange / onSelectResult",values:"callbacks",description:"رشتهٔ جدید یا نتیجهٔ انتخاب‌شده همراه شناسهٔ گروه را دریافت کنید."}],accessibility:e.jsxs(e.Fragment,{children:["نتیجه‌ها با کلیدهای جهت‌نما انتخاب نمی‌شوند. از فیلد با ",e.jsx(l,{children:"Tab"})," به دکمهٔ پاک‌کردن و سپس به دکمه‌های نتیجه بروید؛ با ",e.jsx(l,{children:"Enter"})," یا ",e.jsx(l,{children:"Space"})," دکمهٔ نتیجه را فعال کنید.",e.jsx(l,{children:"Escape"})," درخواست بستن نتیجه‌ها را می‌دهد. در نمونه، بستن با این کلید یا انتخاب یک نتیجه، فوکوس را به فیلد برمی‌گرداند."]})},"smart-guide-assistant":{usage:"از راهنما برای ارائهٔ کارهای پیشنهادی و معرفی مرحله‌به‌مرحلهٔ یک فرایند استفاده کنید. این نمونه محلی است و فرمانی به سرویس خارجی ارسال نمی‌شود.",example:h(Ie,Me,Te),api:[{name:"open / actions / step",values:"boolean / GuideAction[] / GuideStep",description:"در حالت باز، یا گزینه‌های پیشنهادی یا یک مرحلهٔ مشخص را نشان دهید. ترتیب مراحل در برنامه نگه داشته می‌شود."},{name:"onOpenChange / onNextStep / onSendCommand",values:"callbacks",description:"باز و بسته شدن، مرحلهٔ بعد و ثبت فرمان را در برنامه مدیریت کنید."}],accessibility:e.jsxs(e.Fragment,{children:["با ",e.jsx(l,{children:"Enter"})," یا ",e.jsx(l,{children:"Space"})," راهنما را باز کنید، با ",e.jsx(l,{children:"Tab"})," به دکمهٔ بستن یا کنترل‌های داخل آن بروید و با ",e.jsx(l,{children:"Enter"})," در فیلد فرمانِ پر، آن را ثبت کنید. پنل مودال نیست؛ فوکوس را به دام نمی‌اندازد و میان‌بر ",e.jsx(l,{children:"Escape"})," ندارد. در نمونه، دکمهٔ «بستن» فوکوس را به دکمهٔ بازکننده برمی‌گرداند."]})},"workspace-menu":{usage:"این کامپوننت یک منوی آماده نیست. دور گزینه‌های وابسته به دسترسی قرار می‌گیرد و محتوای غیرمجاز را از رابط حذف می‌کند؛ کنترل واقعی دسترسی باید خارج از رابط هم اعمال شود.",example:h(Ae,ze,Be),api:[{name:"allowed / children",values:"boolean / ReactNode",description:"در React محتوای غیرمجاز رندر نمی‌شود. در Angular، دستور appWorkspaceMenu آن را با display: none پنهان می‌کند، اما عنصر در DOM می‌ماند."}],accessibility:e.jsxs(e.Fragment,{children:["با ",e.jsx(l,{children:"Tab"})," فقط به کنترل‌های نمایش‌داده‌شده می‌رسید. قطعهٔ شرطی نه توقف فوکوس اضافه می‌کند، نه میان‌بر جهت‌نما؛ کلید فعال‌سازی به نوع پیوند یا دکمهٔ داخل آن بستگی دارد."]})},"app-shell":{usage:"پوستهٔ برنامه، ناوبری اصلی، نوار بالا و محتوای مسیر جاری را کنار هم قرار می‌دهد. در نمونه می‌توانید بخش جاری را عوض کنید، بدون اینکه صفحهٔ مستندات تغییر کند.",example:h(We,Ne,$e),api:[{name:"groups / currentRoute",values:"BaftShellGroup[] / string",description:"پیوندها را گروه‌بندی کنید و نشانی دقیق مسیر جاری را بدهید تا پیوند مناسب به‌عنوان صفحهٔ جاری مشخص شود."},{name:"brand / toolbar / children",values:"ReactNode",description:"نشان، کنترل‌های نوار بالا و محتوای هر مسیر را از برنامه وارد کنید."},{name:"theme / onThemeChange",values:"light | dark / callback",description:"در صورت نیاز، حالت روشن یا تیره را از برنامه کنترل کنید."}],accessibility:e.jsxs(e.Fragment,{children:["پیوند «رفتن به محتوا» با ",e.jsx(l,{children:"Tab"})," در دسترس است و هنگام فوکوس دیده می‌شود و با ",e.jsx(l,{children:"Enter"})," از سربرگ و ناوبری عبور می‌کند. در عرض کم، دکمهٔ ناوبری را با ",e.jsx(l,{children:"Enter"})," یا ",e.jsx(l,{children:"Space"})," باز کنید و با ",e.jsx(l,{children:"Tab"})," به عنوان گروه‌ها و پیوندها بروید. ",e.jsx(l,{children:"Escape"})," داخل ناوبریِ باز، آن را می‌بندد و فوکوس را به دکمهٔ ناوبری برمی‌گرداند."]})},"platform-admin-page-shell":{usage:"از این پوسته درون محتوای یک مسیر مدیریتی استفاده کنید. عنوان، توضیح و عملیات صفحه را کنار هم می‌چیند و جایگزین ناوبری اصلی برنامه نیست.",example:h(Pe,Ge,Fe),api:[{name:"title / description / showHeader",values:"string / string / boolean",description:"نام و توضیح صفحه را مشخص کنید و در صورت داشتن عنوان بیرونی، سربرگ داخلی را با showHeader حذف کنید."},{name:"actions / children",values:"ReactNode",description:"عملیات مربوط به همین صفحه و محتوای اصلی آن را وارد کنید."}],accessibility:e.jsxs(e.Fragment,{children:["پوسته فوکوس و میان‌بر اضافه نمی‌کند. با ",e.jsx(l,{children:"Tab"})," به عملیات سربرگ و سپس کنترل‌های محتوا بروید. عنوان، نام عملیات و ترتیب کنترل‌ها را متناسب با کار همان صفحه انتخاب کنید."]})}};function Xe({id:r}){return e.jsx(K,{guide:Oe[r]})}export{Xe as default};
