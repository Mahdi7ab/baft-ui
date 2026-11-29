import{j as e,x as i,q as c,p as g,w as m,o as f,n as v,A as b,S as x,W as y,m as h,l as C,k as w}from"./index-bDX4mtkg.js";import{D as B}from"./docs-component-guide-BUXIrfyJ.js";import"./toolbar-DfyMbQAm.js";import{a as j,B as d}from"./index-CgUKpVcP.js";import{B as p}from"./chip-DYBP5KP8.js";import"./tabs-DKvvYGFC.js";const k=[{label:"ذخیرهٔ پیش‌نویس سفارش",keys:["Ctrl","S"]},{label:"جست‌وجو در سفارش‌ها و محموله‌های بایگانی‌شده",keys:["Ctrl","Shift","F"]},{label:"بستن پنجرهٔ جست‌وجو",keys:["Esc"]}];function S(){return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"key-hint",children:[e.jsx("p",{children:"این راهنما کلیدهای کار با سفارش‌ها را نشان می‌دهد. فشردن آن‌ها در این نمونه فرمانی اجرا نمی‌کند."}),e.jsx("ul",{style:{display:"grid",gap:"var(--ui-space-2)",paddingInlineStart:"var(--ui-space-6)"},children:k.map(({label:r,keys:t})=>e.jsx("li",{children:e.jsx(j,{label:r,keys:t})},r))})]})}const R=`import {BaftKeyHint} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/indicators.css';\r
\r
const shortcuts = [\r
  {label: 'ذخیرهٔ پیش‌نویس سفارش', keys: ['Ctrl', 'S']},\r
  {label: 'جست‌وجو در سفارش‌ها و محموله‌های بایگانی‌شده', keys: ['Ctrl', 'Shift', 'F']},\r
  {label: 'بستن پنجرهٔ جست‌وجو', keys: ['Esc']},\r
];\r
\r
export function KeyHintDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="key-hint">\r
      <p>این راهنما کلیدهای کار با سفارش‌ها را نشان می‌دهد. فشردن آن‌ها در این نمونه فرمانی اجرا نمی‌کند.</p>\r
      <ul style={{display: 'grid', gap: 'var(--ui-space-2)', paddingInlineStart: 'var(--ui-space-6)'}}>\r
        {shortcuts.map(({label, keys}) => <li key={label}><BaftKeyHint label={label} keys={keys} /></li>)}\r
      </ul>\r
    </div>\r
  );\r
}\r
`,A=`import {Component} from '@angular/core';\r
import {BaftKeyHintComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/indicators.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-key-hint-demo',\r
  standalone: true,\r
  imports: [BaftKeyHintComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="key-hint">\r
      <p>این راهنما کلیدهای کار با سفارش‌ها را نشان می‌دهد. فشردن آن‌ها در این نمونه فرمانی اجرا نمی‌کند.</p>\r
      <ul style="display: grid; gap: var(--ui-space-2); padding-inline-start: var(--ui-space-6)">\r
        @for (shortcut of shortcuts; track shortcut.label) {\r
          <li><baft-key-hint [label]="shortcut.label" [keys]="shortcut.keys" /></li>\r
        }\r
      </ul>\r
    </div>\r
  \`,\r
})\r
export class KeyHintDemoComponent {\r
  readonly shortcuts = [\r
    {label: 'ذخیرهٔ پیش‌نویس سفارش', keys: ['Ctrl', 'S']},\r
    {label: 'جست‌وجو در سفارش‌ها و محموله‌های بایگانی‌شده', keys: ['Ctrl', 'Shift', 'F']},\r
    {label: 'بستن پنجرهٔ جست‌وجو', keys: ['Esc']},\r
  ];\r
}\r
`;function I(){return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"capacity-meter",children:[e.jsx("p",{children:"پیش از تحویل به پیک، تعداد بسته‌های موجود را با ظرفیت هر بخش انبار مقایسه کنید."}),e.jsxs("div",{style:{display:"grid",gap:"var(--ui-space-4)",maxInlineSize:"28rem"},children:[e.jsx(d,{label:"قفسه‌های نگهداری سفارش‌های آمادهٔ ارسال (بسته)",value:72,max:120}),e.jsx(d,{label:"جایگاه تحویل به پیک (بسته)",value:48,max:48})]}),e.jsx("p",{children:"جایگاه تحویل به پیک پر است؛ بسته‌های بعدی در قفسه می‌مانند."})]})}const D=`import {BaftCapacityMeter} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/indicators.css';\r
\r
export function CapacityMeterDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="capacity-meter">\r
      <p>پیش از تحویل به پیک، تعداد بسته‌های موجود را با ظرفیت هر بخش انبار مقایسه کنید.</p>\r
      <div style={{display: 'grid', gap: 'var(--ui-space-4)', maxInlineSize: '28rem'}}>\r
        <BaftCapacityMeter label="قفسه‌های نگهداری سفارش‌های آمادهٔ ارسال (بسته)" value={72} max={120} />\r
        <BaftCapacityMeter label="جایگاه تحویل به پیک (بسته)" value={48} max={48} />\r
      </div>\r
      <p>جایگاه تحویل به پیک پر است؛ بسته‌های بعدی در قفسه می‌مانند.</p>\r
    </div>\r
  );\r
}\r
`,z=`import {Component} from '@angular/core';\r
import {BaftCapacityMeterComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/indicators.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-capacity-meter-demo',\r
  standalone: true,\r
  imports: [BaftCapacityMeterComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="capacity-meter">\r
      <p>پیش از تحویل به پیک، تعداد بسته‌های موجود را با ظرفیت هر بخش انبار مقایسه کنید.</p>\r
      <div style="display: grid; gap: var(--ui-space-4); max-inline-size: 28rem">\r
        <baft-capacity-meter label="قفسه‌های نگهداری سفارش‌های آمادهٔ ارسال (بسته)" [value]="72" [max]="120" />\r
        <baft-capacity-meter label="جایگاه تحویل به پیک (بسته)" [value]="48" [max]="48" />\r
      </div>\r
      <p>جایگاه تحویل به پیک پر است؛ بسته‌های بعدی در قفسه می‌مانند.</p>\r
    </div>\r
  \`,\r
})\r
export class CapacityMeterDemoComponent {}\r
`,s="نسترن رضایی",T=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>
  <path fill="#1e40af" d="M0 0h48L0 48z"/>
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>
</svg>`)}`,F=`
  [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }
  [data-example="avatar"] .avatar-member {
    display: grid; grid-template-columns: auto minmax(0, 1fr);
    align-items: center; gap: var(--ui-space-2);
  }
  [data-example="avatar"] .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }
`;function N(){const[r,t]=i.useState(!1);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"avatar",children:[e.jsx("style",{children:F}),e.jsx("p",{children:"سارا عکس نمایه ندارد. برای دیدن مسئولیت نسترن در تیم ارسال، تصویر او را انتخاب کنید."}),e.jsxs("div",{className:"avatar-member",children:[e.jsx(c,{name:"سارا احمدی"}),e.jsx("span",{children:"سارا احمدی — پشتیبانی سفارش‌ها"})]}),e.jsxs("div",{className:"avatar-member",children:[e.jsx(c,{name:s,imageUrl:T,onAvatarClick:()=>t(!0)}),e.jsxs("span",{children:[s," — نمایش مسئولیت"]})]}),e.jsx("p",{role:"status","data-example-status":"avatar-profile",children:r&&`${s} زمان تحویل سفارش‌های آمادهٔ فروشگاه آبان را با پیک شیفت عصر هماهنگ می‌کند.`})]})}const L=`import {useState} from 'react';\r
import {BaftAvatar} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/presentation.css';\r
\r
const memberName = 'نسترن رضایی';\r
// A geometric profile image embedded in the snippet; no external asset is needed.\r
const profileImage = \`data:image/svg+xml,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">\r
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>\r
  <path fill="#1e40af" d="M0 0h48L0 48z"/>\r
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>\r
</svg>\`)}\`;\r
const exampleStyles = \`\r
  [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }\r
  [data-example="avatar"] .avatar-member {\r
    display: grid; grid-template-columns: auto minmax(0, 1fr);\r
    align-items: center; gap: var(--ui-space-2);\r
  }\r
  [data-example="avatar"] .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }\r
\`;\r
\r
export function AvatarDemo() {\r
  const [profileShown, setProfileShown] = useState(false);\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="avatar">\r
      <style>{exampleStyles}</style>\r
      <p>سارا عکس نمایه ندارد. برای دیدن مسئولیت نسترن در تیم ارسال، تصویر او را انتخاب کنید.</p>\r
      <div className="avatar-member">\r
        <BaftAvatar name="سارا احمدی" />\r
        <span>سارا احمدی — پشتیبانی سفارش‌ها</span>\r
      </div>\r
      <div className="avatar-member">\r
        <BaftAvatar name={memberName} imageUrl={profileImage} onAvatarClick={() => setProfileShown(true)} />\r
        <span>{memberName} — نمایش مسئولیت</span>\r
      </div>\r
      <p role="status" data-example-status="avatar-profile">{profileShown &&\r
        \`\${memberName} زمان تحویل سفارش‌های آمادهٔ فروشگاه آبان را با پیک شیفت عصر هماهنگ می‌کند.\`}</p>\r
    </div>\r
  );\r
}\r
`,M=`import {Component, signal} from '@angular/core';\r
import {BaftAvatarComponent} from '../../angular';\r
\r
// A geometric profile image embedded in the snippet; no external asset is needed.\r
const profileImage = \`data:image/svg+xml,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">\r
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>\r
  <path fill="#1e40af" d="M0 0h48L0 48z"/>\r
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>\r
</svg>\`)}\`;\r
\r
// Load styles/tokens.css and styles/presentation.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-avatar-demo',\r
  standalone: true,\r
  imports: [BaftAvatarComponent],\r
  styles: [\`\r
    [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }\r
    .avatar-member {\r
      display: grid; grid-template-columns: auto minmax(0, 1fr);\r
      align-items: center; gap: var(--ui-space-2);\r
    }\r
    .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }\r
  \`],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="avatar">\r
      <p>سارا عکس نمایه ندارد. برای دیدن مسئولیت نسترن در تیم ارسال، تصویر او را انتخاب کنید.</p>\r
      <div class="avatar-member">\r
        <baft-avatar name="سارا احمدی" />\r
        <span>سارا احمدی — پشتیبانی سفارش‌ها</span>\r
      </div>\r
      <div class="avatar-member">\r
        <baft-avatar [name]="memberName" [imageUrl]="imageUrl" [clickable]="true" (avatarClick)="profileShown.set(true)" />\r
        <span>{{ memberName }} — نمایش مسئولیت</span>\r
      </div>\r
      <p role="status" data-example-status="avatar-profile">@if (profileShown()) {\r
        {{ memberName }} زمان تحویل سفارش‌های آمادهٔ فروشگاه آبان را با پیک شیفت عصر هماهنگ می‌کند.\r
      }</p>\r
    </div>\r
  \`,\r
})\r
export class AvatarDemoComponent {\r
  readonly profileShown = signal(false);\r
  readonly memberName = 'نسترن رضایی';\r
  readonly imageUrl = profileImage;\r
}\r
`,E=[{label:"سفارش‌های آمادهٔ ارسال",count:12},{label:"اعلان‌های خوانده‌نشده",count:132,max:99},{label:"مرجوعی‌های در انتظار بررسی",count:0,empty:"موردی نیست"},{label:"ارسال‌های ناموفق امروز",count:0,showZero:!0}],H={display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"baseline",gap:"0 var(--ui-space-3)",paddingBlock:"var(--ui-space-2)",borderBlockEnd:"1px solid var(--ui-border)"};function W(){return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"count-badge",children:[e.jsx("p",{children:"شمار سفارش‌ها و اعلان‌ها در پنل عملیات"}),e.jsx("dl",{style:{margin:0,maxInlineSize:"25rem"},children:E.map(({label:r,count:t,max:n,showZero:l,empty:o})=>e.jsxs("div",{style:H,children:[e.jsx("dt",{children:r}),e.jsxs("dd",{style:{margin:0},children:[e.jsx(g,{count:t,max:n,showZero:l}),o]})]},r))})]})}const U=`import {BaftCountBadge} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/presentation.css';\r
\r
const counts = [\r
  {label: 'سفارش‌های آمادهٔ ارسال', count: 12},\r
  {label: 'اعلان‌های خوانده‌نشده', count: 132, max: 99},\r
  {label: 'مرجوعی‌های در انتظار بررسی', count: 0, empty: 'موردی نیست'},\r
  {label: 'ارسال‌های ناموفق امروز', count: 0, showZero: true},\r
];\r
\r
const rowStyle = {\r
  display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline',\r
  gap: '0 var(--ui-space-3)', paddingBlock: 'var(--ui-space-2)',\r
  borderBlockEnd: '1px solid var(--ui-border)',\r
} as const;\r
\r
export function CountBadgeDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="count-badge">\r
      <p>شمار سفارش‌ها و اعلان‌ها در پنل عملیات</p>\r
      <dl style={{margin: 0, maxInlineSize: '25rem'}}>\r
        {counts.map(({label, count, max, showZero, empty}) => (\r
          <div key={label} style={rowStyle}>\r
            <dt>{label}</dt>\r
            <dd style={{margin: 0}}>\r
              <BaftCountBadge count={count} max={max} showZero={showZero} />\r
              {empty}\r
            </dd>\r
          </div>\r
        ))}\r
      </dl>\r
    </div>\r
  );\r
}\r
`,O=`import {Component} from '@angular/core';\r
import {BaftCountBadgeComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/presentation.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-count-badge-demo',\r
  standalone: true,\r
  imports: [BaftCountBadgeComponent],\r
  styles: \`\r
    dl { margin: 0; max-inline-size: 25rem; }\r
    dl > div {\r
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;\r
      gap: 0 var(--ui-space-3); padding-block: var(--ui-space-2); border-block-end: 1px solid var(--ui-border);\r
    }\r
    dd { margin: 0; }\r
  \`,\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="count-badge">\r
      <p>شمار سفارش‌ها و اعلان‌ها در پنل عملیات</p>\r
      <dl>\r
        @for (item of counts; track item.label) {\r
          <div>\r
            <dt>{{ item.label }}</dt>\r
            <dd>\r
              <baft-count-badge [count]="item.count" [max]="item.max ?? 99" [showZero]="item.showZero ?? false" />\r
              {{ item.empty }}\r
            </dd>\r
          </div>\r
        }\r
      </dl>\r
    </div>\r
  \`,\r
})\r
export class CountBadgeDemo {\r
  readonly counts = [\r
    {label: 'سفارش‌های آمادهٔ ارسال', count: 12},\r
    {label: 'اعلان‌های خوانده‌نشده', count: 132, max: 99},\r
    {label: 'مرجوعی‌های در انتظار بررسی', count: 0, empty: 'موردی نیست'},\r
    {label: 'ارسال‌های ناموفق امروز', count: 0, showZero: true},\r
  ];\r
}\r
`,$="تحویل در روزهای کاری، پس از هماهنگی تلفنی با مسئول دریافت سفارش",K=`
  [data-example="chip"] ul {
    display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2);
    margin: 0; padding: 0; list-style: none;
  }
  [data-example="chip"] li { min-inline-size: 0; max-inline-size: 100%; }
  [data-example="chip"] .bf-chip { box-sizing: border-box; max-inline-size: min(100%, 24rem); }
  [data-example="chip"] .bf-chip > span { min-inline-size: 0; }
  [data-example="chip"] .bf-chip > button {
    flex: none; min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch); cursor: pointer;
  }
  [data-example="chip"] [role="status"] { color: var(--ui-text-muted); }
`;function Z(){const[r,t]=i.useState(!0),n=i.useRef(null),l=i.useRef(!1);i.useEffect(()=>{l.current&&(l.current=!1,n.current?.querySelector("[data-chip-action] button")?.focus())},[r]);function o(){l.current=!0,t(u=>!u)}return e.jsxs("div",{ref:n,lang:"fa",dir:"rtl","data-example":"chip",children:[e.jsx("style",{children:K}),e.jsx("p",{children:"فیلترهای فعال برای مشاهدهٔ سفارش‌ها"}),e.jsxs("ul",{role:"list","aria-label":"فیلترهای فعال سفارش‌ها",children:[e.jsx("li",{children:e.jsx(p,{text:"انبار تهران",tone:"secondary",appearance:"outlined"})}),r&&e.jsx("li",{"data-chip-action":!0,children:e.jsx(p,{text:$,tone:"info",onRemove:o})})]}),e.jsx("p",{role:"status",children:r?"فیلتر زمان تحویل فعال است.":"فیلتر زمان تحویل حذف شد."}),!r&&e.jsx("div",{"data-chip-action":!0,children:e.jsx(m,{type:"button",variant:"secondary",size:"lg",onClick:o,children:"بازگردانی فیلتر زمان تحویل"})})]})}const V=`import {useEffect, useRef, useState} from 'react';\r
import {BaftChip, Button} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/fields.css';\r
\r
const deliveryFilter = 'تحویل در روزهای کاری، پس از هماهنگی تلفنی با مسئول دریافت سفارش';\r
\r
const exampleStyles = \`\r
  [data-example="chip"] ul {\r
    display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2);\r
    margin: 0; padding: 0; list-style: none;\r
  }\r
  [data-example="chip"] li { min-inline-size: 0; max-inline-size: 100%; }\r
  [data-example="chip"] .bf-chip { box-sizing: border-box; max-inline-size: min(100%, 24rem); }\r
  [data-example="chip"] .bf-chip > span { min-inline-size: 0; }\r
  [data-example="chip"] .bf-chip > button {\r
    flex: none; min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch); cursor: pointer;\r
  }\r
  [data-example="chip"] [role="status"] { color: var(--ui-text-muted); }\r
\`;\r
\r
export function ChipDemo() {\r
  const [active, setActive] = useState(true);\r
  const example = useRef<HTMLDivElement>(null);\r
  const shouldMoveFocus = useRef(false);\r
\r
  useEffect(() => {\r
    if (!shouldMoveFocus.current) return;\r
    shouldMoveFocus.current = false;\r
    example.current?.querySelector<HTMLButtonElement>('[data-chip-action] button')?.focus();\r
  }, [active]);\r
\r
  function toggleFilter() {\r
    // The current action is removed; move focus to its replacement after rendering.\r
    shouldMoveFocus.current = true;\r
    setActive(visible => !visible);\r
  }\r
\r
  return (\r
    <div ref={example} lang="fa" dir="rtl" data-example="chip">\r
      <style>{exampleStyles}</style>\r
      <p>فیلترهای فعال برای مشاهدهٔ سفارش‌ها</p>\r
      <ul role="list" aria-label="فیلترهای فعال سفارش‌ها">\r
        <li><BaftChip text="انبار تهران" tone="secondary" appearance="outlined" /></li>\r
        {active && <li data-chip-action><BaftChip text={deliveryFilter} tone="info" onRemove={toggleFilter} /></li>}\r
      </ul>\r
      <p role="status">{active ? 'فیلتر زمان تحویل فعال است.' : 'فیلتر زمان تحویل حذف شد.'}</p>\r
      {!active && (\r
        <div data-chip-action>\r
          <Button type="button" variant="secondary" size="lg" onClick={toggleFilter}>\r
            بازگردانی فیلتر زمان تحویل\r
          </Button>\r
        </div>\r
      )}\r
    </div>\r
  );\r
}\r
`,q=`import {afterNextRender, Component, inject, Injector, signal, ViewEncapsulation} from '@angular/core';\r
import {BaftChipComponent, UiButtonComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/fields.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-chip-demo',\r
  standalone: true,\r
  imports: [BaftChipComponent, UiButtonComponent],\r
  // Scope the example styles by data-example so they can reach the public chip's markup.\r
  encapsulation: ViewEncapsulation.None,\r
  styles: \`\r
    [data-example="chip"] ul {\r
      display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2);\r
      margin: 0; padding: 0; list-style: none;\r
    }\r
    [data-example="chip"] li { min-inline-size: 0; max-inline-size: 100%; }\r
    [data-example="chip"] .bf-chip { box-sizing: border-box; max-inline-size: min(100%, 24rem); }\r
    [data-example="chip"] .bf-chip > span { min-inline-size: 0; }\r
    [data-example="chip"] .bf-chip > button {\r
      flex: none; min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch); cursor: pointer;\r
    }\r
    [data-example="chip"] [role="status"] { color: var(--ui-text-muted); }\r
  \`,\r
  template: \`\r
    <div #example lang="fa" dir="rtl" data-example="chip">\r
      <p>فیلترهای فعال برای مشاهدهٔ سفارش‌ها</p>\r
      <ul role="list" aria-label="فیلترهای فعال سفارش‌ها">\r
        <li><baft-chip text="انبار تهران" tone="secondary" appearance="outlined" /></li>\r
        @if (active()) {\r
          <li data-chip-action><baft-chip [text]="deliveryFilter" tone="info" removable (remove)="toggleFilter(example)" /></li>\r
        }\r
      </ul>\r
      <p role="status">{{ active() ? 'فیلتر زمان تحویل فعال است.' : 'فیلتر زمان تحویل حذف شد.' }}</p>\r
      @if (!active()) {\r
        <div data-chip-action>\r
          <button app-button type="button" variant="secondary" size="lg" (click)="toggleFilter(example)">\r
            بازگردانی فیلتر زمان تحویل\r
          </button>\r
        </div>\r
      }\r
    </div>\r
  \`,\r
})\r
export class ChipDemo {\r
  private readonly injector = inject(Injector);\r
  readonly active = signal(true);\r
  readonly deliveryFilter = 'تحویل در روزهای کاری، پس از هماهنگی تلفنی با مسئول دریافت سفارش';\r
\r
  toggleFilter(example: HTMLDivElement) {\r
    this.active.update(visible => !visible);\r
    // The current action is removed; move focus to its replacement after rendering.\r
    afterNextRender(() => example.querySelector<HTMLButtonElement>('[data-chip-action] button')?.focus(), {injector: this.injector});\r
  }\r
}\r
`,P=[{number:"۱۰۴۲",label:"تحویل شد",tone:"success"},{number:"۱۰۴۳",label:"آمادهٔ ارسال",tone:"info"},{number:"۱۰۴۴",label:"در انتظار تأیید نشانی",tone:"warning"},{number:"۱۰۴۵",label:"ارسال ناموفق",tone:"danger"},{number:"۱۰۴۶",label:"هنوز برنامه‌ریزی نشده",tone:"neutral"}],G={display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"baseline",gap:"var(--ui-space-1) var(--ui-space-3)",paddingBlock:"var(--ui-space-2)",borderBlockEnd:"1px solid var(--ui-border)"};function J(){return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"status-badge",children:[e.jsx("p",{children:"وضعیت ارسال سفارش‌های امروز"}),e.jsx("dl",{style:{margin:0,maxInlineSize:"25rem"},children:P.map(({number:r,label:t,tone:n})=>e.jsxs("div",{style:G,children:[e.jsxs("dt",{children:["سفارش ",e.jsx("bdi",{children:r})]}),e.jsx("dd",{style:{margin:0},children:e.jsx(f,{label:t,tone:n})})]},r))})]})}const Q=`import {StatusBadge} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
const orders = [\r
  {number: '۱۰۴۲', label: 'تحویل شد', tone: 'success'},\r
  {number: '۱۰۴۳', label: 'آمادهٔ ارسال', tone: 'info'},\r
  {number: '۱۰۴۴', label: 'در انتظار تأیید نشانی', tone: 'warning'},\r
  {number: '۱۰۴۵', label: 'ارسال ناموفق', tone: 'danger'},\r
  {number: '۱۰۴۶', label: 'هنوز برنامه‌ریزی نشده', tone: 'neutral'},\r
] as const;\r
\r
const rowStyle = {\r
  display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline',\r
  gap: 'var(--ui-space-1) var(--ui-space-3)', paddingBlock: 'var(--ui-space-2)',\r
  borderBlockEnd: '1px solid var(--ui-border)',\r
} as const;\r
\r
export function StatusBadgeDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="status-badge">\r
      <p>وضعیت ارسال سفارش‌های امروز</p>\r
      <dl style={{margin: 0, maxInlineSize: '25rem'}}>\r
        {orders.map(({number, label, tone}) => (\r
          <div key={number} style={rowStyle}>\r
            <dt>سفارش <bdi>{number}</bdi></dt>\r
            <dd style={{margin: 0}}><StatusBadge label={label} tone={tone} /></dd>\r
          </div>\r
        ))}\r
      </dl>\r
    </div>\r
  );\r
}\r
`,X=`import {Component} from '@angular/core';\r
import {UiStatusBadgeComponent, type UiStatusTone} from '../../angular';\r
\r
// Load styles/tokens.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-status-badge-demo',\r
  standalone: true,\r
  imports: [UiStatusBadgeComponent],\r
  styles: \`\r
    dl { margin: 0; max-inline-size: 25rem; }\r
    dl > div {\r
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;\r
      gap: var(--ui-space-1) var(--ui-space-3); padding-block: var(--ui-space-2);\r
      border-block-end: 1px solid var(--ui-border);\r
    }\r
    dd { margin: 0; }\r
  \`,\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="status-badge">\r
      <p>وضعیت ارسال سفارش‌های امروز</p>\r
      <dl>\r
        @for (order of orders; track order.number) {\r
          <div>\r
            <dt>سفارش <bdi>{{ order.number }}</bdi></dt>\r
            <dd><app-status-badge [label]="order.label" [tone]="order.tone" /></dd>\r
          </div>\r
        }\r
      </dl>\r
    </div>\r
  \`,\r
})\r
export class StatusBadgeDemo {\r
  readonly orders: readonly {number: string; label: string; tone: UiStatusTone}[] = [\r
    {number: '۱۰۴۲', label: 'تحویل شد', tone: 'success'},\r
    {number: '۱۰۴۳', label: 'آمادهٔ ارسال', tone: 'info'},\r
    {number: '۱۰۴۴', label: 'در انتظار تأیید نشانی', tone: 'warning'},\r
    {number: '۱۰۴۵', label: 'ارسال ناموفق', tone: 'danger'},\r
    {number: '۱۰۴۶', label: 'هنوز برنامه‌ریزی نشده', tone: 'neutral'},\r
  ];\r
}\r
`;function Y(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"card",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:e.jsx(v,{cardTitle:"راهنمای تحویل بسته‌های سفارش ۱۰۴۲ به واحد تدارکات ساختمان مرکزی آبان",children:e.jsx("p",{style:{margin:0},children:"پیک باید از ورودی بارگیری خیابان بهشتی وارد شود و سه بستهٔ کاغذ را به مسئول پذیرش تدارکات در طبقهٔ همکف تحویل دهد. اگر ورودی بسته بود، پیش از ترک محل با گیرنده تماس بگیرد تا مسیر جایگزین را اعلام کند."})})})}const _=`import {BaftCard} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/presentation.css';\r
\r
export function CardDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>\r
      <BaftCard cardTitle="راهنمای تحویل بسته‌های سفارش ۱۰۴۲ به واحد تدارکات ساختمان مرکزی آبان">\r
        <p style={{margin: 0}}>\r
          پیک باید از ورودی بارگیری خیابان بهشتی وارد شود و سه بستهٔ کاغذ را به مسئول پذیرش تدارکات در طبقهٔ همکف تحویل دهد.\r
          اگر ورودی بسته بود، پیش از ترک محل با گیرنده تماس بگیرد تا مسیر جایگزین را اعلام کند.\r
        </p>\r
      </BaftCard>\r
    </div>\r
  );\r
}\r
`,ee=`import {Component} from '@angular/core';\r
import {BaftCardComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/presentation.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-card-demo',\r
  standalone: true,\r
  imports: [BaftCardComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">\r
      <baft-card cardTitle="راهنمای تحویل بسته‌های سفارش ۱۰۴۲ به واحد تدارکات ساختمان مرکزی آبان">\r
        <p style="margin: 0">\r
          پیک باید از ورودی بارگیری خیابان بهشتی وارد شود و سه بستهٔ کاغذ را به مسئول پذیرش تدارکات در طبقهٔ همکف تحویل دهد.\r
          اگر ورودی بسته بود، پیش از ترک محل با گیرنده تماس بگیرد تا مسیر جایگزین را اعلام کند.\r
        </p>\r
      </baft-card>\r
    </div>\r
  \`,\r
})\r
export class CardDemo {}\r
`,re=new Intl.NumberFormat("fa-IR");function te(){const[r,t]=i.useState(0);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"action-card",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:[e.jsx(b,{title:"بررسی آمادگی بسته‌های سفارش ۱۰۴۲ برای تحویل به پیک در نوبت بعدازظهر",description:"با انتخاب این کارت، نتیجهٔ بررسی سه بستهٔ کاغذ را در همین صفحه ببینید. این کار فقط روی دادهٔ نمونه انجام می‌شود و نه پیکی رزرو می‌کند و نه وضعیت سفارش را تغییر می‌دهد.",onActivate:()=>t(n=>n+1)}),e.jsx("p",{role:"status",style:{margin:"var(--ui-space-3) 0 0",color:"var(--ui-text-muted)"},children:r===0?"هنوز بررسی انجام نشده است.":`هر سه بسته آماده‌اند. تعداد بررسی‌ها: ${re.format(r)}`})]})}const ae=`import {useState} from 'react';\r
import {ActionCard} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
const number = new Intl.NumberFormat('fa-IR');\r
\r
export function ActionCardDemo() {\r
  const [checks, setChecks] = useState(0);\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="action-card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>\r
      <ActionCard\r
        title="بررسی آمادگی بسته‌های سفارش ۱۰۴۲ برای تحویل به پیک در نوبت بعدازظهر"\r
        description="با انتخاب این کارت، نتیجهٔ بررسی سه بستهٔ کاغذ را در همین صفحه ببینید. این کار فقط روی دادهٔ نمونه انجام می‌شود و نه پیکی رزرو می‌کند و نه وضعیت سفارش را تغییر می‌دهد."\r
        onActivate={() => setChecks(count => count + 1)}\r
      />\r
      <p role="status" style={{margin: 'var(--ui-space-3) 0 0', color: 'var(--ui-text-muted)'}}>\r
        {checks === 0 ? 'هنوز بررسی انجام نشده است.' : \`هر سه بسته آماده‌اند. تعداد بررسی‌ها: \${number.format(checks)}\`}\r
      </p>\r
    </div>\r
  );\r
}\r
`,ne=`import {Component, computed, signal} from '@angular/core';\r
import {UiActionCardComponent} from '../../angular';\r
\r
const number = new Intl.NumberFormat('fa-IR');\r
\r
// Load styles/tokens.css globally in the host application. This example uses no icon font.\r
@Component({\r
  selector: 'app-docs-action-card-demo',\r
  standalone: true,\r
  imports: [UiActionCardComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="action-card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">\r
      <app-action-card\r
        title="بررسی آمادگی بسته‌های سفارش ۱۰۴۲ برای تحویل به پیک در نوبت بعدازظهر"\r
        description="با انتخاب این کارت، نتیجهٔ بررسی سه بستهٔ کاغذ را در همین صفحه ببینید. این کار فقط روی دادهٔ نمونه انجام می‌شود و نه پیکی رزرو می‌کند و نه وضعیت سفارش را تغییر می‌دهد."\r
        icon=""\r
        (activated)="activate()"\r
      />\r
      <p role="status" style="margin: var(--ui-space-3) 0 0; color: var(--ui-text-muted)">{{ status() }}</p>\r
    </div>\r
  \`,\r
})\r
export class ActionCardDemo {\r
  private readonly checks = signal(0);\r
  readonly status = computed(() => this.checks() === 0 ? 'هنوز بررسی انجام نشده است.' :\r
    \`هر سه بسته آماده‌اند. تعداد بررسی‌ها: \${number.format(this.checks())}\`);\r
\r
  activate() {\r
    this.checks.update(count => count + 1);\r
  }\r
}\r
`,ie=new Intl.NumberFormat("fa-IR").format(24);function le(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"stat-card",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:e.jsx(x,{title:"سفارش‌های آمادهٔ تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران",value:ie,unit:"سفارش",children:e.jsx("p",{className:"bf-support",children:"این عدد در گزارش نمونه فقط سفارش‌هایی را می‌شمارد که بسته‌بندی آن‌ها کامل شده و برچسب مقصد دارند. سفارش‌های منتظر بسته‌بندی یا تحویل‌شده به پیک در این شمار نیستند."})})})}const oe=`import {StatCard} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
const readyOrders = new Intl.NumberFormat('fa-IR').format(24);\r
\r
export function StatCardDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="stat-card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>\r
      <StatCard title="سفارش‌های آمادهٔ تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران" value={readyOrders} unit="سفارش">\r
        <p className="bf-support">\r
          این عدد در گزارش نمونه فقط سفارش‌هایی را می‌شمارد که بسته‌بندی آن‌ها کامل شده و برچسب مقصد دارند.\r
          سفارش‌های منتظر بسته‌بندی یا تحویل‌شده به پیک در این شمار نیستند.\r
        </p>\r
      </StatCard>\r
    </div>\r
  );\r
}\r
`,se=`import {Component} from '@angular/core';\r
import {UiStatCardComponent} from '../../angular';\r
\r
// Load styles/tokens.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-stat-card-demo',\r
  standalone: true,\r
  imports: [UiStatCardComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="stat-card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">\r
      <app-stat-card\r
        title="سفارش‌های آمادهٔ تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران"\r
        [value]="readyOrders"\r
        unit="سفارش"\r
        description="این عدد در گزارش نمونه فقط سفارش‌هایی را می‌شمارد که بسته‌بندی آن‌ها کامل شده و برچسب مقصد دارند. سفارش‌های منتظر بسته‌بندی یا تحویل‌شده به پیک در این شمار نیستند."\r
      />\r
    </div>\r
  \`,\r
})\r
export class StatCardDemo {\r
  readonly readyOrders = new Intl.NumberFormat('fa-IR').format(24);\r
}\r
`,ce=new Intl.NumberFormat("fa-IR");function de(){const[r,t]=i.useState(0);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"widget-shell",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:e.jsx(y,{title:"گزارش آماده‌سازی مرسوله‌ها برای تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران",subtitle:"در این گزارش آزمایشی، بسته‌های آمادهٔ تحویل و بسته‌های منتظر بازبینی جداگانه نشان داده می‌شوند تا تیم ارسال پیش از رسیدن پیک بداند کدام مرسوله‌ها هنوز به پیگیری نیاز دارند.",actions:e.jsx(m,{variant:"secondary",size:"lg",style:{justifySelf:"start"},onClick:()=>t(n=>n+1),children:"بازخوانی گزارش نمونه"}),footer:e.jsxs("p",{className:"bf-support",role:"status",children:["تعداد بازخوانی‌های محلی: ",ce.format(r)]}),children:e.jsx("p",{style:{margin:0},children:"۳ بسته آمادهٔ تحویل‌اند و ۲ بسته هنوز به بازبینی برچسب مقصد نیاز دارند."})})})}const pe=`import {useState} from 'react';\r
import {Button, WidgetShell} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
const number = new Intl.NumberFormat('fa-IR');\r
\r
export function WidgetShellDemo() {\r
  const [reads, setReads] = useState(0);\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="widget-shell" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>\r
      <WidgetShell\r
        title="گزارش آماده‌سازی مرسوله‌ها برای تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران"\r
        subtitle="در این گزارش آزمایشی، بسته‌های آمادهٔ تحویل و بسته‌های منتظر بازبینی جداگانه نشان داده می‌شوند تا تیم ارسال پیش از رسیدن پیک بداند کدام مرسوله‌ها هنوز به پیگیری نیاز دارند."\r
        actions={\r
          <Button variant="secondary" size="lg" style={{justifySelf: 'start'}} onClick={() => setReads(count => count + 1)}>\r
            بازخوانی گزارش نمونه\r
          </Button>\r
        }\r
        footer={<p className="bf-support" role="status">تعداد بازخوانی‌های محلی: {number.format(reads)}</p>}\r
      >\r
        <p style={{margin: 0}}>۳ بسته آمادهٔ تحویل‌اند و ۲ بسته هنوز به بازبینی برچسب مقصد نیاز دارند.</p>\r
      </WidgetShell>\r
    </div>\r
  );\r
}\r
`,me=`import {Component, computed, signal} from '@angular/core';\r
import {UiButtonComponent, UiWidgetShellComponent} from '../../angular';\r
\r
const number = new Intl.NumberFormat('fa-IR');\r
\r
// Load styles/tokens.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-widget-shell-demo',\r
  standalone: true,\r
  imports: [UiButtonComponent, UiWidgetShellComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="widget-shell" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">\r
      <app-widget-shell\r
        title="گزارش آماده‌سازی مرسوله‌ها برای تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران"\r
        subtitle="در این گزارش آزمایشی، بسته‌های آمادهٔ تحویل و بسته‌های منتظر بازبینی جداگانه نشان داده می‌شوند تا تیم ارسال پیش از رسیدن پیک بداند کدام مرسوله‌ها هنوز به پیگیری نیاز دارند."\r
      >\r
        <button widget-actions app-button variant="secondary" size="lg" (click)="readReport()">بازخوانی گزارش نمونه</button>\r
        <p style="margin: 0">۳ بسته آمادهٔ تحویل‌اند و ۲ بسته هنوز به بازبینی برچسب مقصد نیاز دارند.</p>\r
        <p widget-footer role="status" style="margin: 0; color: var(--ui-text-muted); font-size: 0.875rem">\r
          تعداد بازخوانی‌های محلی: {{ readCount() }}\r
        </p>\r
      </app-widget-shell>\r
    </div>\r
  \`,\r
})\r
export class WidgetShellDemo {\r
  private readonly reads = signal(0);\r
  readonly readCount = computed(() => number.format(this.reads()));\r
\r
  readReport() {\r
    this.reads.update(count => count + 1);\r
  }\r
}\r
`,ue=[{id:"courier-note",label:"هماهنگی با نگهبانی و راهنمای ورود پیک به محل تحویل سفارش",content:"اگر پیک از ورودی اصلی می‌رسد، نگهبانی او را به درِ بارگیری در ضلع شرقی ساختمان راهنمایی می‌کند. گیرنده خواسته است پیک پیش از ورود تماس بگیرد تا برای تحویل گرفتن بسته‌ها به بارانداز بیاید."},{id:"receipt-note",label:"ثبت رسید پس از تحویل",content:"پس از تحویل بسته‌ها، نام تحویل‌گیرنده و ساعت تحویل را روی رسید بنویسید. یک نسخه از رسید نزد گیرنده می‌ماند."}],ge=["courier-note"];function fe(){return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"accordion",children:[e.jsxs("p",{style:{marginBlock:"0 var(--ui-space-3)"},children:["نوبت تحویل سفارش ",e.jsx("bdi",{dir:"ltr",children:"ORD-1042"}),": ۴ آذر، ساعت ۱۴ تا ۱۶"]}),e.jsx(h,{label:"یادداشت‌های تحویل سفارش",items:ue,defaultOpenIds:ge})]})}const ve=`import {BaftAccordion, type BaftAccordionItem} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/accordion.css';\r
\r
const items: readonly BaftAccordionItem[] = [\r
  {\r
    id: 'courier-note',\r
    label: 'هماهنگی با نگهبانی و راهنمای ورود پیک به محل تحویل سفارش',\r
    content: 'اگر پیک از ورودی اصلی می‌رسد، نگهبانی او را به درِ بارگیری در ضلع شرقی ساختمان راهنمایی می‌کند. گیرنده خواسته است پیک پیش از ورود تماس بگیرد تا برای تحویل گرفتن بسته‌ها به بارانداز بیاید.',\r
  },\r
  {\r
    id: 'receipt-note',\r
    label: 'ثبت رسید پس از تحویل',\r
    content: 'پس از تحویل بسته‌ها، نام تحویل‌گیرنده و ساعت تحویل را روی رسید بنویسید. یک نسخه از رسید نزد گیرنده می‌ماند.',\r
  },\r
];\r
const defaultOpenIds = ['courier-note'];\r
\r
export function AccordionDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="accordion">\r
      <p style={{marginBlock: '0 var(--ui-space-3)'}}>\r
        نوبت تحویل سفارش <bdi dir="ltr">ORD-1042</bdi>: ۴ آذر، ساعت ۱۴ تا ۱۶\r
      </p>\r
      <BaftAccordion label="یادداشت‌های تحویل سفارش" items={items} defaultOpenIds={defaultOpenIds} />\r
    </div>\r
  );\r
}\r
`,be=`import {Component} from '@angular/core';\r
import {BaftAccordionComponent, type BaftAccordionItem} from '../../angular';\r
\r
// Load styles/tokens.css and styles/accordion.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-accordion-demo',\r
  standalone: true,\r
  imports: [BaftAccordionComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="accordion">\r
      <p style="margin-block: 0 var(--ui-space-3)">\r
        نوبت تحویل سفارش <bdi dir="ltr">ORD-1042</bdi>: ۴ آذر، ساعت ۱۴ تا ۱۶\r
      </p>\r
      <baft-accordion label="یادداشت‌های تحویل سفارش" [items]="items" [defaultOpenIds]="defaultOpenIds" />\r
    </div>\r
  \`,\r
})\r
export class AccordionDemo {\r
  readonly items: readonly BaftAccordionItem[] = [\r
    {\r
      id: 'courier-note',\r
      label: 'هماهنگی با نگهبانی و راهنمای ورود پیک به محل تحویل سفارش',\r
      content: 'اگر پیک از ورودی اصلی می‌رسد، نگهبانی او را به درِ بارگیری در ضلع شرقی ساختمان راهنمایی می‌کند. گیرنده خواسته است پیک پیش از ورود تماس بگیرد تا برای تحویل گرفتن بسته‌ها به بارانداز بیاید.',\r
    },\r
    {\r
      id: 'receipt-note',\r
      label: 'ثبت رسید پس از تحویل',\r
      content: 'پس از تحویل بسته‌ها، نام تحویل‌گیرنده و ساعت تحویل را روی رسید بنویسید. یک نسخه از رسید نزد گیرنده می‌ماند.',\r
    },\r
  ];\r
  readonly defaultOpenIds = ['courier-note'];\r
}\r
`,xe=[{label:"شمارهٔ سفارش",value:"ORD-1042"},{label:"گیرنده",value:"تدارکات شرکت آبان"},{label:"نشانی تحویل",value:"تهران، خیابان بهشتی، بعد از تقاطع سهروردی، ورودی بارگیری ساختمان مرکزی شرکت آبان، طبقهٔ همکف، میز پذیرش واحد تدارکات"},{label:"شمارهٔ رسید تحویل",value:null}];function ye(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"record-details",children:e.jsx(C,{label:"جزئیات سفارش ۱۰۴۲",fields:xe,missingValue:"هنوز ثبت نشده"})})}const he=`import {BaftRecordDetails, type BaftRecordField} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/record-views.css';\r
\r
const fields: readonly BaftRecordField[] = [\r
  {label: 'شمارهٔ سفارش', value: 'ORD-1042'},\r
  {label: 'گیرنده', value: 'تدارکات شرکت آبان'},\r
  {\r
    label: 'نشانی تحویل',\r
    value: 'تهران، خیابان بهشتی، بعد از تقاطع سهروردی، ورودی بارگیری ساختمان مرکزی شرکت آبان، طبقهٔ همکف، میز پذیرش واحد تدارکات',\r
  },\r
  {label: 'شمارهٔ رسید تحویل', value: null},\r
];\r
\r
export function RecordDetailsDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="record-details">\r
      <BaftRecordDetails label="جزئیات سفارش ۱۰۴۲" fields={fields} missingValue="هنوز ثبت نشده" />\r
    </div>\r
  );\r
}\r
`,Ce=`import {Component} from '@angular/core';\r
import {BaftRecordDetailsComponent, type BaftRecordField} from '../../angular';\r
\r
// Load styles/tokens.css and styles/record-views.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-record-details-demo',\r
  standalone: true,\r
  imports: [BaftRecordDetailsComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="record-details">\r
      <baft-record-details label="جزئیات سفارش ۱۰۴۲" [fields]="fields" missingValue="هنوز ثبت نشده" />\r
    </div>\r
  \`,\r
})\r
export class RecordDetailsDemo {\r
  readonly fields: readonly BaftRecordField[] = [\r
    {label: 'شمارهٔ سفارش', value: 'ORD-1042'},\r
    {label: 'گیرنده', value: 'تدارکات شرکت آبان'},\r
    {\r
      label: 'نشانی تحویل',\r
      value: 'تهران، خیابان بهشتی، بعد از تقاطع سهروردی، ورودی بارگیری ساختمان مرکزی شرکت آبان، طبقهٔ همکف، میز پذیرش واحد تدارکات',\r
    },\r
    {label: 'شمارهٔ رسید تحویل', value: null},\r
  ];\r
}\r
`,we=[{id:"registered",title:"ثبت سفارش در واحد تدارکات",dateTime:"2026-11-25T08:30:00+03:30",timeLabel:"۴ آذر ۱۴۰۵، ساعت ۸:۳۰",description:"سفارش سه بسته کاغذ برای شرکت آبان ثبت شد."},{id:"approved",title:"تأیید نهایی سفارش پس از تطبیق اقلام بسته‌بندی‌شده با فهرست انبار",dateTime:"2026-11-25T10:15:00+03:30",timeLabel:"۴ آذر ۱۴۰۵، ساعت ۱۰:۱۵",description:"مسئول انبار تعداد بسته‌ها را با برگهٔ سفارش تطبیق داد و نشانی ورودی بارگیری و نام تحویل‌گیرنده را روی برگهٔ همراه بسته‌ها نوشت."},{id:"dispatched",title:"تحویل بسته‌ها به پیک",dateTime:"2026-11-25T13:45:00+03:30",timeLabel:"۴ آذر ۱۴۰۵، ساعت ۱۳:۴۵",description:"پیک بسته‌ها را از انبار تحویل گرفت. نوبت تحویل به گیرنده ساعت ۱۴ تا ۱۶ است."}];function Be(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"timeline",children:e.jsx(w,{label:"رویدادهای سفارش ۱۰۴۲",events:we})})}const je=`import {BaftTimeline, type BaftTimelineEvent} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/record-views.css';\r
\r
const events: readonly BaftTimelineEvent[] = [\r
  {\r
    id: 'registered',\r
    title: 'ثبت سفارش در واحد تدارکات',\r
    dateTime: '2026-11-25T08:30:00+03:30',\r
    timeLabel: '۴ آذر ۱۴۰۵، ساعت ۸:۳۰',\r
    description: 'سفارش سه بسته کاغذ برای شرکت آبان ثبت شد.',\r
  },\r
  {\r
    id: 'approved',\r
    title: 'تأیید نهایی سفارش پس از تطبیق اقلام بسته‌بندی‌شده با فهرست انبار',\r
    dateTime: '2026-11-25T10:15:00+03:30',\r
    timeLabel: '۴ آذر ۱۴۰۵، ساعت ۱۰:۱۵',\r
    description: 'مسئول انبار تعداد بسته‌ها را با برگهٔ سفارش تطبیق داد و نشانی ورودی بارگیری و نام تحویل‌گیرنده را روی برگهٔ همراه بسته‌ها نوشت.',\r
  },\r
  {\r
    id: 'dispatched',\r
    title: 'تحویل بسته‌ها به پیک',\r
    dateTime: '2026-11-25T13:45:00+03:30',\r
    timeLabel: '۴ آذر ۱۴۰۵، ساعت ۱۳:۴۵',\r
    description: 'پیک بسته‌ها را از انبار تحویل گرفت. نوبت تحویل به گیرنده ساعت ۱۴ تا ۱۶ است.',\r
  },\r
];\r
\r
export function TimelineDemo() {\r
  return (\r
    <div lang="fa" dir="rtl" data-example="timeline">\r
      <BaftTimeline label="رویدادهای سفارش ۱۰۴۲" events={events} />\r
    </div>\r
  );\r
}\r
`,ke=`import {Component} from '@angular/core';\r
import {BaftTimelineComponent, type BaftTimelineEvent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/record-views.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-timeline-demo',\r
  standalone: true,\r
  imports: [BaftTimelineComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="timeline">\r
      <baft-timeline label="رویدادهای سفارش ۱۰۴۲" [events]="events" />\r
    </div>\r
  \`,\r
})\r
export class TimelineDemo {\r
  readonly events: readonly BaftTimelineEvent[] = [\r
    {\r
      id: 'registered',\r
      title: 'ثبت سفارش در واحد تدارکات',\r
      dateTime: '2026-11-25T08:30:00+03:30',\r
      timeLabel: '۴ آذر ۱۴۰۵، ساعت ۸:۳۰',\r
      description: 'سفارش سه بسته کاغذ برای شرکت آبان ثبت شد.',\r
    },\r
    {\r
      id: 'approved',\r
      title: 'تأیید نهایی سفارش پس از تطبیق اقلام بسته‌بندی‌شده با فهرست انبار',\r
      dateTime: '2026-11-25T10:15:00+03:30',\r
      timeLabel: '۴ آذر ۱۴۰۵، ساعت ۱۰:۱۵',\r
      description: 'مسئول انبار تعداد بسته‌ها را با برگهٔ سفارش تطبیق داد و نشانی ورودی بارگیری و نام تحویل‌گیرنده را روی برگهٔ همراه بسته‌ها نوشت.',\r
    },\r
    {\r
      id: 'dispatched',\r
      title: 'تحویل بسته‌ها به پیک',\r
      dateTime: '2026-11-25T13:45:00+03:30',\r
      timeLabel: '۴ آذر ۱۴۰۵، ساعت ۱۳:۴۵',\r
      description: 'پیک بسته‌ها را از انبار تحویل گرفت. نوبت تحویل به گیرنده ساعت ۱۴ تا ۱۶ است.',\r
    },\r
  ];\r
}\r
`;function a(r,t,n){return{preview:e.jsx("div",{className:"ref-docs-display-example",lang:"fa",dir:"rtl",children:e.jsx(r,{})}),snippets:[{framework:"React",code:t},{framework:"Angular",code:n}]}}const Se={"key-hint":{usage:"ترکیب کلیدهای یک فرمان را کنار نام همان فرمان نشان دهید. راهنمای کلید فقط برای نمایش است؛ تعریف میان‌بر و اجرای فرمان بر عهدهٔ برنامه است.",example:a(S,R,A),api:[{name:"label / keys",values:"string / readonly string[]",description:"نام فرمان و کلیدهای آن را به ترتیب بدهید. ترتیب کلیدها در متن راست‌به‌چپ هم از چپ به راست باقی می‌ماند."}],accessibility:e.jsx(e.Fragment,{children:"نام فرمان را با متن مشخص کنید و کلیدها را با نام آشنا بنویسید. راهنما دکمه نیست و به ترتیب فوکوس یا رفتار صفحه‌کلید چیزی اضافه نمی‌کند."})},"capacity-meter":{usage:"از نشانگر ظرفیت برای نمایش مقدار استفاده‌شده در یک بازهٔ معلوم استفاده کنید، نه برای پیشرفت یک عملیات در حال اجرا.",example:a(I,D,z),api:[{name:"label / value / max",values:"string / number / number",description:"نام و واحد اندازه‌گیری را در برچسب بیاورید. مقدار نمایشی بین صفر و سقف محدود می‌شود؛ سقف پیش‌فرض ۱۰۰ است."}],accessibility:e.jsxs(e.Fragment,{children:["برچسب به نشانگر بومی ",e.jsx("code",{dir:"ltr",lang:"en",children:"meter"})," متصل است. مقدار و سقف به‌صورت متن هم دیده می‌شوند تا طول یا رنگ نوار تنها راه فهم ظرفیت نباشد."]})},avatar:{usage:"آواتار برای شناسایی یک نفر است. اگر عکس در دسترس نباشد، از حروف آغازین نام استفاده می‌شود. آواتار را فقط زمانی تعاملی کنید که عمل مشخصی دارد.",example:a(N,L,M),api:[{name:"name / imageUrl",values:"string / string",description:"نام کامل را حتی وقتی عکس دارید بدهید؛ اگر بارگیری عکس شکست بخورد، جایگزین متنی نشان داده می‌شود."},{name:"onAvatarClick",values:"() => void",description:"با این تابع، آواتار React به دکمه تبدیل می‌شود. بدون تابع، فقط هویت شخص را نشان می‌دهد."}],accessibility:e.jsxs(e.Fragment,{children:["نام کامل در هر دو حالت اعلام می‌شود؛ عکس و حروف تکراری جداگانه اعلام نمی‌شوند. نسخهٔ دکمه را می‌توان با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Enter"})," یا ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Space"})," فعال کرد."]})},"count-badge":{usage:"شمارنده را کنار نام چیزی قرار دهید که شمرده می‌شود. وقتی شمار از سقف نمایشی می‌گذرد، نشان کوتاه می‌ماند، اما مقدار دقیق از دست نمی‌رود.",example:a(W,U,O),api:[{name:"count / max / showZero",values:"number / number / boolean",description:"شمار باید عدد صحیح نامنفی باشد. مقدار بالاتر از سقف به‌صورت «سقف+» نمایش داده می‌شود. برای نمایش صفر، showZero را فعال کنید."}],accessibility:e.jsx(e.Fragment,{children:"شمار دقیق برای فناوری کمکی قابل خواندن است و مقدار کوتاه‌شده جداگانه اعلام نمی‌شود. نام قلم یا دسته را کنار شمارنده نگه دارید تا عدد بدون زمینه نباشد."})},chip:{usage:"برای نشان‌دادن یک برچسب یا فیلتر فعال از چیپ استفاده کنید. حذف برچسب را در دادهٔ برنامه اعمال کنید؛ خود چیپ فقط درخواست حذف می‌دهد.",example:a(Z,V,q),api:[{name:"text / tone / appearance",values:"string / BaftChipTone / BaftChipAppearance",description:"متنی بدهید که برچسب را مشخص کند. رنگ و حالت پر یا دورخط‌دار به تشخیص بصری کمک می‌کنند."},{name:"onRemove / disabled",values:"() => void / boolean",description:"با تابع حذف، دکمه اضافه می‌شود. در حالت غیرفعال دکمه دیده می‌شود، اما قابل فعال‌سازی نیست."}],accessibility:e.jsx(e.Fragment,{children:"نام دکمهٔ حذف شامل متن همان برچسب است. اگر حذف، دکمهٔ دارای فوکوس را از صفحه برمی‌دارد، فوکوس را به کنترل مرتبط بعدی یا راه بازگردانی برچسب منتقل کنید."})},"status-badge":{usage:"وضعیت یک سفارش، رکورد یا کار را در چند واژه مشخص کنید. نشان وضعیت کنترل تعاملی نیست.",example:a(J,Q,X),api:[{name:"label / tone",values:"string / neutral | success | warning | danger | info",description:"نام وضعیت را در برچسب بنویسید و رنگِ هم‌معنا با آن را انتخاب کنید."},{name:"icon",values:"ReactNode",description:"در صورت نیاز نماد تزئینی بدهید. نام وضعیت همچنان از متن خوانده می‌شود."}],accessibility:e.jsx(e.Fragment,{children:"معنی وضعیت را به رنگ یا نماد محدود نکنید. نشان به‌خودی‌خود ناحیهٔ زنده نیست؛ اگر تغییر باید بی‌درنگ اعلام شود، از پیام زندهٔ مناسب در برنامه استفاده کنید."})},card:{usage:"برای گروه‌بندی اطلاعات یک موضوع، کارت ساده بگذارید. محتوای داخل کارت را برنامه تعیین می‌کند؛ برای عملی که تمام سطح کارت آن را اجرا می‌کند، کارت اقدام مناسب‌تر است.",example:a(Y,_,ee),api:[{name:"cardTitle / children",values:"string / ReactNode",description:"عنوان و محتوای کارت را جداگانه بدهید. کارت ساده وضعیت بارگیری یا رفتار کلیک ندارد."}],accessibility:e.jsx(e.Fragment,{children:"عنوان کارت در سطح دوم رندر می‌شود. جای کارت را با سلسله‌مراتب عنوان‌های صفحه هماهنگ کنید. کارت به‌تنهایی در ترتیب فوکوس نیست؛ پیوند و دکمهٔ داخل آن رفتار عادی خود را دارند."})},"action-card":{usage:"وقتی کل کارت یک کار انجام می‌دهد یا یک مقصد را باز می‌کند، از کارت اقدام استفاده کنید. در نمونه، فعال‌کردن کارت فقط نتیجه‌ای محلی نشان می‌دهد.",example:a(te,ae,ne),api:[{name:"title / description",values:"string / string",description:"نام عمل را در عنوان و نتیجه یا شرایط انجام آن را در توضیح بنویسید."},{name:"href / onActivate / disabled",values:"string / callback / boolean",description:"برای رفتن به مقصد، نشانی و برای عمل در همان صفحه، تابع بدهید. در حالت غیرفعال، کارت یک دکمهٔ غیرفعال است."}],accessibility:e.jsxs(e.Fragment,{children:["پیوند با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Enter"})," و دکمه با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Enter"})," یا ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Space"})," فعال می‌شود. کنترل دیگری را داخل کارت اقدام قرار ندهید."]})},"stat-card":{usage:"یک شاخص مشخص را با نام، مقدار، واحد و زمینهٔ آن نشان دهید تا کاربر بتواند عدد را درست تفسیر کند.",example:a(le,oe,se),api:[{name:"title / value / unit",values:"string / string | number | null / string",description:"شاخص و واحد خوانا بدهید. قالب‌بندی مقدار در برنامه انجام می‌شود؛ مقدار null با خط تیره نمایش داده می‌شود، اما صفر دادهٔ معتبر است."},{name:"state / children",values:"ready | loading | empty | error / ReactNode",description:"وضعیت دریافت شاخص و متن تکمیلی را جدا از مقدار اصلی بدهید."}],accessibility:e.jsx(e.Fragment,{children:"به رنگ تکیه نکنید؛ نام شاخص و واحد را کنار عدد بگذارید. اگر عدد در دسترس نیست، دلیل آن را با متن وضعیت توضیح دهید."})},"widget-shell":{usage:"بدنهٔ یک ابزارک داشبورد را همراه عنوان، عملیات و وضعیت دریافت داده در قاب قرار دهید. قاب برای وضعیت‌های بارگیری، بدون داده و خطا نمای جداگانه دارد.",example:a(de,pe,me),api:[{name:"title / subtitle / actions / footer",values:"string / string / ReactNode / ReactNode",description:"نام ابزارک، زمینهٔ گزارش، کنترل‌های مرتبط و محتوای پایین قاب را وارد کنید."},{name:"state / description / onRetry",values:"ready | loading | empty | error / string / callback",description:"وضعیت بدنه را تعیین کنید. در حالت خطا، با دادن تابع، امکان تلاش مجدد فراهم می‌شود."}],accessibility:e.jsx(e.Fragment,{children:"عنوان، نام ناحیهٔ ابزارک است. وضعیت‌های بدنه برچسب متنی دارند و دکمهٔ تلاش مجدد فقط در صورت وجود عمل بازیابی نشان داده می‌شود."})},accordion:{usage:"برای نمایش توضیح تکمیلی به درخواست کاربر، محتوای مرتبط را در بخش‌های بازشونده بگذارید. در حالت تک‌پنلی، باز کردن بخش دوم، بخش قبلی را می‌بندد.",example:a(fe,ve,be),api:[{name:"items / label",values:"readonly BaftAccordionItem[] / string",description:"برای هر بخش شناسهٔ پایدار، عنوانی روشن و محتوا بدهید. label در صورت نیاز نام گروه را مشخص می‌کند."},{name:"multiple / defaultOpenIds / onOpenChange",values:"boolean / readonly string[] / callback",description:"تعداد بخش‌های هم‌زمان و شناسه‌های باز در شروع را مشخص کنید. رویداد تغییر، شناسه‌های باز کنونی را به ترتیب نمایش می‌دهد."}],accessibility:e.jsxs(e.Fragment,{children:["با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Tab"})," به عنوان بروید و با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Enter"})," یا ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Space"})," بخش را باز یا بسته کنید. بازبودن پنل به‌صورت بومی اعلام می‌شود و آیکون پیکان تزئینی است."]})},"record-details":{usage:"وقتی جزئیات یک رکورد خواندنی است و نیاز به ویرایش ندارد، آن را به شکل جفتِ برچسب و مقدار نشان دهید، نه به شکل فرم غیرفعال.",example:a(ye,he,Ce),api:[{name:"fields / label",values:"readonly BaftRecordField[] / string",description:"فیلدها را به ترتیب خواندن بدهید. با label ناحیهٔ جزئیات را نام‌گذاری کنید."},{name:"missingValue / emptyMessage",values:"string / string",description:"جایگزین یک مقدار ناموجود را جدا از پیام نبودن همهٔ فیلدها تنظیم کنید."}],accessibility:e.jsx(e.Fragment,{children:"برچسب و مقدار با فهرست توصیفی به هم مربوط‌اند. جهت مقدارها از متن پیرامون جداست تا شناسه‌های لاتین کنار متن فارسی به‌هم نریزند."})},timeline:{usage:"تاریخچهٔ یک فرایند را به شکل خط زمانی بخوانید. رویدادها با همان ترتیبی نمایش داده می‌شوند که برنامه فرستاده است؛ مرتب‌سازی زمانی خودکار نیست.",example:a(Be,je,ke),api:[{name:"events / label / emptyMessage",values:"readonly BaftTimelineEvent[] / string / string",description:"رویدادها، نام ناحیه و پیام فهرست خالی را بدهید. برای رویدادها عنوان و مقدار زمانی معتبر و در صورت نیاز متن نمایشی تاریخ و توضیح بگذارید."}],accessibility:e.jsxs(e.Fragment,{children:["ترتیب از ساختار فهرست و تاریخ هر رویداد هم مشخص است، نه فقط از اتصال نقاط. تاریخ نمایشی خوانا را همراه زمان ماشین‌خوان در ",e.jsx("code",{dir:"ltr",lang:"en",children:"dateTime"})," بدهید."]})}};function Fe({id:r}){return e.jsx(B,{guide:Se[r]})}export{Fe as default};
