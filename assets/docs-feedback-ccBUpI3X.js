import{r as a,j as e,B as d,o as N,n as w,m as k,l as z,k as T,I as S,h as L,M as P}from"./index-DVBAIjbM.js";import{a as H,e as V,n as K,b as G}from"./docs-carousel-drawer-CAmSlCJX.js";import{f as _,p as Y}from"./docs-transfer-filter-CRNT_lC9.js";import{e as Q}from"./docs-extra-oJwpi0eJ.js";import{m as W}from"./docs-more-DORex8v9.js";import{D as Z}from"./docs-component-guide-CfLqguxu.js";import{p as J}from"./docs-workflow-api-DwRoVNFa.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import"./index-wueXaWri.js";import{B as M,b as O,c as q,C as $,N as I,a as F,S as A}from"./busy-BiQEZZdw.js";import{T as U}from"./toast-CTmvtS95.js";/* empty css                       *//* empty css                   */import"./notification-inbox-BNtuiLV4.js";import"./drawer-DwueMb9T.js";import"./control-locale-D8vC6jRV.js";import"./tabs-DYBoRfFy.js";import"./filter-bar-Bw_mo0Kp.js";import"./filter-bar-Ch5ulJGX.js";import"./anchored-panel-D2T039uY.js";import"./progress-ring-BG92tIvz.js";import"./progress-ring-Ba13ejUI.js";import"./tooltip-C3jt_xRG.js";import"./tooltip-XoCbpBmF.js";import"./tabs-DJGkKCeE.js";const X=`
  [data-demo="splash"] .bf-shell-splash { min-block-size: 7rem; }
  [data-demo="splash"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface); text-align: center;
  }
  [data-demo="splash"] .workspace {
    box-sizing: border-box; min-block-size: 7rem; display: grid; place-content: center;
    padding: var(--ui-space-3) var(--ui-space-4);
  }
`;function ee(){const[t,r]=a.useState(!1);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"splash","data-demo":"splash","data-state":t?"loading":"ready",children:[e.jsx("style",{children:X}),e.jsx(d,{variant:"secondary",size:"lg","data-action":t?"hide":"show",onClick:()=>r(i=>!i),children:t?"پایان راه‌اندازی نمونه":"نمایش صفحهٔ آغازین"}),e.jsx("div",{"data-panel":!0,children:t?e.jsxs(N,{children:[e.jsx("strong",{children:"میز ارسال بافت"}),e.jsx("span",{children:"در حال خواندن تنظیمات انبار…"})]}):e.jsxs("div",{className:"workspace",children:[e.jsx("strong",{children:"میز ارسال بافت"}),e.jsx("span",{children:"انبار تهران · نوبت بعدازظهر"})]})}),e.jsx("p",{className:"bf-support",role:"status",children:t?"راه‌اندازی میز ارسال آغاز شد.":"میز ارسال آماده است."})]})}const te=`import {useState} from 'react';\r
import {BaftSplash, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/shell.css';\r
\r
const exampleStyles = \`\r
  [data-demo="splash"] .bf-shell-splash { min-block-size: 7rem; }\r
  [data-demo="splash"] [data-panel] {\r
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;\r
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
    background: var(--ui-surface); text-align: center;\r
  }\r
  [data-demo="splash"] .workspace {\r
    box-sizing: border-box; min-block-size: 7rem; display: grid; place-content: center;\r
    padding: var(--ui-space-3) var(--ui-space-4);\r
  }\r
\`;\r
\r
export function SplashDemo() {\r
  const [loading, setLoading] = useState(false);\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="splash" data-demo="splash" data-state={loading ? 'loading' : 'ready'}>\r
      <style>{exampleStyles}</style>\r
      <Button variant="secondary" size="lg" data-action={loading ? 'hide' : 'show'}\r
        onClick={() => setLoading(value => !value)}>\r
        {loading ? 'پایان راه‌اندازی نمونه' : 'نمایش صفحهٔ آغازین'}\r
      </Button>\r
      <div data-panel>\r
        {loading ? (\r
          // The library splash defaults to viewport height. Only this preview uses a shorter frame.\r
          <BaftSplash><strong>میز ارسال بافت</strong><span>در حال خواندن تنظیمات انبار…</span></BaftSplash>\r
        ) : (\r
          <div className="workspace">\r
            <strong>میز ارسال بافت</strong>\r
            <span>انبار تهران · نوبت بعدازظهر</span>\r
          </div>\r
        )}\r
      </div>\r
      <p className="bf-support" role="status">{loading ? 'راه‌اندازی میز ارسال آغاز شد.' : 'میز ارسال آماده است.'}</p>\r
    </div>\r
  );\r
}\r
`,re=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
import {BaftSplash, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/shell.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-splash-demo',\r
  standalone: true,\r
  imports: [BaftSplash, UiButtonComponent],\r
  // The public splash defaults to viewport height. Only this preview uses a shorter frame.\r
  encapsulation: ViewEncapsulation.None,\r
  styles: \`\r
    [data-demo="splash"] .bf-shell-splash { min-block-size: 7rem; }\r
    [data-demo="splash"] [data-panel] {\r
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;\r
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
      background: var(--ui-surface); text-align: center;\r
    }\r
    [data-demo="splash"] .workspace {\r
      box-sizing: border-box; min-block-size: 7rem; display: grid; place-content: center;\r
      padding: var(--ui-space-3) var(--ui-space-4);\r
    }\r
    [data-demo="splash"] .startup-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }\r
  \`,\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="splash" data-demo="splash" [attr.data-state]="loading() ? 'loading' : 'ready'">\r
      <button app-button variant="secondary" size="lg" [attr.data-action]="loading() ? 'hide' : 'show'"\r
        (click)="toggle()">\r
        {{ loading() ? 'پایان راه‌اندازی نمونه' : 'نمایش صفحهٔ آغازین' }}\r
      </button>\r
      <div data-panel>\r
        @if (loading()) {\r
          <baft-splash><strong>میز ارسال بافت</strong><span>در حال خواندن تنظیمات انبار…</span></baft-splash>\r
        } @else {\r
          <div class="workspace">\r
            <strong>میز ارسال بافت</strong>\r
            <span>انبار تهران · نوبت بعدازظهر</span>\r
          </div>\r
        }\r
      </div>\r
      <p class="startup-status" role="status">{{ loading() ? 'راه‌اندازی میز ارسال آغاز شد.' : 'میز ارسال آماده است.' }}</p>\r
    </div>\r
  \`,\r
})\r
export class SplashDemoComponent {\r
  readonly loading = signal(false);\r
\r
  toggle() {\r
    this.loading.update(value => !value);\r
  }\r
}\r
`,ae=`
  [data-demo="splash"] .bf-shell-splash { min-block-size: 7rem; }
  [data-demo="splash"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface); text-align: center;
  }
  [data-demo="splash"] .workspace {
    box-sizing: border-box; min-block-size: 7rem; display: grid; place-content: center;
    padding: var(--ui-space-3) var(--ui-space-4);
  }
`;function ie(){const[t,r]=a.useState(!1);return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"splash","data-demo":"splash","data-state":t?"loading":"ready",children:[e.jsx("style",{children:ae}),e.jsx(d,{variant:"secondary",size:"lg","data-action":t?"hide":"show",onClick:()=>r(i=>!i),children:t?"Finish sample startup":"Show splash screen"}),e.jsx("div",{"data-panel":!0,children:t?e.jsxs(N,{children:[e.jsx("strong",{children:"Baft Shipping Desk"}),e.jsx("span",{children:"Loading warehouse settings…"})]}):e.jsxs("div",{className:"workspace",children:[e.jsx("strong",{children:"Baft Shipping Desk"}),e.jsx("span",{children:"Tehran warehouse · Afternoon shift"})]})}),e.jsx("p",{className:"bf-support",role:"status",children:t?"The shipping desk is starting.":"The shipping desk is ready."})]})}const oe=`import {useState} from 'react';\r
import {BaftSplash, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/shell.css';\r
\r
const exampleStyles = \`\r
  [data-demo="splash"] .bf-shell-splash { min-block-size: 7rem; }\r
  [data-demo="splash"] [data-panel] {\r
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;\r
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
    background: var(--ui-surface); text-align: center;\r
  }\r
  [data-demo="splash"] .workspace {\r
    box-sizing: border-box; min-block-size: 7rem; display: grid; place-content: center;\r
    padding: var(--ui-space-3) var(--ui-space-4);\r
  }\r
\`;\r
\r
export function SplashDemo() {\r
  const [loading, setLoading] = useState(false);\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="splash" data-demo="splash" data-state={loading ? 'loading' : 'ready'}>\r
      <style>{exampleStyles}</style>\r
      <Button variant="secondary" size="lg" data-action={loading ? 'hide' : 'show'}\r
        onClick={() => setLoading(value => !value)}>\r
        {loading ? 'Finish sample startup' : 'Show splash screen'}\r
      </Button>\r
      <div data-panel>\r
        {loading ? (\r
          // The library splash defaults to viewport height. Only this preview uses a shorter frame.\r
          <BaftSplash><strong>Baft Shipping Desk</strong><span>Loading warehouse settings…</span></BaftSplash>\r
        ) : (\r
          <div className="workspace">\r
            <strong>Baft Shipping Desk</strong>\r
            <span>Tehran warehouse · Afternoon shift</span>\r
          </div>\r
        )}\r
      </div>\r
      <p className="bf-support" role="status">{loading ? 'The shipping desk is starting.' : 'The shipping desk is ready.'}</p>\r
    </div>\r
  );\r
}\r
`,se=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
import {BaftSplash, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/shell.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-splash-demo',\r
  standalone: true,\r
  imports: [BaftSplash, UiButtonComponent],\r
  // The public splash defaults to viewport height. Only this preview uses a shorter frame.\r
  encapsulation: ViewEncapsulation.None,\r
  styles: \`\r
    [data-demo="splash"] .bf-shell-splash { min-block-size: 7rem; }\r
    [data-demo="splash"] [data-panel] {\r
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;\r
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
      background: var(--ui-surface); text-align: center;\r
    }\r
    [data-demo="splash"] .workspace {\r
      box-sizing: border-box; min-block-size: 7rem; display: grid; place-content: center;\r
      padding: var(--ui-space-3) var(--ui-space-4);\r
    }\r
    [data-demo="splash"] .startup-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }\r
  \`,\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="splash" data-demo="splash" [attr.data-state]="loading() ? 'loading' : 'ready'">\r
      <button app-button variant="secondary" size="lg" [attr.data-action]="loading() ? 'hide' : 'show'"\r
        (click)="toggle()">\r
        {{ loading() ? 'Finish sample startup' : 'Show splash screen' }}\r
      </button>\r
      <div data-panel>\r
        @if (loading()) {\r
          <baft-splash><strong>Baft Shipping Desk</strong><span>Loading warehouse settings…</span></baft-splash>\r
        } @else {\r
          <div class="workspace">\r
            <strong>Baft Shipping Desk</strong>\r
            <span>Tehran warehouse · Afternoon shift</span>\r
          </div>\r
        }\r
      </div>\r
      <p class="startup-status" role="status">{{ loading() ? 'The shipping desk is starting.' : 'The shipping desk is ready.' }}</p>\r
    </div>\r
  \`,\r
})\r
export class SplashDemoComponent {\r
  readonly loading = signal(false);\r
\r
  toggle() {\r
    this.loading.update(value => !value);\r
  }\r
}\r
`,ne=`
  [data-demo="loading-bar"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface);
  }
  [data-demo="loading-bar"] fieldset[data-panel] {
    display: grid; gap: var(--ui-space-3); padding: var(--ui-space-4); margin-inline: 0;
  }
  [data-demo="loading-bar"] fieldset[data-panel] legend { padding-inline: var(--ui-space-2); }
  [data-demo="loading-bar"] fieldset[data-panel] button { justify-self: start; max-inline-size: 100%; }
  [data-demo="loading-bar"] .shipment-label, [data-demo="loading-bar"] .shipment-row {
    display: block; margin: 0; padding: var(--ui-space-2) var(--ui-space-3);
  }
  [data-demo="loading-bar"] .progress-slot {
    min-block-size: .25rem; background: var(--ui-surface-muted);
  }
`;function le(){const[t,r]=a.useState(!1),[i,o]=a.useState(null),s=3,n="در حال تازه‌سازی فهرست مرسوله‌ها";return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"loading-bar","data-demo":"loading-bar","data-state":t?"loading":"idle",children:[e.jsx("style",{children:ne}),e.jsx(d,{variant:"secondary",size:"lg","data-action":"toggle",onClick:()=>r(l=>!l),children:t?"پایان تازه‌سازی نمونه":"تازه‌سازی فهرست نمونه"}),e.jsxs("div",{"data-panel":!0,children:[e.jsx("strong",{className:"shipment-label",children:"مرسوله‌های نوبت بعدازظهر"}),e.jsx("div",{className:"progress-slot",children:t&&e.jsx(w,{label:n})}),e.jsxs("p",{className:"shipment-row","aria-busy":t,children:["سفارش ",e.jsx("bdi",{children:"۱۰۴۲"})," · سه بسته آمادهٔ ارسال"]})]}),e.jsx("p",{className:"bf-support",role:"status",children:t?`${n}…`:"فهرست مرسوله‌ها آماده است."}),e.jsxs("fieldset",{"data-panel":!0,children:[e.jsx("legend",{children:"ثبت سه مرسوله با تعداد مشخص"}),e.jsx(d,{variant:"secondary","data-action":"advance",onClick:()=>o(l=>l===null||l===s?0:l+1),children:i===null?"شروع ثبت مرسوله‌ها":i===s?"شروع دوبارهٔ ثبت":"ثبت یک مرسوله"}),e.jsx("div",{className:"progress-slot",children:i!==null&&e.jsx(w,{label:"پیشرفت ثبت مرسوله‌ها",value:i,max:s})}),e.jsx("p",{className:"bf-support",role:"status",children:i===null?"ثبت هنوز شروع نشده است.":`${i.toLocaleString("fa")} از ${s.toLocaleString("fa")} مرسوله ثبت شد.`})]})]})}const de=`import {useState} from 'react';\r
import {BaftLoadingBar, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/shell.css';\r
\r
const exampleStyles = \`\r
  [data-demo="loading-bar"] [data-panel] {\r
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;\r
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
    background: var(--ui-surface);\r
  }\r
  [data-demo="loading-bar"] fieldset[data-panel] {\r
    display: grid; gap: var(--ui-space-3); padding: var(--ui-space-4); margin-inline: 0;\r
  }\r
  [data-demo="loading-bar"] fieldset[data-panel] legend { padding-inline: var(--ui-space-2); }\r
  [data-demo="loading-bar"] fieldset[data-panel] button { justify-self: start; max-inline-size: 100%; }\r
  [data-demo="loading-bar"] .shipment-label, [data-demo="loading-bar"] .shipment-row {\r
    display: block; margin: 0; padding: var(--ui-space-2) var(--ui-space-3);\r
  }\r
  [data-demo="loading-bar"] .progress-slot {\r
    min-block-size: .25rem; background: var(--ui-surface-muted);\r
  }\r
\`;\r
\r
export function LoadingBarDemo() {\r
  const [loading, setLoading] = useState(false);\r
  const [completed, setCompleted] = useState<number | null>(null);\r
  const total = 3;\r
  const label = 'در حال تازه‌سازی فهرست مرسوله‌ها';\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="loading-bar" data-demo="loading-bar" data-state={loading ? 'loading' : 'idle'}>\r
      <style>{exampleStyles}</style>\r
      <Button variant="secondary" size="lg" data-action="toggle" onClick={() => setLoading(value => !value)}>\r
        {loading ? 'پایان تازه‌سازی نمونه' : 'تازه‌سازی فهرست نمونه'}\r
      </Button>\r
      <div data-panel>\r
        <strong className="shipment-label">مرسوله‌های نوبت بعدازظهر</strong>\r
        <div className="progress-slot">{loading && <BaftLoadingBar label={label} />}</div>\r
        <p className="shipment-row" aria-busy={loading}>سفارش <bdi>۱۰۴۲</bdi> · سه بسته آمادهٔ ارسال</p>\r
      </div>\r
      <p className="bf-support" role="status">{loading ? \`\${label}…\` : 'فهرست مرسوله‌ها آماده است.'}</p>\r
      <fieldset data-panel>\r
        <legend>ثبت سه مرسوله با تعداد مشخص</legend>\r
        <Button variant="secondary" data-action="advance" onClick={() => setCompleted(count => count === null || count === total ? 0 : count + 1)}>\r
          {completed === null ? 'شروع ثبت مرسوله‌ها' : completed === total ? 'شروع دوبارهٔ ثبت' : 'ثبت یک مرسوله'}\r
        </Button>\r
        <div className="progress-slot">{completed !== null && <BaftLoadingBar label="پیشرفت ثبت مرسوله‌ها" value={completed} max={total} />}</div>\r
        <p className="bf-support" role="status">{completed === null ? 'ثبت هنوز شروع نشده است.' :\r
          \`\${completed.toLocaleString('fa')} از \${total.toLocaleString('fa')} مرسوله ثبت شد.\`}</p>\r
      </fieldset>\r
    </div>\r
  );\r
}\r
`,ce=`import {Component, signal} from '@angular/core';\r
import {BaftLoadingBar, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/shell.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-loading-bar-demo',\r
  standalone: true,\r
  imports: [BaftLoadingBar, UiButtonComponent],\r
  styles: \`\r
    [data-panel] {\r
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;\r
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
      background: var(--ui-surface);\r
    }\r
    fieldset[data-panel] {\r
      display: grid; gap: var(--ui-space-3); padding: var(--ui-space-4); margin-inline: 0;\r
    }\r
    fieldset[data-panel] legend { padding-inline: var(--ui-space-2); }\r
    fieldset[data-panel] button { justify-self: start; max-inline-size: 100%; }\r
    .shipment-label, .shipment-row { display: block; margin: 0; padding: var(--ui-space-2) var(--ui-space-3); }\r
    .progress-slot { min-block-size: .25rem; background: var(--ui-surface-muted); }\r
    .loading-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }\r
  \`,\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="loading-bar" data-demo="loading-bar" [attr.data-state]="loading() ? 'loading' : 'idle'">\r
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle()">\r
        {{ loading() ? 'پایان تازه‌سازی نمونه' : 'تازه‌سازی فهرست نمونه' }}\r
      </button>\r
      <div data-panel>\r
        <strong class="shipment-label">مرسوله‌های نوبت بعدازظهر</strong>\r
        <div class="progress-slot">@if (loading()) { <baft-loading-bar [label]="label" /> }</div>\r
        <p class="shipment-row" [attr.aria-busy]="loading()">سفارش <bdi>۱۰۴۲</bdi> · سه بسته آمادهٔ ارسال</p>\r
      </div>\r
      <p class="loading-status" role="status">{{ loading() ? label + '…' : 'فهرست مرسوله‌ها آماده است.' }}</p>\r
      <fieldset data-panel>\r
        <legend>ثبت سه مرسوله با تعداد مشخص</legend>\r
        <button type="button" app-button variant="secondary" data-action="advance" (click)="advance()">\r
          {{ completed() === null ? 'شروع ثبت مرسوله‌ها' : completed() === total ? 'شروع دوبارهٔ ثبت' : 'ثبت یک مرسوله' }}\r
        </button>\r
        <div class="progress-slot">@if (completed() !== null) {\r
          <baft-loading-bar label="پیشرفت ثبت مرسوله‌ها" [value]="completed()" [max]="total" />\r
        }</div>\r
        <p class="loading-status" role="status">@if (completed() === null) {ثبت هنوز شروع نشده است.} @else {\r
          {{ completed()?.toLocaleString('fa') }} از {{ total.toLocaleString('fa') }} مرسوله ثبت شد.\r
        }</p>\r
      </fieldset>\r
    </div>\r
  \`,\r
})\r
export class LoadingBarDemoComponent {\r
  readonly loading = signal(false);\r
  readonly label = 'در حال تازه‌سازی فهرست مرسوله‌ها';\r
\r
  readonly completed = signal<number | null>(null);\r
  readonly total = 3;\r
\r
  advance() {\r
    this.completed.update(count => count === null || count === this.total ? 0 : count + 1);\r
  }\r
\r
  toggle() {\r
    this.loading.update(value => !value);\r
  }\r
}\r
`,ue=`
  [data-demo="loading-bar"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface);
  }
  [data-demo="loading-bar"] fieldset[data-panel] {
    display: grid; gap: var(--ui-space-3); padding: var(--ui-space-4); margin-inline: 0;
  }
  [data-demo="loading-bar"] fieldset[data-panel] legend { padding-inline: var(--ui-space-2); }
  [data-demo="loading-bar"] fieldset[data-panel] button { justify-self: start; max-inline-size: 100%; }
  [data-demo="loading-bar"] .shipment-label, [data-demo="loading-bar"] .shipment-row {
    display: block; margin: 0; padding: var(--ui-space-2) var(--ui-space-3);
  }
  [data-demo="loading-bar"] .progress-slot {
    min-block-size: .25rem; background: var(--ui-surface-muted);
  }
`;function pe(){const[t,r]=a.useState(!1),[i,o]=a.useState(null),s=3,n="Refreshing shipments";return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"loading-bar","data-demo":"loading-bar","data-state":t?"loading":"idle",children:[e.jsx("style",{children:ue}),e.jsx(d,{variant:"secondary",size:"lg","data-action":"toggle",onClick:()=>r(l=>!l),children:t?"Finish sample refresh":"Refresh sample list"}),e.jsxs("div",{"data-panel":!0,children:[e.jsx("strong",{className:"shipment-label",children:"Afternoon shipments"}),e.jsx("div",{className:"progress-slot",children:t&&e.jsx(w,{label:n})}),e.jsxs("p",{className:"shipment-row","aria-busy":t,children:["Order ",e.jsx("bdi",{children:"1042"})," · three packages ready to ship"]})]}),e.jsx("p",{className:"bf-support",role:"status",children:t?`${n}…`:"The shipment list is ready."}),e.jsxs("fieldset",{"data-panel":!0,children:[e.jsx("legend",{children:"Register three shipments and track progress"}),e.jsx(d,{variant:"secondary","data-action":"advance",onClick:()=>o(l=>l===null||l===s?0:l+1),children:i===null?"Start registering shipments":i===s?"Restart registration":"Register one shipment"}),e.jsx("div",{className:"progress-slot",children:i!==null&&e.jsx(w,{label:"Shipment registration progress",value:i,max:s})}),e.jsx("p",{className:"bf-support",role:"status",children:i===null?"Registration has not started yet.":`${i.toLocaleString("en")} of ${s.toLocaleString("en")} shipments registered.`})]})]})}const me=`import {useState} from 'react';\r
import {BaftLoadingBar, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/shell.css';\r
\r
const exampleStyles = \`\r
  [data-demo="loading-bar"] [data-panel] {\r
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;\r
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
    background: var(--ui-surface);\r
  }\r
  [data-demo="loading-bar"] fieldset[data-panel] {\r
    display: grid; gap: var(--ui-space-3); padding: var(--ui-space-4); margin-inline: 0;\r
  }\r
  [data-demo="loading-bar"] fieldset[data-panel] legend { padding-inline: var(--ui-space-2); }\r
  [data-demo="loading-bar"] fieldset[data-panel] button { justify-self: start; max-inline-size: 100%; }\r
  [data-demo="loading-bar"] .shipment-label, [data-demo="loading-bar"] .shipment-row {\r
    display: block; margin: 0; padding: var(--ui-space-2) var(--ui-space-3);\r
  }\r
  [data-demo="loading-bar"] .progress-slot {\r
    min-block-size: .25rem; background: var(--ui-surface-muted);\r
  }\r
\`;\r
\r
export function LoadingBarDemo() {\r
  const [loading, setLoading] = useState(false);\r
  const [completed, setCompleted] = useState<number | null>(null);\r
  const total = 3;\r
  const label = 'Refreshing shipments';\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="loading-bar" data-demo="loading-bar" data-state={loading ? 'loading' : 'idle'}>\r
      <style>{exampleStyles}</style>\r
      <Button variant="secondary" size="lg" data-action="toggle" onClick={() => setLoading(value => !value)}>\r
        {loading ? 'Finish sample refresh' : 'Refresh sample list'}\r
      </Button>\r
      <div data-panel>\r
        <strong className="shipment-label">Afternoon shipments</strong>\r
        <div className="progress-slot">{loading && <BaftLoadingBar label={label} />}</div>\r
        <p className="shipment-row" aria-busy={loading}>Order <bdi>1042</bdi> · three packages ready to ship</p>\r
      </div>\r
      <p className="bf-support" role="status">{loading ? \`\${label}…\` : 'The shipment list is ready.'}</p>\r
      <fieldset data-panel>\r
        <legend>Register three shipments and track progress</legend>\r
        <Button variant="secondary" data-action="advance" onClick={() => setCompleted(count => count === null || count === total ? 0 : count + 1)}>\r
          {completed === null ? 'Start registering shipments' : completed === total ? 'Restart registration' : 'Register one shipment'}\r
        </Button>\r
        <div className="progress-slot">{completed !== null && <BaftLoadingBar label="Shipment registration progress" value={completed} max={total} />}</div>\r
        <p className="bf-support" role="status">{completed === null ? 'Registration has not started yet.' :\r
          \`\${completed.toLocaleString('en')} of \${total.toLocaleString('en')} shipments registered.\`}</p>\r
      </fieldset>\r
    </div>\r
  );\r
}\r
`,fe=`import {Component, signal} from '@angular/core';\r
import {BaftLoadingBar, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/shell.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-loading-bar-demo',\r
  standalone: true,\r
  imports: [BaftLoadingBar, UiButtonComponent],\r
  styles: \`\r
    [data-panel] {\r
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;\r
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
      background: var(--ui-surface);\r
    }\r
    fieldset[data-panel] {\r
      display: grid; gap: var(--ui-space-3); padding: var(--ui-space-4); margin-inline: 0;\r
    }\r
    fieldset[data-panel] legend { padding-inline: var(--ui-space-2); }\r
    fieldset[data-panel] button { justify-self: start; max-inline-size: 100%; }\r
    .shipment-label, .shipment-row { display: block; margin: 0; padding: var(--ui-space-2) var(--ui-space-3); }\r
    .progress-slot { min-block-size: .25rem; background: var(--ui-surface-muted); }\r
    .loading-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }\r
  \`,\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="loading-bar" data-demo="loading-bar" [attr.data-state]="loading() ? 'loading' : 'idle'">\r
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle()">\r
        {{ loading() ? 'Finish sample refresh' : 'Refresh sample list' }}\r
      </button>\r
      <div data-panel>\r
        <strong class="shipment-label">Afternoon shipments</strong>\r
        <div class="progress-slot">@if (loading()) { <baft-loading-bar [label]="label" /> }</div>\r
        <p class="shipment-row" [attr.aria-busy]="loading()">Order <bdi>1042</bdi> · three packages ready to ship</p>\r
      </div>\r
      <p class="loading-status" role="status">{{ loading() ? label + '…' : 'The shipment list is ready.' }}</p>\r
      <fieldset data-panel>\r
        <legend>Register three shipments and track progress</legend>\r
        <button type="button" app-button variant="secondary" data-action="advance" (click)="advance()">\r
          {{ completed() === null ? 'Start registering shipments' : completed() === total ? 'Restart registration' : 'Register one shipment' }}\r
        </button>\r
        <div class="progress-slot">@if (completed() !== null) {\r
          <baft-loading-bar label="Shipment registration progress" [value]="completed()" [max]="total" />\r
        }</div>\r
        <p class="loading-status" role="status">@if (completed() === null) {Registration has not started yet.} @else {\r
          {{ completed()?.toLocaleString('en') }} of {{ total.toLocaleString('en') }} shipments registered.\r
        }</p>\r
      </fieldset>\r
    </div>\r
  \`,\r
})\r
export class LoadingBarDemoComponent {\r
  readonly loading = signal(false);\r
  readonly label = 'Refreshing shipments';\r
\r
  readonly completed = signal<number | null>(null);\r
  readonly total = 3;\r
\r
  advance() {\r
    this.completed.update(count => count === null || count === this.total ? 0 : count + 1);\r
  }\r
\r
  toggle() {\r
    this.loading.update(value => !value);\r
  }\r
}\r
`,ge=`
  [data-demo="skeleton"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); padding: var(--ui-space-3);
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface); overflow-wrap: anywhere;
  }
  [data-demo="skeleton"] .shipment-content { display: grid; gap: var(--ui-space-3); margin-block-start: var(--ui-space-2); }
  [data-demo="skeleton"] .shipment-summary { display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: start; gap: var(--ui-space-2); min-block-size: 5rem; }
  [data-demo="skeleton"] .shipment-avatar { display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted); }
  [data-demo="skeleton"] .shipment-media { inline-size: min(100%, 16rem); }
  [data-demo="skeleton"] .shipment-label { display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }
  [data-demo="skeleton"] dl { margin: 0; }
  [data-demo="skeleton"] dl > div { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-2); }
  [data-demo="skeleton"] dd { margin: 0; font-weight: 600; }
`;function he(){const[t,r]=a.useState(!0);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"skeleton","data-demo":"skeleton","data-state":t?"loading":"ready",children:[e.jsx("style",{children:ge}),e.jsx(d,{variant:"secondary",size:"lg","data-action":"toggle",onClick:()=>r(i=>!i),children:t?"نمایش اطلاعات دریافت‌شده":"بارگیری دوبارهٔ نمونه"}),e.jsxs("div",{"data-panel":!0,children:[e.jsxs("strong",{children:["اطلاعات ارسال سفارش ",e.jsx("bdi",{children:"۱۰۴۲"})]}),e.jsxs("div",{className:"shipment-content","aria-busy":t,children:[e.jsxs("div",{className:"shipment-summary",children:[t?e.jsx(k,{variant:"avatar"}):e.jsx("span",{className:"shipment-avatar",role:"img","aria-label":"گروه ارسال تهران",children:"ت"}),t?e.jsx(k,{variant:"text",lines:3}):e.jsxs("dl",{children:[e.jsxs("div",{children:[e.jsx("dt",{children:"مبدأ:"}),e.jsx("dd",{children:"انبار تهران"})]}),e.jsxs("div",{children:[e.jsx("dt",{children:"بسته‌ها:"}),e.jsx("dd",{children:"۳ بسته کاغذ"})]}),e.jsxs("div",{children:[e.jsx("dt",{children:"زمان تحویل:"}),e.jsx("dd",{children:"۱۴ تا ۱۶"})]})]})]}),e.jsx("div",{className:"shipment-media",children:t?e.jsx(k,{variant:"media"}):e.jsxs("div",{className:"shipment-label",children:[e.jsx("span",{children:"برچسب مقصد"}),e.jsx("strong",{children:"تهران، ونک"})]})})]})]}),e.jsx("p",{className:"bf-support",role:"status",children:t?"در حال دریافت اطلاعات ارسال…":"اطلاعات ارسال آماده است."})]})}const ve=`import {useState} from 'react';\r
import {BaftSkeleton, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/skeleton.css';\r
\r
const exampleStyles = \`\r
  [data-demo="skeleton"] [data-panel] {\r
    min-inline-size: 0; margin-block: var(--ui-space-3); padding: var(--ui-space-3);\r
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
    background: var(--ui-surface); overflow-wrap: anywhere;\r
  }\r
  [data-demo="skeleton"] .shipment-content { display: grid; gap: var(--ui-space-3); margin-block-start: var(--ui-space-2); }\r
  [data-demo="skeleton"] .shipment-summary { display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: start; gap: var(--ui-space-2); min-block-size: 5rem; }\r
  [data-demo="skeleton"] .shipment-avatar { display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted); }\r
  [data-demo="skeleton"] .shipment-media { inline-size: min(100%, 16rem); }\r
  [data-demo="skeleton"] .shipment-label { display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }\r
  [data-demo="skeleton"] dl { margin: 0; }\r
  [data-demo="skeleton"] dl > div { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-2); }\r
  [data-demo="skeleton"] dd { margin: 0; font-weight: 600; }\r
\`;\r
\r
export function SkeletonDemo() {\r
  const [loading, setLoading] = useState(true);\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="skeleton" data-demo="skeleton" data-state={loading ? 'loading' : 'ready'}>\r
      <style>{exampleStyles}</style>\r
      <Button variant="secondary" size="lg" data-action="toggle" onClick={() => setLoading(value => !value)}>\r
        {loading ? 'نمایش اطلاعات دریافت‌شده' : 'بارگیری دوبارهٔ نمونه'}\r
      </Button>\r
      <div data-panel>\r
        <strong>اطلاعات ارسال سفارش <bdi>۱۰۴۲</bdi></strong>\r
        <div className="shipment-content" aria-busy={loading}>\r
          <div className="shipment-summary">\r
            {loading ? <BaftSkeleton variant="avatar" /> : <span className="shipment-avatar" role="img" aria-label="گروه ارسال تهران">ت</span>}\r
            {loading ? <BaftSkeleton variant="text" lines={3} /> : (\r
              <dl>\r
                <div><dt>مبدأ:</dt><dd>انبار تهران</dd></div>\r
                <div><dt>بسته‌ها:</dt><dd>۳ بسته کاغذ</dd></div>\r
                <div><dt>زمان تحویل:</dt><dd>۱۴ تا ۱۶</dd></div>\r
              </dl>\r
            )}\r
          </div>\r
          <div className="shipment-media">\r
            {loading ? <BaftSkeleton variant="media" /> : (\r
              <div className="shipment-label"><span>برچسب مقصد</span><strong>تهران، ونک</strong></div>\r
            )}\r
          </div>\r
        </div>\r
      </div>\r
      <p className="bf-support" role="status">{loading ? 'در حال دریافت اطلاعات ارسال…' : 'اطلاعات ارسال آماده است.'}</p>\r
    </div>\r
  );\r
}\r
`,be=`import {Component, signal} from '@angular/core';\r
import {BaftSkeletonComponent, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/skeleton.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-skeleton-demo',\r
  standalone: true,\r
  imports: [BaftSkeletonComponent, UiButtonComponent],\r
  styles: \`\r
    [data-panel] {\r
      min-inline-size: 0; margin-block: var(--ui-space-3); padding: var(--ui-space-3);\r
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
      background: var(--ui-surface); overflow-wrap: anywhere;\r
    }\r
    .shipment-content { display: grid; gap: var(--ui-space-3); margin-block-start: var(--ui-space-2); }\r
    .shipment-summary { display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: start; gap: var(--ui-space-2); min-block-size: 5rem; }\r
    .shipment-avatar { display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted); }\r
    .shipment-media { inline-size: min(100%, 16rem); }\r
    .shipment-label { display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }\r
    dl { margin: 0; }\r
    dl > div { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-2); }\r
    dd { margin: 0; font-weight: 600; }\r
    .loading-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }\r
  \`,\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="skeleton" data-demo="skeleton" [attr.data-state]="loading() ? 'loading' : 'ready'">\r
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle()">\r
        {{ loading() ? 'نمایش اطلاعات دریافت‌شده' : 'بارگیری دوبارهٔ نمونه' }}\r
      </button>\r
      <div data-panel>\r
        <strong>اطلاعات ارسال سفارش <bdi>۱۰۴۲</bdi></strong>\r
        <div class="shipment-content" [attr.aria-busy]="loading()">\r
          <div class="shipment-summary">\r
            @if (loading()) {\r
              <baft-skeleton variant="avatar" />\r
              <baft-skeleton variant="text" [lines]="3" />\r
            } @else {\r
              <span class="shipment-avatar" role="img" aria-label="گروه ارسال تهران">ت</span>\r
              <dl>\r
                <div><dt>مبدأ:</dt><dd>انبار تهران</dd></div>\r
                <div><dt>بسته‌ها:</dt><dd>۳ بسته کاغذ</dd></div>\r
                <div><dt>زمان تحویل:</dt><dd>۱۴ تا ۱۶</dd></div>\r
              </dl>\r
            }\r
          </div>\r
          <div class="shipment-media">\r
            @if (loading()) {\r
              <baft-skeleton variant="media" />\r
            } @else {\r
              <div class="shipment-label"><span>برچسب مقصد</span><strong>تهران، ونک</strong></div>\r
            }\r
          </div>\r
        </div>\r
      </div>\r
      <p class="loading-status" role="status">{{ loading() ? 'در حال دریافت اطلاعات ارسال…' : 'اطلاعات ارسال آماده است.' }}</p>\r
    </div>\r
  \`,\r
})\r
export class SkeletonDemoComponent {\r
  readonly loading = signal(true);\r
\r
  toggle() {\r
    this.loading.update(value => !value);\r
  }\r
}\r
`,ye=`
  [data-demo="skeleton"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); padding: var(--ui-space-3);
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface); overflow-wrap: anywhere;
  }
  [data-demo="skeleton"] .shipment-content { display: grid; gap: var(--ui-space-3); margin-block-start: var(--ui-space-2); }
  [data-demo="skeleton"] .shipment-summary { display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: start; gap: var(--ui-space-2); min-block-size: 5rem; }
  [data-demo="skeleton"] .shipment-avatar { display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted); }
  [data-demo="skeleton"] .shipment-media { inline-size: min(100%, 16rem); }
  [data-demo="skeleton"] .shipment-label { display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }
  [data-demo="skeleton"] dl { margin: 0; }
  [data-demo="skeleton"] dl > div { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-2); }
  [data-demo="skeleton"] dd { margin: 0; font-weight: 600; }
`;function xe(){const[t,r]=a.useState(!0);return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"skeleton","data-demo":"skeleton","data-state":t?"loading":"ready",children:[e.jsx("style",{children:ye}),e.jsx(d,{variant:"secondary",size:"lg","data-action":"toggle",onClick:()=>r(i=>!i),children:t?"Show loaded information":"Reload sample"}),e.jsxs("div",{"data-panel":!0,children:[e.jsxs("strong",{children:["Shipping information for order ",e.jsx("bdi",{children:"1042"})]}),e.jsxs("div",{className:"shipment-content","aria-busy":t,children:[e.jsxs("div",{className:"shipment-summary",children:[t?e.jsx(k,{variant:"avatar"}):e.jsx("span",{className:"shipment-avatar",role:"img","aria-label":"Tehran shipping team",children:"T"}),t?e.jsx(k,{variant:"text",lines:3}):e.jsxs("dl",{children:[e.jsxs("div",{children:[e.jsx("dt",{children:"Origin:"}),e.jsx("dd",{children:"Tehran warehouse"})]}),e.jsxs("div",{children:[e.jsx("dt",{children:"Packages:"}),e.jsx("dd",{children:"3 packs of paper"})]}),e.jsxs("div",{children:[e.jsx("dt",{children:"Delivery window:"}),e.jsx("dd",{children:"14:00–16:00"})]})]})]}),e.jsx("div",{className:"shipment-media",children:t?e.jsx(k,{variant:"media"}):e.jsxs("div",{className:"shipment-label",children:[e.jsx("span",{children:"Destination label"}),e.jsx("strong",{children:"Vanak, Tehran"})]})})]})]}),e.jsx("p",{className:"bf-support",role:"status",children:t?"Loading shipping information…":"Shipping information is ready."})]})}const ke=`import {useState} from 'react';\r
import {BaftSkeleton, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/skeleton.css';\r
\r
const exampleStyles = \`\r
  [data-demo="skeleton"] [data-panel] {\r
    min-inline-size: 0; margin-block: var(--ui-space-3); padding: var(--ui-space-3);\r
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
    background: var(--ui-surface); overflow-wrap: anywhere;\r
  }\r
  [data-demo="skeleton"] .shipment-content { display: grid; gap: var(--ui-space-3); margin-block-start: var(--ui-space-2); }\r
  [data-demo="skeleton"] .shipment-summary { display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: start; gap: var(--ui-space-2); min-block-size: 5rem; }\r
  [data-demo="skeleton"] .shipment-avatar { display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted); }\r
  [data-demo="skeleton"] .shipment-media { inline-size: min(100%, 16rem); }\r
  [data-demo="skeleton"] .shipment-label { display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }\r
  [data-demo="skeleton"] dl { margin: 0; }\r
  [data-demo="skeleton"] dl > div { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-2); }\r
  [data-demo="skeleton"] dd { margin: 0; font-weight: 600; }\r
\`;\r
\r
export function SkeletonDemo() {\r
  const [loading, setLoading] = useState(true);\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="skeleton" data-demo="skeleton" data-state={loading ? 'loading' : 'ready'}>\r
      <style>{exampleStyles}</style>\r
      <Button variant="secondary" size="lg" data-action="toggle" onClick={() => setLoading(value => !value)}>\r
        {loading ? 'Show loaded information' : 'Reload sample'}\r
      </Button>\r
      <div data-panel>\r
        <strong>Shipping information for order <bdi>1042</bdi></strong>\r
        <div className="shipment-content" aria-busy={loading}>\r
          <div className="shipment-summary">\r
            {loading ? <BaftSkeleton variant="avatar" /> : <span className="shipment-avatar" role="img" aria-label="Tehran shipping team">T</span>}\r
            {loading ? <BaftSkeleton variant="text" lines={3} /> : (\r
              <dl>\r
                <div><dt>Origin:</dt><dd>Tehran warehouse</dd></div>\r
                <div><dt>Packages:</dt><dd>3 packs of paper</dd></div>\r
                <div><dt>Delivery window:</dt><dd>14:00–16:00</dd></div>\r
              </dl>\r
            )}\r
          </div>\r
          <div className="shipment-media">\r
            {loading ? <BaftSkeleton variant="media" /> : (\r
              <div className="shipment-label"><span>Destination label</span><strong>Vanak, Tehran</strong></div>\r
            )}\r
          </div>\r
        </div>\r
      </div>\r
      <p className="bf-support" role="status">{loading ? 'Loading shipping information…' : 'Shipping information is ready.'}</p>\r
    </div>\r
  );\r
}\r
`,we=`import {Component, signal} from '@angular/core';\r
import {BaftSkeletonComponent, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/skeleton.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-skeleton-demo',\r
  standalone: true,\r
  imports: [BaftSkeletonComponent, UiButtonComponent],\r
  styles: \`\r
    [data-panel] {\r
      min-inline-size: 0; margin-block: var(--ui-space-3); padding: var(--ui-space-3);\r
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
      background: var(--ui-surface); overflow-wrap: anywhere;\r
    }\r
    .shipment-content { display: grid; gap: var(--ui-space-3); margin-block-start: var(--ui-space-2); }\r
    .shipment-summary { display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: start; gap: var(--ui-space-2); min-block-size: 5rem; }\r
    .shipment-avatar { display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted); }\r
    .shipment-media { inline-size: min(100%, 16rem); }\r
    .shipment-label { display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }\r
    dl { margin: 0; }\r
    dl > div { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-2); }\r
    dd { margin: 0; font-weight: 600; }\r
    .loading-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }\r
  \`,\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="skeleton" data-demo="skeleton" [attr.data-state]="loading() ? 'loading' : 'ready'">\r
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle()">\r
        {{ loading() ? 'Show loaded information' : 'Reload sample' }}\r
      </button>\r
      <div data-panel>\r
        <strong>Shipping information for order <bdi>1042</bdi></strong>\r
        <div class="shipment-content" [attr.aria-busy]="loading()">\r
          <div class="shipment-summary">\r
            @if (loading()) {\r
              <baft-skeleton variant="avatar" />\r
              <baft-skeleton variant="text" [lines]="3" />\r
            } @else {\r
              <span class="shipment-avatar" role="img" aria-label="Tehran shipping team">T</span>\r
              <dl>\r
                <div><dt>Origin:</dt><dd>Tehran warehouse</dd></div>\r
                <div><dt>Packages:</dt><dd>3 packs of paper</dd></div>\r
                <div><dt>Delivery window:</dt><dd>14:00–16:00</dd></div>\r
              </dl>\r
            }\r
          </div>\r
          <div class="shipment-media">\r
            @if (loading()) {\r
              <baft-skeleton variant="media" />\r
            } @else {\r
              <div class="shipment-label"><span>Destination label</span><strong>Vanak, Tehran</strong></div>\r
            }\r
          </div>\r
        </div>\r
      </div>\r
      <p class="loading-status" role="status">{{ loading() ? 'Loading shipping information…' : 'Shipping information is ready.' }}</p>\r
    </div>\r
  \`,\r
})\r
export class SkeletonDemoComponent {\r
  readonly loading = signal(true);\r
\r
  toggle() {\r
    this.loading.update(value => !value);\r
  }\r
}\r
`,Se=`
  [data-demo="busy-indicator"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface);
  }
  [data-demo="busy-indicator"] .shipment-actions { padding: var(--ui-space-3) var(--ui-space-4); }
  [data-demo="busy-indicator"] .shipment-actions p { margin: 0 0 var(--ui-space-2); }
`;function Be(){const[t,r]=a.useState(!1),[i,o]=a.useState(!1);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"busy-indicator","data-demo":"busy-indicator","data-state":t?"busy":"idle",children:[e.jsx("style",{children:Se}),e.jsx(d,{variant:"secondary",size:"lg","data-action":"toggle",onClick:s=>{s.currentTarget.focus(),r(n=>!n)},children:t?"پایان پردازش نمونه":"شروع پردازش نمونه"}),e.jsx("div",{"data-panel":!0,children:e.jsx(M,{busy:t,label:"در حال آماده‌سازی برچسب‌ها…",children:e.jsxs("div",{className:"shipment-actions",children:[e.jsxs("p",{children:["بسته‌های سفارش ",e.jsx("bdi",{children:"۱۰۴۲"})]}),e.jsx(d,{variant:"secondary",size:"lg","data-action":"check",onClick:()=>o(!0),children:"بررسی بسته‌ها"})]})})}),e.jsx("p",{className:"bf-support",role:"status",children:i?"هر سه بسته آمادهٔ تحویل به پیک‌اند.":"این بررسی فقط روی سفارش نمونه انجام می‌شود."})]})}const je=`import {useState} from 'react';\r
import {BaftBusyIndicator, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/feedback.css';\r
\r
const exampleStyles = \`\r
  [data-demo="busy-indicator"] [data-panel] {\r
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;\r
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
    background: var(--ui-surface);\r
  }\r
  [data-demo="busy-indicator"] .shipment-actions { padding: var(--ui-space-3) var(--ui-space-4); }\r
  [data-demo="busy-indicator"] .shipment-actions p { margin: 0 0 var(--ui-space-2); }\r
\`;\r
\r
export function BusyIndicatorDemo() {\r
  const [busy, setBusy] = useState(false);\r
  const [checked, setChecked] = useState(false);\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="busy-indicator" data-demo="busy-indicator" data-state={busy ? 'busy' : 'idle'}>\r
      <style>{exampleStyles}</style>\r
      <Button variant="secondary" size="lg" data-action="toggle" onClick={event => {\r
        // Keep focus outside the region before it becomes inert.\r
        event.currentTarget.focus();\r
        setBusy(value => !value);\r
      }}>\r
        {busy ? 'پایان پردازش نمونه' : 'شروع پردازش نمونه'}\r
      </Button>\r
      <div data-panel>\r
        <BaftBusyIndicator busy={busy} label="در حال آماده‌سازی برچسب‌ها…">\r
          <div className="shipment-actions">\r
            <p>بسته‌های سفارش <bdi>۱۰۴۲</bdi></p>\r
            <Button variant="secondary" size="lg" data-action="check" onClick={() => setChecked(true)}>\r
              بررسی بسته‌ها\r
            </Button>\r
          </div>\r
        </BaftBusyIndicator>\r
      </div>\r
      <p className="bf-support" role="status">\r
        {checked ? 'هر سه بسته آمادهٔ تحویل به پیک‌اند.' : 'این بررسی فقط روی سفارش نمونه انجام می‌شود.'}\r
      </p>\r
    </div>\r
  );\r
}\r
`,Re=`import {Component, signal} from '@angular/core';\r
import {BaftBusyIndicatorComponent, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/feedback.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-busy-indicator-demo',\r
  standalone: true,\r
  imports: [BaftBusyIndicatorComponent, UiButtonComponent],\r
  styles: \`\r
    [data-panel] {\r
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;\r
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
      background: var(--ui-surface);\r
    }\r
    .shipment-actions { padding: var(--ui-space-3) var(--ui-space-4); }\r
    .shipment-actions p { margin: 0 0 var(--ui-space-2); }\r
    .review-result { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }\r
  \`,\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="busy-indicator" data-demo="busy-indicator" [attr.data-state]="busy() ? 'busy' : 'idle'">\r
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle($event)">\r
        {{ busy() ? 'پایان پردازش نمونه' : 'شروع پردازش نمونه' }}\r
      </button>\r
      <div data-panel>\r
        <baft-busy-indicator [busy]="busy()" label="در حال آماده‌سازی برچسب‌ها…">\r
          <div class="shipment-actions">\r
            <p>بسته‌های سفارش <bdi>۱۰۴۲</bdi></p>\r
            <button app-button variant="secondary" size="lg" data-action="check" (click)="checked.set(true)">\r
              بررسی بسته‌ها\r
            </button>\r
          </div>\r
        </baft-busy-indicator>\r
      </div>\r
      <p class="review-result" role="status">\r
        {{ checked() ? 'هر سه بسته آمادهٔ تحویل به پیک‌اند.' : 'این بررسی فقط روی سفارش نمونه انجام می‌شود.' }}\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class BusyIndicatorDemoComponent {\r
  readonly busy = signal(false);\r
  readonly checked = signal(false);\r
\r
  toggle(event: MouseEvent) {\r
    // Keep focus outside the region before it becomes inert.\r
    if (event.currentTarget instanceof HTMLButtonElement) event.currentTarget.focus();\r
    this.busy.update(value => !value);\r
  }\r
}\r
`,Ce=`
  [data-demo="busy-indicator"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface);
  }
  [data-demo="busy-indicator"] .shipment-actions { padding: var(--ui-space-3) var(--ui-space-4); }
  [data-demo="busy-indicator"] .shipment-actions p { margin: 0 0 var(--ui-space-2); }
`;function Ee(){const[t,r]=a.useState(!1),[i,o]=a.useState(!1);return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"busy-indicator","data-demo":"busy-indicator","data-state":t?"busy":"idle",children:[e.jsx("style",{children:Ce}),e.jsx(d,{variant:"secondary",size:"lg","data-action":"toggle",onClick:s=>{s.currentTarget.focus(),r(n=>!n)},children:t?"Finish sample processing":"Start sample processing"}),e.jsx("div",{"data-panel":!0,children:e.jsx(M,{busy:t,label:"Preparing labels…",children:e.jsxs("div",{className:"shipment-actions",children:[e.jsxs("p",{children:["Packages for order ",e.jsx("bdi",{children:"1042"})]}),e.jsx(d,{variant:"secondary",size:"lg","data-action":"check",onClick:()=>o(!0),children:"Check packages"})]})})}),e.jsx("p",{className:"bf-support",role:"status",children:i?"All three packages are ready for courier pickup.":"This check only runs on the sample order."})]})}const De=`import {useState} from 'react';\r
import {BaftBusyIndicator, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/feedback.css';\r
\r
const exampleStyles = \`\r
  [data-demo="busy-indicator"] [data-panel] {\r
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;\r
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
    background: var(--ui-surface);\r
  }\r
  [data-demo="busy-indicator"] .shipment-actions { padding: var(--ui-space-3) var(--ui-space-4); }\r
  [data-demo="busy-indicator"] .shipment-actions p { margin: 0 0 var(--ui-space-2); }\r
\`;\r
\r
export function BusyIndicatorDemo() {\r
  const [busy, setBusy] = useState(false);\r
  const [checked, setChecked] = useState(false);\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="busy-indicator" data-demo="busy-indicator" data-state={busy ? 'busy' : 'idle'}>\r
      <style>{exampleStyles}</style>\r
      <Button variant="secondary" size="lg" data-action="toggle" onClick={event => {\r
        // Keep focus outside the region before it becomes inert.\r
        event.currentTarget.focus();\r
        setBusy(value => !value);\r
      }}>\r
        {busy ? 'Finish sample processing' : 'Start sample processing'}\r
      </Button>\r
      <div data-panel>\r
        <BaftBusyIndicator busy={busy} label="Preparing labels…">\r
          <div className="shipment-actions">\r
            <p>Packages for order <bdi>1042</bdi></p>\r
            <Button variant="secondary" size="lg" data-action="check" onClick={() => setChecked(true)}>\r
              Check packages\r
            </Button>\r
          </div>\r
        </BaftBusyIndicator>\r
      </div>\r
      <p className="bf-support" role="status">\r
        {checked ? 'All three packages are ready for courier pickup.' : 'This check only runs on the sample order.'}\r
      </p>\r
    </div>\r
  );\r
}\r
`,Ne=`import {Component, signal} from '@angular/core';\r
import {BaftBusyIndicatorComponent, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/feedback.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-busy-indicator-demo',\r
  standalone: true,\r
  imports: [BaftBusyIndicatorComponent, UiButtonComponent],\r
  styles: \`\r
    [data-panel] {\r
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;\r
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);\r
      background: var(--ui-surface);\r
    }\r
    .shipment-actions { padding: var(--ui-space-3) var(--ui-space-4); }\r
    .shipment-actions p { margin: 0 0 var(--ui-space-2); }\r
    .review-result { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }\r
  \`,\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="busy-indicator" data-demo="busy-indicator" [attr.data-state]="busy() ? 'busy' : 'idle'">\r
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle($event)">\r
        {{ busy() ? 'Finish sample processing' : 'Start sample processing' }}\r
      </button>\r
      <div data-panel>\r
        <baft-busy-indicator [busy]="busy()" label="Preparing labels…">\r
          <div class="shipment-actions">\r
            <p>Packages for order <bdi>1042</bdi></p>\r
            <button app-button variant="secondary" size="lg" data-action="check" (click)="checked.set(true)">\r
              Check packages\r
            </button>\r
          </div>\r
        </baft-busy-indicator>\r
      </div>\r
      <p class="review-result" role="status">\r
        {{ checked() ? 'All three packages are ready for courier pickup.' : 'This check only runs on the sample order.' }}\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class BusyIndicatorDemoComponent {\r
  readonly busy = signal(false);\r
  readonly checked = signal(false);\r
\r
  toggle(event: MouseEvent) {\r
    // Keep focus outside the region before it becomes inert.\r
    if (event.currentTarget instanceof HTMLButtonElement) event.currentTarget.focus();\r
    this.busy.update(value => !value);\r
  }\r
}\r
`,ze=[{value:"ready",label:"آماده"},{value:"loading",label:"در حال دریافت"},{value:"empty",label:"بدون نتیجه"},{value:"error",label:"خطا"}],C={loading:{title:"در حال دریافت گزارش ارسال",description:"زمان تحویل و تعداد بسته‌ها از انبار دریافت می‌شود."},empty:{title:"مرسوله‌ای برای این نوبت ثبت نشده است",description:"در گزارش اصلی می‌توانید روز یا نوبت دیگری را بررسی کنید."},error:{title:"گزارش ارسال در دسترس نیست",description:"ارتباط با انبار قطع شده است. برای دریافت دوباره، تلاش مجدد را انتخاب کنید."}},Te=`
  [data-demo="data-state"] .state-options { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
  [data-demo="data-state"] [data-panel] { min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere; }
  [data-demo="data-state"] ul {
    list-style: none; margin: 0; padding: 0;
  }
  [data-demo="data-state"] li { padding-block: var(--ui-space-2); text-wrap: pretty; }
  [data-demo="data-state"] li + li { border-block-start: 1px solid var(--ui-border); }
`;function Le(){const[t,r]=a.useState("ready"),i=a.useRef(null),o=a.useRef(!1);a.useEffect(()=>{t!=="ready"||!o.current||(o.current=!1,i.current?.focus())},[t]);function s(){o.current=!0,r("ready")}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"data-state","data-demo":"data-state","data-state":t,children:[e.jsx("style",{children:Te}),e.jsx("div",{className:"state-options",role:"group","aria-label":"وضعیت گزارش نمونه",children:ze.map(({value:n,label:l})=>e.jsx(d,{ref:n==="ready"?i:void 0,variant:t===n?"primary":"secondary",size:"lg","aria-pressed":t===n,"data-action":n,onClick:()=>r(n),children:l},n))}),e.jsx("div",{"data-panel":!0,children:t==="ready"?e.jsxs("ul",{role:"list","aria-label":"مرسوله‌های نوبت بعدازظهر",children:[e.jsxs("li",{children:["سفارش ",e.jsx("bdi",{children:"۱۰۴۲"})," · ۳ بسته، تحویل ۱۴ تا ۱۶"]}),e.jsxs("li",{children:["سفارش ",e.jsx("bdi",{children:"۱۰۴۳"})," · ۱ بسته، در انتظار تأیید نشانی"]})]}):e.jsx(z,{state:t,stateTitle:C[t].title,description:C[t].description,onRetry:t==="error"?s:void 0})}),e.jsx("p",{className:"bf-support",role:"status",children:t==="ready"?"گزارش نمونه آماده است.":t==="loading"?"درخواست گزارش نمونه در جریان است.":""})]})}const Pe=`import {useEffect, useRef, useState} from 'react';\r
import {Button, DataState} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
type State = 'ready' | 'loading' | 'empty' | 'error';\r
\r
const states = [\r
  {value: 'ready', label: 'آماده'},\r
  {value: 'loading', label: 'در حال دریافت'},\r
  {value: 'empty', label: 'بدون نتیجه'},\r
  {value: 'error', label: 'خطا'},\r
] as const;\r
const messages = {\r
  loading: {title: 'در حال دریافت گزارش ارسال', description: 'زمان تحویل و تعداد بسته‌ها از انبار دریافت می‌شود.'},\r
  empty: {title: 'مرسوله‌ای برای این نوبت ثبت نشده است', description: 'در گزارش اصلی می‌توانید روز یا نوبت دیگری را بررسی کنید.'},\r
  error: {title: 'گزارش ارسال در دسترس نیست', description: 'ارتباط با انبار قطع شده است. برای دریافت دوباره، تلاش مجدد را انتخاب کنید.'},\r
};\r
\r
const exampleStyles = \`\r
  [data-demo="data-state"] .state-options { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }\r
  [data-demo="data-state"] [data-panel] { min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere; }\r
  [data-demo="data-state"] ul {\r
    list-style: none; margin: 0; padding: 0;\r
  }\r
  [data-demo="data-state"] li { padding-block: var(--ui-space-2); text-wrap: pretty; }\r
  [data-demo="data-state"] li + li { border-block-start: 1px solid var(--ui-border); }\r
\`;\r
\r
export function DataStateDemo() {\r
  const [state, setState] = useState<State>('ready');\r
  const readyButton = useRef<HTMLButtonElement>(null);\r
  const restoringFromRetry = useRef(false);\r
\r
  useEffect(() => {\r
    if (state !== 'ready' || !restoringFromRetry.current) return;\r
    restoringFromRetry.current = false;\r
    readyButton.current?.focus();\r
  }, [state]);\r
\r
  function retry() {\r
    // Simulate a successful retry; move focus because the retry button no longer exists.\r
    restoringFromRetry.current = true;\r
    setState('ready');\r
  }\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="data-state" data-demo="data-state" data-state={state}>\r
      <style>{exampleStyles}</style>\r
      <div className="state-options" role="group" aria-label="وضعیت گزارش نمونه">\r
        {states.map(({value, label}) => (\r
          <Button key={value} ref={value === 'ready' ? readyButton : undefined}\r
            variant={state === value ? 'primary' : 'secondary'} size="lg" aria-pressed={state === value}\r
            data-action={value} onClick={() => setState(value)}>{label}</Button>\r
        ))}\r
      </div>\r
      <div data-panel>\r
        {state === 'ready' ? (\r
          <ul role="list" aria-label="مرسوله‌های نوبت بعدازظهر">\r
            <li>سفارش <bdi>۱۰۴۲</bdi> · ۳ بسته، تحویل ۱۴ تا ۱۶</li>\r
            <li>سفارش <bdi>۱۰۴۳</bdi> · ۱ بسته، در انتظار تأیید نشانی</li>\r
          </ul>\r
        ) : (\r
          <DataState state={state} stateTitle={messages[state].title} description={messages[state].description}\r
            onRetry={state === 'error' ? retry : undefined} />\r
        )}\r
      </div>\r
      <p className="bf-support" role="status">{state === 'ready' ? 'گزارش نمونه آماده است.' :\r
        state === 'loading' ? 'درخواست گزارش نمونه در جریان است.' : ''}</p>\r
    </div>\r
  );\r
}\r
`,Me=`import {afterNextRender, Component, inject, Injector, signal, ViewEncapsulation} from '@angular/core';\r
import {UiButtonComponent, UiDataStateComponent, type UiDataState} from '../../angular';\r
\r
// Load styles/tokens.css globally in the host application. This example does not need an icon font.\r
@Component({\r
  selector: 'app-docs-data-state-demo',\r
  standalone: true,\r
  imports: [UiButtonComponent, UiDataStateComponent],\r
  encapsulation: ViewEncapsulation.None,\r
  styles: \`\r
    [data-demo="data-state"] .state-options { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }\r
    [data-demo="data-state"] [data-panel] { min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere; }\r
    [data-demo="data-state"] ul {\r
      list-style: none; margin: 0; padding: 0;\r
    }\r
    [data-demo="data-state"] li { padding-block: var(--ui-space-2); text-wrap: pretty; }\r
    [data-demo="data-state"] li + li { border-block-start: 1px solid var(--ui-border); }\r
    /* The public component's icon is decorative; keep this standalone example text-only. */\r
    [data-demo="data-state"] app-data-state .material-icons { display: none; }\r
    [data-demo="data-state"] .report-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }\r
  \`,\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="data-state" data-demo="data-state" [attr.data-state]="state()">\r
      <div #options class="state-options" role="group" aria-label="وضعیت گزارش نمونه">\r
        @for (option of states; track option.value) {\r
          <button app-button size="lg" [variant]="state() === option.value ? 'primary' : 'secondary'"\r
            [attr.aria-pressed]="state() === option.value" [attr.data-action]="option.value" (click)="state.set(option.value)">\r
            {{ option.label }}\r
          </button>\r
        }\r
      </div>\r
      <div data-panel>\r
        @let active = state();\r
        @if (active === 'ready') {\r
          <ul role="list" aria-label="مرسوله‌های نوبت بعدازظهر">\r
            <li>سفارش <bdi>۱۰۴۲</bdi> · ۳ بسته، تحویل ۱۴ تا ۱۶</li>\r
            <li>سفارش <bdi>۱۰۴۳</bdi> · ۱ بسته، در انتظار تأیید نشانی</li>\r
          </ul>\r
        } @else {\r
          <app-data-state [state]="active" [title]="messages[active].title" [description]="messages[active].description"\r
            [retryable]="active === 'error'" (retry)="retry(options)" />\r
        }\r
      </div>\r
      <p class="report-status" role="status">{{ state() === 'ready' ? 'گزارش نمونه آماده است.' :\r
        state() === 'loading' ? 'درخواست گزارش نمونه در جریان است.' : '' }}</p>\r
    </div>\r
  \`,\r
})\r
export class DataStateDemoComponent {\r
  private readonly injector = inject(Injector);\r
  readonly state = signal<UiDataState>('ready');\r
  readonly states = [\r
    {value: 'ready', label: 'آماده'},\r
    {value: 'loading', label: 'در حال دریافت'},\r
    {value: 'empty', label: 'بدون نتیجه'},\r
    {value: 'error', label: 'خطا'},\r
  ] as const;\r
  readonly messages = {\r
    loading: {title: 'در حال دریافت گزارش ارسال', description: 'زمان تحویل و تعداد بسته‌ها از انبار دریافت می‌شود.'},\r
    empty: {title: 'مرسوله‌ای برای این نوبت ثبت نشده است', description: 'در گزارش اصلی می‌توانید روز یا نوبت دیگری را بررسی کنید.'},\r
    error: {title: 'گزارش ارسال در دسترس نیست', description: 'ارتباط با انبار قطع شده است. برای دریافت دوباره، تلاش مجدد را انتخاب کنید.'},\r
  };\r
\r
  retry(options: HTMLElement) {\r
    // Simulate a successful retry; move focus because the retry button no longer exists.\r
    this.state.set('ready');\r
    afterNextRender(() => options.querySelector<HTMLButtonElement>('[data-action="ready"]')?.focus(), {injector: this.injector});\r
  }\r
}\r
`,Oe=[{value:"ready",label:"Ready"},{value:"loading",label:"Loading"},{value:"empty",label:"No results"},{value:"error",label:"Error"}],E={loading:{title:"Loading shipment report",description:"Getting delivery times and package counts from the warehouse."},empty:{title:"No shipments are scheduled for this shift",description:"Check another day or shift in the full report."},error:{title:"Shipment report unavailable",description:"The warehouse connection was lost. Select Retry to load the report again."}},qe=`
  [data-demo="data-state"] .state-options { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
  [data-demo="data-state"] [data-panel] { min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere; }
  [data-demo="data-state"] ul {
    list-style: none; margin: 0; padding: 0;
  }
  [data-demo="data-state"] li { padding-block: var(--ui-space-2); text-wrap: pretty; }
  [data-demo="data-state"] li + li { border-block-start: 1px solid var(--ui-border); }
`;function $e(){const[t,r]=a.useState("ready"),i=a.useRef(null),o=a.useRef(!1);a.useEffect(()=>{t!=="ready"||!o.current||(o.current=!1,i.current?.focus())},[t]);function s(){o.current=!0,r("ready")}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"data-state","data-demo":"data-state","data-state":t,children:[e.jsx("style",{children:qe}),e.jsx("div",{className:"state-options",role:"group","aria-label":"Sample report state",children:Oe.map(({value:n,label:l})=>e.jsx(d,{ref:n==="ready"?i:void 0,variant:t===n?"primary":"secondary",size:"lg","aria-pressed":t===n,"data-action":n,onClick:()=>r(n),children:l},n))}),e.jsx("div",{"data-panel":!0,children:t==="ready"?e.jsxs("ul",{role:"list","aria-label":"Afternoon shipments",children:[e.jsxs("li",{children:["Order ",e.jsx("bdi",{children:"1042"})," · 3 packages, delivery 14:00–16:00"]}),e.jsxs("li",{children:["Order ",e.jsx("bdi",{children:"1043"})," · 1 package, awaiting address confirmation"]})]}):e.jsx(z,{state:t,stateTitle:E[t].title,description:E[t].description,retryLabel:"Retry",onRetry:t==="error"?s:void 0})}),e.jsx("p",{className:"bf-support",role:"status",children:t==="ready"?"The sample report is ready.":t==="loading"?"The sample report is loading.":""})]})}const Ie=`import {useEffect, useRef, useState} from 'react';\r
import {Button, DataState} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
type State = 'ready' | 'loading' | 'empty' | 'error';\r
\r
const states = [\r
  {value: 'ready', label: 'Ready'},\r
  {value: 'loading', label: 'Loading'},\r
  {value: 'empty', label: 'No results'},\r
  {value: 'error', label: 'Error'},\r
] as const;\r
const messages = {\r
  loading: {title: 'Loading shipment report', description: 'Getting delivery times and package counts from the warehouse.'},\r
  empty: {title: 'No shipments are scheduled for this shift', description: 'Check another day or shift in the full report.'},\r
  error: {title: 'Shipment report unavailable', description: 'The warehouse connection was lost. Select Retry to load the report again.'},\r
};\r
\r
const exampleStyles = \`\r
  [data-demo="data-state"] .state-options { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }\r
  [data-demo="data-state"] [data-panel] { min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere; }\r
  [data-demo="data-state"] ul {\r
    list-style: none; margin: 0; padding: 0;\r
  }\r
  [data-demo="data-state"] li { padding-block: var(--ui-space-2); text-wrap: pretty; }\r
  [data-demo="data-state"] li + li { border-block-start: 1px solid var(--ui-border); }\r
\`;\r
\r
export function DataStateDemo() {\r
  const [state, setState] = useState<State>('ready');\r
  const readyButton = useRef<HTMLButtonElement>(null);\r
  const restoringFromRetry = useRef(false);\r
\r
  useEffect(() => {\r
    if (state !== 'ready' || !restoringFromRetry.current) return;\r
    restoringFromRetry.current = false;\r
    readyButton.current?.focus();\r
  }, [state]);\r
\r
  function retry() {\r
    // Simulate a successful retry; move focus because the retry button no longer exists.\r
    restoringFromRetry.current = true;\r
    setState('ready');\r
  }\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="data-state" data-demo="data-state" data-state={state}>\r
      <style>{exampleStyles}</style>\r
      <div className="state-options" role="group" aria-label="Sample report state">\r
        {states.map(({value, label}) => (\r
          <Button key={value} ref={value === 'ready' ? readyButton : undefined}\r
            variant={state === value ? 'primary' : 'secondary'} size="lg" aria-pressed={state === value}\r
            data-action={value} onClick={() => setState(value)}>{label}</Button>\r
        ))}\r
      </div>\r
      <div data-panel>\r
        {state === 'ready' ? (\r
          <ul role="list" aria-label="Afternoon shipments">\r
            <li>Order <bdi>1042</bdi> · 3 packages, delivery 14:00–16:00</li>\r
            <li>Order <bdi>1043</bdi> · 1 package, awaiting address confirmation</li>\r
          </ul>\r
        ) : (\r
          <DataState state={state} stateTitle={messages[state].title} description={messages[state].description}\r
            retryLabel="Retry" onRetry={state === 'error' ? retry : undefined} />\r
        )}\r
      </div>\r
      <p className="bf-support" role="status">{state === 'ready' ? 'The sample report is ready.' :\r
        state === 'loading' ? 'The sample report is loading.' : ''}</p>\r
    </div>\r
  );\r
}\r
`,Fe=`import {afterNextRender, Component, inject, Injector, signal, ViewEncapsulation} from '@angular/core';\r
import {UiButtonComponent, UiDataStateComponent, type UiDataState} from '../../angular';\r
\r
// Load styles/tokens.css globally in the host application. This example does not need an icon font.\r
@Component({\r
  selector: 'app-docs-data-state-demo',\r
  standalone: true,\r
  imports: [UiButtonComponent, UiDataStateComponent],\r
  encapsulation: ViewEncapsulation.None,\r
  styles: \`\r
    [data-demo="data-state"] .state-options { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }\r
    [data-demo="data-state"] [data-panel] { min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere; }\r
    [data-demo="data-state"] ul {\r
      list-style: none; margin: 0; padding: 0;\r
    }\r
    [data-demo="data-state"] li { padding-block: var(--ui-space-2); text-wrap: pretty; }\r
    [data-demo="data-state"] li + li { border-block-start: 1px solid var(--ui-border); }\r
    /* The public component's icon is decorative; keep this standalone example text-only. */\r
    [data-demo="data-state"] app-data-state .material-icons { display: none; }\r
    [data-demo="data-state"] .report-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }\r
  \`,\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="data-state" data-demo="data-state" [attr.data-state]="state()">\r
      <div #options class="state-options" role="group" aria-label="Sample report state">\r
        @for (option of states; track option.value) {\r
          <button app-button size="lg" [variant]="state() === option.value ? 'primary' : 'secondary'"\r
            [attr.aria-pressed]="state() === option.value" [attr.data-action]="option.value" (click)="state.set(option.value)">\r
            {{ option.label }}\r
          </button>\r
        }\r
      </div>\r
      <div data-panel>\r
        @let active = state();\r
        @if (active === 'ready') {\r
          <ul role="list" aria-label="Afternoon shipments">\r
            <li>Order <bdi>1042</bdi> · 3 packages, delivery 14:00–16:00</li>\r
            <li>Order <bdi>1043</bdi> · 1 package, awaiting address confirmation</li>\r
          </ul>\r
        } @else {\r
          <app-data-state [state]="active" [title]="messages[active].title" [description]="messages[active].description" />\r
          @if (active === 'error') {\r
            <button app-button variant="secondary" (click)="retry(options)">Retry</button>\r
          }\r
        }\r
      </div>\r
      <p class="report-status" role="status">{{ state() === 'ready' ? 'The sample report is ready.' :\r
        state() === 'loading' ? 'The sample report is loading.' : '' }}</p>\r
    </div>\r
  \`,\r
})\r
export class DataStateDemoComponent {\r
  private readonly injector = inject(Injector);\r
  readonly state = signal<UiDataState>('ready');\r
  readonly states = [\r
    {value: 'ready', label: 'Ready'},\r
    {value: 'loading', label: 'Loading'},\r
    {value: 'empty', label: 'No results'},\r
    {value: 'error', label: 'Error'},\r
  ] as const;\r
  readonly messages = {\r
    loading: {title: 'Loading shipment report', description: 'Getting delivery times and package counts from the warehouse.'},\r
    empty: {title: 'No shipments are scheduled for this shift', description: 'Check another day or shift in the full report.'},\r
    error: {title: 'Shipment report unavailable', description: 'The warehouse connection was lost. Select Retry to load the report again.'},\r
  };\r
\r
  retry(options: HTMLElement) {\r
    // Simulate a successful retry; move focus because the retry button no longer exists.\r
    this.state.set('ready');\r
    afterNextRender(() => options.querySelector<HTMLButtonElement>('[data-action="ready"]')?.focus(), {injector: this.injector});\r
  }\r
}\r
`,Ae=["phone","address"];function j(t,r){const i=r.trim();if(t==="address")return i?"":"نشانی تحویل را وارد کنید.";if(!i)return"شمارهٔ همراه را وارد کنید.";const o=i.replace(/[۰-۹٠-٩]/g,s=>String(s.charCodeAt(0)-(s>="۰"?1776:1632)));return/^09[0-9]{9}$/.test(o)?"":"شمارهٔ همراه باید ۱۱ رقم باشد و با ۰۹ شروع شود."}const Ue=`
  [data-example="error-summary"] {
    display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ui-space-3);
    max-inline-size: 34rem; overflow-wrap: anywhere;
  }
  [data-example="error-summary"] :is(p, .bf-error-summary) { margin: 0; }
  [data-example="error-summary"] .bf-error-summary__action { min-block-size: var(--ui-control-touch); }
  [data-example="error-summary"] .demo-error-field p { color: var(--ui-text-muted); font-size: 0.875rem; }
  [data-example="error-summary"] label { font-weight: 600; }
  [data-example="error-summary"] .demo-error-field [data-field-error] { color: var(--ui-danger); }
  [data-example="error-summary"] [data-error-result] { color: var(--ui-text-muted); }
  [data-example="error-summary"] [data-error-result]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
  [data-example="error-summary"] [data-error-submit] { justify-self: start; }
`;function He(){const t=a.useId(),r={phone:`${t}-phone`,address:`${t}-address`},i=a.useRef(null),[o,s]=a.useState({phone:"",address:""}),[n,l]=a.useState(0),[p,h]=a.useState(!1),f=Ae.flatMap(c=>o[c]?[{fieldId:r[c],message:o[c]}]:[]);a.useEffect(()=>{n&&i.current?.querySelector(".bf-error-summary")?.focus()},[n]);function u(c){c.preventDefault();const b=new FormData(c.currentTarget),g={phone:j("phone",String(b.get("phone")??"")),address:j("address",String(b.get("address")??""))},y=!g.phone&&!g.address;s(g),h(y),y||l(B=>B+1)}function v(c,b){h(!1);const g=j(c,b);o[c]&&o[c]!==g&&s(y=>({...y,[c]:g}))}return e.jsxs("form",{ref:i,lang:"fa",dir:"rtl","data-example":"error-summary",noValidate:!0,onSubmit:u,children:[e.jsx("style",{children:Ue}),e.jsx("p",{children:"برای ثبت نشانی ارسال، هر دو فیلد را پر کنید."}),e.jsx(T,{errors:f}),e.jsxs("div",{className:"bf-field demo-error-field",children:[e.jsx("label",{htmlFor:r.phone,children:"شمارهٔ همراه گیرنده"}),e.jsx(S,{id:r.phone,"data-error-field":"phone",name:"phone",type:"tel",dir:"ltr",required:!0,controlSize:"lg","aria-invalid":o.phone?!0:void 0,"aria-describedby":o.phone?`${r.phone}-error ${r.phone}-hint`:`${r.phone}-hint`,onChange:c=>v("phone",c.currentTarget.value)}),o.phone&&e.jsx("p",{id:`${r.phone}-error`,"data-field-error":!0,children:o.phone}),e.jsx("p",{id:`${r.phone}-hint`,children:"مثلاً ۰۹۱۲۳۴۵۶۷۸۹"})]}),e.jsxs("div",{className:"bf-field demo-error-field",children:[e.jsx("label",{htmlFor:r.address,children:"نشانی تحویل"}),e.jsx(S,{id:r.address,"data-error-field":"address",name:"address",type:"text",dir:"auto",required:!0,controlSize:"lg","aria-invalid":o.address?!0:void 0,"aria-describedby":o.address?`${r.address}-error`:void 0,onChange:c=>v("address",c.currentTarget.value)}),o.address&&e.jsx("p",{id:`${r.address}-error`,"data-field-error":!0,children:o.address})]}),e.jsx(d,{type:"submit",size:"lg","data-error-submit":!0,children:"ثبت نشانی ارسال"}),e.jsx("p",{role:"status","data-error-result":!0,children:p?"نشانی ارسال در این نمونه ثبت شد.":""})]})}const Ve=`import {useEffect, useId, useRef, useState, type FormEvent} from 'react';\r
import {BaftErrorSummary, Button, Input, type BaftErrorSummaryItem} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/error-summary.css';\r
\r
type Field = 'phone' | 'address';\r
const fields = ['phone', 'address'] as const;\r
\r
function validate(field: Field, value: string) {\r
  const text = value.trim();\r
  if (field === 'address') return text ? '' : 'نشانی تحویل را وارد کنید.';\r
  if (!text) return 'شمارهٔ همراه را وارد کنید.';\r
  // Normalize Persian and Arabic-Indic digits without changing the user's input.\r
  const digits = text.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) - (digit >= '۰' ? 0x06f0 : 0x0660)));\r
  return /^09[0-9]{9}$/.test(digits) ? '' : 'شمارهٔ همراه باید ۱۱ رقم باشد و با ۰۹ شروع شود.';\r
}\r
\r
const exampleStyles = \`\r
  [data-example="error-summary"] {\r
    display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ui-space-3);\r
    max-inline-size: 34rem; overflow-wrap: anywhere;\r
  }\r
  [data-example="error-summary"] :is(p, .bf-error-summary) { margin: 0; }\r
  [data-example="error-summary"] .bf-error-summary__action { min-block-size: var(--ui-control-touch); }\r
  [data-example="error-summary"] .demo-error-field p { color: var(--ui-text-muted); font-size: 0.875rem; }\r
  [data-example="error-summary"] label { font-weight: 600; }\r
  [data-example="error-summary"] .demo-error-field [data-field-error] { color: var(--ui-danger); }\r
  [data-example="error-summary"] [data-error-result] { color: var(--ui-text-muted); }\r
  [data-example="error-summary"] [data-error-result]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
  [data-example="error-summary"] [data-error-submit] { justify-self: start; }\r
\`;\r
\r
export function ErrorSummaryDemo() {\r
  const id = useId();\r
  const ids = {phone: \`\${id}-phone\`, address: \`\${id}-address\`};\r
  const form = useRef<HTMLFormElement>(null);\r
  const [errors, setErrors] = useState<Record<Field, string>>({phone: '', address: ''});\r
  const [invalidSubmissions, setInvalidSubmissions] = useState(0);\r
  const [saved, setSaved] = useState(false);\r
  const items: BaftErrorSummaryItem[] = fields.flatMap(field =>\r
    errors[field] ? [{fieldId: ids[field], message: errors[field]}] : []);\r
\r
  useEffect(() => {\r
    // Move focus on every failed submit, even if the same summary is already visible.\r
    if (invalidSubmissions) form.current?.querySelector<HTMLElement>('.bf-error-summary')?.focus();\r
  }, [invalidSubmissions]);\r
\r
  function submit(event: FormEvent<HTMLFormElement>) {\r
    event.preventDefault();\r
    const data = new FormData(event.currentTarget);\r
    const next = {phone: validate('phone', String(data.get('phone') ?? '')),\r
      address: validate('address', String(data.get('address') ?? ''))};\r
    const valid = !next.phone && !next.address;\r
    setErrors(next);\r
    setSaved(valid);\r
    if (!valid) setInvalidSubmissions(count => count + 1);\r
  }\r
\r
  function updateField(field: Field, value: string) {\r
    setSaved(false);\r
    const message = validate(field, value);\r
    if (errors[field] && errors[field] !== message) setErrors(previous => ({...previous, [field]: message}));\r
  }\r
\r
  return (\r
    <form ref={form} lang="fa" dir="rtl" data-example="error-summary" noValidate onSubmit={submit}>\r
      <style>{exampleStyles}</style>\r
      <p>برای ثبت نشانی ارسال، هر دو فیلد را پر کنید.</p>\r
      <BaftErrorSummary errors={items} />\r
      <div className="bf-field demo-error-field">\r
        <label htmlFor={ids.phone}>شمارهٔ همراه گیرنده</label>\r
        <Input id={ids.phone} data-error-field="phone" name="phone" type="tel" dir="ltr" required controlSize="lg"\r
          aria-invalid={errors.phone ? true : undefined}\r
          aria-describedby={errors.phone ? \`\${ids.phone}-error \${ids.phone}-hint\` : \`\${ids.phone}-hint\`}\r
          onChange={event => updateField('phone', event.currentTarget.value)} />\r
        {errors.phone && <p id={\`\${ids.phone}-error\`} data-field-error>{errors.phone}</p>}\r
        <p id={\`\${ids.phone}-hint\`}>مثلاً ۰۹۱۲۳۴۵۶۷۸۹</p>\r
      </div>\r
      <div className="bf-field demo-error-field">\r
        <label htmlFor={ids.address}>نشانی تحویل</label>\r
        <Input id={ids.address} data-error-field="address" name="address" type="text" dir="auto" required controlSize="lg"\r
          aria-invalid={errors.address ? true : undefined}\r
          aria-describedby={errors.address ? \`\${ids.address}-error\` : undefined}\r
          onChange={event => updateField('address', event.currentTarget.value)} />\r
        {errors.address && <p id={\`\${ids.address}-error\`} data-field-error>{errors.address}</p>}\r
      </div>\r
      <Button type="submit" size="lg" data-error-submit>ثبت نشانی ارسال</Button>\r
      <p role="status" data-error-result>{saved ? 'نشانی ارسال در این نمونه ثبت شد.' : ''}</p>\r
    </form>\r
  );\r
}\r
`,Ke=`import {afterNextRender, Component, computed, inject, Injector, signal, ViewEncapsulation} from '@angular/core';\r
import {BaftErrorSummaryComponent, UiButtonComponent, UiInputComponent, type BaftErrorSummaryItem} from '../../angular';\r
\r
type Field = 'phone' | 'address';\r
const fields = ['phone', 'address'] as const;\r
let nextId = 0;\r
\r
function validate(field: Field, value: string) {\r
  const text = value.trim();\r
  if (field === 'address') return text ? '' : 'نشانی تحویل را وارد کنید.';\r
  if (!text) return 'شمارهٔ همراه را وارد کنید.';\r
  // Normalize Persian and Arabic-Indic digits without changing the user's input.\r
  const digits = text.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) - (digit >= '۰' ? 0x06f0 : 0x0660)));\r
  return /^09[0-9]{9}$/.test(digits) ? '' : 'شمارهٔ همراه باید ۱۱ رقم باشد و با ۰۹ شروع شود.';\r
}\r
\r
// Load styles/tokens.css and styles/error-summary.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-error-summary-demo',\r
  standalone: true,\r
  imports: [BaftErrorSummaryComponent, UiButtonComponent, UiInputComponent],\r
  encapsulation: ViewEncapsulation.None,\r
  styles: \`\r
    [data-example="error-summary"] {\r
      display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ui-space-3);\r
      max-inline-size: 34rem; overflow-wrap: anywhere;\r
    }\r
    [data-example="error-summary"] :is(p, .bf-error-summary) { margin: 0; }\r
    [data-example="error-summary"] .bf-error-summary__action { min-block-size: var(--ui-control-touch); }\r
    [data-example="error-summary"] .demo-error-field { display: grid; gap: var(--ui-space-2); min-inline-size: 0; }\r
    [data-example="error-summary"] .demo-error-field p { color: var(--ui-text-muted); font-size: 0.875rem; }\r
    [data-example="error-summary"] label { font-weight: 600; }\r
    [data-example="error-summary"] .demo-error-field [data-field-error] { color: var(--ui-danger); }\r
    [data-example="error-summary"] input { box-sizing: border-box; }\r
    [data-example="error-summary"] [data-error-result] { color: var(--ui-text-muted); }\r
    [data-example="error-summary"] [data-error-result]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
    [data-example="error-summary"] [data-error-submit] { justify-self: start; }\r
  \`,\r
  template: \`\r
    <form #form lang="fa" dir="rtl" data-example="error-summary" novalidate (submit)="submit($event, form)">\r
      <p>برای ثبت نشانی ارسال، هر دو فیلد را پر کنید.</p>\r
      <baft-error-summary [errors]="items()" />\r
      <div class="demo-error-field">\r
        <label [for]="ids.phone">شمارهٔ همراه گیرنده</label>\r
        <input app-input [id]="ids.phone" data-error-field="phone" name="phone" type="tel" dir="ltr" required\r
          controlSize="lg" [invalid]="!!errors().phone" [attr.aria-describedby]="phoneDescription()"\r
          (input)="updateField('phone', $event)" />\r
        @if (errors().phone; as error) { <p [id]="ids.phone + '-error'" data-field-error>{{ error }}</p> }\r
        <p [id]="ids.phone + '-hint'">مثلاً ۰۹۱۲۳۴۵۶۷۸۹</p>\r
      </div>\r
      <div class="demo-error-field">\r
        <label [for]="ids.address">نشانی تحویل</label>\r
        <input app-input [id]="ids.address" data-error-field="address" name="address" type="text" dir="auto" required\r
          controlSize="lg" [invalid]="!!errors().address" [attr.aria-describedby]="errors().address ? ids.address + '-error' : null"\r
          (input)="updateField('address', $event)" />\r
        @if (errors().address; as error) { <p [id]="ids.address + '-error'" data-field-error>{{ error }}</p> }\r
      </div>\r
      <button app-button type="submit" size="lg" data-error-submit>ثبت نشانی ارسال</button>\r
      <p role="status" data-error-result>{{ saved() ? 'نشانی ارسال در این نمونه ثبت شد.' : '' }}</p>\r
    </form>\r
  \`,\r
})\r
export class ErrorSummaryDemo {\r
  private readonly injector = inject(Injector);\r
  private readonly id = \`docs-angular-delivery-\${++nextId}\`;\r
  readonly ids = {phone: \`\${this.id}-phone\`, address: \`\${this.id}-address\`};\r
  readonly errors = signal<Record<Field, string>>({phone: '', address: ''});\r
  readonly saved = signal(false);\r
  readonly items = computed<BaftErrorSummaryItem[]>(() => fields.flatMap(field => {\r
    const message = this.errors()[field];\r
    return message ? [{fieldId: this.ids[field], message}] : [];\r
  }));\r
  readonly phoneDescription = computed(() => this.errors().phone\r
    ? \`\${this.ids.phone}-error \${this.ids.phone}-hint\` : \`\${this.ids.phone}-hint\`);\r
\r
  submit(event: Event, form: HTMLFormElement) {\r
    event.preventDefault();\r
    const data = new FormData(form);\r
    const next = {phone: validate('phone', String(data.get('phone') ?? '')),\r
      address: validate('address', String(data.get('address') ?? ''))};\r
    const valid = !next.phone && !next.address;\r
    this.errors.set(next);\r
    this.saved.set(valid);\r
    // Move focus on every failed submit, even if the same summary is already visible.\r
    if (!valid) afterNextRender({write: () => form.querySelector<HTMLElement>('.bf-error-summary')?.focus()}, {injector: this.injector});\r
  }\r
\r
  updateField(field: Field, event: Event) {\r
    if (!(event.currentTarget instanceof HTMLInputElement)) return;\r
    this.saved.set(false);\r
    const message = validate(field, event.currentTarget.value);\r
    const current = this.errors()[field];\r
    if (current && current !== message) this.errors.update(previous => ({...previous, [field]: message}));\r
  }\r
}\r
`,Ge=["phone","address"];function R(t,r){const i=r.trim();if(t==="address")return i?"":"Enter the delivery address.";if(!i)return"Enter a mobile number.";const o=i.replace(/[۰-۹٠-٩]/g,s=>String(s.charCodeAt(0)-(s>="۰"?1776:1632)));return/^09[0-9]{9}$/.test(o)?"":"The mobile number must have 11 digits and start with 09."}const _e=`
  [data-example="error-summary"] {
    display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ui-space-3);
    max-inline-size: 34rem; overflow-wrap: anywhere;
  }
  [data-example="error-summary"] :is(p, .bf-error-summary) { margin: 0; }
  [data-example="error-summary"] .bf-error-summary__action { min-block-size: var(--ui-control-touch); }
  [data-example="error-summary"] .demo-error-field p { color: var(--ui-text-muted); font-size: 0.875rem; }
  [data-example="error-summary"] label { font-weight: 600; }
  [data-example="error-summary"] .demo-error-field [data-field-error] { color: var(--ui-danger); }
  [data-example="error-summary"] [data-error-result] { color: var(--ui-text-muted); }
  [data-example="error-summary"] [data-error-result]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
  [data-example="error-summary"] [data-error-submit] { justify-self: start; }
`;function Ye(){const t=a.useId(),r={phone:`${t}-phone`,address:`${t}-address`},i=a.useRef(null),[o,s]=a.useState({phone:"",address:""}),[n,l]=a.useState(0),[p,h]=a.useState(!1),f=Ge.flatMap(c=>o[c]?[{fieldId:r[c],message:o[c]}]:[]);a.useEffect(()=>{n&&i.current?.querySelector(".bf-error-summary")?.focus()},[n]);function u(c){c.preventDefault();const b=new FormData(c.currentTarget),g={phone:R("phone",String(b.get("phone")??"")),address:R("address",String(b.get("address")??""))},y=!g.phone&&!g.address;s(g),h(y),y||l(B=>B+1)}function v(c,b){h(!1);const g=R(c,b);o[c]&&o[c]!==g&&s(y=>({...y,[c]:g}))}return e.jsxs("form",{ref:i,lang:"en",dir:"ltr","data-example":"error-summary",noValidate:!0,onSubmit:u,children:[e.jsx("style",{children:_e}),e.jsx("p",{children:"Complete both fields to save the shipping address."}),e.jsx(T,{heading:"Fix the form errors",errors:f}),e.jsxs("div",{className:"bf-field demo-error-field",children:[e.jsx("label",{htmlFor:r.phone,children:"Recipient mobile number"}),e.jsx(S,{id:r.phone,"data-error-field":"phone",name:"phone",type:"tel",dir:"ltr",required:!0,controlSize:"lg","aria-invalid":o.phone?!0:void 0,"aria-describedby":o.phone?`${r.phone}-error ${r.phone}-hint`:`${r.phone}-hint`,onChange:c=>v("phone",c.currentTarget.value)}),o.phone&&e.jsx("p",{id:`${r.phone}-error`,"data-field-error":!0,children:o.phone}),e.jsx("p",{id:`${r.phone}-hint`,children:"For example, 09123456789"})]}),e.jsxs("div",{className:"bf-field demo-error-field",children:[e.jsx("label",{htmlFor:r.address,children:"Delivery address"}),e.jsx(S,{id:r.address,"data-error-field":"address",name:"address",type:"text",dir:"auto",required:!0,controlSize:"lg","aria-invalid":o.address?!0:void 0,"aria-describedby":o.address?`${r.address}-error`:void 0,onChange:c=>v("address",c.currentTarget.value)}),o.address&&e.jsx("p",{id:`${r.address}-error`,"data-field-error":!0,children:o.address})]}),e.jsx(d,{type:"submit",size:"lg","data-error-submit":!0,children:"Save shipping address"}),e.jsx("p",{role:"status","data-error-result":!0,children:p?"The shipping address was saved in this example.":""})]})}const Qe=`import {useEffect, useId, useRef, useState, type FormEvent} from 'react';\r
import {BaftErrorSummary, Button, Input, type BaftErrorSummaryItem} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/error-summary.css';\r
\r
type Field = 'phone' | 'address';\r
const fields = ['phone', 'address'] as const;\r
\r
function validate(field: Field, value: string) {\r
  const text = value.trim();\r
  if (field === 'address') return text ? '' : 'Enter the delivery address.';\r
  if (!text) return 'Enter a mobile number.';\r
  // Normalize Persian and Arabic-Indic digits without changing the user's input.\r
  const digits = text.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) - (digit >= '۰' ? 0x06f0 : 0x0660)));\r
  return /^09[0-9]{9}$/.test(digits) ? '' : 'The mobile number must have 11 digits and start with 09.';\r
}\r
\r
const exampleStyles = \`\r
  [data-example="error-summary"] {\r
    display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ui-space-3);\r
    max-inline-size: 34rem; overflow-wrap: anywhere;\r
  }\r
  [data-example="error-summary"] :is(p, .bf-error-summary) { margin: 0; }\r
  [data-example="error-summary"] .bf-error-summary__action { min-block-size: var(--ui-control-touch); }\r
  [data-example="error-summary"] .demo-error-field p { color: var(--ui-text-muted); font-size: 0.875rem; }\r
  [data-example="error-summary"] label { font-weight: 600; }\r
  [data-example="error-summary"] .demo-error-field [data-field-error] { color: var(--ui-danger); }\r
  [data-example="error-summary"] [data-error-result] { color: var(--ui-text-muted); }\r
  [data-example="error-summary"] [data-error-result]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
  [data-example="error-summary"] [data-error-submit] { justify-self: start; }\r
\`;\r
\r
export function ErrorSummaryDemo() {\r
  const id = useId();\r
  const ids = {phone: \`\${id}-phone\`, address: \`\${id}-address\`};\r
  const form = useRef<HTMLFormElement>(null);\r
  const [errors, setErrors] = useState<Record<Field, string>>({phone: '', address: ''});\r
  const [invalidSubmissions, setInvalidSubmissions] = useState(0);\r
  const [saved, setSaved] = useState(false);\r
  const items: BaftErrorSummaryItem[] = fields.flatMap(field =>\r
    errors[field] ? [{fieldId: ids[field], message: errors[field]}] : []);\r
\r
  useEffect(() => {\r
    // Move focus on every failed submit, even if the same summary is already visible.\r
    if (invalidSubmissions) form.current?.querySelector<HTMLElement>('.bf-error-summary')?.focus();\r
  }, [invalidSubmissions]);\r
\r
  function submit(event: FormEvent<HTMLFormElement>) {\r
    event.preventDefault();\r
    const data = new FormData(event.currentTarget);\r
    const next = {phone: validate('phone', String(data.get('phone') ?? '')),\r
      address: validate('address', String(data.get('address') ?? ''))};\r
    const valid = !next.phone && !next.address;\r
    setErrors(next);\r
    setSaved(valid);\r
    if (!valid) setInvalidSubmissions(count => count + 1);\r
  }\r
\r
  function updateField(field: Field, value: string) {\r
    setSaved(false);\r
    const message = validate(field, value);\r
    if (errors[field] && errors[field] !== message) setErrors(previous => ({...previous, [field]: message}));\r
  }\r
\r
  return (\r
    <form ref={form} lang="en" dir="ltr" data-example="error-summary" noValidate onSubmit={submit}>\r
      <style>{exampleStyles}</style>\r
      <p>Complete both fields to save the shipping address.</p>\r
      <BaftErrorSummary heading="Fix the form errors" errors={items} />\r
      <div className="bf-field demo-error-field">\r
        <label htmlFor={ids.phone}>Recipient mobile number</label>\r
        <Input id={ids.phone} data-error-field="phone" name="phone" type="tel" dir="ltr" required controlSize="lg"\r
          aria-invalid={errors.phone ? true : undefined}\r
          aria-describedby={errors.phone ? \`\${ids.phone}-error \${ids.phone}-hint\` : \`\${ids.phone}-hint\`}\r
          onChange={event => updateField('phone', event.currentTarget.value)} />\r
        {errors.phone && <p id={\`\${ids.phone}-error\`} data-field-error>{errors.phone}</p>}\r
        <p id={\`\${ids.phone}-hint\`}>For example, 09123456789</p>\r
      </div>\r
      <div className="bf-field demo-error-field">\r
        <label htmlFor={ids.address}>Delivery address</label>\r
        <Input id={ids.address} data-error-field="address" name="address" type="text" dir="auto" required controlSize="lg"\r
          aria-invalid={errors.address ? true : undefined}\r
          aria-describedby={errors.address ? \`\${ids.address}-error\` : undefined}\r
          onChange={event => updateField('address', event.currentTarget.value)} />\r
        {errors.address && <p id={\`\${ids.address}-error\`} data-field-error>{errors.address}</p>}\r
      </div>\r
      <Button type="submit" size="lg" data-error-submit>Save shipping address</Button>\r
      <p role="status" data-error-result>{saved ? 'The shipping address was saved in this example.' : ''}</p>\r
    </form>\r
  );\r
}\r
`,We=`import {afterNextRender, Component, computed, inject, Injector, signal, ViewEncapsulation} from '@angular/core';\r
import {BaftErrorSummaryComponent, UiButtonComponent, UiInputComponent, type BaftErrorSummaryItem} from '../../angular';\r
\r
type Field = 'phone' | 'address';\r
const fields = ['phone', 'address'] as const;\r
let nextId = 0;\r
\r
function validate(field: Field, value: string) {\r
  const text = value.trim();\r
  if (field === 'address') return text ? '' : 'Enter the delivery address.';\r
  if (!text) return 'Enter a mobile number.';\r
  // Normalize Persian and Arabic-Indic digits without changing the user's input.\r
  const digits = text.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) - (digit >= '۰' ? 0x06f0 : 0x0660)));\r
  return /^09[0-9]{9}$/.test(digits) ? '' : 'The mobile number must have 11 digits and start with 09.';\r
}\r
\r
// Load styles/tokens.css and styles/error-summary.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-error-summary-demo',\r
  standalone: true,\r
  imports: [BaftErrorSummaryComponent, UiButtonComponent, UiInputComponent],\r
  encapsulation: ViewEncapsulation.None,\r
  styles: \`\r
    [data-example="error-summary"] {\r
      display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ui-space-3);\r
      max-inline-size: 34rem; overflow-wrap: anywhere;\r
    }\r
    [data-example="error-summary"] :is(p, .bf-error-summary) { margin: 0; }\r
    [data-example="error-summary"] .bf-error-summary__action { min-block-size: var(--ui-control-touch); }\r
    [data-example="error-summary"] .demo-error-field { display: grid; gap: var(--ui-space-2); min-inline-size: 0; }\r
    [data-example="error-summary"] .demo-error-field p { color: var(--ui-text-muted); font-size: 0.875rem; }\r
    [data-example="error-summary"] label { font-weight: 600; }\r
    [data-example="error-summary"] .demo-error-field [data-field-error] { color: var(--ui-danger); }\r
    [data-example="error-summary"] input { box-sizing: border-box; }\r
    [data-example="error-summary"] [data-error-result] { color: var(--ui-text-muted); }\r
    [data-example="error-summary"] [data-error-result]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
    [data-example="error-summary"] [data-error-submit] { justify-self: start; }\r
  \`,\r
  template: \`\r
    <form #form lang="en" dir="ltr" data-example="error-summary" novalidate (submit)="submit($event, form)">\r
      <p>Complete both fields to save the shipping address.</p>\r
      <baft-error-summary heading="Fix the form errors" [errors]="items()" />\r
      <div class="demo-error-field">\r
        <label [for]="ids.phone">Recipient mobile number</label>\r
        <input app-input [id]="ids.phone" data-error-field="phone" name="phone" type="tel" dir="ltr" required\r
          controlSize="lg" [invalid]="!!errors().phone" [attr.aria-describedby]="phoneDescription()"\r
          (input)="updateField('phone', $event)" />\r
        @if (errors().phone; as error) { <p [id]="ids.phone + '-error'" data-field-error>{{ error }}</p> }\r
        <p [id]="ids.phone + '-hint'">For example, 09123456789</p>\r
      </div>\r
      <div class="demo-error-field">\r
        <label [for]="ids.address">Delivery address</label>\r
        <input app-input [id]="ids.address" data-error-field="address" name="address" type="text" dir="auto" required\r
          controlSize="lg" [invalid]="!!errors().address" [attr.aria-describedby]="errors().address ? ids.address + '-error' : null"\r
          (input)="updateField('address', $event)" />\r
        @if (errors().address; as error) { <p [id]="ids.address + '-error'" data-field-error>{{ error }}</p> }\r
      </div>\r
      <button app-button type="submit" size="lg" data-error-submit>Save shipping address</button>\r
      <p role="status" data-error-result>{{ saved() ? 'The shipping address was saved in this example.' : '' }}</p>\r
    </form>\r
  \`,\r
})\r
export class ErrorSummaryDemo {\r
  private readonly injector = inject(Injector);\r
  private readonly id = \`docs-angular-delivery-\${++nextId}\`;\r
  readonly ids = {phone: \`\${this.id}-phone\`, address: \`\${this.id}-address\`};\r
  readonly errors = signal<Record<Field, string>>({phone: '', address: ''});\r
  readonly saved = signal(false);\r
  readonly items = computed<BaftErrorSummaryItem[]>(() => fields.flatMap(field => {\r
    const message = this.errors()[field];\r
    return message ? [{fieldId: this.ids[field], message}] : [];\r
  }));\r
  readonly phoneDescription = computed(() => this.errors().phone\r
    ? \`\${this.ids.phone}-error \${this.ids.phone}-hint\` : \`\${this.ids.phone}-hint\`);\r
\r
  submit(event: Event, form: HTMLFormElement) {\r
    event.preventDefault();\r
    const data = new FormData(form);\r
    const next = {phone: validate('phone', String(data.get('phone') ?? '')),\r
      address: validate('address', String(data.get('address') ?? ''))};\r
    const valid = !next.phone && !next.address;\r
    this.errors.set(next);\r
    this.saved.set(valid);\r
    // Move focus on every failed submit, even if the same summary is already visible.\r
    if (!valid) afterNextRender({write: () => form.querySelector<HTMLElement>('.bf-error-summary')?.focus()}, {injector: this.injector});\r
  }\r
\r
  updateField(field: Field, event: Event) {\r
    if (!(event.currentTarget instanceof HTMLInputElement)) return;\r
    this.saved.set(false);\r
    const message = validate(field, event.currentTarget.value);\r
    const current = this.errors()[field];\r
    if (current && current !== message) this.errors.update(previous => ({...previous, [field]: message}));\r
  }\r
}\r
`,Ze=`
  [data-example="notification"] {
    display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;
  }
  [data-example="notification"] p { margin: 0; }
  [data-example="notification"] .bf-notice { flex-wrap: wrap; }
  [data-example="notification"] .bf-notice > div { flex: 1 1 13rem; }
  [data-example="notification"] .bf-notice button {
    min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);
    max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;
  }
  [data-example="notification"] .bf-notice button:last-child { margin-inline-start: auto; }
  [data-example="notification"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
  [data-example="notification"] [data-notification-restore] { justify-self: start; }
  [data-example="notification"] [role="status"] { color: var(--ui-text-muted); }
  [data-example="notification"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
`;function Je(){const[t,r]=a.useState(!0),[i,o]=a.useState(""),s=a.useRef(null),n=a.useRef(null),l=a.useRef(!1),p={id:1,variant:"info",title:"پیش‌نویس سفارش ذخیره شد",message:"هنوز برای انبار فرستاده نشده است.",action:{label:"مشاهدهٔ جزئیات",run:()=>o("پیش‌نویس را می‌توانید پیش از ارسال ویرایش کنید.")}};a.useEffect(()=>{if(!l.current)return;l.current=!1,(t?s.current?.querySelector(".bf-notice button"):n.current)?.focus()},[t]);function h(){const u=s.current,v=u?.getRootNode();l.current=!!u?.querySelector(".bf-notice")?.contains(v?.activeElement??null),r(!1),o("اعلان بسته شد.")}function f(u){l.current=u===u.getRootNode().activeElement,r(!0),o("اعلان پیش‌نویس دوباره نمایش داده شد.")}return e.jsxs("div",{ref:s,lang:"fa",dir:"rtl","data-example":"notification",children:[e.jsx("style",{children:Ze}),t?e.jsx(O,{item:p,onDismiss:h}):e.jsx(d,{ref:n,size:"lg",variant:"secondary","data-notification-restore":!0,onClick:u=>f(u.currentTarget),children:"نمایش دوبارهٔ اعلان"}),e.jsx("p",{role:"status","data-notification-result":!0,children:i})]})}const Xe=`import {useEffect, useRef, useState} from 'react';\r
import {BaftNotification, Button, type BaftToastMessage} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/feedback.css';\r
\r
const exampleStyles = \`\r
  [data-example="notification"] {\r
    display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;\r
  }\r
  [data-example="notification"] p { margin: 0; }\r
  [data-example="notification"] .bf-notice { flex-wrap: wrap; }\r
  [data-example="notification"] .bf-notice > div { flex: 1 1 13rem; }\r
  [data-example="notification"] .bf-notice button {\r
    min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);\r
    max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;\r
  }\r
  [data-example="notification"] .bf-notice button:last-child { margin-inline-start: auto; }\r
  [data-example="notification"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }\r
  [data-example="notification"] [data-notification-restore] { justify-self: start; }\r
  [data-example="notification"] [role="status"] { color: var(--ui-text-muted); }\r
  [data-example="notification"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
\`;\r
\r
export function NotificationDemo() {\r
  const [visible, setVisible] = useState(true);\r
  const [result, setResult] = useState('');\r
  const example = useRef<HTMLDivElement>(null);\r
  const restoreButton = useRef<HTMLButtonElement>(null);\r
  const moveFocus = useRef(false);\r
  const item: BaftToastMessage = {\r
    id: 1, variant: 'info', title: 'پیش‌نویس سفارش ذخیره شد',\r
    message: 'هنوز برای انبار فرستاده نشده است.',\r
    action: {label: 'مشاهدهٔ جزئیات', run: () => setResult('پیش‌نویس را می‌توانید پیش از ارسال ویرایش کنید.')},\r
  };\r
\r
  useEffect(() => {\r
    if (!moveFocus.current) return;\r
    moveFocus.current = false;\r
    const target = visible ? example.current?.querySelector<HTMLButtonElement>('.bf-notice button') : restoreButton.current;\r
    target?.focus();\r
  }, [visible]);\r
\r
  function dismiss() {\r
    const root = example.current;\r
    const tree = root?.getRootNode() as Document | ShadowRoot | undefined;\r
    moveFocus.current = !!root?.querySelector('.bf-notice')?.contains(tree?.activeElement ?? null);\r
    setVisible(false);\r
    setResult('اعلان بسته شد.');\r
  }\r
\r
  function restore(button: HTMLButtonElement) {\r
    moveFocus.current = button === (button.getRootNode() as Document | ShadowRoot).activeElement;\r
    setVisible(true);\r
    setResult('اعلان پیش‌نویس دوباره نمایش داده شد.');\r
  }\r
\r
  return (\r
    <div ref={example} lang="fa" dir="rtl" data-example="notification">\r
      <style>{exampleStyles}</style>\r
      {visible ? <BaftNotification item={item} onDismiss={dismiss} /> : (\r
        <Button ref={restoreButton} size="lg" variant="secondary" data-notification-restore\r
          onClick={event => restore(event.currentTarget)}>نمایش دوبارهٔ اعلان</Button>\r
      )}\r
      <p role="status" data-notification-result>{result}</p>\r
    </div>\r
  );\r
}\r
`,et=`import {afterNextRender, Component, inject, Injector, signal, ViewEncapsulation} from '@angular/core';\r
import {BaftNotificationComponent, UiButtonComponent, type BaftToastMessage} from '../../angular';\r
\r
// Load styles/tokens.css and styles/feedback.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-notification-demo',\r
  standalone: true,\r
  imports: [BaftNotificationComponent, UiButtonComponent],\r
  encapsulation: ViewEncapsulation.None,\r
  styles: \`\r
    [data-example="notification"] {\r
      display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;\r
    }\r
    [data-example="notification"] p { margin: 0; }\r
    [data-example="notification"] .bf-notice { flex-wrap: wrap; }\r
    [data-example="notification"] .bf-notice > div { flex: 1 1 13rem; }\r
    [data-example="notification"] .bf-notice button {\r
      min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);\r
      max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;\r
    }\r
    [data-example="notification"] .bf-notice button:last-child { margin-inline-start: auto; }\r
    [data-example="notification"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }\r
    [data-example="notification"] [data-notification-restore] { justify-self: start; }\r
    [data-example="notification"] [role="status"] { color: var(--ui-text-muted); }\r
    [data-example="notification"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
  \`,\r
  template: \`\r
    <div #example lang="fa" dir="rtl" data-example="notification">\r
      @if (visible()) {\r
        <baft-notification [item]="item" (actionRequested)="item.action?.run()" (dismissed)="dismiss(example)" />\r
      } @else {\r
        <button app-button type="button" size="lg" variant="secondary" data-notification-restore\r
          (click)="restore(example, $event)">نمایش دوبارهٔ اعلان</button>\r
      }\r
      <p role="status" data-notification-result>{{ result() }}</p>\r
    </div>\r
  \`,\r
})\r
export class NotificationDemo {\r
  private readonly injector = inject(Injector);\r
  readonly visible = signal(true);\r
  readonly result = signal('');\r
  readonly item: BaftToastMessage = {\r
    id: 1, variant: 'info', title: 'پیش‌نویس سفارش ذخیره شد',\r
    message: 'هنوز برای انبار فرستاده نشده است.',\r
    action: {label: 'مشاهدهٔ جزئیات', run: () => this.result.set('پیش‌نویس را می‌توانید پیش از ارسال ویرایش کنید.')},\r
  };\r
\r
  dismiss(example: HTMLDivElement) {\r
    const tree = example.getRootNode() as Document | ShadowRoot;\r
    if (example.querySelector('.bf-notice')?.contains(tree.activeElement)) {\r
      this.focusAfterRender(example, '[data-notification-restore]');\r
    }\r
    this.visible.set(false);\r
    this.result.set('اعلان بسته شد.');\r
  }\r
\r
  restore(example: HTMLDivElement, event: MouseEvent) {\r
    const tree = example.getRootNode() as Document | ShadowRoot;\r
    if (event.currentTarget === tree.activeElement) this.focusAfterRender(example, '.bf-notice button');\r
    this.visible.set(true);\r
    this.result.set('اعلان پیش‌نویس دوباره نمایش داده شد.');\r
  }\r
\r
  private focusAfterRender(example: HTMLDivElement, selector: string) {\r
    afterNextRender({write: () => example.querySelector<HTMLButtonElement>(selector)?.focus()}, {injector: this.injector});\r
  }\r
}\r
`,tt=`
  [data-example="notification"] {
    display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;
  }
  [data-example="notification"] p { margin: 0; }
  [data-example="notification"] .bf-notice { flex-wrap: wrap; }
  [data-example="notification"] .bf-notice > div { flex: 1 1 13rem; }
  [data-example="notification"] .bf-notice button {
    min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);
    max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;
  }
  [data-example="notification"] .bf-notice button:last-child { margin-inline-start: auto; }
  [data-example="notification"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
  [data-example="notification"] [data-notification-restore] { justify-self: start; }
  [data-example="notification"] [role="status"] { color: var(--ui-text-muted); }
  [data-example="notification"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
`;function rt(){const[t,r]=a.useState(!0),[i,o]=a.useState(""),s=a.useRef(null),n=a.useRef(null),l=a.useRef(!1),p={id:1,variant:"info",title:"Order draft saved",message:"It has not been sent to the warehouse yet.",action:{label:"View details",run:()=>o("You can edit the draft before sending it.")}};a.useEffect(()=>{if(!l.current)return;l.current=!1,(t?s.current?.querySelector(".bf-notice button"):n.current)?.focus()},[t]);function h(){const u=s.current,v=u?.getRootNode();l.current=!!u?.querySelector(".bf-notice")?.contains(v?.activeElement??null),r(!1),o("Notification dismissed.")}function f(u){l.current=u===u.getRootNode().activeElement,r(!0),o("Draft notification restored.")}return e.jsxs("div",{ref:s,lang:"en",dir:"ltr","data-example":"notification",children:[e.jsx("style",{children:tt}),t?e.jsx(O,{dismissLabel:"Dismiss",item:p,onDismiss:h}):e.jsx(d,{ref:n,size:"lg",variant:"secondary","data-notification-restore":!0,onClick:u=>f(u.currentTarget),children:"Restore notification"}),e.jsx("p",{role:"status","data-notification-result":!0,children:i})]})}const at=`import {useEffect, useRef, useState} from 'react';\r
import {BaftNotification, Button, type BaftToastMessage} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/feedback.css';\r
\r
const exampleStyles = \`\r
  [data-example="notification"] {\r
    display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;\r
  }\r
  [data-example="notification"] p { margin: 0; }\r
  [data-example="notification"] .bf-notice { flex-wrap: wrap; }\r
  [data-example="notification"] .bf-notice > div { flex: 1 1 13rem; }\r
  [data-example="notification"] .bf-notice button {\r
    min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);\r
    max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;\r
  }\r
  [data-example="notification"] .bf-notice button:last-child { margin-inline-start: auto; }\r
  [data-example="notification"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }\r
  [data-example="notification"] [data-notification-restore] { justify-self: start; }\r
  [data-example="notification"] [role="status"] { color: var(--ui-text-muted); }\r
  [data-example="notification"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
\`;\r
\r
export function NotificationDemo() {\r
  const [visible, setVisible] = useState(true);\r
  const [result, setResult] = useState('');\r
  const example = useRef<HTMLDivElement>(null);\r
  const restoreButton = useRef<HTMLButtonElement>(null);\r
  const moveFocus = useRef(false);\r
  const item: BaftToastMessage = {\r
    id: 1, variant: 'info', title: 'Order draft saved',\r
    message: 'It has not been sent to the warehouse yet.',\r
    action: {label: 'View details', run: () => setResult('You can edit the draft before sending it.')},\r
  };\r
\r
  useEffect(() => {\r
    if (!moveFocus.current) return;\r
    moveFocus.current = false;\r
    const target = visible ? example.current?.querySelector<HTMLButtonElement>('.bf-notice button') : restoreButton.current;\r
    target?.focus();\r
  }, [visible]);\r
\r
  function dismiss() {\r
    const root = example.current;\r
    const tree = root?.getRootNode() as Document | ShadowRoot | undefined;\r
    moveFocus.current = !!root?.querySelector('.bf-notice')?.contains(tree?.activeElement ?? null);\r
    setVisible(false);\r
    setResult('Notification dismissed.');\r
  }\r
\r
  function restore(button: HTMLButtonElement) {\r
    moveFocus.current = button === (button.getRootNode() as Document | ShadowRoot).activeElement;\r
    setVisible(true);\r
    setResult('Draft notification restored.');\r
  }\r
\r
  return (\r
    <div ref={example} lang="en" dir="ltr" data-example="notification">\r
      <style>{exampleStyles}</style>\r
      {visible ? <BaftNotification dismissLabel="Dismiss" item={item} onDismiss={dismiss} /> : (\r
        <Button ref={restoreButton} size="lg" variant="secondary" data-notification-restore\r
          onClick={event => restore(event.currentTarget)}>Restore notification</Button>\r
      )}\r
      <p role="status" data-notification-result>{result}</p>\r
    </div>\r
  );\r
}\r
`,it=`import {afterNextRender, Component, inject, Injector, signal, ViewEncapsulation} from '@angular/core';\r
import {BaftNotificationComponent, UiButtonComponent, type BaftToastMessage} from '../../angular';\r
\r
// Load styles/tokens.css and styles/feedback.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-notification-demo',\r
  standalone: true,\r
  imports: [BaftNotificationComponent, UiButtonComponent],\r
  encapsulation: ViewEncapsulation.None,\r
  styles: \`\r
    [data-example="notification"] {\r
      display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;\r
    }\r
    [data-example="notification"] p { margin: 0; }\r
    [data-example="notification"] .bf-notice { flex-wrap: wrap; }\r
    [data-example="notification"] .bf-notice > div { flex: 1 1 13rem; }\r
    [data-example="notification"] .bf-notice button {\r
      min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);\r
      max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;\r
    }\r
    [data-example="notification"] .bf-notice button:last-child { margin-inline-start: auto; }\r
    [data-example="notification"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }\r
    [data-example="notification"] [data-notification-restore] { justify-self: start; }\r
    [data-example="notification"] [role="status"] { color: var(--ui-text-muted); }\r
    [data-example="notification"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
  \`,\r
  template: \`\r
    <div #example lang="en" dir="ltr" data-example="notification">\r
      @if (visible()) {\r
        <baft-notification dismissLabel="Dismiss" [item]="item" (actionRequested)="item.action?.run()" (dismissed)="dismiss(example)" />\r
      } @else {\r
        <button app-button type="button" size="lg" variant="secondary" data-notification-restore\r
          (click)="restore(example, $event)">Restore notification</button>\r
      }\r
      <p role="status" data-notification-result>{{ result() }}</p>\r
    </div>\r
  \`,\r
})\r
export class NotificationDemo {\r
  private readonly injector = inject(Injector);\r
  readonly visible = signal(true);\r
  readonly result = signal('');\r
  readonly item: BaftToastMessage = {\r
    id: 1, variant: 'info', title: 'Order draft saved',\r
    message: 'It has not been sent to the warehouse yet.',\r
    action: {label: 'View details', run: () => this.result.set('You can edit the draft before sending it.')},\r
  };\r
\r
  dismiss(example: HTMLDivElement) {\r
    const tree = example.getRootNode() as Document | ShadowRoot;\r
    if (example.querySelector('.bf-notice')?.contains(tree.activeElement)) {\r
      this.focusAfterRender(example, '[data-notification-restore]');\r
    }\r
    this.visible.set(false);\r
    this.result.set('Notification dismissed.');\r
  }\r
\r
  restore(example: HTMLDivElement, event: MouseEvent) {\r
    const tree = example.getRootNode() as Document | ShadowRoot;\r
    if (event.currentTarget === tree.activeElement) this.focusAfterRender(example, '.bf-notice button');\r
    this.visible.set(true);\r
    this.result.set('Draft notification restored.');\r
  }\r
\r
  private focusAfterRender(example: HTMLDivElement, selector: string) {\r
    afterNextRender({write: () => example.querySelector<HTMLButtonElement>(selector)?.focus()}, {injector: this.injector});\r
  }\r
}\r
`,ot=`
  [data-example="notification-outlet"] {
    display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;
  }
  [data-example="notification-outlet"] p { margin: 0; }
  [data-example="notification-outlet"] .demo-notification-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
  /* Keep the demo outlet in flow instead of overlaying its host page. */
  [data-example="notification-outlet"] .bf-notice-outlet {
    position: static; z-index: auto; inline-size: 100%; max-block-size: none; overflow: visible; pointer-events: auto;
  }
  [data-example="notification-outlet"] .bf-notice-outlet:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
  [data-example="notification-outlet"] .bf-notice { flex-wrap: wrap; }
  [data-example="notification-outlet"] .bf-notice > div { flex: 1 1 13rem; }
  [data-example="notification-outlet"] .bf-notice button {
    min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);
    max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;
  }
  [data-example="notification-outlet"] .bf-notice button:last-child { margin-inline-start: auto; }
  [data-example="notification-outlet"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
  [data-example="notification-outlet"] [role="status"] { color: var(--ui-text-muted); }
  [data-example="notification-outlet"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
`;function st(){const[t]=a.useState(()=>new U),[r,i]=a.useState(""),o=a.useRef(null),s=a.useRef(null);a.useEffect(()=>()=>t.clear(),[t]);function n(p){i(""),p==="success"?t.notify("نشانی تحویل در سفارش به‌روز شد.",{variant:p,title:"تغییرات ذخیره شد",duration:0}):t.notify("برای فرستادن تغییرات به انبار دوباره تلاش کنید.",{variant:p,title:"همگام‌سازی انجام نشد",duration:0,action:{label:"تلاش دوباره",run:()=>i("همگام‌سازی سفارش در تلاش دوم انجام شد.")}})}function l(p){const f=(p.target instanceof Element?p.target.closest("button"):null)?.closest(".bf-notice"),u=p.currentTarget.getRootNode();f?.contains(u.activeElement)&&(f.dataset.variant==="warning"?s:o).current?.focus()}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"notification-outlet",children:[e.jsx("style",{children:ot}),e.jsx("p",{children:"پیام‌های ذخیره و همگام‌سازی فقط در این جایگاه نمایش داده می‌شوند."}),e.jsxs("div",{className:"demo-notification-actions",children:[e.jsx(d,{ref:o,variant:"secondary",size:"lg","data-notification-push":"success",onClick:()=>n("success"),children:"افزودن پیام موفقیت"}),e.jsx(d,{ref:s,variant:"secondary",size:"lg","data-notification-push":"warning",onClick:()=>n("warning"),children:"افزودن پیام هشدار"})]}),e.jsx("div",{onClickCapture:l,children:e.jsx(q,{queue:t})}),e.jsx("p",{role:"status","data-notification-result":!0,children:r})]})}const nt=`import {useEffect, useRef, useState, type MouseEvent} from 'react';\r
import {BaftNotificationOutlet, BaftToastQueue, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/feedback.css';\r
\r
type NoticeKind = 'success' | 'warning';\r
\r
const exampleStyles = \`\r
  [data-example="notification-outlet"] {\r
    display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;\r
  }\r
  [data-example="notification-outlet"] p { margin: 0; }\r
  [data-example="notification-outlet"] .demo-notification-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }\r
  /* Keep the demo outlet in flow instead of overlaying its host page. */\r
  [data-example="notification-outlet"] .bf-notice-outlet {\r
    position: static; z-index: auto; inline-size: 100%; max-block-size: none; overflow: visible; pointer-events: auto;\r
  }\r
  [data-example="notification-outlet"] .bf-notice-outlet:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
  [data-example="notification-outlet"] .bf-notice { flex-wrap: wrap; }\r
  [data-example="notification-outlet"] .bf-notice > div { flex: 1 1 13rem; }\r
  [data-example="notification-outlet"] .bf-notice button {\r
    min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);\r
    max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;\r
  }\r
  [data-example="notification-outlet"] .bf-notice button:last-child { margin-inline-start: auto; }\r
  [data-example="notification-outlet"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }\r
  [data-example="notification-outlet"] [role="status"] { color: var(--ui-text-muted); }\r
  [data-example="notification-outlet"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
\`;\r
\r
export function NotificationOutletDemo() {\r
  const [queue] = useState(() => new BaftToastQueue());\r
  const [result, setResult] = useState('');\r
  const successButton = useRef<HTMLButtonElement>(null);\r
  const warningButton = useRef<HTMLButtonElement>(null);\r
\r
  useEffect(() => () => queue.clear(), [queue]);\r
\r
  function push(kind: NoticeKind) {\r
    setResult('');\r
    if (kind === 'success') {\r
      queue.notify('نشانی تحویل در سفارش به‌روز شد.', {variant: kind, title: 'تغییرات ذخیره شد', duration: 0});\r
    } else {\r
      queue.notify('برای فرستادن تغییرات به انبار دوباره تلاش کنید.', {\r
        variant: kind, title: 'همگام‌سازی انجام نشد', duration: 0,\r
        action: {label: 'تلاش دوباره', run: () => setResult('همگام‌سازی سفارش در تلاش دوم انجام شد.')},\r
      });\r
    }\r
  }\r
\r
  function restoreFocusBeforeRemoval(event: MouseEvent<HTMLDivElement>) {\r
    // Both the action and dismiss remove their notice. Let the outlet handle the queue operation.\r
    const button = event.target instanceof Element ? event.target.closest('button') : null;\r
    const notice = button?.closest<HTMLElement>('.bf-notice');\r
    const root = event.currentTarget.getRootNode() as Document | ShadowRoot;\r
    if (notice?.contains(root.activeElement)) {\r
      (notice.dataset.variant === 'warning' ? warningButton : successButton).current?.focus();\r
    }\r
  }\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="notification-outlet">\r
      <style>{exampleStyles}</style>\r
      <p>پیام‌های ذخیره و همگام‌سازی فقط در این جایگاه نمایش داده می‌شوند.</p>\r
      <div className="demo-notification-actions">\r
        <Button ref={successButton} variant="secondary" size="lg" data-notification-push="success" onClick={() => push('success')}>\r
          افزودن پیام موفقیت\r
        </Button>\r
        <Button ref={warningButton} variant="secondary" size="lg" data-notification-push="warning" onClick={() => push('warning')}>\r
          افزودن پیام هشدار\r
        </Button>\r
      </div>\r
      <div onClickCapture={restoreFocusBeforeRemoval}>\r
        <BaftNotificationOutlet queue={queue} />\r
      </div>\r
      <p role="status" data-notification-result>{result}</p>\r
    </div>\r
  );\r
}\r
`,lt=`import {afterNextRender, Component, DestroyRef, inject, Renderer2, signal, ViewEncapsulation, viewChild, ElementRef} from '@angular/core';\r
import {BaftNotificationOutletComponent, BaftToastService, UiButtonComponent} from '../../angular';\r
\r
type NoticeKind = 'success' | 'warning';\r
\r
// Load styles/tokens.css and styles/feedback.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-notification-outlet-demo',\r
  standalone: true,\r
  imports: [BaftNotificationOutletComponent, UiButtonComponent],\r
  providers: [BaftToastService], // Each demo outlet gets its own queue, not the app's queue.\r
  encapsulation: ViewEncapsulation.None,\r
  styles: \`\r
    [data-example="notification-outlet"] {\r
      display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;\r
    }\r
    [data-example="notification-outlet"] p { margin: 0; }\r
    [data-example="notification-outlet"] .demo-notification-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }\r
    /* Keep the demo outlet in flow instead of overlaying its host page. */\r
    [data-example="notification-outlet"] .bf-notice-outlet {\r
      position: static; z-index: auto; inline-size: 100%; max-block-size: none; overflow: visible; pointer-events: auto;\r
    }\r
    [data-example="notification-outlet"] .bf-notice-outlet:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
    [data-example="notification-outlet"] .bf-notice { flex-wrap: wrap; }\r
    [data-example="notification-outlet"] .bf-notice > div { flex: 1 1 13rem; }\r
    [data-example="notification-outlet"] .bf-notice button {\r
      min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);\r
      max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;\r
    }\r
    [data-example="notification-outlet"] .bf-notice button:last-child { margin-inline-start: auto; }\r
    [data-example="notification-outlet"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }\r
    [data-example="notification-outlet"] [role="status"] { color: var(--ui-text-muted); }\r
    [data-example="notification-outlet"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
  \`,\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="notification-outlet">\r
      <p>پیام‌های ذخیره و همگام‌سازی فقط در این جایگاه نمایش داده می‌شوند.</p>\r
      <div class="demo-notification-actions">\r
        <button #successButton app-button type="button" variant="secondary" size="lg" data-notification-push="success"\r
          (click)="push('success')">افزودن پیام موفقیت</button>\r
        <button #warningButton app-button type="button" variant="secondary" size="lg" data-notification-push="warning"\r
          (click)="push('warning')">افزودن پیام هشدار</button>\r
      </div>\r
      <div #outlet>\r
        <baft-notification-outlet />\r
      </div>\r
      <p role="status" data-notification-result>{{ result() }}</p>\r
    </div>\r
  \`,\r
})\r
export class NotificationOutletDemo {\r
  private readonly queue = inject(BaftToastService);\r
  private readonly outlet = viewChild.required<ElementRef<HTMLDivElement>>('outlet');\r
  private readonly successButton = viewChild.required('successButton', {read: ElementRef<HTMLButtonElement>});\r
  private readonly warningButton = viewChild.required('warningButton', {read: ElementRef<HTMLButtonElement>});\r
  readonly result = signal('');\r
\r
  constructor() {\r
    const renderer = inject(Renderer2);\r
    const destroy = inject(DestroyRef);\r
    afterNextRender(() => {\r
      const outlet = this.outlet().nativeElement;\r
      // Run before the outlet's action or dismissal can remove the focused control.\r
      destroy.onDestroy(renderer.listen(outlet, 'click', (event: MouseEvent) => {\r
        const button = event.target instanceof Element ? event.target.closest('button') : null;\r
        const notice = button?.closest<HTMLElement>('.bf-notice');\r
        const root = outlet.getRootNode() as Document | ShadowRoot;\r
        if (notice?.contains(root.activeElement)) {\r
          (notice.dataset.variant === 'warning' ? this.warningButton : this.successButton)().nativeElement.focus();\r
        }\r
      }, {capture: true}));\r
    });\r
  }\r
\r
  push(kind: NoticeKind) {\r
    this.result.set('');\r
    if (kind === 'success') {\r
      this.queue.notify('نشانی تحویل در سفارش به‌روز شد.', {variant: kind, title: 'تغییرات ذخیره شد', duration: 0});\r
    } else {\r
      this.queue.notify('برای فرستادن تغییرات به انبار دوباره تلاش کنید.', {\r
        variant: kind, title: 'همگام‌سازی انجام نشد', duration: 0,\r
        action: {label: 'تلاش دوباره', run: () => this.result.set('همگام‌سازی سفارش در تلاش دوم انجام شد.')},\r
      });\r
    }\r
  }\r
}\r
`,dt=`
  [data-example="notification-outlet"] {
    display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;
  }
  [data-example="notification-outlet"] p { margin: 0; }
  [data-example="notification-outlet"] .demo-notification-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
  /* Keep the demo outlet in flow instead of overlaying its host page. */
  [data-example="notification-outlet"] .bf-notice-outlet {
    position: static; z-index: auto; inline-size: 100%; max-block-size: none; overflow: visible; pointer-events: auto;
  }
  [data-example="notification-outlet"] .bf-notice-outlet:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
  [data-example="notification-outlet"] .bf-notice { flex-wrap: wrap; }
  [data-example="notification-outlet"] .bf-notice > div { flex: 1 1 13rem; }
  [data-example="notification-outlet"] .bf-notice button {
    min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);
    max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;
  }
  [data-example="notification-outlet"] .bf-notice button:last-child { margin-inline-start: auto; }
  [data-example="notification-outlet"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
  [data-example="notification-outlet"] [role="status"] { color: var(--ui-text-muted); }
  [data-example="notification-outlet"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
`;function ct(){const[t]=a.useState(()=>new U),[r,i]=a.useState(""),o=a.useRef(null),s=a.useRef(null);a.useEffect(()=>()=>t.clear(),[t]);function n(p){i(""),p==="success"?t.notify("The delivery address on the order was updated.",{variant:p,title:"Changes saved",duration:0}):t.notify("Try again to send the changes to the warehouse.",{variant:p,title:"Sync failed",duration:0,action:{label:"Retry",run:()=>i("The order synced on the second attempt.")}})}function l(p){const f=(p.target instanceof Element?p.target.closest("button"):null)?.closest(".bf-notice"),u=p.currentTarget.getRootNode();f?.contains(u.activeElement)&&(f.dataset.variant==="warning"?s:o).current?.focus()}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"notification-outlet",children:[e.jsx("style",{children:dt}),e.jsx("p",{children:"Save and sync messages appear only in this outlet."}),e.jsxs("div",{className:"demo-notification-actions",children:[e.jsx(d,{ref:o,variant:"secondary",size:"lg","data-notification-push":"success",onClick:()=>n("success"),children:"Add success message"}),e.jsx(d,{ref:s,variant:"secondary",size:"lg","data-notification-push":"warning",onClick:()=>n("warning"),children:"Add warning message"})]}),e.jsx("div",{onClickCapture:l,children:e.jsx(q,{dismissLabel:"Dismiss",queue:t})}),e.jsx("p",{role:"status","data-notification-result":!0,children:r})]})}const ut=`import {useEffect, useRef, useState, type MouseEvent} from 'react';\r
import {BaftNotificationOutlet, BaftToastQueue, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/feedback.css';\r
\r
type NoticeKind = 'success' | 'warning';\r
\r
const exampleStyles = \`\r
  [data-example="notification-outlet"] {\r
    display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;\r
  }\r
  [data-example="notification-outlet"] p { margin: 0; }\r
  [data-example="notification-outlet"] .demo-notification-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }\r
  /* Keep the demo outlet in flow instead of overlaying its host page. */\r
  [data-example="notification-outlet"] .bf-notice-outlet {\r
    position: static; z-index: auto; inline-size: 100%; max-block-size: none; overflow: visible; pointer-events: auto;\r
  }\r
  [data-example="notification-outlet"] .bf-notice-outlet:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
  [data-example="notification-outlet"] .bf-notice { flex-wrap: wrap; }\r
  [data-example="notification-outlet"] .bf-notice > div { flex: 1 1 13rem; }\r
  [data-example="notification-outlet"] .bf-notice button {\r
    min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);\r
    max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;\r
  }\r
  [data-example="notification-outlet"] .bf-notice button:last-child { margin-inline-start: auto; }\r
  [data-example="notification-outlet"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }\r
  [data-example="notification-outlet"] [role="status"] { color: var(--ui-text-muted); }\r
  [data-example="notification-outlet"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
\`;\r
\r
export function NotificationOutletDemo() {\r
  const [queue] = useState(() => new BaftToastQueue());\r
  const [result, setResult] = useState('');\r
  const successButton = useRef<HTMLButtonElement>(null);\r
  const warningButton = useRef<HTMLButtonElement>(null);\r
\r
  useEffect(() => () => queue.clear(), [queue]);\r
\r
  function push(kind: NoticeKind) {\r
    setResult('');\r
    if (kind === 'success') {\r
      queue.notify('The delivery address on the order was updated.', {variant: kind, title: 'Changes saved', duration: 0});\r
    } else {\r
      queue.notify('Try again to send the changes to the warehouse.', {\r
        variant: kind, title: 'Sync failed', duration: 0,\r
        action: {label: 'Retry', run: () => setResult('The order synced on the second attempt.')},\r
      });\r
    }\r
  }\r
\r
  function restoreFocusBeforeRemoval(event: MouseEvent<HTMLDivElement>) {\r
    // Both the action and dismiss remove their notice. Let the outlet handle the queue operation.\r
    const button = event.target instanceof Element ? event.target.closest('button') : null;\r
    const notice = button?.closest<HTMLElement>('.bf-notice');\r
    const root = event.currentTarget.getRootNode() as Document | ShadowRoot;\r
    if (notice?.contains(root.activeElement)) {\r
      (notice.dataset.variant === 'warning' ? warningButton : successButton).current?.focus();\r
    }\r
  }\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="notification-outlet">\r
      <style>{exampleStyles}</style>\r
      <p>Save and sync messages appear only in this outlet.</p>\r
      <div className="demo-notification-actions">\r
        <Button ref={successButton} variant="secondary" size="lg" data-notification-push="success" onClick={() => push('success')}>\r
          Add success message\r
        </Button>\r
        <Button ref={warningButton} variant="secondary" size="lg" data-notification-push="warning" onClick={() => push('warning')}>\r
          Add warning message\r
        </Button>\r
      </div>\r
      <div onClickCapture={restoreFocusBeforeRemoval}>\r
        <BaftNotificationOutlet dismissLabel="Dismiss" queue={queue} />\r
      </div>\r
      <p role="status" data-notification-result>{result}</p>\r
    </div>\r
  );\r
}\r
`,pt=`import {afterNextRender, Component, DestroyRef, inject, Renderer2, signal, ViewEncapsulation, viewChild, ElementRef} from '@angular/core';\r
import {BaftNotificationOutletComponent, BaftToastService, UiButtonComponent} from '../../angular';\r
\r
type NoticeKind = 'success' | 'warning';\r
\r
// Load styles/tokens.css and styles/feedback.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-notification-outlet-demo',\r
  standalone: true,\r
  imports: [BaftNotificationOutletComponent, UiButtonComponent],\r
  providers: [BaftToastService], // Each demo outlet gets its own queue, not the app's queue.\r
  encapsulation: ViewEncapsulation.None,\r
  styles: \`\r
    [data-example="notification-outlet"] {\r
      display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;\r
    }\r
    [data-example="notification-outlet"] p { margin: 0; }\r
    [data-example="notification-outlet"] .demo-notification-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }\r
    /* Keep the demo outlet in flow instead of overlaying its host page. */\r
    [data-example="notification-outlet"] .bf-notice-outlet {\r
      position: static; z-index: auto; inline-size: 100%; max-block-size: none; overflow: visible; pointer-events: auto;\r
    }\r
    [data-example="notification-outlet"] .bf-notice-outlet:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
    [data-example="notification-outlet"] .bf-notice { flex-wrap: wrap; }\r
    [data-example="notification-outlet"] .bf-notice > div { flex: 1 1 13rem; }\r
    [data-example="notification-outlet"] .bf-notice button {\r
      min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);\r
      max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;\r
    }\r
    [data-example="notification-outlet"] .bf-notice button:last-child { margin-inline-start: auto; }\r
    [data-example="notification-outlet"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }\r
    [data-example="notification-outlet"] [role="status"] { color: var(--ui-text-muted); }\r
    [data-example="notification-outlet"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }\r
  \`,\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="notification-outlet">\r
      <p>Save and sync messages appear only in this outlet.</p>\r
      <div class="demo-notification-actions">\r
        <button #successButton app-button type="button" variant="secondary" size="lg" data-notification-push="success"\r
          (click)="push('success')">Add success message</button>\r
        <button #warningButton app-button type="button" variant="secondary" size="lg" data-notification-push="warning"\r
          (click)="push('warning')">Add warning message</button>\r
      </div>\r
      <div #outlet>\r
        <baft-notification-outlet dismissLabel="Dismiss" />\r
      </div>\r
      <p role="status" data-notification-result>{{ result() }}</p>\r
    </div>\r
  \`,\r
})\r
export class NotificationOutletDemo {\r
  private readonly queue = inject(BaftToastService);\r
  private readonly outlet = viewChild.required<ElementRef<HTMLDivElement>>('outlet');\r
  private readonly successButton = viewChild.required('successButton', {read: ElementRef<HTMLButtonElement>});\r
  private readonly warningButton = viewChild.required('warningButton', {read: ElementRef<HTMLButtonElement>});\r
  readonly result = signal('');\r
\r
  constructor() {\r
    const renderer = inject(Renderer2);\r
    const destroy = inject(DestroyRef);\r
    afterNextRender(() => {\r
      const outlet = this.outlet().nativeElement;\r
      // Run before the outlet's action or dismissal can remove the focused control.\r
      destroy.onDestroy(renderer.listen(outlet, 'click', (event: MouseEvent) => {\r
        const button = event.target instanceof Element ? event.target.closest('button') : null;\r
        const notice = button?.closest<HTMLElement>('.bf-notice');\r
        const root = outlet.getRootNode() as Document | ShadowRoot;\r
        if (notice?.contains(root.activeElement)) {\r
          (notice.dataset.variant === 'warning' ? this.warningButton : this.successButton)().nativeElement.focus();\r
        }\r
      }, {capture: true}));\r
    });\r
  }\r
\r
  push(kind: NoticeKind) {\r
    this.result.set('');\r
    if (kind === 'success') {\r
      this.queue.notify('The delivery address on the order was updated.', {variant: kind, title: 'Changes saved', duration: 0});\r
    } else {\r
      this.queue.notify('Try again to send the changes to the warehouse.', {\r
        variant: kind, title: 'Sync failed', duration: 0,\r
        action: {label: 'Retry', run: () => this.result.set('The order synced on the second attempt.')},\r
      });\r
    }\r
  }\r
}\r
`;function mt(){const[t,r]=a.useState(!1),i=a.useRef(null);return a.useLayoutEffect(()=>{t||(i.current?.focus(),i.current=null)},[t]),e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"dialog",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"dialog",onClick:o=>{i.current=o.currentTarget,r(!0)},children:"مشاهدهٔ جزئیات تحویل"}),t&&e.jsx(L,{title:"جزئیات تحویل سفارش",onDismiss:()=>r(!1),children:e.jsx("p",{children:"سفارش ۱۰۴۲ امروز بین ساعت ۱۴ تا ۱۶ تحویل می‌شود."})})]})}const ft=`import {useLayoutEffect, useRef, useState} from 'react';\r
import {BaftDialog, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/pattern-dialog.css';\r
\r
export function DialogDemo() {\r
  const [open, setOpen] = useState(false);\r
  const opener = useRef<HTMLButtonElement | null>(null);\r
\r
  useLayoutEffect(() => {\r
    if (!open) {\r
      // Restore focus after removing the modal, when the opener is no longer inert.\r
      opener.current?.focus();\r
      opener.current = null;\r
    }\r
  }, [open]);\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="dialog">\r
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="dialog"\r
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>\r
        مشاهدهٔ جزئیات تحویل\r
      </Button>\r
      {open && (\r
        <BaftDialog title="جزئیات تحویل سفارش" onDismiss={() => setOpen(false)}>\r
          <p>سفارش ۱۰۴۲ امروز بین ساعت ۱۴ تا ۱۶ تحویل می‌شود.</p>\r
        </BaftDialog>\r
      )}\r
    </div>\r
  );\r
}\r
`,gt=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {BaftDialogComponent, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-dialog-demo',\r
  standalone: true,\r
  imports: [BaftDialogComponent, UiButtonComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="dialog">\r
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"\r
        data-dialog-trigger="dialog" (click)="open.set(true)">\r
        مشاهدهٔ جزئیات تحویل\r
      </button>\r
      @if (open()) {\r
        <baft-dialog heading="جزئیات تحویل سفارش" (dismissed)="close()">\r
          <p>سفارش ۱۰۴۲ امروز بین ساعت ۱۴ تا ۱۶ تحویل می‌شود.</p>\r
        </baft-dialog>\r
      }\r
    </div>\r
  \`,\r
})\r
export class DialogDemo {\r
  private readonly injector = inject(Injector);\r
  private readonly opener = viewChild.required('opener', {read: ElementRef<HTMLButtonElement>});\r
  readonly open = signal(false);\r
\r
  close() {\r
    this.open.set(false);\r
    // Restore focus after removing the modal, when the opener is no longer inert.\r
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});\r
  }\r
}\r
`;function ht(){const[t,r]=a.useState(!1),i=a.useRef(null);return a.useLayoutEffect(()=>{t||(i.current?.focus(),i.current=null)},[t]),e.jsxs("div",{lang:"en",dir:"ltr","data-example":"dialog",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"dialog",onClick:o=>{i.current=o.currentTarget,r(!0)},children:"View delivery details"}),t&&e.jsx(L,{closeLabel:"Close",title:"Order delivery details",onDismiss:()=>r(!1),children:e.jsx("p",{children:"Order 1042 will be delivered today between 14:00 and 16:00."})})]})}const vt=`import {useLayoutEffect, useRef, useState} from 'react';\r
import {BaftDialog, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/pattern-dialog.css';\r
\r
export function DialogDemo() {\r
  const [open, setOpen] = useState(false);\r
  const opener = useRef<HTMLButtonElement | null>(null);\r
\r
  useLayoutEffect(() => {\r
    if (!open) {\r
      // Restore focus after removing the modal, when the opener is no longer inert.\r
      opener.current?.focus();\r
      opener.current = null;\r
    }\r
  }, [open]);\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="dialog">\r
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="dialog"\r
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>\r
        View delivery details\r
      </Button>\r
      {open && (\r
        <BaftDialog closeLabel="Close" title="Order delivery details" onDismiss={() => setOpen(false)}>\r
          <p>Order 1042 will be delivered today between 14:00 and 16:00.</p>\r
        </BaftDialog>\r
      )}\r
    </div>\r
  );\r
}\r
`,bt=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {BaftDialogComponent, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-dialog-demo',\r
  standalone: true,\r
  imports: [BaftDialogComponent, UiButtonComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="dialog">\r
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"\r
        data-dialog-trigger="dialog" (click)="open.set(true)">\r
        View delivery details\r
      </button>\r
      @if (open()) {\r
        <baft-dialog closeLabel="Close" heading="Order delivery details" (dismissed)="close()">\r
          <p>Order 1042 will be delivered today between 14:00 and 16:00.</p>\r
        </baft-dialog>\r
      }\r
    </div>\r
  \`,\r
})\r
export class DialogDemo {\r
  private readonly injector = inject(Injector);\r
  private readonly opener = viewChild.required('opener', {read: ElementRef<HTMLButtonElement>});\r
  readonly open = signal(false);\r
\r
  close() {\r
    this.open.set(false);\r
    // Restore focus after removing the modal, when the opener is no longer inert.\r
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});\r
  }\r
}\r
`;function yt(){const[t,r]=a.useState(!1),[i,o]=a.useState("هنوز پاسخی ثبت نشده است."),s=a.useRef(null);a.useLayoutEffect(()=>{t||(s.current?.focus(),s.current=null)},[t]);function n(l){o(l===null?"پیام بدون تأیید بسته شد.":"پیام تأیید شد."),r(!1)}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"message-box",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"message-box",onClick:l=>{s.current=l.currentTarget,r(!0)},children:"نمایش پیام ثبت سفارش"}),e.jsx("p",{role:"status",style:{color:"var(--ui-text-muted)"},children:i}),t&&e.jsx(P,{title:"سفارش ثبت شد",message:"شمارهٔ پیگیری سفارش نمونه: ۱۰۴۲.",onResult:n})]})}const xt=`import {useLayoutEffect, useRef, useState} from 'react';\r
import {BaftMessageBox, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/pattern-dialog.css';\r
\r
export function MessageBoxDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [status, setStatus] = useState('هنوز پاسخی ثبت نشده است.');\r
  const opener = useRef<HTMLButtonElement | null>(null);\r
\r
  useLayoutEffect(() => {\r
    if (!open) {\r
      // Restore focus after removing the modal, when the opener is no longer inert.\r
      opener.current?.focus();\r
      opener.current = null;\r
    }\r
  }, [open]);\r
\r
  function handleResult(value: string | null) {\r
    setStatus(value === null ? 'پیام بدون تأیید بسته شد.' : 'پیام تأیید شد.');\r
    setOpen(false);\r
  }\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="message-box">\r
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="message-box"\r
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>\r
        نمایش پیام ثبت سفارش\r
      </Button>\r
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>{status}</p>\r
      {open && (\r
        <BaftMessageBox title="سفارش ثبت شد" message="شمارهٔ پیگیری سفارش نمونه: ۱۰۴۲."\r
          onResult={handleResult} />\r
      )}\r
    </div>\r
  );\r
}\r
`,kt=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {BaftMessageBoxComponent, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-message-box-demo',\r
  standalone: true,\r
  imports: [BaftMessageBoxComponent, UiButtonComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="message-box">\r
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"\r
        data-dialog-trigger="message-box" (click)="open.set(true)">\r
        نمایش پیام ثبت سفارش\r
      </button>\r
      <p role="status" style="color: var(--ui-text-muted)">{{ status() }}</p>\r
      @if (open()) {\r
        <baft-message-box heading="سفارش ثبت شد" message="شمارهٔ پیگیری سفارش نمونه: ۱۰۴۲."\r
          (result)="handleResult($event)" />\r
      }\r
    </div>\r
  \`,\r
})\r
export class MessageBoxDemo {\r
  private readonly injector = inject(Injector);\r
  private readonly opener = viewChild.required('opener', {read: ElementRef<HTMLButtonElement>});\r
  readonly open = signal(false);\r
  readonly status = signal('هنوز پاسخی ثبت نشده است.');\r
\r
  handleResult(value: string | null) {\r
    this.status.set(value === null ? 'پیام بدون تأیید بسته شد.' : 'پیام تأیید شد.');\r
    this.open.set(false);\r
    // Restore focus after removing the modal, when the opener is no longer inert.\r
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});\r
  }\r
}\r
`;function wt(){const[t,r]=a.useState(!1),[i,o]=a.useState("No response yet."),s=a.useRef(null);a.useLayoutEffect(()=>{t||(s.current?.focus(),s.current=null)},[t]);function n(l){o(l===null?"Message closed without acknowledgment.":"Message acknowledged."),r(!1)}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"message-box",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"message-box",onClick:l=>{s.current=l.currentTarget,r(!0)},children:"Show order confirmation"}),e.jsx("p",{role:"status",style:{color:"var(--ui-text-muted)"},children:i}),t&&e.jsx(P,{title:"Order placed",message:"Sample order tracking number: 1042.",actions:[{value:"ok",label:"OK"}],onResult:n})]})}const St=`import {useLayoutEffect, useRef, useState} from 'react';\r
import {BaftMessageBox, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/pattern-dialog.css';\r
\r
export function MessageBoxDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [status, setStatus] = useState('No response yet.');\r
  const opener = useRef<HTMLButtonElement | null>(null);\r
\r
  useLayoutEffect(() => {\r
    if (!open) {\r
      // Restore focus after removing the modal, when the opener is no longer inert.\r
      opener.current?.focus();\r
      opener.current = null;\r
    }\r
  }, [open]);\r
\r
  function handleResult(value: string | null) {\r
    setStatus(value === null ? 'Message closed without acknowledgment.' : 'Message acknowledged.');\r
    setOpen(false);\r
  }\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="message-box">\r
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="message-box"\r
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>\r
        Show order confirmation\r
      </Button>\r
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>{status}</p>\r
      {open && (\r
        <BaftMessageBox title="Order placed" message="Sample order tracking number: 1042."\r
          actions={[{value: 'ok', label: 'OK'}]} onResult={handleResult} />\r
      )}\r
    </div>\r
  );\r
}\r
`,Bt=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {BaftMessageBoxComponent, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-message-box-demo',\r
  standalone: true,\r
  imports: [BaftMessageBoxComponent, UiButtonComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="message-box">\r
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"\r
        data-dialog-trigger="message-box" (click)="open.set(true)">\r
        Show order confirmation\r
      </button>\r
      <p role="status" style="color: var(--ui-text-muted)">{{ status() }}</p>\r
      @if (open()) {\r
        <baft-message-box heading="Order placed" message="Sample order tracking number: 1042."\r
          [actions]="actions" (result)="handleResult($event)" />\r
      }\r
    </div>\r
  \`,\r
})\r
export class MessageBoxDemo {\r
  private readonly injector = inject(Injector);\r
  private readonly opener = viewChild.required('opener', {read: ElementRef<HTMLButtonElement>});\r
  readonly open = signal(false);\r
  readonly actions = [{value: 'ok', label: 'OK'}];\r
  readonly status = signal('No response yet.');\r
\r
  handleResult(value: string | null) {\r
    this.status.set(value === null ? 'Message closed without acknowledgment.' : 'Message acknowledged.');\r
    this.open.set(false);\r
    // Restore focus after removing the modal, when the opener is no longer inert.\r
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});\r
  }\r
}\r
`,jt={title:"حذف پیش‌نویس سفارش",message:"پیش‌نویس سفارش ۱۰۴۲ حذف شود؟ این نمونه داده‌ای را تغییر نمی‌دهد.",cancelLabel:"انصراف",confirmLabel:"حذف پیش‌نویس"};function Rt(){const[t,r]=a.useState(!1),[i,o]=a.useState("هنوز تصمیمی گرفته نشده است."),s=a.useRef(null);a.useLayoutEffect(()=>{t||(s.current?.focus(),s.current=null)},[t]);function n(l){o(l?"حذف پیش‌نویس تأیید شد.":"حذف پیش‌نویس لغو شد."),r(!1)}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"confirm-dialog",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"confirm-dialog",onClick:l=>{s.current=l.currentTarget,r(!0)},children:"درخواست حذف پیش‌نویس"}),e.jsx("p",{role:"status",style:{color:"var(--ui-text-muted)"},children:i}),t&&e.jsx($,{data:jt,onResult:n})]})}const Ct=`import {useLayoutEffect, useRef, useState} from 'react';\r
import {Button, ConfirmDialog, type ConfirmDialogData} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/pattern-dialog.css';\r
\r
const data: ConfirmDialogData = {\r
  title: 'حذف پیش‌نویس سفارش',\r
  message: 'پیش‌نویس سفارش ۱۰۴۲ حذف شود؟ این نمونه داده‌ای را تغییر نمی‌دهد.',\r
  cancelLabel: 'انصراف',\r
  confirmLabel: 'حذف پیش‌نویس',\r
};\r
\r
export function ConfirmDialogDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [status, setStatus] = useState('هنوز تصمیمی گرفته نشده است.');\r
  const opener = useRef<HTMLButtonElement | null>(null);\r
\r
  useLayoutEffect(() => {\r
    if (!open) {\r
      // Restore focus after removing the modal, when the opener is no longer inert.\r
      opener.current?.focus();\r
      opener.current = null;\r
    }\r
  }, [open]);\r
\r
  function handleResult(confirmed: boolean) {\r
    setStatus(confirmed ? 'حذف پیش‌نویس تأیید شد.' : 'حذف پیش‌نویس لغو شد.');\r
    setOpen(false);\r
  }\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="confirm-dialog">\r
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="confirm-dialog"\r
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>\r
        درخواست حذف پیش‌نویس\r
      </Button>\r
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>{status}</p>\r
      {open && <ConfirmDialog data={data} onResult={handleResult} />}\r
    </div>\r
  );\r
}\r
`,Et=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {ConfirmDialogComponent, UiButtonComponent, type ConfirmDialogData} from '../../angular';\r
\r
// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-confirm-dialog-demo',\r
  standalone: true,\r
  imports: [ConfirmDialogComponent, UiButtonComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="confirm-dialog">\r
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"\r
        data-dialog-trigger="confirm-dialog" (click)="open.set(true)">\r
        درخواست حذف پیش‌نویس\r
      </button>\r
      <p role="status" style="color: var(--ui-text-muted)">{{ status() }}</p>\r
      @if (open()) {\r
        <app-confirm-dialog [data]="data" (result)="handleResult($event)" />\r
      }\r
    </div>\r
  \`,\r
})\r
export class ConfirmDialogDemo {\r
  private readonly injector = inject(Injector);\r
  private readonly opener = viewChild.required('opener', {read: ElementRef<HTMLButtonElement>});\r
  readonly open = signal(false);\r
  readonly status = signal('هنوز تصمیمی گرفته نشده است.');\r
  readonly data: ConfirmDialogData = {\r
    title: 'حذف پیش‌نویس سفارش',\r
    message: 'پیش‌نویس سفارش ۱۰۴۲ حذف شود؟ این نمونه داده‌ای را تغییر نمی‌دهد.',\r
    cancelLabel: 'انصراف',\r
    confirmLabel: 'حذف پیش‌نویس',\r
  };\r
\r
  handleResult(confirmed: boolean) {\r
    this.status.set(confirmed ? 'حذف پیش‌نویس تأیید شد.' : 'حذف پیش‌نویس لغو شد.');\r
    this.open.set(false);\r
    // Restore focus after removing the modal, when the opener is no longer inert.\r
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});\r
  }\r
}\r
`,Dt={title:"Delete order draft",message:"Delete the draft for order 1042? This example does not change any data.",cancelLabel:"Cancel",confirmLabel:"Delete draft"};function Nt(){const[t,r]=a.useState(!1),[i,o]=a.useState("No decision yet."),s=a.useRef(null);a.useLayoutEffect(()=>{t||(s.current?.focus(),s.current=null)},[t]);function n(l){o(l?"Draft deletion confirmed.":"Draft deletion canceled."),r(!1)}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"confirm-dialog",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"confirm-dialog",onClick:l=>{s.current=l.currentTarget,r(!0)},children:"Request draft deletion"}),e.jsx("p",{role:"status",style:{color:"var(--ui-text-muted)"},children:i}),t&&e.jsx($,{locale:"en",data:Dt,onResult:n})]})}const zt=`import {useLayoutEffect, useRef, useState} from 'react';\r
import {Button, ConfirmDialog, type ConfirmDialogData} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/pattern-dialog.css';\r
\r
const data: ConfirmDialogData = {\r
  title: 'Delete order draft',\r
  message: 'Delete the draft for order 1042? This example does not change any data.',\r
  cancelLabel: 'Cancel',\r
  confirmLabel: 'Delete draft',\r
};\r
\r
export function ConfirmDialogDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [status, setStatus] = useState('No decision yet.');\r
  const opener = useRef<HTMLButtonElement | null>(null);\r
\r
  useLayoutEffect(() => {\r
    if (!open) {\r
      // Restore focus after removing the modal, when the opener is no longer inert.\r
      opener.current?.focus();\r
      opener.current = null;\r
    }\r
  }, [open]);\r
\r
  function handleResult(confirmed: boolean) {\r
    setStatus(confirmed ? 'Draft deletion confirmed.' : 'Draft deletion canceled.');\r
    setOpen(false);\r
  }\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="confirm-dialog">\r
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="confirm-dialog"\r
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>\r
        Request draft deletion\r
      </Button>\r
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>{status}</p>\r
      {open && <ConfirmDialog locale="en" data={data} onResult={handleResult} />}\r
    </div>\r
  );\r
}\r
`,Tt=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {ConfirmDialogComponent, UiButtonComponent, type ConfirmDialogData} from '../../angular';\r
\r
// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-confirm-dialog-demo',\r
  standalone: true,\r
  imports: [ConfirmDialogComponent, UiButtonComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="confirm-dialog">\r
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"\r
        data-dialog-trigger="confirm-dialog" (click)="open.set(true)">\r
        Request draft deletion\r
      </button>\r
      <p role="status" style="color: var(--ui-text-muted)">{{ status() }}</p>\r
      @if (open()) {\r
        <app-confirm-dialog locale="en" [data]="data" (result)="handleResult($event)" />\r
      }\r
    </div>\r
  \`,\r
})\r
export class ConfirmDialogDemo {\r
  private readonly injector = inject(Injector);\r
  private readonly opener = viewChild.required('opener', {read: ElementRef<HTMLButtonElement>});\r
  readonly open = signal(false);\r
  readonly status = signal('No decision yet.');\r
  readonly data: ConfirmDialogData = {\r
    title: 'Delete order draft',\r
    message: 'Delete the draft for order 1042? This example does not change any data.',\r
    cancelLabel: 'Cancel',\r
    confirmLabel: 'Delete draft',\r
  };\r
\r
  handleResult(confirmed: boolean) {\r
    this.status.set(confirmed ? 'Draft deletion confirmed.' : 'Draft deletion canceled.');\r
    this.open.set(false);\r
    // Restore focus after removing the modal, when the opener is no longer inert.\r
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});\r
  }\r
}\r
`,Lt={id:"shipment-1042",title:"زمان تحویل سفارش ۱۰۴۲ مشخص شد",message:"سه بستهٔ کاغذ آمادهٔ ارسال‌اند. پیک در روز کاری بعد، بین ساعت ۱۴ تا ۱۶، سفارش را تحویل می‌دهد.",workspaceName:"ارسال سفارش‌ها",time:"امروز، ساعت ۱۰:۳۰",isRead:!0,targetUrl:"/orders/1042"};function Pt(){const[t,r]=a.useState(!1),[i,o]=a.useState(!1),s=a.useRef(null);return a.useEffect(()=>{t||(s.current?.focus(),s.current=null)},[t]),e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"notification-details-dialog",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"notification-details-dialog",onClick:n=>{s.current=n.currentTarget,r(!0)},children:"مشاهدهٔ جزئیات اعلان"}),e.jsx("p",{role:"status",style:{color:"var(--ui-text-muted)"},children:i?"پیش‌نمایش سفارش ۱۰۴۲: سه بسته آمادهٔ ارسال است.":"یک اعلان دربارهٔ زمان تحویل سفارش ۱۰۴۲."}),t&&e.jsx(I,{item:Lt,targetLabel:"مشاهدهٔ سفارش مرتبط",onDismiss:()=>r(!1),onNavigate:()=>{o(!0),r(!1)}})]})}const Mt=`import {useEffect, useRef, useState} from 'react';\r
import {Button, NotificationDetailsDialog, type NotificationItem} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/navigation.css';\r
\r
const notice: NotificationItem = {\r
  id: 'shipment-1042',\r
  title: 'زمان تحویل سفارش ۱۰۴۲ مشخص شد',\r
  message: 'سه بستهٔ کاغذ آمادهٔ ارسال‌اند. پیک در روز کاری بعد، بین ساعت ۱۴ تا ۱۶، سفارش را تحویل می‌دهد.',\r
  workspaceName: 'ارسال سفارش‌ها',\r
  time: 'امروز، ساعت ۱۰:۳۰',\r
  isRead: true,\r
  targetUrl: '/orders/1042',\r
};\r
\r
export function NotificationDetailsDialogDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [showOrder, setShowOrder] = useState(false);\r
  const opener = useRef<HTMLButtonElement | null>(null);\r
\r
  useEffect(() => {\r
    if (!open) {\r
      // Restore focus after the modal has been removed, not while the opener is inert.\r
      opener.current?.focus();\r
      opener.current = null;\r
    }\r
  }, [open]);\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="notification-details-dialog">\r
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="notification-details-dialog"\r
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>\r
        مشاهدهٔ جزئیات اعلان\r
      </Button>\r
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>\r
        {showOrder ? 'پیش‌نمایش سفارش ۱۰۴۲: سه بسته آمادهٔ ارسال است.' : 'یک اعلان دربارهٔ زمان تحویل سفارش ۱۰۴۲.'}\r
      </p>\r
      {open && <NotificationDetailsDialog item={notice} targetLabel="مشاهدهٔ سفارش مرتبط"\r
        onDismiss={() => setOpen(false)}\r
        onNavigate={() => {\r
          // The host handles the intent locally instead of navigating away from the docs.\r
          setShowOrder(true);\r
          setOpen(false);\r
        }}\r
      />}\r
    </div>\r
  );\r
}\r
`,Ot=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {UiButtonComponent, UiNotificationDetailsDialogComponent, type NotificationItem} from '../../angular';\r
\r
// Load styles/tokens.css and styles/navigation.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-notification-details-dialog-demo',\r
  standalone: true,\r
  imports: [UiButtonComponent, UiNotificationDetailsDialogComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="notification-details-dialog">\r
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"\r
        data-dialog-trigger="notification-details-dialog" (click)="open.set(true)">\r
        مشاهدهٔ جزئیات اعلان\r
      </button>\r
      <p role="status" style="color: var(--ui-text-muted)">\r
        {{ showOrder() ? 'پیش‌نمایش سفارش ۱۰۴۲: سه بسته آمادهٔ ارسال است.' : 'یک اعلان دربارهٔ زمان تحویل سفارش ۱۰۴۲.' }}\r
      </p>\r
      @if (open()) {\r
        <app-notification-details-dialog [item]="notice" targetLabel="مشاهدهٔ سفارش مرتبط"\r
          (dismiss)="close()" (navigate)="showRelatedOrder()" />\r
      }\r
    </div>\r
  \`,\r
})\r
export class NotificationDetailsDialogDemo {\r
  private readonly injector = inject(Injector);\r
  private readonly opener = viewChild.required<UiButtonComponent, ElementRef<HTMLButtonElement>>('opener', {read: ElementRef});\r
  readonly open = signal(false);\r
  readonly showOrder = signal(false);\r
  readonly notice: NotificationItem = {\r
    id: 'shipment-1042',\r
    title: 'زمان تحویل سفارش ۱۰۴۲ مشخص شد',\r
    message: 'سه بستهٔ کاغذ آمادهٔ ارسال‌اند. پیک در روز کاری بعد، بین ساعت ۱۴ تا ۱۶، سفارش را تحویل می‌دهد.',\r
    workspaceName: 'ارسال سفارش‌ها',\r
    time: 'امروز، ساعت ۱۰:۳۰',\r
    isRead: true,\r
    targetUrl: '/orders/1042',\r
  };\r
\r
  close() {\r
    this.open.set(false);\r
    // Restore focus after the modal has been removed, not while the opener is inert.\r
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});\r
  }\r
\r
  showRelatedOrder() {\r
    // The host handles the intent locally instead of navigating away from the docs.\r
    this.showOrder.set(true);\r
    this.close();\r
  }\r
}\r
`,qt={id:"shipment-1042",title:"Delivery scheduled for order 1042",message:"Three packs of paper are ready to ship. The courier will deliver the order on the next business day between 14:00 and 16:00.",workspaceName:"Order shipping",time:"Today at 10:30",isRead:!0,targetUrl:"/orders/1042"};function $t(){const[t,r]=a.useState(!1),[i,o]=a.useState(!1),s=a.useRef(null);return a.useEffect(()=>{t||(s.current?.focus(),s.current=null)},[t]),e.jsxs("div",{lang:"en",dir:"ltr","data-example":"notification-details-dialog",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"notification-details-dialog",onClick:n=>{s.current=n.currentTarget,r(!0)},children:"View notification details"}),e.jsx("p",{role:"status",style:{color:"var(--ui-text-muted)"},children:i?"Order 1042 preview: Three packages are ready to ship.":"A notification about delivery for order 1042."}),t&&e.jsx(I,{closeLabel:"Close",item:qt,targetLabel:"View related order",onDismiss:()=>r(!1),onNavigate:()=>{o(!0),r(!1)}})]})}const It=`import {useEffect, useRef, useState} from 'react';\r
import {Button, NotificationDetailsDialog, type NotificationItem} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/navigation.css';\r
\r
const notice: NotificationItem = {\r
  id: 'shipment-1042',\r
  title: 'Delivery scheduled for order 1042',\r
  message: 'Three packs of paper are ready to ship. The courier will deliver the order on the next business day between 14:00 and 16:00.',\r
  workspaceName: 'Order shipping',\r
  time: 'Today at 10:30',\r
  isRead: true,\r
  targetUrl: '/orders/1042',\r
};\r
\r
export function NotificationDetailsDialogDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [showOrder, setShowOrder] = useState(false);\r
  const opener = useRef<HTMLButtonElement | null>(null);\r
\r
  useEffect(() => {\r
    if (!open) {\r
      // Restore focus after the modal has been removed, not while the opener is inert.\r
      opener.current?.focus();\r
      opener.current = null;\r
    }\r
  }, [open]);\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="notification-details-dialog">\r
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="notification-details-dialog"\r
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>\r
        View notification details\r
      </Button>\r
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>\r
        {showOrder ? 'Order 1042 preview: Three packages are ready to ship.' : 'A notification about delivery for order 1042.'}\r
      </p>\r
      {open && <NotificationDetailsDialog closeLabel="Close" item={notice} targetLabel="View related order"\r
        onDismiss={() => setOpen(false)}\r
        onNavigate={() => {\r
          // The host handles the intent locally instead of navigating away from the docs.\r
          setShowOrder(true);\r
          setOpen(false);\r
        }}\r
      />}\r
    </div>\r
  );\r
}\r
`,Ft=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {UiButtonComponent, UiNotificationDetailsDialogComponent, type NotificationItem} from '../../angular';\r
\r
// Load styles/tokens.css and styles/navigation.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-notification-details-dialog-demo',\r
  standalone: true,\r
  imports: [UiButtonComponent, UiNotificationDetailsDialogComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="notification-details-dialog">\r
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"\r
        data-dialog-trigger="notification-details-dialog" (click)="open.set(true)">\r
        View notification details\r
      </button>\r
      <p role="status" style="color: var(--ui-text-muted)">\r
        {{ showOrder() ? 'Order 1042 preview: Three packages are ready to ship.' : 'A notification about delivery for order 1042.' }}\r
      </p>\r
      @if (open()) {\r
        <app-notification-details-dialog closeLabel="Close" [item]="notice" targetLabel="View related order"\r
          (dismiss)="close()" (navigate)="showRelatedOrder()" />\r
      }\r
    </div>\r
  \`,\r
})\r
export class NotificationDetailsDialogDemo {\r
  private readonly injector = inject(Injector);\r
  private readonly opener = viewChild.required<UiButtonComponent, ElementRef<HTMLButtonElement>>('opener', {read: ElementRef});\r
  readonly open = signal(false);\r
  readonly showOrder = signal(false);\r
  readonly notice: NotificationItem = {\r
    id: 'shipment-1042',\r
    title: 'Delivery scheduled for order 1042',\r
    message: 'Three packs of paper are ready to ship. The courier will deliver the order on the next business day between 14:00 and 16:00.',\r
    workspaceName: 'Order shipping',\r
    time: 'Today at 10:30',\r
    isRead: true,\r
    targetUrl: '/orders/1042',\r
  };\r
\r
  close() {\r
    this.open.set(false);\r
    // Restore focus after the modal has been removed, not while the opener is inert.\r
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});\r
  }\r
\r
  showRelatedOrder() {\r
    // The host handles the intent locally instead of navigating away from the docs.\r
    this.showOrder.set(true);\r
    this.close();\r
  }\r
}\r
`;function At(){const[t,r]=a.useState(!1),[i,o]=a.useState(),s=a.useRef(null);return a.useEffect(()=>{t||(s.current?.focus(),s.current=null)},[t]),e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"setup-prerequisite-dialog",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"setup-prerequisite-dialog",onClick:n=>{s.current=n.currentTarget,r(!0)},children:"آماده‌سازی ارسال سفارش"}),e.jsx("p",{role:"status",style:{color:"var(--ui-text-muted)"},children:i?`مرحلهٔ بعد در این نمونه: ${i}.`:"انبار ارسال هنوز انتخاب نشده است."}),t&&e.jsx(F,{title:"ابتدا انبار ارسال را انتخاب کنید",detail:"برای آماده‌سازی سفارش ۱۰۴۲، باید مشخص کنید بسته‌ها از کدام انبار ارسال شوند.",requiredStep:"انتخاب انبار ارسال",onDismiss:()=>r(!1),onSetup:n=>{o(n),r(!1)}})]})}const Ut=`import {useEffect, useRef, useState} from 'react';\r
import {Button, SetupPrerequisiteDialog} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/pattern-dialog.css';\r
\r
export function SetupPrerequisiteDialogDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [nextStep, setNextStep] = useState<string>();\r
  const opener = useRef<HTMLButtonElement | null>(null);\r
\r
  useEffect(() => {\r
    if (!open) {\r
      // Restore focus after the modal has been removed, not while the opener is inert.\r
      opener.current?.focus();\r
      opener.current = null;\r
    }\r
  }, [open]);\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="setup-prerequisite-dialog">\r
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="setup-prerequisite-dialog"\r
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>\r
        آماده‌سازی ارسال سفارش\r
      </Button>\r
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>\r
        {nextStep ? \`مرحلهٔ بعد در این نمونه: \${nextStep}.\` : 'انبار ارسال هنوز انتخاب نشده است.'}\r
      </p>\r
      {open && <SetupPrerequisiteDialog\r
        title="ابتدا انبار ارسال را انتخاب کنید"\r
        detail="برای آماده‌سازی سفارش ۱۰۴۲، باید مشخص کنید بسته‌ها از کدام انبار ارسال شوند."\r
        requiredStep="انتخاب انبار ارسال"\r
        onDismiss={() => setOpen(false)}\r
        onSetup={step => { setNextStep(step); setOpen(false); }}\r
      />}\r
    </div>\r
  );\r
}\r
`,Ht=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {SetupPrerequisiteDialogComponent, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-setup-prerequisite-dialog-demo',\r
  standalone: true,\r
  imports: [SetupPrerequisiteDialogComponent, UiButtonComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="setup-prerequisite-dialog">\r
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"\r
        data-dialog-trigger="setup-prerequisite-dialog" (click)="open.set(true)">\r
        آماده‌سازی ارسال سفارش\r
      </button>\r
      <p role="status" style="color: var(--ui-text-muted)">\r
        {{ nextStep() ? 'مرحلهٔ بعد در این نمونه: ' + nextStep() + '.' : 'انبار ارسال هنوز انتخاب نشده است.' }}\r
      </p>\r
      @if (open()) {\r
        <app-setup-prerequisite-dialog\r
          title="ابتدا انبار ارسال را انتخاب کنید"\r
          detail="برای آماده‌سازی سفارش ۱۰۴۲، باید مشخص کنید بسته‌ها از کدام انبار ارسال شوند."\r
          requiredStep="انتخاب انبار ارسال"\r
          (dismissed)="close()" (setup)="startSetup($event)" />\r
      }\r
    </div>\r
  \`,\r
})\r
export class SetupPrerequisiteDialogDemo {\r
  private readonly injector = inject(Injector);\r
  private readonly opener = viewChild.required<UiButtonComponent, ElementRef<HTMLButtonElement>>('opener', {read: ElementRef});\r
  readonly open = signal(false);\r
  readonly nextStep = signal('');\r
\r
  close() {\r
    this.open.set(false);\r
    // Restore focus after the modal has been removed, not while the opener is inert.\r
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});\r
  }\r
\r
  startSetup(step: string) {\r
    this.nextStep.set(step);\r
    this.close();\r
  }\r
}\r
`;function Vt(){const[t,r]=a.useState(!1),[i,o]=a.useState(),s=a.useRef(null);return a.useEffect(()=>{t||(s.current?.focus(),s.current=null)},[t]),e.jsxs("div",{lang:"en",dir:"ltr","data-example":"setup-prerequisite-dialog",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"setup-prerequisite-dialog",onClick:n=>{s.current=n.currentTarget,r(!0)},children:"Prepare order for shipping"}),e.jsx("p",{role:"status",style:{color:"var(--ui-text-muted)"},children:i?`Next step in this example: ${i}.`:"No shipping warehouse has been selected yet."}),t&&e.jsx(F,{locale:"en",title:"Choose a shipping warehouse first",detail:"To prepare order 1042, choose the warehouse that will ship the packages.",requiredStep:"Choose shipping warehouse",onDismiss:()=>r(!1),onSetup:n=>{o(n),r(!1)}})]})}const Kt=`import {useEffect, useRef, useState} from 'react';\r
import {Button, SetupPrerequisiteDialog} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/pattern-dialog.css';\r
\r
export function SetupPrerequisiteDialogDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [nextStep, setNextStep] = useState<string>();\r
  const opener = useRef<HTMLButtonElement | null>(null);\r
\r
  useEffect(() => {\r
    if (!open) {\r
      // Restore focus after the modal has been removed, not while the opener is inert.\r
      opener.current?.focus();\r
      opener.current = null;\r
    }\r
  }, [open]);\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="setup-prerequisite-dialog">\r
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="setup-prerequisite-dialog"\r
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>\r
        Prepare order for shipping\r
      </Button>\r
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>\r
        {nextStep ? \`Next step in this example: \${nextStep}.\` : 'No shipping warehouse has been selected yet.'}\r
      </p>\r
      {open && <SetupPrerequisiteDialog locale="en"\r
        title="Choose a shipping warehouse first"\r
        detail="To prepare order 1042, choose the warehouse that will ship the packages."\r
        requiredStep="Choose shipping warehouse"\r
        onDismiss={() => setOpen(false)}\r
        onSetup={step => { setNextStep(step); setOpen(false); }}\r
      />}\r
    </div>\r
  );\r
}\r
`,Gt=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {SetupPrerequisiteDialogComponent, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-setup-prerequisite-dialog-demo',\r
  standalone: true,\r
  imports: [SetupPrerequisiteDialogComponent, UiButtonComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="setup-prerequisite-dialog">\r
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"\r
        data-dialog-trigger="setup-prerequisite-dialog" (click)="open.set(true)">\r
        Prepare order for shipping\r
      </button>\r
      <p role="status" style="color: var(--ui-text-muted)">\r
        {{ nextStep() ? 'Next step in this example: ' + nextStep() + '.' : 'No shipping warehouse has been selected yet.' }}\r
      </p>\r
      @if (open()) {\r
        <app-setup-prerequisite-dialog locale="en"\r
          title="Choose a shipping warehouse first"\r
          detail="To prepare order 1042, choose the warehouse that will ship the packages."\r
          requiredStep="Choose shipping warehouse"\r
          (dismissed)="close()" (setup)="startSetup($event)" />\r
      }\r
    </div>\r
  \`,\r
})\r
export class SetupPrerequisiteDialogDemo {\r
  private readonly injector = inject(Injector);\r
  private readonly opener = viewChild.required<UiButtonComponent, ElementRef<HTMLButtonElement>>('opener', {read: ElementRef});\r
  readonly open = signal(false);\r
  readonly nextStep = signal('');\r
\r
  close() {\r
    this.open.set(false);\r
    // Restore focus after the modal has been removed, not while the opener is inert.\r
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});\r
  }\r
\r
  startSetup(step: string) {\r
    this.nextStep.set(step);\r
    this.close();\r
  }\r
}\r
`,_t=[{id:1,vendorKey:"sepid",vendorName:"کاغذ سپید",categoryName:"کاغذ چاپ",name:"کاغذ چاپ آ۴",code:"P-A4",unitName:"بسته",priceLabel:"۲۸۰٬۰۰۰ تومان"},{id:2,vendorKey:"sepid",vendorName:"کاغذ سپید",categoryName:"کاغذ چاپ",name:"کاغذ چاپ آ۳",code:"P-A3",unitName:"بسته",priceLabel:"۵۴۰٬۰۰۰ تومان"},{id:3,vendorKey:"karan",vendorName:"ملزومات کاران",categoryName:"بسته‌بندی",name:"پاکت پستی",code:"E-20",unitName:"عدد",canViewPrice:!1}];function Yt(){const[t,r]=a.useState(!1),[i,o]=a.useState(),s=a.useRef(null);return a.useEffect(()=>{t||(s.current?.focus(),s.current=null)},[t]),e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"select-public-product-dialog",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"select-public-product-dialog",onClick:n=>{s.current=n.currentTarget,r(!0)},children:"انتخاب محصول از فهرست عمومی"}),e.jsx("p",{role:"status",style:{color:"var(--ui-text-muted)"},children:i?`محصول انتخاب‌شده: ${i.name} از ${i.vendorName}.`:"هنوز محصولی انتخاب نشده است."}),t&&e.jsx(A,{products:_t,title:"انتخاب محصول از فهرست عمومی",onDismiss:()=>r(!1),onSelect:n=>{o(n),r(!1)}})]})}const Qt=`import {useEffect, useRef, useState} from 'react';\r
import {Button, SelectPublicProductDialog, type PublicProduct} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/pattern-dialog.css';\r
import '../../styles/pattern-catalog.css';\r
\r
const products: readonly PublicProduct[] = [\r
  {id: 1, vendorKey: 'sepid', vendorName: 'کاغذ سپید', categoryName: 'کاغذ چاپ', name: 'کاغذ چاپ آ۴', code: 'P-A4', unitName: 'بسته', priceLabel: '۲۸۰٬۰۰۰ تومان'},\r
  {id: 2, vendorKey: 'sepid', vendorName: 'کاغذ سپید', categoryName: 'کاغذ چاپ', name: 'کاغذ چاپ آ۳', code: 'P-A3', unitName: 'بسته', priceLabel: '۵۴۰٬۰۰۰ تومان'},\r
  {id: 3, vendorKey: 'karan', vendorName: 'ملزومات کاران', categoryName: 'بسته‌بندی', name: 'پاکت پستی', code: 'E-20', unitName: 'عدد', canViewPrice: false},\r
];\r
\r
export function SelectPublicProductDialogDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [selected, setSelected] = useState<PublicProduct>();\r
  const opener = useRef<HTMLButtonElement | null>(null);\r
\r
  useEffect(() => {\r
    if (!open) {\r
      // Restore focus after the modal has been removed, not while the opener is inert.\r
      opener.current?.focus();\r
      opener.current = null;\r
    }\r
  }, [open]);\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="select-public-product-dialog">\r
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="select-public-product-dialog"\r
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>\r
        انتخاب محصول از فهرست عمومی\r
      </Button>\r
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>\r
        {selected ? \`محصول انتخاب‌شده: \${selected.name} از \${selected.vendorName}.\` : 'هنوز محصولی انتخاب نشده است.'}\r
      </p>\r
      {open && <SelectPublicProductDialog products={products} title="انتخاب محصول از فهرست عمومی"\r
        onDismiss={() => setOpen(false)}\r
        onSelect={product => { setSelected(product); setOpen(false); }}\r
      />}\r
    </div>\r
  );\r
}\r
`,Wt=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {SelectPublicProductDialogComponent, UiButtonComponent, type PublicProduct} from '../../angular';\r
\r
const products: readonly PublicProduct[] = [\r
  {id: 1, vendorKey: 'sepid', vendorName: 'کاغذ سپید', categoryName: 'کاغذ چاپ', name: 'کاغذ چاپ آ۴', code: 'P-A4', unitName: 'بسته', priceLabel: '۲۸۰٬۰۰۰ تومان'},\r
  {id: 2, vendorKey: 'sepid', vendorName: 'کاغذ سپید', categoryName: 'کاغذ چاپ', name: 'کاغذ چاپ آ۳', code: 'P-A3', unitName: 'بسته', priceLabel: '۵۴۰٬۰۰۰ تومان'},\r
  {id: 3, vendorKey: 'karan', vendorName: 'ملزومات کاران', categoryName: 'بسته‌بندی', name: 'پاکت پستی', code: 'E-20', unitName: 'عدد', canViewPrice: false},\r
];\r
\r
// Load styles/tokens.css, styles/pattern-dialog.css and styles/pattern-catalog.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-select-public-product-dialog-demo',\r
  standalone: true,\r
  imports: [SelectPublicProductDialogComponent, UiButtonComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="select-public-product-dialog">\r
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"\r
        data-dialog-trigger="select-public-product-dialog" (click)="open.set(true)">\r
        انتخاب محصول از فهرست عمومی\r
      </button>\r
      <p role="status" style="color: var(--ui-text-muted)">\r
        @if (selected(); as product) {\r
          محصول انتخاب‌شده: {{ product.name }} از {{ product.vendorName }}.\r
        } @else { هنوز محصولی انتخاب نشده است. }\r
      </p>\r
      @if (open()) {\r
        <app-select-public-product-dialog [products]="products" title="انتخاب محصول از فهرست عمومی"\r
          (dismissed)="close()" (selected)="select($event)" />\r
      }\r
    </div>\r
  \`,\r
})\r
export class SelectPublicProductDialogDemo {\r
  private readonly injector = inject(Injector);\r
  private readonly opener = viewChild.required<UiButtonComponent, ElementRef<HTMLButtonElement>>('opener', {read: ElementRef});\r
  readonly open = signal(false);\r
  readonly selected = signal<PublicProduct | null>(null);\r
  readonly products = products;\r
\r
  close() {\r
    this.open.set(false);\r
    // Restore focus after the modal has been removed, not while the opener is inert.\r
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});\r
  }\r
\r
  select(product: PublicProduct) {\r
    this.selected.set(product);\r
    this.close();\r
  }\r
}\r
`,Zt=[{id:1,vendorKey:"sepid",vendorName:"Sepid Paper",categoryName:"Printer paper",name:"A4 printer paper",code:"P-A4",unitName:"Closed",priceLabel:"280,000 tomans"},{id:2,vendorKey:"sepid",vendorName:"Sepid Paper",categoryName:"Printer paper",name:"A3 printer paper",code:"P-A3",unitName:"Closed",priceLabel:"540,000 tomans"},{id:3,vendorKey:"karan",vendorName:"Karan Supplies",categoryName:"Packing",name:"Mailing envelope",code:"E-20",unitName:"item",canViewPrice:!1}];function Jt(){const[t,r]=a.useState(!1),[i,o]=a.useState(),s=a.useRef(null);return a.useEffect(()=>{t||(s.current?.focus(),s.current=null)},[t]),e.jsxs("div",{lang:"en",dir:"ltr","data-example":"select-public-product-dialog",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"select-public-product-dialog",onClick:n=>{s.current=n.currentTarget,r(!0)},children:"Choose a product from the public catalog"}),e.jsx("p",{role:"status",style:{color:"var(--ui-text-muted)"},children:i?`Selected product: ${i.name} from ${i.vendorName}.`:"No product selected yet."}),t&&e.jsx(A,{locale:"en",products:Zt,title:"Choose a product from the public catalog",onDismiss:()=>r(!1),onSelect:n=>{o(n),r(!1)}})]})}const Xt=`import {useEffect, useRef, useState} from 'react';\r
import {Button, SelectPublicProductDialog, type PublicProduct} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/pattern-dialog.css';\r
import '../../styles/pattern-catalog.css';\r
\r
const products: readonly PublicProduct[] = [\r
  {id: 1, vendorKey: 'sepid', vendorName: 'Sepid Paper', categoryName: 'Printer paper', name: 'A4 printer paper', code: 'P-A4', unitName: 'Closed', priceLabel: '280,000 tomans'},\r
  {id: 2, vendorKey: 'sepid', vendorName: 'Sepid Paper', categoryName: 'Printer paper', name: 'A3 printer paper', code: 'P-A3', unitName: 'Closed', priceLabel: '540,000 tomans'},\r
  {id: 3, vendorKey: 'karan', vendorName: 'Karan Supplies', categoryName: 'Packing', name: 'Mailing envelope', code: 'E-20', unitName: 'item', canViewPrice: false},\r
];\r
\r
export function SelectPublicProductDialogDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [selected, setSelected] = useState<PublicProduct>();\r
  const opener = useRef<HTMLButtonElement | null>(null);\r
\r
  useEffect(() => {\r
    if (!open) {\r
      // Restore focus after the modal has been removed, not while the opener is inert.\r
      opener.current?.focus();\r
      opener.current = null;\r
    }\r
  }, [open]);\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="select-public-product-dialog">\r
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="select-public-product-dialog"\r
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>\r
        Choose a product from the public catalog\r
      </Button>\r
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>\r
        {selected ? \`Selected product: \${selected.name} from \${selected.vendorName}.\` : 'No product selected yet.'}\r
      </p>\r
      {open && <SelectPublicProductDialog locale="en" products={products} title="Choose a product from the public catalog"\r
        onDismiss={() => setOpen(false)}\r
        onSelect={product => { setSelected(product); setOpen(false); }}\r
      />}\r
    </div>\r
  );\r
}\r
`,er=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {SelectPublicProductDialogComponent, UiButtonComponent, type PublicProduct} from '../../angular';\r
\r
const products: readonly PublicProduct[] = [\r
  {id: 1, vendorKey: 'sepid', vendorName: 'Sepid Paper', categoryName: 'Printer paper', name: 'A4 printer paper', code: 'P-A4', unitName: 'Closed', priceLabel: '280,000 tomans'},\r
  {id: 2, vendorKey: 'sepid', vendorName: 'Sepid Paper', categoryName: 'Printer paper', name: 'A3 printer paper', code: 'P-A3', unitName: 'Closed', priceLabel: '540,000 tomans'},\r
  {id: 3, vendorKey: 'karan', vendorName: 'Karan Supplies', categoryName: 'Packing', name: 'Mailing envelope', code: 'E-20', unitName: 'item', canViewPrice: false},\r
];\r
\r
// Load styles/tokens.css, styles/pattern-dialog.css and styles/pattern-catalog.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-select-public-product-dialog-demo',\r
  standalone: true,\r
  imports: [SelectPublicProductDialogComponent, UiButtonComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="select-public-product-dialog">\r
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"\r
        data-dialog-trigger="select-public-product-dialog" (click)="open.set(true)">\r
        Choose a product from the public catalog\r
      </button>\r
      <p role="status" style="color: var(--ui-text-muted)">\r
        @if (selected(); as product) {\r
          Selected product: {{ product.name }} from {{ product.vendorName }}.\r
        } @else { No product selected yet. }\r
      </p>\r
      @if (open()) {\r
        <app-select-public-product-dialog locale="en" [products]="products" title="Choose a product from the public catalog"\r
          (dismissed)="close()" (selected)="select($event)" />\r
      }\r
    </div>\r
  \`,\r
})\r
export class SelectPublicProductDialogDemo {\r
  private readonly injector = inject(Injector);\r
  private readonly opener = viewChild.required<UiButtonComponent, ElementRef<HTMLButtonElement>>('opener', {read: ElementRef});\r
  readonly open = signal(false);\r
  readonly selected = signal<PublicProduct | null>(null);\r
  readonly products = products;\r
\r
  close() {\r
    this.open.set(false);\r
    // Restore focus after the modal has been removed, not while the opener is inert.\r
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});\r
  }\r
\r
  select(product: PublicProduct) {\r
    this.selected.set(product);\r
    this.close();\r
  }\r
}\r
`;function m(t,r,i,o,s,n){return{preview:e.jsx("div",{className:"ref-docs-feedback-example",lang:"fa",dir:"rtl",children:e.jsx(t,{})}),snippets:[{framework:"React",code:r},{framework:"Angular",code:i}],english:{preview:e.jsx("div",{className:"ref-docs-feedback-example",lang:"en",dir:"ltr",children:e.jsx(o,{})}),snippets:[{framework:"React",code:s},{framework:"Angular",code:n}]}}}function D({children:t}){return e.jsx("kbd",{lang:"en",dir:"ltr",children:t})}const x=e.jsxs(e.Fragment,{children:["وقتی پنجره باز است، ",e.jsx(D,{children:"Tab"})," میان کنترل‌های آن حرکت می‌کند و ",e.jsx(D,{children:"Escape"})," درخواست بستن می‌دهد. پس از بستن نمونه، فوکوس به همان دکمهٔ بازکننده برمی‌گردد."]}),tr={"sync-status":G,"notification-inbox":K,"empty-state":V,"progress-ring":Q["progress-ring"],alert:W.alert,splash:{usage:"صفحهٔ آغازین را برای آماده‌سازی اولیهٔ برنامه نشان دهید، نه برای هر درخواست داده. این نمونه فقط داخل قاب پیش‌نمایش نمایش داده می‌شود.",example:m(ee,te,re,ie,oe,se),api:[{name:"children",values:"ReactNode",description:"متن یا محتوای سادهٔ وضعیت آغاز برنامه را بدهید. برنامه تصمیم می‌گیرد چه زمانی صفحهٔ آغازین را بردارد.",descriptionEn:"Provide a brief startup message or other simple status content. Your app decides when to remove the splash screen."}],accessibility:e.jsx(e.Fragment,{children:"متن وضعیت علت انتظار را توضیح می‌دهد. صفحهٔ آغازین مودال نیست و ورودی و فوکوس را مدیریت نمی‌کند؛ زمان نمایش و دسترس‌پذیری محتوای پشت آن بر عهدهٔ برنامه است."})},"loading-bar":{usage:"اگر حجم کار معلوم نیست، فقط نام عملیات را بدهید. اگر تعداد کل و تعداد انجام‌شده را می‌دانید، هر دو را در یک واحد بدهید؛ مثلاً ۲ بسته از ۵ بسته.",example:m(le,de,ce,pe,me,fe),api:[{name:"label",values:"string",description:"نامی بگذارید که بگوید کدام کار در جریان است.",descriptionEn:"Name the operation in progress."},{name:"value",values:"number | null",description:"مقدار انجام‌شده؛ صفر یعنی هنوز هیچ بخشی تمام نشده است. مقدار بیرون از بازه به نزدیک‌ترین حد محدود می‌شود.",descriptionEn:"The amount completed. Zero means no work is complete yet. Values outside the range are clamped to the nearest limit."},{name:"max",values:"number",description:"کل کار؛ پیش‌فرض ۱ است. برای درصد، ۱۰۰ بدهید. اگر کل مثبت و متناهی نباشد یا مقدار انجام‌شده مشخص و متناهی نباشد، نوار بدون مقدار نمایش داده می‌شود.",descriptionEn:"Sets the total amount of work. Defaults to 1. Use 100 for percentages. The bar is indeterminate if max is nonpositive or non-finite, or if value is missing or non-finite."}],accessibility:e.jsxs(e.Fragment,{children:["نوار از عنصر بومی ",e.jsx("code",{lang:"en",dir:"ltr",children:"progress"})," استفاده می‌کند. نام عملیات را ثابت نگه دارید؛ نتیجهٔ پایان را با متن هم نشان دهید تا کاربر فقط به طول نوار متکی نباشد."]})},skeleton:{usage:"شکل جای‌نگهدار را با محتوای نهایی هماهنگ کنید: چند سطر برای توضیح، دایره برای تصویر کاربر و قاب عریض برای تصویر. پس از دریافت، محتوای واقعی را در همان فضا نشان دهید.",example:m(he,ve,be,xe,ke,we),api:[{name:"variant",values:"text | avatar | media",description:"پیش‌فرض text است. avatar یک دایره و media یک قاب با نسبت ۱۶ به ۹ نشان می‌دهد.",descriptionEn:"Defaults to “text”. Use “avatar” for a circle or “media” for a 16:9 frame."},{name:"lines",values:"number",description:"فقط برای text: تعداد سطرها از ۱ تا ۱۲، با پیش‌فرض ۳. این عدد نشان‌دهندهٔ درصد پیشرفت نیست.",descriptionEn:"For the text variant only, choose 1 to 12 lines. The default is 3. The line count does not indicate progress."}],accessibility:e.jsx(e.Fragment,{children:"جای‌نگهدار تزئینی است و فناوری کمکی آن را نمی‌خواند. برنامه باید وضعیت بارگیری را جداگانه اعلام کند؛ پیام زنده را بیرون از ناحیه‌ای که بارگیری آن هنوز ادامه دارد قرار دهید."})},"busy-indicator":{usage:"زمانی که استفادهٔ دوباره از یک بخش ممکن است عملیات جاری را تکرار کند، فقط همان بخش را موقتاً غیرقابل تعامل کنید. بقیهٔ صفحه در دسترس می‌ماند.",example:m(Be,je,Re,Ee,De,Ne),api:[{name:"busy / label / children",values:"boolean / string / ReactNode",description:"در زمان پردازش، کنترل‌های داخل قاب غیرفعال می‌شوند ولی در صفحه می‌مانند. در label کاری را که در جریان است بنویسید.",descriptionEn:"While busy, the controls inside the container remain visible but cannot be used. Use the label to describe the operation in progress."}],accessibility:e.jsx(e.Fragment,{children:"هنگام پردازش، محتوای داخل قاب از ترتیب فوکوس خارج می‌شود و پیام وضعیت بیرون از همان بخش می‌ماند. اگر فوکوس داخل قاب بوده، جایی برای ادامهٔ کار مشخص کنید."})},"data-state":{usage:"بارگیری، نبودن داده و خطا سه حالت متفاوت‌اند. برای هرکدام دلیل و در صورت نیاز راه ادامه را نشان دهید. حالت آماده را با خود محتوا نمایش دهید.",example:m(Le,Pe,Me,$e,Ie,Fe),api:[{name:"state / stateTitle / description",values:"ready | loading | empty | error / string / string",description:"به‌جای دادهٔ قدیمی، نمای مربوط به وضعیت را نشان دهید. کامپوننت React در حالت ready چیزی رندر نمی‌کند.",descriptionEn:"Show the current state instead of stale data. In the ready state, the React component renders nothing."},{name:"onRetry / retryLabel",values:"() => void / string",description:"اگر خطا با درخواست دوباره قابل بازیابی است، تابع تلاش مجدد بدهید؛ این تابع رفتار دریافت داده را در برنامه اجرا می‌کند.",descriptionEn:"If another request could resolve the error, supply a retry callback that fetches the data again in your app."}],accessibility:e.jsx(e.Fragment,{children:"عنوان وضعیت متنی است و دکمهٔ تلاش مجدد فقط برای خطای قابل بازیابی نمایش داده می‌شود. اگر آن دکمه با شروع بارگیری حذف می‌شود، فوکوس را به مقصد مناسب منتقل کنید."})},"error-summary":{usage:"بعد از اعتبارسنجی فرم، خطاها را در یک جا نشان دهید. هر خطای مربوط به فیلد باید راهی برای رفتن مستقیم به همان فیلد داشته باشد.",example:m(He,Ve,Ke,Ye,Qe,We),api:[{name:"errors / heading",values:"readonly BaftErrorSummaryItem[] / string",description:"برای هر خطا پیام روشن بنویسید و در صورت امکان شناسهٔ کنترل مقصد را با fieldId مشخص کنید.",descriptionEn:"Write a clear message for each error. When possible, set fieldId to the ID of the affected control."},{name:"autoFocus",values:"boolean",description:"در صورت نیاز، هنگام ظاهر شدن خلاصه بعد از ارسال ناموفق فرم، فوکوس را به آن منتقل کنید.",descriptionEn:"Optionally move focus to the summary when it appears after an unsuccessful form submission."}],accessibility:e.jsx(e.Fragment,{children:"خلاصه وجود خطاها را اعلام می‌کند. دکمهٔ هر خطای دارای شناسه، فوکوس را به کنترل خطادار می‌برد؛ توضیح خطا را کنار همان کنترل هم نگه دارید."})},notification:{usage:"اعلان کوتاه را برای بازخورد یک عمل یا خبر قابل چشم‌پوشی به کار ببرید. برای پیام‌هایی که باید بلافاصله خوانده شوند، فقط به ظاهرشدن یک اعلان تکی تکیه نکنید.",example:m(Je,Xe,et,rt,at,it),api:[{name:"item / dismissLabel",values:"ToastMessage / string",description:"متن، نوع و در صورت نیاز عنوان و عمل اعلان را بدهید. نام دکمهٔ بستن را متناسب با کاربرد انتخاب کنید.",descriptionEn:"Supply the notification text and type, with an optional title and action. Give the dismiss button a label that fits the context."},{name:"onDismiss / onAction",values:"callbacks",description:"بستن اعلان و اجرای عمل اختیاری را در برنامه مدیریت کنید.",descriptionEn:"Handle dismissal and the optional notification action in your app."}],accessibility:e.jsx(e.Fragment,{children:"عنوان و متن باید بدون رنگ هم معنی‌دار باشند. در حالت کنتراست بالای سیستم، کادر اعلان و نشان فوکوس دکمهٔ بستن با رنگ‌های سیستم دیده می‌شوند. اعلان تکی ناحیهٔ زنده نیست؛ از جایگاه اعلان یا پیام وضعیت مناسب استفاده کنید. اگر بستن، کنترل دارای فوکوس را حذف می‌کند، فوکوس را به یک کنترل مرتبط برگردانید."})},"notification-outlet":{usage:"جایگاه اعلان‌ها چند پیام را از یک صف نمایش می‌دهد. در نمونه فقط از صف محلی استفاده می‌شود و اعلان‌های دیگر صفحه تغییری نمی‌کنند.",example:m(st,nt,lt,ct,ut,pt),api:[{name:"queue / dismissLabel",values:"ToastQueue / string",description:"در React صف را به جایگاه بدهید. Angular صف را از تزریق وابستگی می‌گیرد. برچسب دکمهٔ بستن اعلان قابل تنظیم است.",descriptionEn:"In React, pass the queue to the outlet. Angular injects it. You can customize the label of the dismiss button."},{name:"notify / dismiss / clear",values:"ToastQueue methods",description:"صف، افزودن، بستن و پاک‌کردن پیام‌ها را مدیریت می‌کند. برای پیام ماندگار duration را صفر بگذارید.",descriptionEn:"Use the queue to add, dismiss or clear notifications. Set duration to 0 to keep a notification visible until dismissed."}],accessibility:e.jsx(e.Fragment,{children:"جایگاه، افزوده‌شدن پیام‌ها را با اولویت معمول اعلام می‌کند و به‌خودی‌خود فوکوس نمی‌گیرد. اگر نشانگر یا فوکوس روی اعلان زمان‌دار باشد، زمان آن متوقف می‌شود. پس از خروج هر دو، فقط زمان باقی‌مانده ادامه پیدا می‌کند. برای حذف دستی اعلانِ دارای فوکوس، مقصد جایگزین داشته باشید."})},drawer:H,popover:Y,"filter-bar":_,dialog:{usage:"برای کاری که باید پیش از ادامه در یک پنجره انجام شود از دیالوگ استفاده کنید. برنامه هنگام درخواست بستن، نمونه را از صفحه برمی‌دارد.",example:m(mt,ft,gt,ht,vt,bt),api:[{name:"title / children",values:"string / ReactNode",description:"عنوان روشن و محتوای پنجره را بدهید. رندر کامپوننت، پنجره را باز می‌کند.",descriptionEn:"Provide a clear title and the dialog content. Rendering the component opens the dialog."},{name:"onDismiss / showClose / closeLabel",values:"callback / boolean / string",description:"به درخواست بستن پاسخ دهید و در صورت نیاز دکمهٔ بستن پیش‌فرض را جایگزین کنید.",descriptionEn:"Handle requests to close the dialog. You can replace the default close button if needed."}],accessibility:e.jsxs(e.Fragment,{children:[x," برای پنجره‌ای با دکمهٔ بستن سفارشی هم یک راه روشن برای خروج بگذارید."]})},"message-box":{usage:"برای پیامی کوتاه که کاربر باید آن را ببیند یا به آن پاسخ دهد، از پنجرهٔ پیام استفاده کنید. پیام غیرضروری بهتر است به‌صورت اعلان یا متن درون صفحه نمایش داده شود.",example:m(yt,xt,kt,wt,St,Bt),api:[{name:"title / message / actions",values:"string / string / readonly MessageAction[]",description:"برای هر انتخاب، متن دکمه و مقدار نتیجه را مشخص کنید. بدون انتخاب سفارشی، دکمهٔ تأیید نشان داده می‌شود.",descriptionEn:"Give each choice a button label and a result value. Without custom choices, the dialog shows a confirmation button."},{name:"onResult",values:"(value: string | null) => void",description:"با انتخاب دکمه مقدار آن و با بستن بدون انتخاب مقدار null را دریافت می‌کنید.",descriptionEn:"Receives the chosen button’s value or null if the dialog closes without a selection."}],accessibility:e.jsxs(e.Fragment,{children:[x," نام دکمه باید نتیجهٔ انتخاب را روشن کند."]})},"confirm-dialog":{usage:"برای تصمیمی که نتیجهٔ مهم دارد، موضوع و پیامد آن را پیش از تأیید توضیح دهید. انصراف باید کاربر را بدون اجرای عملیات به همان صفحه برگرداند.",example:m(Rt,Ct,Et,Nt,zt,Tt),api:[{name:"data",values:"ConfirmDialogData",description:"عنوان، پیام، متن دو دکمه و در صورت نیاز جزئیات تغییر قیمت یا کد را بدهید.",descriptionEn:"Provide the title, message and both button labels. Include details of a price or code change if needed."},{name:"onResult",values:"(confirmed: boolean) => void",description:"تأیید مقدار true و انصراف یا بستن مقدار false می‌دهد. اجرای تصمیم بر عهدهٔ برنامه است.",descriptionEn:"Receives true on confirmation and false on cancellation or dismissal. Your app carries out the decision."}],accessibility:e.jsxs(e.Fragment,{children:[x," برای گزینهٔ تأیید نام مشخصی مثل «حذف پیش‌نویس» بگذارید تا کاربر برای فهم عمل به رنگ دکمه متکی نباشد."]})},"notification-details-dialog":{usage:"وقتی متن اعلان به زمینه یا توضیح بیشتری نیاز دارد، جزئیات آن را در پنجره‌ای که کاربر خودش باز می‌کند نشان دهید.",example:m(Pt,Mt,Ot,$t,It,Ft),api:[{name:"item / closeLabel / targetLabel",values:"NotificationItem / string / string",description:"عنوان، متن، زمان و در صورت نیاز مقصد را بدهید. متن دکمه‌های بستن و رفتن به بخش مرتبط قابل تنظیم است.",descriptionEn:"Provide the title, text, time and optional destination. Customize the labels for closing the dialog and opening the related section."},{name:"onDismiss / onNavigate",values:"callbacks",description:"بستن و رفتن به بخش مرتبط را مدیریت کنید؛ نمونه به نشانی خارجی نمی‌رود.",descriptionEn:"Handle dismissal and navigation to the related section. The example does not open an external URL."}],accessibility:e.jsxs(e.Fragment,{children:[x," عنوان اعلان نام پنجره است و دکمهٔ رفتن به مقصد باید به‌روشنی بگوید چه بخشی را باز می‌کند."]})},"setup-prerequisite-dialog":{usage:"اگر کاری بدون تکمیل یک مرحله شروع نمی‌شود، پیش‌نیاز را توضیح دهید و راه ادامه یا موکول‌کردن آن به بعد را نشان دهید.",example:m(At,Ut,Ht,Vt,Kt,Gt),api:[{name:"title / detail / requiredStep",values:"string / string / string",description:"مرحلهٔ لازم و دلیل نیاز به آن را مشخص کنید.",descriptionEn:"Identify the required step and explain why it is necessary."},{name:"onDismiss / onSetup",values:"callbacks",description:"بستن یا شناسهٔ مرحلهٔ انتخاب‌شده را دریافت کنید. برنامه تصمیم می‌گیرد مرحله را کجا باز کند.",descriptionEn:"Handle dismissal or receive the ID of the selected step. Your app decides where to open that step."}],accessibility:e.jsxs(e.Fragment,{children:[x," توضیح دهید چه چیزی ناقص است و رفتن به راه‌اندازی چه کاری انجام می‌دهد."]})},"select-public-product-dialog":{usage:"در یک کاتالوگ گروه‌بندی‌شده، ابتدا تأمین‌کننده و بعد محصول را انتخاب کنید. این نمونه فقط از دادهٔ محلی استفاده می‌کند.",example:m(Yt,Qt,Wt,Jt,Xt,er),frameworkApi:J,accessibility:e.jsxs(e.Fragment,{children:[x," فیلدهای جست‌وجو برچسب دارند و گزینه‌ها با صفحه‌کلید قابل انتخاب‌اند؛ نتیجهٔ خالی یا خطا هم با متن توضیح داده می‌شود."]})}};function Er({id:t}){return e.jsx(Z,{guide:tr[t]})}export{Er as default};
