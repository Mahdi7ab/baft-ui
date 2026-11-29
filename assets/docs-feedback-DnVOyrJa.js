import{x as a,j as e,w as d,e as R,d as C,b as D,D as E,B as N,I as w}from"./index-bDX4mtkg.js";import{D as z}from"./docs-component-guide-BUXIrfyJ.js";import"./toolbar-DfyMbQAm.js";import{B as L,b as T,T as M,c as q,D as I,M as F,C as P,N as $,a as O,S as U}from"./busy-D3zdRVqE.js";/* empty css                   */import"./tabs-DKvvYGFC.js";const H=`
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
`;function A(){const[t,r]=a.useState(!1);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"splash","data-demo":"splash","data-state":t?"loading":"ready",children:[e.jsx("style",{children:H}),e.jsx(d,{variant:"secondary",size:"lg","data-action":t?"hide":"show",onClick:()=>r(o=>!o),children:t?"پایان راه‌اندازی نمونه":"نمایش صفحهٔ آغازین"}),e.jsx("div",{"data-panel":!0,children:t?e.jsxs(R,{children:[e.jsx("strong",{children:"میز ارسال بافت"}),e.jsx("span",{children:"در حال خواندن تنظیمات انبار…"})]}):e.jsxs("div",{className:"workspace",children:[e.jsx("strong",{children:"میز ارسال بافت"}),e.jsx("span",{children:"انبار تهران · نوبت بعدازظهر"})]})}),e.jsx("p",{className:"bf-support",role:"status",children:t?"راه‌اندازی میز ارسال آغاز شد.":"میز ارسال آماده است."})]})}const K=`import {useState} from 'react';\r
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
`,V=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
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
`,_=`
  [data-demo="loading-bar"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface);
  }
  [data-demo="loading-bar"] .shipment-label, [data-demo="loading-bar"] .shipment-row {
    display: block; margin: 0; padding: var(--ui-space-2) var(--ui-space-3);
  }
  [data-demo="loading-bar"] .progress-slot {
    min-block-size: .25rem; background: var(--ui-surface-muted);
  }
`;function Q(){const[t,r]=a.useState(!1),o="در حال تازه‌سازی فهرست مرسوله‌ها";return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"loading-bar","data-demo":"loading-bar","data-state":t?"loading":"idle",children:[e.jsx("style",{children:_}),e.jsx(d,{variant:"secondary",size:"lg","data-action":"toggle",onClick:()=>r(i=>!i),children:t?"پایان تازه‌سازی نمونه":"تازه‌سازی فهرست نمونه"}),e.jsxs("div",{"data-panel":!0,children:[e.jsx("strong",{className:"shipment-label",children:"مرسوله‌های نوبت بعدازظهر"}),e.jsx("div",{className:"progress-slot",children:t&&e.jsx(C,{label:o})}),e.jsxs("p",{className:"shipment-row","aria-busy":t,children:["سفارش ",e.jsx("bdi",{children:"۱۰۴۲"})," · سه بسته آمادهٔ ارسال"]})]}),e.jsx("p",{className:"bf-support",role:"status",children:t?`${o}…`:"فهرست مرسوله‌ها آماده است."})]})}const G=`import {useState} from 'react';\r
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
    </div>\r
  );\r
}\r
`,J=`import {Component, signal} from '@angular/core';\r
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
    </div>\r
  \`,\r
})\r
export class LoadingBarDemoComponent {\r
  readonly loading = signal(false);\r
  readonly label = 'در حال تازه‌سازی فهرست مرسوله‌ها';\r
\r
  toggle() {\r
    this.loading.update(value => !value);\r
  }\r
}\r
`,W=`
  [data-demo="skeleton"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); padding: var(--ui-space-3);
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface); overflow-wrap: anywhere;
  }
  [data-demo="skeleton"] .shipment-content { min-block-size: 5rem; margin-block-start: var(--ui-space-2); }
  [data-demo="skeleton"] dl { margin: 0; }
  [data-demo="skeleton"] dl > div { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-2); }
  [data-demo="skeleton"] dd { margin: 0; font-weight: 600; }
`;function X(){const[t,r]=a.useState(!0);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"skeleton","data-demo":"skeleton","data-state":t?"loading":"ready",children:[e.jsx("style",{children:W}),e.jsx(d,{variant:"secondary",size:"lg","data-action":"toggle",onClick:()=>r(o=>!o),children:t?"نمایش اطلاعات دریافت‌شده":"بارگیری دوبارهٔ نمونه"}),e.jsxs("div",{"data-panel":!0,children:[e.jsxs("strong",{children:["اطلاعات ارسال سفارش ",e.jsx("bdi",{children:"۱۰۴۲"})]}),e.jsx("div",{className:"shipment-content","aria-busy":t,children:t?e.jsx(D,{lines:3}):e.jsxs("dl",{children:[e.jsxs("div",{children:[e.jsx("dt",{children:"مبدأ:"}),e.jsx("dd",{children:"انبار تهران"})]}),e.jsxs("div",{children:[e.jsx("dt",{children:"بسته‌ها:"}),e.jsx("dd",{children:"۳ بسته کاغذ"})]}),e.jsxs("div",{children:[e.jsx("dt",{children:"زمان تحویل:"}),e.jsx("dd",{children:"۱۴ تا ۱۶"})]})]})})]}),e.jsx("p",{className:"bf-support",role:"status",children:t?"در حال دریافت اطلاعات ارسال…":"اطلاعات ارسال آماده است."})]})}const Y=`import {useState} from 'react';\r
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
  [data-demo="skeleton"] .shipment-content { min-block-size: 5rem; margin-block-start: var(--ui-space-2); }\r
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
          {loading ? <BaftSkeleton lines={3} /> : (\r
            <dl>\r
              <div><dt>مبدأ:</dt><dd>انبار تهران</dd></div>\r
              <div><dt>بسته‌ها:</dt><dd>۳ بسته کاغذ</dd></div>\r
              <div><dt>زمان تحویل:</dt><dd>۱۴ تا ۱۶</dd></div>\r
            </dl>\r
          )}\r
        </div>\r
      </div>\r
      <p className="bf-support" role="status">{loading ? 'در حال دریافت اطلاعات ارسال…' : 'اطلاعات ارسال آماده است.'}</p>\r
    </div>\r
  );\r
}\r
`,Z=`import {Component, signal} from '@angular/core';\r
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
    .shipment-content { min-block-size: 5rem; margin-block-start: var(--ui-space-2); }\r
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
          @if (loading()) {\r
            <baft-skeleton [lines]="3" />\r
          } @else {\r
            <dl>\r
              <div><dt>مبدأ:</dt><dd>انبار تهران</dd></div>\r
              <div><dt>بسته‌ها:</dt><dd>۳ بسته کاغذ</dd></div>\r
              <div><dt>زمان تحویل:</dt><dd>۱۴ تا ۱۶</dd></div>\r
            </dl>\r
          }\r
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
`,ee=`
  [data-demo="busy-indicator"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface);
  }
  [data-demo="busy-indicator"] .shipment-actions { padding: var(--ui-space-3) var(--ui-space-4); }
  [data-demo="busy-indicator"] .shipment-actions p { margin: 0 0 var(--ui-space-2); }
`;function te(){const[t,r]=a.useState(!1),[o,i]=a.useState(!1);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"busy-indicator","data-demo":"busy-indicator","data-state":t?"busy":"idle",children:[e.jsx("style",{children:ee}),e.jsx(d,{variant:"secondary",size:"lg","data-action":"toggle",onClick:s=>{s.currentTarget.focus(),r(n=>!n)},children:t?"پایان پردازش نمونه":"شروع پردازش نمونه"}),e.jsx("div",{"data-panel":!0,children:e.jsx(L,{busy:t,label:"در حال آماده‌سازی برچسب‌ها…",children:e.jsxs("div",{className:"shipment-actions",children:[e.jsxs("p",{children:["بسته‌های سفارش ",e.jsx("bdi",{children:"۱۰۴۲"})]}),e.jsx(d,{variant:"secondary",size:"lg","data-action":"check",onClick:()=>i(!0),children:"بررسی بسته‌ها"})]})})}),e.jsx("p",{className:"bf-support",role:"status",children:o?"هر سه بسته آمادهٔ تحویل به پیک‌اند.":"این بررسی فقط روی سفارش نمونه انجام می‌شود."})]})}const re=`import {useState} from 'react';\r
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
`,ae=`import {Component, signal} from '@angular/core';\r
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
`,oe=[{value:"ready",label:"آماده"},{value:"loading",label:"در حال دریافت"},{value:"empty",label:"بدون نتیجه"},{value:"error",label:"خطا"}],k={loading:{title:"در حال دریافت گزارش ارسال",description:"زمان تحویل و تعداد بسته‌ها از انبار دریافت می‌شود."},empty:{title:"مرسوله‌ای برای این نوبت ثبت نشده است",description:"در گزارش اصلی می‌توانید روز یا نوبت دیگری را بررسی کنید."},error:{title:"گزارش ارسال در دسترس نیست",description:"ارتباط با انبار قطع شده است. برای دریافت دوباره، تلاش مجدد را انتخاب کنید."}},ie=`
  [data-demo="data-state"] .state-options { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
  [data-demo="data-state"] [data-panel] { min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere; }
  [data-demo="data-state"] ul {
    list-style: none; margin: 0; padding: 0;
  }
  [data-demo="data-state"] li { padding-block: var(--ui-space-2); text-wrap: pretty; }
  [data-demo="data-state"] li + li { border-block-start: 1px solid var(--ui-border); }
`;function se(){const[t,r]=a.useState("ready"),o=a.useRef(null),i=a.useRef(!1);a.useEffect(()=>{t!=="ready"||!i.current||(i.current=!1,o.current?.focus())},[t]);function s(){i.current=!0,r("ready")}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"data-state","data-demo":"data-state","data-state":t,children:[e.jsx("style",{children:ie}),e.jsx("div",{className:"state-options",role:"group","aria-label":"وضعیت گزارش نمونه",children:oe.map(({value:n,label:l})=>e.jsx(d,{ref:n==="ready"?o:void 0,variant:t===n?"primary":"secondary",size:"lg","aria-pressed":t===n,"data-action":n,onClick:()=>r(n),children:l},n))}),e.jsx("div",{"data-panel":!0,children:t==="ready"?e.jsxs("ul",{role:"list","aria-label":"مرسوله‌های نوبت بعدازظهر",children:[e.jsxs("li",{children:["سفارش ",e.jsx("bdi",{children:"۱۰۴۲"})," · ۳ بسته، تحویل ۱۴ تا ۱۶"]}),e.jsxs("li",{children:["سفارش ",e.jsx("bdi",{children:"۱۰۴۳"})," · ۱ بسته، در انتظار تأیید نشانی"]})]}):e.jsx(E,{state:t,stateTitle:k[t].title,description:k[t].description,onRetry:t==="error"?s:void 0})}),e.jsx("p",{className:"bf-support",role:"status",children:t==="ready"?"گزارش نمونه آماده است.":t==="loading"?"درخواست گزارش نمونه در جریان است.":""})]})}const ne=`import {useEffect, useRef, useState} from 'react';\r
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
`,le=`import {afterNextRender, Component, inject, Injector, signal, ViewEncapsulation} from '@angular/core';\r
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
    [data-demo="data-state"] app-data-state mat-icon { display: none; }\r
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
`,de=["phone","address"];function S(t,r){const o=r.trim();if(t==="address")return o?"":"نشانی تحویل را وارد کنید.";if(!o)return"شمارهٔ همراه را وارد کنید.";const i=o.replace(/[۰-۹٠-٩]/g,s=>String(s.charCodeAt(0)-(s>="۰"?1776:1632)));return/^09[0-9]{9}$/.test(i)?"":"شمارهٔ همراه باید ۱۱ رقم باشد و با ۰۹ شروع شود."}const ce=`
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
`;function ue(){const t=a.useId(),r={phone:`${t}-phone`,address:`${t}-address`},o=a.useRef(null),[i,s]=a.useState({phone:"",address:""}),[n,l]=a.useState(0),[m,b]=a.useState(!1),f=de.flatMap(c=>i[c]?[{fieldId:r[c],message:i[c]}]:[]);a.useEffect(()=>{n&&o.current?.querySelector(".bf-error-summary")?.focus()},[n]);function p(c){c.preventDefault();const h=new FormData(c.currentTarget),g={phone:S("phone",String(h.get("phone")??"")),address:S("address",String(h.get("address")??""))},x=!g.phone&&!g.address;s(g),b(x),x||l(j=>j+1)}function y(c,h){b(!1);const g=S(c,h);i[c]&&i[c]!==g&&s(x=>({...x,[c]:g}))}return e.jsxs("form",{ref:o,lang:"fa",dir:"rtl","data-example":"error-summary",noValidate:!0,onSubmit:p,children:[e.jsx("style",{children:ce}),e.jsx("p",{children:"برای ثبت نشانی ارسال، هر دو فیلد را پر کنید."}),e.jsx(N,{errors:f}),e.jsxs("div",{className:"bf-field demo-error-field",children:[e.jsx("label",{htmlFor:r.phone,children:"شمارهٔ همراه گیرنده"}),e.jsx(w,{id:r.phone,"data-error-field":"phone",name:"phone",type:"tel",dir:"ltr",required:!0,controlSize:"lg","aria-invalid":i.phone?!0:void 0,"aria-describedby":i.phone?`${r.phone}-error ${r.phone}-hint`:`${r.phone}-hint`,onChange:c=>y("phone",c.currentTarget.value)}),i.phone&&e.jsx("p",{id:`${r.phone}-error`,"data-field-error":!0,children:i.phone}),e.jsx("p",{id:`${r.phone}-hint`,children:"مثلاً ۰۹۱۲۳۴۵۶۷۸۹"})]}),e.jsxs("div",{className:"bf-field demo-error-field",children:[e.jsx("label",{htmlFor:r.address,children:"نشانی تحویل"}),e.jsx(w,{id:r.address,"data-error-field":"address",name:"address",type:"text",dir:"auto",required:!0,controlSize:"lg","aria-invalid":i.address?!0:void 0,"aria-describedby":i.address?`${r.address}-error`:void 0,onChange:c=>y("address",c.currentTarget.value)}),i.address&&e.jsx("p",{id:`${r.address}-error`,"data-field-error":!0,children:i.address})]}),e.jsx(d,{type:"submit",size:"lg","data-error-submit":!0,children:"ثبت نشانی ارسال"}),e.jsx("p",{role:"status","data-error-result":!0,children:m?"نشانی ارسال در این نمونه ثبت شد.":""})]})}const pe=`import {useEffect, useId, useRef, useState, type FormEvent} from 'react';\r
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
`,me=`import {afterNextRender, Component, computed, inject, Injector, signal, ViewEncapsulation} from '@angular/core';\r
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
`,fe=`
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
`;function ge(){const[t,r]=a.useState(!0),[o,i]=a.useState(""),s=a.useRef(null),n=a.useRef(null),l=a.useRef(!1),m={id:1,variant:"info",title:"پیش‌نویس سفارش ذخیره شد",message:"هنوز برای انبار فرستاده نشده است.",action:{label:"مشاهدهٔ جزئیات",run:()=>i("پیش‌نویس را می‌توانید پیش از ارسال ویرایش کنید.")}};a.useEffect(()=>{if(!l.current)return;l.current=!1,(t?s.current?.querySelector(".bf-notice button"):n.current)?.focus()},[t]);function b(){const p=s.current,y=p?.getRootNode();l.current=!!p?.querySelector(".bf-notice")?.contains(y?.activeElement??null),r(!1),i("اعلان بسته شد.")}function f(p){l.current=p===p.getRootNode().activeElement,r(!0),i("اعلان پیش‌نویس دوباره نمایش داده شد.")}return e.jsxs("div",{ref:s,lang:"fa",dir:"rtl","data-example":"notification",children:[e.jsx("style",{children:fe}),t?e.jsx(T,{item:m,onDismiss:b}):e.jsx(d,{ref:n,size:"lg",variant:"secondary","data-notification-restore":!0,onClick:p=>f(p.currentTarget),children:"نمایش دوبارهٔ اعلان"}),e.jsx("p",{role:"status","data-notification-result":!0,children:o})]})}const ve=`import {useEffect, useRef, useState} from 'react';\r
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
`,be=`import {afterNextRender, Component, inject, Injector, signal, ViewEncapsulation} from '@angular/core';\r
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
`,ye=`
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
`;function he(){const[t]=a.useState(()=>new M),[r,o]=a.useState(""),i=a.useRef(null),s=a.useRef(null);a.useEffect(()=>()=>t.clear(),[t]);function n(m){o(""),m==="success"?t.notify("نشانی تحویل در سفارش به‌روز شد.",{variant:m,title:"تغییرات ذخیره شد",duration:0}):t.notify("برای فرستادن تغییرات به انبار دوباره تلاش کنید.",{variant:m,title:"همگام‌سازی انجام نشد",duration:0,action:{label:"تلاش دوباره",run:()=>o("همگام‌سازی سفارش در تلاش دوم انجام شد.")}})}function l(m){const f=(m.target instanceof Element?m.target.closest("button"):null)?.closest(".bf-notice"),p=m.currentTarget.getRootNode();f?.contains(p.activeElement)&&(f.dataset.variant==="warning"?s:i).current?.focus()}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"notification-outlet",children:[e.jsx("style",{children:ye}),e.jsx("p",{children:"پیام‌های ذخیره و همگام‌سازی فقط در این جایگاه نمایش داده می‌شوند."}),e.jsxs("div",{className:"demo-notification-actions",children:[e.jsx(d,{ref:i,variant:"secondary",size:"lg","data-notification-push":"success",onClick:()=>n("success"),children:"افزودن پیام موفقیت"}),e.jsx(d,{ref:s,variant:"secondary",size:"lg","data-notification-push":"warning",onClick:()=>n("warning"),children:"افزودن پیام هشدار"})]}),e.jsx("div",{onClickCapture:l,children:e.jsx(q,{queue:t})}),e.jsx("p",{role:"status","data-notification-result":!0,children:r})]})}const xe=`import {useEffect, useRef, useState, type MouseEvent} from 'react';\r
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
`,Se=`import {afterNextRender, Component, DestroyRef, inject, Renderer2, signal, ViewEncapsulation, viewChild, ElementRef} from '@angular/core';\r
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
`;function we(){const[t,r]=a.useState(!1),o=a.useRef(null);return a.useLayoutEffect(()=>{t||(o.current?.focus(),o.current=null)},[t]),e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"dialog",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"dialog",onClick:i=>{o.current=i.currentTarget,r(!0)},children:"مشاهدهٔ جزئیات تحویل"}),t&&e.jsx(I,{title:"جزئیات تحویل سفارش",onDismiss:()=>r(!1),children:e.jsx("p",{children:"سفارش ۱۰۴۲ امروز بین ساعت ۱۴ تا ۱۶ تحویل می‌شود."})})]})}const ke=`import {useLayoutEffect, useRef, useState} from 'react';\r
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
`,Be=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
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
`;function je(){const[t,r]=a.useState(!1),[o,i]=a.useState("هنوز پاسخی ثبت نشده است."),s=a.useRef(null);a.useLayoutEffect(()=>{t||(s.current?.focus(),s.current=null)},[t]);function n(l){i(l===null?"پیام بدون تأیید بسته شد.":"پیام تأیید شد."),r(!1)}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"message-box",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"message-box",onClick:l=>{s.current=l.currentTarget,r(!0)},children:"نمایش پیام ثبت سفارش"}),e.jsx("p",{role:"status",style:{color:"var(--ui-text-muted)"},children:o}),t&&e.jsx(F,{title:"سفارش ثبت شد",message:"شمارهٔ پیگیری سفارش نمونه: ۱۰۴۲.",onResult:n})]})}const Re=`import {useLayoutEffect, useRef, useState} from 'react';\r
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
`,Ce=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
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
`,De={title:"حذف پیش‌نویس سفارش",message:"پیش‌نویس سفارش ۱۰۴۲ حذف شود؟ این نمونه داده‌ای را تغییر نمی‌دهد.",cancelLabel:"انصراف",confirmLabel:"حذف پیش‌نویس"};function Ee(){const[t,r]=a.useState(!1),[o,i]=a.useState("هنوز تصمیمی گرفته نشده است."),s=a.useRef(null);a.useLayoutEffect(()=>{t||(s.current?.focus(),s.current=null)},[t]);function n(l){i(l?"حذف پیش‌نویس تأیید شد.":"حذف پیش‌نویس لغو شد."),r(!1)}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"confirm-dialog",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"confirm-dialog",onClick:l=>{s.current=l.currentTarget,r(!0)},children:"درخواست حذف پیش‌نویس"}),e.jsx("p",{role:"status",style:{color:"var(--ui-text-muted)"},children:o}),t&&e.jsx(P,{data:De,onResult:n})]})}const Ne=`import {useLayoutEffect, useRef, useState} from 'react';\r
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
`,ze=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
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
`,Le={id:"shipment-1042",title:"زمان تحویل سفارش ۱۰۴۲ مشخص شد",message:"سه بستهٔ کاغذ آمادهٔ ارسال‌اند. پیک در روز کاری بعد، بین ساعت ۱۴ تا ۱۶، سفارش را تحویل می‌دهد.",workspaceName:"ارسال سفارش‌ها",time:"امروز، ساعت ۱۰:۳۰",isRead:!0,targetUrl:"/orders/1042"};function Te(){const[t,r]=a.useState(!1),[o,i]=a.useState(!1),s=a.useRef(null);return a.useEffect(()=>{t||(s.current?.focus(),s.current=null)},[t]),e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"notification-details-dialog",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"notification-details-dialog",onClick:n=>{s.current=n.currentTarget,r(!0)},children:"مشاهدهٔ جزئیات اعلان"}),e.jsx("p",{role:"status",style:{color:"var(--ui-text-muted)"},children:o?"پیش‌نمایش سفارش ۱۰۴۲: سه بسته آمادهٔ ارسال است.":"یک اعلان دربارهٔ زمان تحویل سفارش ۱۰۴۲."}),t&&e.jsx($,{item:Le,targetLabel:"مشاهدهٔ سفارش مرتبط",onDismiss:()=>r(!1),onNavigate:()=>{i(!0),r(!1)}})]})}const Me=`import {useEffect, useRef, useState} from 'react';\r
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
`,qe=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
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
`;function Ie(){const[t,r]=a.useState(!1),[o,i]=a.useState(),s=a.useRef(null);return a.useEffect(()=>{t||(s.current?.focus(),s.current=null)},[t]),e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"setup-prerequisite-dialog",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"setup-prerequisite-dialog",onClick:n=>{s.current=n.currentTarget,r(!0)},children:"آماده‌سازی ارسال سفارش"}),e.jsx("p",{role:"status",style:{color:"var(--ui-text-muted)"},children:o?`مرحلهٔ بعد در این نمونه: ${o}.`:"انبار ارسال هنوز انتخاب نشده است."}),t&&e.jsx(O,{title:"ابتدا انبار ارسال را انتخاب کنید",detail:"برای آماده‌سازی سفارش ۱۰۴۲، باید مشخص کنید بسته‌ها از کدام انبار ارسال شوند.",requiredStep:"انتخاب انبار ارسال",onDismiss:()=>r(!1),onSetup:n=>{i(n),r(!1)}})]})}const Fe=`import {useEffect, useRef, useState} from 'react';\r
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
`,Pe=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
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
`,$e=[{id:1,vendorKey:"sepid",vendorName:"کاغذ سپید",categoryName:"کاغذ چاپ",name:"کاغذ چاپ آ۴",code:"P-A4",unitName:"بسته",priceLabel:"۲۸۰٬۰۰۰ تومان"},{id:2,vendorKey:"sepid",vendorName:"کاغذ سپید",categoryName:"کاغذ چاپ",name:"کاغذ چاپ آ۳",code:"P-A3",unitName:"بسته",priceLabel:"۵۴۰٬۰۰۰ تومان"},{id:3,vendorKey:"karan",vendorName:"ملزومات کاران",categoryName:"بسته‌بندی",name:"پاکت پستی",code:"E-20",unitName:"عدد",canViewPrice:!1}];function Oe(){const[t,r]=a.useState(!1),[o,i]=a.useState(),s=a.useRef(null);return a.useEffect(()=>{t||(s.current?.focus(),s.current=null)},[t]),e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"select-public-product-dialog",children:[e.jsx(d,{size:"lg","aria-haspopup":"dialog","data-dialog-trigger":"select-public-product-dialog",onClick:n=>{s.current=n.currentTarget,r(!0)},children:"انتخاب محصول از فهرست عمومی"}),e.jsx("p",{role:"status",style:{color:"var(--ui-text-muted)"},children:o?`محصول انتخاب‌شده: ${o.name} از ${o.vendorName}.`:"هنوز محصولی انتخاب نشده است."}),t&&e.jsx(U,{products:$e,title:"انتخاب محصول از فهرست عمومی",onDismiss:()=>r(!1),onSelect:n=>{i(n),r(!1)}})]})}const Ue=`import {useEffect, useRef, useState} from 'react';\r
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
`,He=`import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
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
`;function u(t,r,o){return{preview:e.jsx("div",{className:"ref-docs-feedback-example",lang:"fa",dir:"rtl",children:e.jsx(t,{})}),snippets:[{framework:"React",code:r},{framework:"Angular",code:o}]}}function B({children:t}){return e.jsx("kbd",{lang:"en",dir:"ltr",children:t})}const v=e.jsxs(e.Fragment,{children:["وقتی پنجره باز است، ",e.jsx(B,{children:"Tab"})," میان کنترل‌های آن حرکت می‌کند و ",e.jsx(B,{children:"Escape"})," درخواست بستن می‌دهد. پس از بستن نمونه، فوکوس به همان دکمهٔ بازکننده برمی‌گردد."]}),Ae={splash:{usage:"صفحهٔ آغازین را برای آماده‌سازی اولیهٔ برنامه نشان دهید، نه برای هر درخواست داده. این نمونه فقط داخل قاب پیش‌نمایش نمایش داده می‌شود.",example:u(A,K,V),api:[{name:"children",values:"ReactNode",description:"متن یا محتوای سادهٔ وضعیت آغاز برنامه را بدهید. برنامه تصمیم می‌گیرد چه زمانی صفحهٔ آغازین را بردارد."}],accessibility:e.jsx(e.Fragment,{children:"متن وضعیت علت انتظار را توضیح می‌دهد. صفحهٔ آغازین مودال نیست و ورودی و فوکوس را مدیریت نمی‌کند؛ زمان نمایش و دسترس‌پذیری محتوای پشت آن بر عهدهٔ برنامه است."})},"loading-bar":{usage:"وقتی عملیاتی در جریان است اما درصد پیشرفت معلوم نیست، نوار بارگذاری را نشان دهید. بعد از پایان کار، آن را از نما بردارید.",example:u(Q,G,J),api:[{name:"label",values:"string",description:"نام عملیات جاری را بدهید. این نوار درصد یا مقدار عددی نمی‌پذیرد."}],accessibility:e.jsxs(e.Fragment,{children:["نوار از عنصر بومی ",e.jsx("code",{lang:"en",dir:"ltr",children:"progress"})," بدون مقدار استفاده می‌کند. آن را با نام عملیات مشخص کنید و نتیجهٔ پایان را با متن نشان دهید."]})},skeleton:{usage:"جای‌نگهدار اندازهٔ تقریبی محتوای در حال دریافت را نشان می‌دهد. پس از دریافت، آن را با محتوای واقعی جایگزین کنید.",example:u(X,Y,Z),api:[{name:"lines",values:"number",description:"تعداد تقریبی سطرهای محتوا را تعیین کنید؛ این تعداد پیشرفت عملیات یا تعداد واقعی نتایج نیست."}],accessibility:e.jsx(e.Fragment,{children:"جای‌نگهدار تزئینی است و فناوری کمکی آن را نمی‌خواند. برنامه باید وضعیت بارگیری را جداگانه اعلام کند؛ پیام زنده را بیرون از ناحیه‌ای که بارگیری آن هنوز ادامه دارد قرار دهید."})},"busy-indicator":{usage:"زمانی که استفادهٔ دوباره از یک بخش ممکن است عملیات جاری را تکرار کند، فقط همان بخش را موقتاً غیرقابل تعامل کنید. بقیهٔ صفحه در دسترس می‌ماند.",example:u(te,re,ae),api:[{name:"busy / label / children",values:"boolean / string / ReactNode",description:"در زمان پردازش، کنترل‌های داخل قاب غیرفعال می‌شوند ولی در صفحه می‌مانند. در label کاری را که در جریان است بنویسید."}],accessibility:e.jsx(e.Fragment,{children:"هنگام پردازش، محتوای داخل قاب از ترتیب فوکوس خارج می‌شود و پیام وضعیت بیرون از همان بخش می‌ماند. اگر فوکوس داخل قاب بوده، جایی برای ادامهٔ کار مشخص کنید."})},"data-state":{usage:"بارگیری، نبودن داده و خطا سه حالت متفاوت‌اند. برای هرکدام دلیل و در صورت نیاز راه ادامه را نشان دهید. حالت آماده را با خود محتوا نمایش دهید.",example:u(se,ne,le),api:[{name:"state / stateTitle / description",values:"ready | loading | empty | error / string / string",description:"به‌جای دادهٔ قدیمی، نمای مربوط به وضعیت را نشان دهید. کامپوننت React در حالت ready چیزی رندر نمی‌کند."},{name:"onRetry / retryLabel",values:"() => void / string",description:"اگر خطا با درخواست دوباره قابل بازیابی است، تابع تلاش مجدد بدهید؛ این تابع رفتار دریافت داده را در برنامه اجرا می‌کند."}],accessibility:e.jsx(e.Fragment,{children:"عنوان وضعیت متنی است و دکمهٔ تلاش مجدد فقط برای خطای قابل بازیابی نمایش داده می‌شود. اگر آن دکمه با شروع بارگیری حذف می‌شود، فوکوس را به مقصد مناسب منتقل کنید."})},"error-summary":{usage:"بعد از اعتبارسنجی فرم، خطاها را در یک جا نشان دهید. هر خطای مربوط به فیلد باید راهی برای رفتن مستقیم به همان فیلد داشته باشد.",example:u(ue,pe,me),api:[{name:"errors / heading",values:"readonly BaftErrorSummaryItem[] / string",description:"برای هر خطا پیام روشن بنویسید و در صورت امکان شناسهٔ کنترل مقصد را با fieldId مشخص کنید."},{name:"autoFocus",values:"boolean",description:"در صورت نیاز، هنگام ظاهر شدن خلاصه بعد از ارسال ناموفق فرم، فوکوس را به آن منتقل کنید."}],accessibility:e.jsx(e.Fragment,{children:"خلاصه وجود خطاها را اعلام می‌کند. دکمهٔ هر خطای دارای شناسه، فوکوس را به کنترل خطادار می‌برد؛ توضیح خطا را کنار همان کنترل هم نگه دارید."})},notification:{usage:"اعلان کوتاه را برای بازخورد یک عمل یا خبر قابل چشم‌پوشی به کار ببرید. برای پیام‌هایی که باید بلافاصله خوانده شوند، فقط به ظاهرشدن یک اعلان تکی تکیه نکنید.",example:u(ge,ve,be),api:[{name:"item / dismissLabel",values:"ToastMessage / string",description:"متن، نوع و در صورت نیاز عنوان و عمل اعلان را بدهید. نام دکمهٔ بستن را متناسب با کاربرد انتخاب کنید."},{name:"onDismiss / onAction",values:"callbacks",description:"بستن اعلان و اجرای عمل اختیاری را در برنامه مدیریت کنید."}],accessibility:e.jsx(e.Fragment,{children:"عنوان و متن باید بدون رنگ هم معنی‌دار باشند. اعلان تکی ناحیهٔ زنده نیست؛ از جایگاه اعلان یا پیام وضعیت مناسب استفاده کنید. اگر بستن، کنترل دارای فوکوس را حذف می‌کند، فوکوس را به یک کنترل مرتبط برگردانید."})},"notification-outlet":{usage:"جایگاه اعلان‌ها چند پیام را از یک صف نمایش می‌دهد. در نمونه فقط از صف محلی استفاده می‌شود و اعلان‌های دیگر صفحه تغییری نمی‌کنند.",example:u(he,xe,Se),api:[{name:"queue / dismissLabel",values:"ToastQueue / string",description:"در React صف را به جایگاه بدهید. Angular صف را از تزریق وابستگی می‌گیرد. برچسب دکمهٔ بستن اعلان قابل تنظیم است."},{name:"notify / dismiss / clear",values:"ToastQueue methods",description:"صف، افزودن، بستن و پاک‌کردن پیام‌ها را مدیریت می‌کند. برای پیام ماندگار duration را صفر بگذارید."}],accessibility:e.jsx(e.Fragment,{children:"جایگاه، افزوده‌شدن پیام‌ها را با اولویت معمول اعلام می‌کند و به‌خودی‌خود فوکوس نمی‌گیرد. برای پیام دارای عمل، فرصت کافی بگذارید و برای حذف اعلانِ دارای فوکوس، مقصد جایگزین داشته باشید."})},dialog:{usage:"برای کاری که باید پیش از ادامه در یک پنجره انجام شود از دیالوگ استفاده کنید. برنامه هنگام درخواست بستن، نمونه را از صفحه برمی‌دارد.",example:u(we,ke,Be),api:[{name:"title / children",values:"string / ReactNode",description:"عنوان روشن و محتوای پنجره را بدهید. رندر کامپوننت، پنجره را باز می‌کند."},{name:"onDismiss / showClose / closeLabel",values:"callback / boolean / string",description:"به درخواست بستن پاسخ دهید و در صورت نیاز دکمهٔ بستن پیش‌فرض را جایگزین کنید."}],accessibility:e.jsxs(e.Fragment,{children:[v," برای پنجره‌ای با دکمهٔ بستن سفارشی هم یک راه روشن برای خروج بگذارید."]})},"message-box":{usage:"برای پیامی کوتاه که کاربر باید آن را ببیند یا به آن پاسخ دهد، از پنجرهٔ پیام استفاده کنید. پیام غیرضروری بهتر است به‌صورت اعلان یا متن درون صفحه نمایش داده شود.",example:u(je,Re,Ce),api:[{name:"title / message / actions",values:"string / string / readonly MessageAction[]",description:"برای هر انتخاب، متن دکمه و مقدار نتیجه را مشخص کنید. بدون انتخاب سفارشی، دکمهٔ تأیید نشان داده می‌شود."},{name:"onResult",values:"(value: string | null) => void",description:"با انتخاب دکمه مقدار آن و با بستن بدون انتخاب مقدار null را دریافت می‌کنید."}],accessibility:e.jsxs(e.Fragment,{children:[v," نام دکمه باید نتیجهٔ انتخاب را روشن کند."]})},"confirm-dialog":{usage:"برای تصمیمی که نتیجهٔ مهم دارد، موضوع و پیامد آن را پیش از تأیید توضیح دهید. انصراف باید کاربر را بدون اجرای عملیات به همان صفحه برگرداند.",example:u(Ee,Ne,ze),api:[{name:"data",values:"ConfirmDialogData",description:"عنوان، پیام، متن دو دکمه و در صورت نیاز جزئیات تغییر قیمت یا کد را بدهید."},{name:"onResult",values:"(confirmed: boolean) => void",description:"تأیید مقدار true و انصراف یا بستن مقدار false می‌دهد. اجرای تصمیم بر عهدهٔ برنامه است."}],accessibility:e.jsxs(e.Fragment,{children:[v," برای گزینهٔ تأیید نام مشخصی مثل «حذف پیش‌نویس» بگذارید تا کاربر برای فهم عمل به رنگ دکمه متکی نباشد."]})},"notification-details-dialog":{usage:"وقتی متن اعلان به زمینه یا توضیح بیشتری نیاز دارد، جزئیات آن را در پنجره‌ای که کاربر خودش باز می‌کند نشان دهید.",example:u(Te,Me,qe),api:[{name:"item / closeLabel / targetLabel",values:"NotificationItem / string / string",description:"عنوان، متن، زمان و در صورت نیاز مقصد را بدهید. متن دکمه‌های بستن و رفتن به بخش مرتبط قابل تنظیم است."},{name:"onDismiss / onNavigate",values:"callbacks",description:"بستن و رفتن به بخش مرتبط را مدیریت کنید؛ نمونه به نشانی خارجی نمی‌رود."}],accessibility:e.jsxs(e.Fragment,{children:[v," عنوان اعلان نام پنجره است و دکمهٔ رفتن به مقصد باید به‌روشنی بگوید چه بخشی را باز می‌کند."]})},"setup-prerequisite-dialog":{usage:"اگر کاری بدون تکمیل یک مرحله شروع نمی‌شود، پیش‌نیاز را توضیح دهید و راه ادامه یا موکول‌کردن آن به بعد را نشان دهید.",example:u(Ie,Fe,Pe),api:[{name:"title / detail / requiredStep",values:"string / string / string",description:"مرحلهٔ لازم و دلیل نیاز به آن را مشخص کنید."},{name:"onDismiss / onSetup",values:"callbacks",description:"بستن یا شناسهٔ مرحلهٔ انتخاب‌شده را دریافت کنید. برنامه تصمیم می‌گیرد مرحله را کجا باز کند."}],accessibility:e.jsxs(e.Fragment,{children:[v," توضیح دهید چه چیزی ناقص است و رفتن به راه‌اندازی چه کاری انجام می‌دهد."]})},"select-public-product-dialog":{usage:"در یک کاتالوگ گروه‌بندی‌شده، ابتدا تأمین‌کننده و بعد محصول را انتخاب کنید. این نمونه فقط از دادهٔ محلی استفاده می‌کند.",example:u(Oe,Ue,He),api:[{name:"products / title / isLoading / hasMore",values:"readonly PublicProduct[] / string / boolean / boolean",description:"فهرست و وضعیت دریافت را جداگانه بدهید. وقتی دریافت کامل نیست، نتیجهٔ جست‌وجو هم ممکن است کامل نباشد."},{name:"onSelect / onDismiss / onLoadMore / onRetry",values:"callbacks",description:"محصول انتخاب‌شده، بستن، درخواست صفحهٔ بعد و تلاش دوباره را در برنامه مدیریت کنید."}],accessibility:e.jsxs(e.Fragment,{children:[v," فیلدهای جست‌وجو برچسب دارند و گزینه‌ها با صفحه‌کلید قابل انتخاب‌اند؛ نتیجهٔ خالی یا خطا هم با متن توضیح داده می‌شود."]})}};function We({id:t}){return e.jsx(z,{guide:Ae[t]})}export{We as default};
