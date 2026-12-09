import{r as u,j as t,B as f,Q as j,R as C,F as B,S as y}from"./index-DVKW4oFm.js";import"./toolbar-DfyMbQAm.js";import{D as S}from"./docs-component-guide-Ds2Fkkv6.js";import"./tabs-Dum7pRLE.js";const p={variant:"primary",size:"md",disabled:!1,loading:!1,fullWidth:!1};function z({options:o=p}){const[e,r]=u.useState(0);return t.jsxs("div",{children:[t.jsx(f,{...o,onClick:()=>r(s=>s+1),children:"افزایش شمارنده"}),t.jsxs("span",{role:"status",children:["تعداد: ",e.toLocaleString("fa")]})]})}const E=`import {useState, type ComponentProps} from 'react';\r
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
`,k=`import {Component, signal} from '@angular/core';\r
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
`,O={variant:"primary",size:"md",disabled:!1,loading:!1,fullWidth:!1};function $({options:o=O}){const[e,r]=u.useState(0);return t.jsxs("div",{lang:"en",dir:"ltr",children:[t.jsx(f,{...o,onClick:()=>r(s=>s+1),children:"Increment counter"}),t.jsxs("span",{role:"status",children:["Count: ",e.toLocaleString("en-US")]})]})}const W=`import {useState, type ComponentProps} from 'react';
import {Button} from '../react';
import '../styles/tokens.css';
import '../styles/react.css';

export type ButtonExampleOptions = Required<Pick<ComponentProps<typeof Button>,
  'variant' | 'size' | 'disabled' | 'loading' | 'fullWidth'>>;

export const defaultButtonExampleOptions: ButtonExampleOptions = {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  fullWidth: false,
};

export function ButtonEnglishExample({options = defaultButtonExampleOptions}: {options?: ButtonExampleOptions}) {
  const [count, setCount] = useState(0);

  return (
    <div lang="en" dir="ltr">
      <Button {...options} onClick={() => setCount(count => count + 1)}>Increment counter</Button>
      <span role="status">Count: {count.toLocaleString('en-US')}</span>
    </div>
  );
}
`,L=`import {Component, signal} from '@angular/core';
import {UiButtonComponent} from '../angular';

// Load styles/tokens.css globally in the host application.
@Component({
  selector: 'app-button-example-en',
  standalone: true,
  imports: [UiButtonComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: \`
    <button app-button
      variant="primary"
      size="md"
      [disabled]="false"
      [loading]="false"
      [fullWidth]="false"
      (click)="increment()">Increment counter</button>
    <span role="status">Count: {{ formatCount() }}</span>
  \`,
})
export class ButtonEnglishExampleComponent {
  private readonly count = signal(0);

  increment() {
    this.count.update(count => count + 1);
  }

  formatCount(): string {
    return this.count().toLocaleString('en-US');
  }
}
`,w={usage:t.jsxs(t.Fragment,{children:["برای انجام یک عمل، مثل ثبت فرم یا تغییر یک مقدار، از ",t.jsx("code",{dir:"ltr",lang:"en",children:"Button"})," استفاده کنید. برای رفتن به صفحه‌ای دیگر، لینک مناسب‌تر است."]}),api:[{name:"variant",values:"primary | secondary | ghost | danger",description:t.jsxs(t.Fragment,{children:["ظاهر دکمه را تعیین می‌کند؛ پیش‌فرض ",t.jsx("code",{dir:"ltr",lang:"en",children:"primary"})," است."]})},{name:"size",values:"sm | md | lg",description:t.jsxs(t.Fragment,{children:["اندازهٔ دکمه؛ پیش‌فرض ",t.jsx("code",{dir:"ltr",lang:"en",children:"md"})," است."]})},{name:"type",values:"button | submit | reset",description:t.jsxs(t.Fragment,{children:["نوع دکمه؛ پیش‌فرض ",t.jsx("code",{dir:"ltr",lang:"en",children:"button"})," است و فرم را ارسال نمی‌کند."]})},{name:"onClick",values:"event handler",description:"تابعی که هنگام فعال‌کردن دکمه اجرا می‌شود."},{name:"loading",values:"boolean",description:"نشانگر انتظار را نمایش می‌دهد و تا پایان انتظار، دکمه را غیرفعال می‌کند."},{name:"disabled",values:"boolean",description:"فعال‌کردن دکمه را متوقف می‌کند."},{name:"fullWidth",values:"boolean",description:"دکمه را به پهنای ظرف آن گسترش می‌دهد."}],accessibility:t.jsxs(t.Fragment,{children:["متن دکمه را با نام عمل بنویسید، مثل «ثبت سفارش». اگر دکمه فقط آیکون دارد، نام عمل را با ",t.jsx("code",{dir:"ltr",lang:"en",children:"aria-label"})," مشخص کنید. دکمهٔ فعال با ",t.jsx("kbd",{dir:"ltr",lang:"en",children:"Enter"})," و ",t.jsx("kbd",{dir:"ltr",lang:"en",children:"Space"})," کار می‌کند."]})},h={persian:{title:"تنظیمات نمونه",description:"تغییرات هم در پیش‌نمایش و هم در کد اعمال می‌شوند.",variant:"ظاهر",size:"اندازه",reset:"بازنشانی",variants:{primary:"اصلی",secondary:"ثانویه",ghost:"بدون کادر",danger:"خطر"},sizes:{sm:"کوچک",md:"متوسط",lg:"بزرگ"},toggles:{disabled:"غیرفعال",loading:"در حال بارگذاری",fullWidth:"تمام‌عرض"}},english:{title:"Example settings",description:"Your changes apply to both the preview and the code.",variant:"Variant",size:"Size",reset:"Reset",variants:{primary:"Primary",secondary:"Secondary",ghost:"Ghost",danger:"Danger"},sizes:{sm:"Small",md:"Medium",lg:"Large"},toggles:{disabled:"Disabled",loading:"Loading",fullWidth:"Full width"}}},F=["disabled","loading","fullWidth"];function x({label:o,name:e,choices:r,value:s,onChange:c}){const d=Object.keys(r);return t.jsx(B,{label:o,children:m=>t.jsx(y,{...m,name:e,controlSize:"lg",value:s,onChange:l=>{const n=d.find(a=>a===l.currentTarget.value);n!==void 0&&c(n)},children:d.map(l=>t.jsx("option",{value:l,children:r[l]},l))})})}function R({variant:o,size:e,disabled:r,loading:s,fullWidth:c}){return[`  variant: '${o}',`,`  size: '${e}',`,`  disabled: ${r},`,`  loading: ${s},`,`  fullWidth: ${c},`]}function P({variant:o,size:e,disabled:r,loading:s,fullWidth:c}){return[`      variant="${o}"`,`      size="${e}"`,`      [disabled]="${r}"`,`      [loading]="${s}"`,`      [fullWidth]="${c}"`]}function v(o,e,r){const s=o.includes(`\r
`)?`\r
`:`
`;return o.replace(e(p).join(s),e(r).join(s))}function G(){const o=u.useId(),[e,r]=u.useState(p),[s,c]=u.useState(0);function d(n,a){r(g=>({...g,[n]:a}))}function m(){r(p),c(n=>n+1)}function l(n){const a=n?h.english:h.persian,g=n?$:z;return{controls:t.jsxs("div",{className:"ref-docs-example-controls",role:"group","aria-labelledby":o,lang:n?"en":"fa",dir:n?"ltr":"rtl",children:[t.jsx("h3",{id:o,children:a.title}),t.jsx("p",{className:"ref-lead",children:a.description}),t.jsxs("div",{className:"ref-docs-example-selects",children:[t.jsx(x,{label:a.variant,name:"variant",choices:a.variants,value:e.variant,onChange:i=>d("variant",i)}),t.jsx(x,{label:a.size,name:"size",choices:a.sizes,value:e.size,onChange:i=>d("size",i)})]}),t.jsxs("div",{className:"ref-docs-example-toggles",children:[F.map(i=>t.jsxs("label",{children:[t.jsx(j,{name:i,checked:e[i],onChange:b=>d(i,b.currentTarget.checked)}),a.toggles[i]]},i)),t.jsxs(f,{variant:"ghost",size:"lg",onClick:m,children:[t.jsx(C,{name:"reset"}),a.reset]})]})]}),preview:t.jsx("div",{className:"ref-docs-button-example",children:t.jsx(g,{options:e},s)}),snippets:[{framework:"React",code:v(n?W:E,R,e)},{framework:"Angular",code:v(n?L:k,P,e)}]}}return t.jsx(S,{guide:{...w,example:{...l(!1),english:l(!0),formatVueCode:n=>e===p?n:n.replace("<Button @click=",()=>`<Button variant="${e.variant}" size="${e.size}" :disabled="${e.disabled}" :loading="${e.loading}" :full-width="${e.fullWidth}" @click=`)}}})}export{G as ButtonGuide};
