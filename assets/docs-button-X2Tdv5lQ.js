import{x as d,j as e,w as g,C as h,F as f,v as j}from"./index-bDX4mtkg.js";import"./toolbar-DfyMbQAm.js";import{D as v}from"./docs-component-guide-BUXIrfyJ.js";import"./tabs-DKvvYGFC.js";const u={variant:"primary",size:"md",disabled:!1,loading:!1,fullWidth:!1};function b({options:r=u}){const[n,s]=d.useState(0);return e.jsxs("div",{children:[e.jsx(g,{...r,onClick:()=>s(o=>o+1),children:"افزایش شمارنده"}),e.jsxs("span",{role:"status",children:["تعداد: ",n.toLocaleString("fa")]})]})}const C=`import {useState, type ComponentProps} from 'react';\r
import {Button} from '../react';\r
import '../styles/tokens.css';\r
import '../styles/react.css';\r
\r
export type ButtonExampleOptions = Required<Pick<ComponentProps<typeof Button>,\r
  'variant' | 'size' | 'disabled' | 'loading' | 'fullWidth'>>;\r
\r
export const defaultButtonExampleOptions: ButtonExampleOptions = {\r
  variant: 'primary',\r
  size: 'md',\r
  disabled: false,\r
  loading: false,\r
  fullWidth: false,\r
};\r
\r
export function ButtonExample({options = defaultButtonExampleOptions}: {options?: ButtonExampleOptions}) {\r
  const [count, setCount] = useState(0);\r
\r
  return (\r
    <div>\r
      <Button {...options} onClick={() => setCount(count => count + 1)}>افزایش شمارنده</Button>\r
      <span role="status">تعداد: {count.toLocaleString('fa')}</span>\r
    </div>\r
  );\r
}\r
`,y=`import {Component, signal} from '@angular/core';\r
import {UiButtonComponent} from '../angular';\r
\r
// Load styles/tokens.css globally in the host application.\r
@Component({\r
  selector: 'app-button-example',\r
  standalone: true,\r
  imports: [UiButtonComponent],\r
  template: \`\r
    <button app-button\r
      variant="primary"\r
      size="md"\r
      [disabled]="false"\r
      [loading]="false"\r
      [fullWidth]="false"\r
      (click)="increment()">افزایش شمارنده</button>\r
    <span role="status">تعداد: {{ formatCount() }}</span>\r
  \`,\r
})\r
export class ButtonExampleComponent {\r
  private readonly count = signal(0);\r
\r
  increment() {\r
    this.count.update(count => count + 1);\r
  }\r
\r
  formatCount(): string {\r
    return this.count().toLocaleString('fa');\r
  }\r
}\r
`,B={usage:e.jsxs(e.Fragment,{children:["برای انجام یک عمل، مثل ثبت فرم یا تغییر یک مقدار، از ",e.jsx("code",{dir:"ltr",lang:"en",children:"Button"})," استفاده کنید. برای رفتن به صفحه‌ای دیگر، لینک مناسب‌تر است."]}),api:[{name:"variant",values:"primary | secondary | ghost | danger",description:e.jsxs(e.Fragment,{children:["ظاهر دکمه را تعیین می‌کند؛ پیش‌فرض ",e.jsx("code",{dir:"ltr",lang:"en",children:"primary"})," است."]})},{name:"size",values:"sm | md | lg",description:e.jsxs(e.Fragment,{children:["اندازهٔ دکمه؛ پیش‌فرض ",e.jsx("code",{dir:"ltr",lang:"en",children:"md"})," است."]})},{name:"type",values:"button | submit | reset",description:e.jsxs(e.Fragment,{children:["نوع دکمه؛ پیش‌فرض ",e.jsx("code",{dir:"ltr",lang:"en",children:"button"})," است و فرم را ارسال نمی‌کند."]})},{name:"onClick",values:"event handler",description:"تابعی که هنگام فعال‌کردن دکمه اجرا می‌شود."},{name:"loading",values:"boolean",description:"نشانگر انتظار را نمایش می‌دهد و تا پایان انتظار، دکمه را غیرفعال می‌کند."},{name:"disabled",values:"boolean",description:"فعال‌کردن دکمه را متوقف می‌کند."},{name:"fullWidth",values:"boolean",description:"دکمه را به پهنای ظرف آن گسترش می‌دهد."}],accessibility:e.jsxs(e.Fragment,{children:["متن دکمه را با نام عمل بنویسید، مثل «ثبت سفارش». اگر دکمه فقط آیکون دارد، نام عمل را با ",e.jsx("code",{dir:"ltr",lang:"en",children:"aria-label"})," مشخص کنید. دکمهٔ فعال با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Enter"})," و ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Space"})," کار می‌کند."]})},k={primary:"اصلی",secondary:"ثانویه",ghost:"بدون کادر",danger:"خطر"},S={sm:"کوچک",md:"متوسط",lg:"بزرگ"},z=[["disabled","غیرفعال"],["loading","در حال بارگذاری"],["fullWidth","تمام‌عرض"]];function m({label:r,name:n,choices:s,value:o,onChange:a}){const i=Object.keys(s);return e.jsx(f,{label:r,children:p=>e.jsx(j,{...p,name:n,controlSize:"lg",value:o,onChange:t=>{const l=i.find(c=>c===t.currentTarget.value);l!==void 0&&a(l)},children:i.map(t=>e.jsx("option",{value:t,children:s[t]},t))})})}function E({variant:r,size:n,disabled:s,loading:o,fullWidth:a}){return[`  variant: '${r}',`,`  size: '${n}',`,`  disabled: ${s},`,`  loading: ${o},`,`  fullWidth: ${a},`]}function O({variant:r,size:n,disabled:s,loading:o,fullWidth:a}){return[`      variant="${r}"`,`      size="${n}"`,`      [disabled]="${s}"`,`      [loading]="${o}"`,`      [fullWidth]="${a}"`]}function x(r,n,s){const o=r.includes(`\r
`)?`\r
`:`
`;return r.replace(n(u).join(o),n(s).join(o))}function N(){const r=d.useId(),[n,s]=d.useState(u),[o,a]=d.useState(0);function i(t,l){s(c=>({...c,[t]:l}))}function p(){s(u),a(t=>t+1)}return e.jsx(v,{guide:{...B,example:{controls:e.jsxs("div",{className:"ref-docs-example-controls",role:"group","aria-labelledby":r,children:[e.jsx("h3",{id:r,children:"تنظیمات نمونه"}),e.jsx("p",{className:"ref-lead",children:"تغییرات هم در پیش‌نمایش و هم در کد اعمال می‌شوند."}),e.jsxs("div",{className:"ref-docs-example-selects",children:[e.jsx(m,{label:"ظاهر",name:"variant",choices:k,value:n.variant,onChange:t=>i("variant",t)}),e.jsx(m,{label:"اندازه",name:"size",choices:S,value:n.size,onChange:t=>i("size",t)})]}),e.jsxs("div",{className:"ref-docs-example-toggles",children:[z.map(([t,l])=>e.jsxs("label",{children:[e.jsx(h,{name:t,checked:n[t],onChange:c=>i(t,c.currentTarget.checked)}),l]},t)),e.jsx(g,{variant:"ghost",size:"lg",onClick:p,children:"بازنشانی"})]})]}),preview:e.jsx("div",{className:"ref-docs-button-example",children:e.jsx(b,{options:n},o)}),snippets:[{framework:"React",code:x(C,E,n)},{framework:"Angular",code:x(y,O,n)}]}}})}export{N as ButtonGuide};
