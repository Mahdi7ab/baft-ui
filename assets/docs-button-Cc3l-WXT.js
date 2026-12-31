import{r as p,j as t,B as f,Y as j,U as y,R as C,F as B,S}from"./index-DVBAIjbM.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import"./index-wueXaWri.js";import{D as E}from"./docs-component-guide-CfLqguxu.js";import"./tabs-DJGkKCeE.js";import"./tabs-DYBoRfFy.js";const g={variant:"primary",size:"md",disabled:!1,loading:!1,fullWidth:!1};function k({options:n=g}){const[o,e]=p.useState(0);return t.jsxs("div",{children:[t.jsx(f,{...n,onClick:()=>e(r=>r+1),children:"افزایش شمارنده"}),t.jsxs("span",{role:"status",children:["تعداد: ",o.toLocaleString("fa")]})]})}const z=`import {useState, type ComponentProps} from 'react';\r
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
`,O=`import {Component, signal} from '@angular/core';\r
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
`,w={variant:"primary",size:"md",disabled:!1,loading:!1,fullWidth:!1};function W({options:n=w}){const[o,e]=p.useState(0);return t.jsxs("div",{lang:"en",dir:"ltr",children:[t.jsx(f,{...n,onClick:()=>e(r=>r+1),children:"Increment counter"}),t.jsxs("span",{role:"status",children:["Count: ",o.toLocaleString("en-US")]})]})}const R=`import {useState, type ComponentProps} from 'react';\r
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
export function ButtonEnglishExample({options = defaultButtonExampleOptions}: {options?: ButtonExampleOptions}) {\r
  const [count, setCount] = useState(0);\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <Button {...options} onClick={() => setCount(count => count + 1)}>Increment counter</Button>\r
      <span role="status">Count: {count.toLocaleString('en-US')}</span>\r
    </div>\r
  );\r
}\r
`,F=`import {Component, signal} from '@angular/core';\r
import {UiButtonComponent} from '../angular';\r
\r
// Load styles/tokens.css globally in the host application.\r
@Component({\r
  selector: 'app-button-example-en',\r
  standalone: true,\r
  imports: [UiButtonComponent],\r
  host: {lang: 'en', dir: 'ltr'},\r
  template: \`\r
    <button app-button\r
      variant="primary"\r
      size="md"\r
      [disabled]="false"\r
      [loading]="false"\r
      [fullWidth]="false"\r
      (click)="increment()">Increment counter</button>\r
    <span role="status">Count: {{ formatCount() }}</span>\r
  \`,\r
})\r
export class ButtonEnglishExampleComponent {\r
  private readonly count = signal(0);\r
\r
  increment() {\r
    this.count.update(count => count + 1);\r
  }\r
\r
  formatCount(): string {\r
    return this.count().toLocaleString('en-US');\r
  }\r
}\r
`,L={usage:t.jsxs(t.Fragment,{children:["برای انجام یک عمل، مثل ثبت فرم یا تغییر یک مقدار، از ",t.jsx("code",{dir:"ltr",lang:"en",children:"Button"})," استفاده کنید. برای رفتن به صفحه‌ای دیگر، لینک مناسب‌تر است."]}),api:[{name:"variant",values:"primary | secondary | ghost | danger",description:t.jsxs(t.Fragment,{children:["ظاهر دکمه را تعیین می‌کند؛ پیش‌فرض ",t.jsx("code",{dir:"ltr",lang:"en",children:"primary"})," است."]}),descriptionEn:"Sets the button style. Defaults to “primary”."},{name:"size",values:"sm | md | lg",description:t.jsxs(t.Fragment,{children:["اندازهٔ دکمه؛ پیش‌فرض ",t.jsx("code",{dir:"ltr",lang:"en",children:"md"})," است."]}),descriptionEn:"Sets the button size. Defaults to “md”."},{name:"type",values:"button | submit | reset",description:t.jsxs(t.Fragment,{children:["نوع دکمه؛ پیش‌فرض ",t.jsx("code",{dir:"ltr",lang:"en",children:"button"})," است و فرم را ارسال نمی‌کند."]}),descriptionEn:"Sets the native button type. The default, “button”, does not submit the form."},{name:"onClick",values:"event handler",description:"تابعی که هنگام فعال‌کردن دکمه اجرا می‌شود.",descriptionEn:"Runs when the user activates the button."},{name:"loading",values:"boolean",description:"نشانگر انتظار را نمایش می‌دهد و تا پایان انتظار، دکمه را غیرفعال می‌کند.",descriptionEn:"Shows a loading indicator and disables the button until loading finishes."},{name:"disabled",values:"boolean",description:"فعال‌کردن دکمه را متوقف می‌کند.",descriptionEn:"Prevents the user from activating the button."},{name:"fullWidth",values:"boolean",description:"دکمه را به پهنای ظرف آن گسترش می‌دهد.",descriptionEn:"Makes the button fill the width of its container."}],accessibility:t.jsxs(t.Fragment,{children:["متن دکمه را با نام عمل بنویسید، مثل «ثبت سفارش». اگر دکمه فقط آیکون دارد، نام عمل را با ",t.jsx("code",{dir:"ltr",lang:"en",children:"aria-label"})," مشخص کنید. دکمهٔ فعال با ",t.jsx("kbd",{dir:"ltr",lang:"en",children:"Enter"})," و ",t.jsx("kbd",{dir:"ltr",lang:"en",children:"Space"})," کار می‌کند."]})},x={persian:{title:"تنظیمات نمونه",description:"تغییرات هم در پیش‌نمایش و هم در کد اعمال می‌شوند.",variant:"ظاهر",size:"اندازه",reset:"بازنشانی",variants:{primary:"اصلی",secondary:"ثانویه",ghost:"بدون کادر",danger:"خطر"},sizes:{sm:"کوچک",md:"متوسط",lg:"بزرگ"},toggles:{disabled:"غیرفعال",loading:"در حال بارگذاری",fullWidth:"تمام‌عرض"}},english:{title:"Example settings",description:"Your changes apply to both the preview and the code.",variant:"Variant",size:"Size",reset:"Reset",variants:{primary:"Primary",secondary:"Secondary",ghost:"Ghost",danger:"Danger"},sizes:{sm:"Small",md:"Medium",lg:"Large"},toggles:{disabled:"Disabled",loading:"Loading",fullWidth:"Full width"}}},P=["disabled","loading","fullWidth"];function b({label:n,name:o,choices:e,value:r,onChange:c}){const m=Object.keys(e);return t.jsx(B,{label:n,children:u=>t.jsx(S,{...u,name:o,controlSize:"lg",value:r,onChange:l=>{const d=m.find(s=>s===l.currentTarget.value);d!==void 0&&c(d)},children:m.map(l=>t.jsx("option",{value:l,children:e[l]},l))})})}function U({variant:n,size:o,disabled:e,loading:r,fullWidth:c}){return[`  variant: '${n}',`,`  size: '${o}',`,`  disabled: ${e},`,`  loading: ${r},`,`  fullWidth: ${c},`]}function D(n,o,e){const r=n.includes(`\r
`)?`\r
`:`
`;return n.replace(o(g).join(r),o(e).join(r))}function A(){const n=p.useId(),{framework:o}=j(),[e,r]=p.useState(g),[c,m]=p.useState(0);function u(s,a){r(h=>({...h,[s]:a}))}function l(){r(g),m(s=>s+1)}function d(s){const a=s?x.english:x.persian,h=s?W:k;return{controls:o==="React"&&t.jsxs("div",{className:"ref-docs-example-controls",role:"group","aria-labelledby":n,lang:s?"en":"fa",dir:s?"ltr":"rtl",children:[t.jsx("h3",{id:n,children:a.title}),t.jsx("p",{className:"ref-lead",children:a.description}),t.jsxs("div",{className:"ref-docs-example-selects",children:[t.jsx(b,{label:a.variant,name:"variant",choices:a.variants,value:e.variant,onChange:i=>u("variant",i)}),t.jsx(b,{label:a.size,name:"size",choices:a.sizes,value:e.size,onChange:i=>u("size",i)})]}),t.jsxs("div",{className:"ref-docs-example-toggles",children:[P.map(i=>t.jsxs("label",{children:[t.jsx(y,{name:i,checked:e[i],onChange:v=>u(i,v.currentTarget.checked)}),a.toggles[i]]},i)),t.jsxs(f,{variant:"ghost",size:"lg",onClick:l,children:[t.jsx(C,{name:"reset"}),a.reset]})]})]}),preview:t.jsx("div",{className:"ref-docs-button-example",children:t.jsx(h,{options:e},c)}),snippets:[{framework:"React",code:D(s?R:z,U,e)},{framework:"Angular",code:s?F:O}]}}return t.jsx(E,{guide:{...L,example:{...d(!1),english:d(!0)}}})}export{A as ButtonGuide};
