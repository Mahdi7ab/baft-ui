import{j as e,r as i,B as f,K as k,J as w,H as S,F as B,S as j,G as T,W as A,E as D,C as R,A as I}from"./index-DVKW4oFm.js";import{D as E}from"./docs-component-guide-Ds2Fkkv6.js";import"./toolbar-DfyMbQAm.js";import{d as z,c as u,b as h,a as N,B as F}from"./index-Dxnx0TFa.js";import{B as g}from"./chip-CTQGCNQ_.js";import"./tabs-Dum7pRLE.js";const L=[{label:"ذخیرهٔ پیش‌نویس سفارش",keys:["Ctrl","S"]},{label:"جست‌وجو در سفارش‌ها و محموله‌های بایگانی‌شده",keys:["Ctrl","Shift","F"]},{label:"بستن پنجرهٔ جست‌وجو",keys:["Esc"]}];function O(){return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"key-hint",children:[e.jsx("p",{children:"این راهنما کلیدهای کار با سفارش‌ها را نشان می‌دهد. فشردن آن‌ها در این نمونه فرمانی اجرا نمی‌کند."}),e.jsx("ul",{style:{display:"grid",gap:"var(--ui-space-2)",paddingInlineStart:"var(--ui-space-6)"},children:L.map(({label:t,keys:a})=>e.jsx("li",{children:e.jsx(z,{label:t,keys:a})},t))})]})}const P=`import {BaftKeyHint} from '../../react';\r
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
`,U=`import {Component} from '@angular/core';\r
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
`,M=[{label:"Save order draft",keys:["Ctrl","S"]},{label:"Search archived orders and shipments",keys:["Ctrl","Shift","F"]},{label:"Close the search window",keys:["Esc"]}];function $(){return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"key-hint",children:[e.jsx("p",{children:"These shortcuts are for working with orders. Pressing them in this example does not run a command."}),e.jsx("ul",{style:{display:"grid",gap:"var(--ui-space-2)",paddingInlineStart:"var(--ui-space-6)"},children:M.map(({label:t,keys:a})=>e.jsx("li",{children:e.jsx(z,{label:t,keys:a})},t))})]})}const H=`import {BaftKeyHint} from '../../react';
import '../../styles/tokens.css';
import '../../styles/indicators.css';

const shortcuts = [
  {label: 'Save order draft', keys: ['Ctrl', 'S']},
  {label: 'Search archived orders and shipments', keys: ['Ctrl', 'Shift', 'F']},
  {label: 'Close the search window', keys: ['Esc']},
];

export function KeyHintDemo() {
  return (
    <div lang="en" dir="ltr" data-example="key-hint">
      <p>These shortcuts are for working with orders. Pressing them in this example does not run a command.</p>
      <ul style={{display: 'grid', gap: 'var(--ui-space-2)', paddingInlineStart: 'var(--ui-space-6)'}}>
        {shortcuts.map(({label, keys}) => <li key={label}><BaftKeyHint label={label} keys={keys} /></li>)}
      </ul>
    </div>
  );
}
`,W=`import {Component} from '@angular/core';
import {BaftKeyHintComponent} from '../../angular';

// Load styles/tokens.css and styles/indicators.css globally in the host application.
@Component({
  selector: 'app-docs-key-hint-demo',
  standalone: true,
  imports: [BaftKeyHintComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="key-hint">
      <p>These shortcuts are for working with orders. Pressing them in this example does not run a command.</p>
      <ul style="display: grid; gap: var(--ui-space-2); padding-inline-start: var(--ui-space-6)">
        @for (shortcut of shortcuts; track shortcut.label) {
          <li><baft-key-hint [label]="shortcut.label" [keys]="shortcut.keys" /></li>
        }
      </ul>
    </div>
  \`,
})
export class KeyHintDemoComponent {
  readonly shortcuts = [
    {label: 'Save order draft', keys: ['Ctrl', 'S']},
    {label: 'Search archived orders and shipments', keys: ['Ctrl', 'Shift', 'F']},
    {label: 'Close the search window', keys: ['Esc']},
  ];
}
`;function K(){return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"capacity-meter",children:[e.jsx("p",{children:"پیش از تحویل به پیک، تعداد بسته‌های موجود را با ظرفیت هر بخش انبار مقایسه کنید."}),e.jsxs("div",{style:{display:"grid",gap:"var(--ui-space-4)",maxInlineSize:"28rem"},children:[e.jsx(u,{label:"قفسه‌های نگهداری سفارش‌های آمادهٔ ارسال (بسته)",value:72,max:120}),e.jsx(u,{label:"جایگاه تحویل به پیک (بسته)",value:48,max:48})]}),e.jsx("p",{children:"جایگاه تحویل به پیک پر است؛ بسته‌های بعدی در قفسه می‌مانند."})]})}const V=`import {BaftCapacityMeter} from '../../react';\r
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
`,Z=`import {Component} from '@angular/core';\r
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
`;function q(){return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"capacity-meter",children:[e.jsx("p",{children:"Before the courier arrives, compare the parcel count with the capacity of each warehouse area."}),e.jsxs("div",{style:{display:"grid",gap:"var(--ui-space-4)",maxInlineSize:"28rem"},children:[e.jsx(u,{label:"Ready-to-ship shelving (parcels)",value:72,max:120}),e.jsx(u,{label:"Courier pickup area (parcels)",value:48,max:48})]}),e.jsx("p",{children:"The courier pickup area is full. Additional parcels stay on the shelves."})]})}const G=`import {BaftCapacityMeter} from '../../react';
import '../../styles/tokens.css';
import '../../styles/indicators.css';

export function CapacityMeterDemo() {
  return (
    <div lang="en" dir="ltr" data-example="capacity-meter">
      <p>Before the courier arrives, compare the parcel count with the capacity of each warehouse area.</p>
      <div style={{display: 'grid', gap: 'var(--ui-space-4)', maxInlineSize: '28rem'}}>
        <BaftCapacityMeter label="Ready-to-ship shelving (parcels)" value={72} max={120} />
        <BaftCapacityMeter label="Courier pickup area (parcels)" value={48} max={48} />
      </div>
      <p>The courier pickup area is full. Additional parcels stay on the shelves.</p>
    </div>
  );
}
`,J=`import {Component} from '@angular/core';
import {BaftCapacityMeterComponent} from '../../angular';

// Load styles/tokens.css and styles/indicators.css globally in the host application.
@Component({
  selector: 'app-docs-capacity-meter-demo',
  standalone: true,
  imports: [BaftCapacityMeterComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="capacity-meter">
      <p>Before the courier arrives, compare the parcel count with the capacity of each warehouse area.</p>
      <div style="display: grid; gap: var(--ui-space-4); max-inline-size: 28rem">
        <baft-capacity-meter label="Ready-to-ship shelving (parcels)" [value]="72" [max]="120" />
        <baft-capacity-meter label="Courier pickup area (parcels)" [value]="48" [max]="48" />
      </div>
      <p>The courier pickup area is full. Additional parcels stay on the shelves.</p>
    </div>
  \`,
})
export class CapacityMeterDemoComponent {}
`,x="نسترن رضایی",Q=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>
  <path fill="#1e40af" d="M0 0h48L0 48z"/>
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>
</svg>`)}`,X=`
  [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }
  [data-example="avatar"] .avatar-member {
    display: grid; grid-template-columns: auto minmax(0, 1fr);
    align-items: center; gap: var(--ui-space-2);
  }
  [data-example="avatar"] .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }
`;function Y(){const[t,a]=i.useState(!1);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"avatar",children:[e.jsx("style",{children:X}),e.jsx("p",{children:"سارا عکس نمایه ندارد. برای دیدن مسئولیت نسترن در تیم ارسال، تصویر او را انتخاب کنید."}),e.jsxs("div",{className:"avatar-member",children:[e.jsx(h,{name:"سارا احمدی"}),e.jsx("span",{children:"سارا احمدی — پشتیبانی سفارش‌ها"})]}),e.jsxs("div",{className:"avatar-member",children:[e.jsx(h,{name:x,imageUrl:Q,onAvatarClick:()=>a(!0)}),e.jsxs("span",{children:[x," — نمایش مسئولیت"]})]}),e.jsx("p",{role:"status","data-example-status":"avatar-profile",children:t&&`${x} زمان تحویل سفارش‌های آمادهٔ فروشگاه آبان را با پیک شیفت عصر هماهنگ می‌کند.`})]})}const _=`import {useState} from 'react';\r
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
`,ee=`import {Component, signal} from '@angular/core';\r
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
`,C="Nastaran Rezaei",te=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>
  <path fill="#1e40af" d="M0 0h48L0 48z"/>
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>
</svg>`)}`,ae=`
  [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }
  [data-example="avatar"] .avatar-member {
    display: grid; grid-template-columns: auto minmax(0, 1fr);
    align-items: center; gap: var(--ui-space-2);
  }
  [data-example="avatar"] .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }
`;function re(){const[t,a]=i.useState(!1);return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"avatar",children:[e.jsx("style",{children:ae}),e.jsx("p",{children:"Sara has no profile picture. Select Nastaran’s avatar to see what she does on the shipping team."}),e.jsxs("div",{className:"avatar-member",children:[e.jsx(h,{name:"Sara Ahmadi"}),e.jsx("span",{children:"Sara Ahmadi — Order support"})]}),e.jsxs("div",{className:"avatar-member",children:[e.jsx(h,{name:C,imageUrl:te,onAvatarClick:()=>a(!0)}),e.jsxs("span",{children:[C," — View team role"]})]}),e.jsx("p",{role:"status","data-example-status":"avatar-profile",children:t&&`${C} coordinates pickup times for Aban Store orders with the afternoon courier.`})]})}const ne=`import {useState} from 'react';
import {BaftAvatar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/presentation.css';

const memberName = 'Nastaran Rezaei';
// A geometric profile image embedded in the snippet; no external asset is needed.
const profileImage = \`data:image/svg+xml,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>
  <path fill="#1e40af" d="M0 0h48L0 48z"/>
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>
</svg>\`)}\`;
const exampleStyles = \`
  [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }
  [data-example="avatar"] .avatar-member {
    display: grid; grid-template-columns: auto minmax(0, 1fr);
    align-items: center; gap: var(--ui-space-2);
  }
  [data-example="avatar"] .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }
\`;

export function AvatarDemo() {
  const [profileShown, setProfileShown] = useState(false);

  return (
    <div lang="en" dir="ltr" data-example="avatar">
      <style>{exampleStyles}</style>
      <p>Sara has no profile picture. Select Nastaran’s avatar to see what she does on the shipping team.</p>
      <div className="avatar-member">
        <BaftAvatar name="Sara Ahmadi" />
        <span>Sara Ahmadi — Order support</span>
      </div>
      <div className="avatar-member">
        <BaftAvatar name={memberName} imageUrl={profileImage} onAvatarClick={() => setProfileShown(true)} />
        <span>{memberName} — View team role</span>
      </div>
      <p role="status" data-example-status="avatar-profile">{profileShown &&
        \`\${memberName} coordinates pickup times for Aban Store orders with the afternoon courier.\`}</p>
    </div>
  );
}
`,ie=`import {Component, signal} from '@angular/core';
import {BaftAvatarComponent} from '../../angular';

// A geometric profile image embedded in the snippet; no external asset is needed.
const profileImage = \`data:image/svg+xml,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>
  <path fill="#1e40af" d="M0 0h48L0 48z"/>
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>
</svg>\`)}\`;

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-avatar-demo',
  standalone: true,
  imports: [BaftAvatarComponent],
  styles: [\`
    [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }
    .avatar-member {
      display: grid; grid-template-columns: auto minmax(0, 1fr);
      align-items: center; gap: var(--ui-space-2);
    }
    .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }
  \`],
  template: \`
    <div lang="en" dir="ltr" data-example="avatar">
      <p>Sara has no profile picture. Select Nastaran’s avatar to see what she does on the shipping team.</p>
      <div class="avatar-member">
        <baft-avatar name="Sara Ahmadi" />
        <span>Sara Ahmadi — Order support</span>
      </div>
      <div class="avatar-member">
        <baft-avatar [name]="memberName" [imageUrl]="imageUrl" [clickable]="true" (avatarClick)="profileShown.set(true)" />
        <span>{{ memberName }} — View team role</span>
      </div>
      <p role="status" data-example-status="avatar-profile">@if (profileShown()) {
        {{ memberName }} coordinates pickup times for Aban Store orders with the afternoon courier.
      }</p>
    </div>
  \`,
})
export class AvatarDemoComponent {
  readonly profileShown = signal(false);
  readonly memberName = 'Nastaran Rezaei';
  readonly imageUrl = profileImage;
}
`,oe=[{label:"سفارش‌های آمادهٔ ارسال",count:12},{label:"اعلان‌های خوانده‌نشده",count:132,max:99},{label:"مرجوعی‌های در انتظار بررسی",count:0,empty:"موردی نیست"},{label:"ارسال‌های ناموفق امروز",count:0,showZero:!0}],le={display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"baseline",gap:"0 var(--ui-space-3)",paddingBlock:"var(--ui-space-2)",borderBlockEnd:"1px solid var(--ui-border)"};function se(){return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"count-badge",children:[e.jsx("p",{children:"شمار سفارش‌ها و اعلان‌ها در پنل عملیات"}),e.jsx("dl",{style:{margin:0,maxInlineSize:"25rem"},children:oe.map(({label:t,count:a,max:r,showZero:l,empty:o})=>e.jsxs("div",{style:le,children:[e.jsx("dt",{children:t}),e.jsxs("dd",{style:{margin:0},children:[e.jsx(N,{count:a,max:r,showZero:l}),o]})]},t))})]})}const ce=`import {BaftCountBadge} from '../../react';\r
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
`,de=`import {Component} from '@angular/core';\r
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
`,pe=[{label:"Orders ready to ship",count:12},{label:"Unread notifications",count:132,max:99},{label:"Returns awaiting review",count:0,empty:"None"},{label:"Failed shipments today",count:0,showZero:!0}],me={display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"baseline",gap:"0 var(--ui-space-3)",paddingBlock:"var(--ui-space-2)",borderBlockEnd:"1px solid var(--ui-border)"};function ue(){return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"count-badge",children:[e.jsx("p",{children:"Order and notification counts in the operations dashboard"}),e.jsx("dl",{style:{margin:0,maxInlineSize:"25rem"},children:pe.map(({label:t,count:a,max:r,showZero:l,empty:o})=>e.jsxs("div",{style:me,children:[e.jsx("dt",{children:t}),e.jsxs("dd",{style:{margin:0},children:[e.jsx(N,{count:a,max:r,showZero:l}),o]})]},t))})]})}const he=`import {BaftCountBadge} from '../../react';
import '../../styles/tokens.css';
import '../../styles/presentation.css';

const counts = [
  {label: 'Orders ready to ship', count: 12},
  {label: 'Unread notifications', count: 132, max: 99},
  {label: 'Returns awaiting review', count: 0, empty: 'None'},
  {label: 'Failed shipments today', count: 0, showZero: true},
];

const rowStyle = {
  display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline',
  gap: '0 var(--ui-space-3)', paddingBlock: 'var(--ui-space-2)',
  borderBlockEnd: '1px solid var(--ui-border)',
} as const;

export function CountBadgeDemo() {
  return (
    <div lang="en" dir="ltr" data-example="count-badge">
      <p>Order and notification counts in the operations dashboard</p>
      <dl style={{margin: 0, maxInlineSize: '25rem'}}>
        {counts.map(({label, count, max, showZero, empty}) => (
          <div key={label} style={rowStyle}>
            <dt>{label}</dt>
            <dd style={{margin: 0}}>
              <BaftCountBadge count={count} max={max} showZero={showZero} />
              {empty}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
`,ge=`import {Component} from '@angular/core';
import {BaftCountBadgeComponent} from '../../angular';

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-count-badge-demo',
  standalone: true,
  imports: [BaftCountBadgeComponent],
  styles: \`
    dl { margin: 0; max-inline-size: 25rem; }
    dl > div {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;
      gap: 0 var(--ui-space-3); padding-block: var(--ui-space-2); border-block-end: 1px solid var(--ui-border);
    }
    dd { margin: 0; }
  \`,
  template: \`
    <div lang="en" dir="ltr" data-example="count-badge">
      <p>Order and notification counts in the operations dashboard</p>
      <dl>
        @for (item of counts; track item.label) {
          <div>
            <dt>{{ item.label }}</dt>
            <dd>
              <baft-count-badge [count]="item.count" [max]="item.max ?? 99" [showZero]="item.showZero ?? false" />
              {{ item.empty }}
            </dd>
          </div>
        }
      </dl>
    </div>
  \`,
})
export class CountBadgeDemo {
  readonly counts = [
    {label: 'Orders ready to ship', count: 12},
    {label: 'Unread notifications', count: 132, max: 99},
    {label: 'Returns awaiting review', count: 0, empty: 'None'},
    {label: 'Failed shipments today', count: 0, showZero: true},
  ];
}
`,fe="تحویل در روزهای کاری، پس از هماهنگی تلفنی با مسئول دریافت سفارش",ve=`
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
`;function ye(){const[t,a]=i.useState(!0),r=i.useRef(null),l=i.useRef(!1);i.useEffect(()=>{l.current&&(l.current=!1,r.current?.querySelector("[data-chip-action] button")?.focus())},[t]);function o(){l.current=!0,a(d=>!d)}return e.jsxs("div",{ref:r,lang:"fa",dir:"rtl","data-example":"chip",children:[e.jsx("style",{children:ve}),e.jsx("p",{children:"فیلترهای فعال برای مشاهدهٔ سفارش‌ها"}),e.jsxs("ul",{role:"list","aria-label":"فیلترهای فعال سفارش‌ها",children:[e.jsx("li",{children:e.jsx(g,{text:"انبار تهران",tone:"secondary",appearance:"outlined"})}),t&&e.jsx("li",{"data-chip-action":!0,children:e.jsx(g,{text:fe,tone:"info",onRemove:o})})]}),e.jsx("p",{role:"status",children:t?"فیلتر زمان تحویل فعال است.":"فیلتر زمان تحویل حذف شد."}),!t&&e.jsx("div",{"data-chip-action":!0,children:e.jsx(f,{type:"button",variant:"secondary",size:"lg",onClick:o,children:"بازگردانی فیلتر زمان تحویل"})})]})}const be=`import {useEffect, useRef, useState} from 'react';\r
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
`,xe=`import {afterNextRender, Component, inject, Injector, signal, ViewEncapsulation} from '@angular/core';\r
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
`,Ce="Weekday delivery after calling the recipient",ke=`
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
`;function we(){const[t,a]=i.useState(!0),r=i.useRef(null),l=i.useRef(!1);i.useEffect(()=>{l.current&&(l.current=!1,r.current?.querySelector("[data-chip-action] button")?.focus())},[t]);function o(){l.current=!0,a(d=>!d)}return e.jsxs("div",{ref:r,lang:"en",dir:"ltr","data-example":"chip",children:[e.jsx("style",{children:ke}),e.jsx("p",{children:"Active filters for the order list"}),e.jsxs("ul",{role:"list","aria-label":"Active order filters",children:[e.jsx("li",{children:e.jsx(g,{text:"Tehran warehouse",tone:"secondary",appearance:"outlined"})}),t&&e.jsx("li",{"data-chip-action":!0,children:e.jsx(g,{text:Ce,tone:"info",onRemove:o})})]}),e.jsx("p",{role:"status",children:t?"The delivery time filter is active.":"The delivery time filter was removed."}),!t&&e.jsx("div",{"data-chip-action":!0,children:e.jsx(f,{type:"button",variant:"secondary",size:"lg",onClick:o,children:"Restore delivery time filter"})})]})}const Se=`import {useEffect, useRef, useState} from 'react';
import {BaftChip, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/fields.css';

const deliveryFilter = 'Weekday delivery after calling the recipient';

const exampleStyles = \`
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
\`;

export function ChipDemo() {
  const [active, setActive] = useState(true);
  const example = useRef<HTMLDivElement>(null);
  const shouldMoveFocus = useRef(false);

  useEffect(() => {
    if (!shouldMoveFocus.current) return;
    shouldMoveFocus.current = false;
    example.current?.querySelector<HTMLButtonElement>('[data-chip-action] button')?.focus();
  }, [active]);

  function toggleFilter() {
    // The current action is removed; move focus to its replacement after rendering.
    shouldMoveFocus.current = true;
    setActive(visible => !visible);
  }

  return (
    <div ref={example} lang="en" dir="ltr" data-example="chip">
      <style>{exampleStyles}</style>
      <p>Active filters for the order list</p>
      <ul role="list" aria-label="Active order filters">
        <li><BaftChip text="Tehran warehouse" tone="secondary" appearance="outlined" /></li>
        {active && <li data-chip-action><BaftChip text={deliveryFilter} tone="info" onRemove={toggleFilter} /></li>}
      </ul>
      <p role="status">{active ? 'The delivery time filter is active.' : 'The delivery time filter was removed.'}</p>
      {!active && (
        <div data-chip-action>
          <Button type="button" variant="secondary" size="lg" onClick={toggleFilter}>
            Restore delivery time filter
          </Button>
        </div>
      )}
    </div>
  );
}
`,Be=`import {afterNextRender, Component, inject, Injector, signal, ViewEncapsulation} from '@angular/core';
import {BaftChipComponent, UiButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/fields.css globally in the host application.
@Component({
  selector: 'app-docs-chip-demo',
  standalone: true,
  imports: [BaftChipComponent, UiButtonComponent],
  // Scope the example styles by data-example so they can reach the public chip's markup.
  encapsulation: ViewEncapsulation.None,
  styles: \`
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
  \`,
  template: \`
    <div #example lang="en" dir="ltr" data-example="chip">
      <p>Active filters for the order list</p>
      <ul role="list" aria-label="Active order filters">
        <li><baft-chip text="Tehran warehouse" tone="secondary" appearance="outlined" /></li>
        @if (active()) {
          <li data-chip-action><baft-chip [text]="deliveryFilter" tone="info" removable (remove)="toggleFilter(example)" /></li>
        }
      </ul>
      <p role="status">{{ active() ? 'The delivery time filter is active.' : 'The delivery time filter was removed.' }}</p>
      @if (!active()) {
        <div data-chip-action>
          <button app-button type="button" variant="secondary" size="lg" (click)="toggleFilter(example)">
            Restore delivery time filter
          </button>
        </div>
      }
    </div>
  \`,
})
export class ChipDemo {
  private readonly injector = inject(Injector);
  readonly active = signal(true);
  readonly deliveryFilter = 'Weekday delivery after calling the recipient';

  toggleFilter(example: HTMLDivElement) {
    this.active.update(visible => !visible);
    // The current action is removed; move focus to its replacement after rendering.
    afterNextRender(() => example.querySelector<HTMLButtonElement>('[data-chip-action] button')?.focus(), {injector: this.injector});
  }
}
`,je=[{number:"۱۰۴۲",label:"تحویل شد",tone:"success"},{number:"۱۰۴۳",label:"آمادهٔ ارسال",tone:"info"},{number:"۱۰۴۴",label:"در انتظار تأیید نشانی",tone:"warning"},{number:"۱۰۴۵",label:"ارسال ناموفق",tone:"danger"},{number:"۱۰۴۶",label:"هنوز برنامه‌ریزی نشده",tone:"neutral"}],Te={display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"baseline",gap:"var(--ui-space-1) var(--ui-space-3)",paddingBlock:"var(--ui-space-2)",borderBlockEnd:"1px solid var(--ui-border)"};function Ae(){return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"status-badge",children:[e.jsx("p",{children:"وضعیت ارسال سفارش‌های امروز"}),e.jsx("dl",{style:{margin:0,maxInlineSize:"25rem"},children:je.map(({number:t,label:a,tone:r})=>e.jsxs("div",{style:Te,children:[e.jsxs("dt",{children:["سفارش ",e.jsx("bdi",{children:t})]}),e.jsx("dd",{style:{margin:0},children:e.jsx(k,{label:a,tone:r})})]},t))})]})}const De=`import {StatusBadge} from '../../react';\r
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
`,Re=`import {Component} from '@angular/core';\r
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
`,Ie=[{number:"1042",label:"Delivered",tone:"success"},{number:"1043",label:"Ready to ship",tone:"info"},{number:"1044",label:"Awaiting address confirmation",tone:"warning"},{number:"1045",label:"Delivery failed",tone:"danger"},{number:"1046",label:"Not yet scheduled",tone:"neutral"}],ze={display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"baseline",gap:"var(--ui-space-1) var(--ui-space-3)",paddingBlock:"var(--ui-space-2)",borderBlockEnd:"1px solid var(--ui-border)"};function Ne(){return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"status-badge",children:[e.jsx("p",{children:"Shipping status for today’s orders"}),e.jsx("dl",{style:{margin:0,maxInlineSize:"25rem"},children:Ie.map(({number:t,label:a,tone:r})=>e.jsxs("div",{style:ze,children:[e.jsxs("dt",{children:["Order ",e.jsx("bdi",{children:t})]}),e.jsx("dd",{style:{margin:0},children:e.jsx(k,{label:a,tone:r})})]},t))})]})}const Fe=`import {StatusBadge} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

const orders = [
  {number: '1042', label: 'Delivered', tone: 'success'},
  {number: '1043', label: 'Ready to ship', tone: 'info'},
  {number: '1044', label: 'Awaiting address confirmation', tone: 'warning'},
  {number: '1045', label: 'Delivery failed', tone: 'danger'},
  {number: '1046', label: 'Not yet scheduled', tone: 'neutral'},
] as const;

const rowStyle = {
  display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline',
  gap: 'var(--ui-space-1) var(--ui-space-3)', paddingBlock: 'var(--ui-space-2)',
  borderBlockEnd: '1px solid var(--ui-border)',
} as const;

export function StatusBadgeDemo() {
  return (
    <div lang="en" dir="ltr" data-example="status-badge">
      <p>Shipping status for today’s orders</p>
      <dl style={{margin: 0, maxInlineSize: '25rem'}}>
        {orders.map(({number, label, tone}) => (
          <div key={number} style={rowStyle}>
            <dt>Order <bdi>{number}</bdi></dt>
            <dd style={{margin: 0}}><StatusBadge label={label} tone={tone} /></dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
`,Ee=`import {Component} from '@angular/core';
import {UiStatusBadgeComponent, type UiStatusTone} from '../../angular';

// Load styles/tokens.css globally in the host application.
@Component({
  selector: 'app-docs-status-badge-demo',
  standalone: true,
  imports: [UiStatusBadgeComponent],
  styles: \`
    dl { margin: 0; max-inline-size: 25rem; }
    dl > div {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;
      gap: var(--ui-space-1) var(--ui-space-3); padding-block: var(--ui-space-2);
      border-block-end: 1px solid var(--ui-border);
    }
    dd { margin: 0; }
  \`,
  template: \`
    <div lang="en" dir="ltr" data-example="status-badge">
      <p>Shipping status for today’s orders</p>
      <dl>
        @for (order of orders; track order.number) {
          <div>
            <dt>Order <bdi>{{ order.number }}</bdi></dt>
            <dd><app-status-badge [label]="order.label" [tone]="order.tone" /></dd>
          </div>
        }
      </dl>
    </div>
  \`,
})
export class StatusBadgeDemo {
  readonly orders: readonly {number: string; label: string; tone: UiStatusTone}[] = [
    {number: '1042', label: 'Delivered', tone: 'success'},
    {number: '1043', label: 'Ready to ship', tone: 'info'},
    {number: '1044', label: 'Awaiting address confirmation', tone: 'warning'},
    {number: '1045', label: 'Delivery failed', tone: 'danger'},
    {number: '1046', label: 'Not yet scheduled', tone: 'neutral'},
  ];
}
`;function Le(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"card",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:e.jsx(F,{cardTitle:"راهنمای تحویل بسته‌های سفارش ۱۰۴۲ به واحد تدارکات ساختمان مرکزی آبان",children:e.jsx("p",{style:{margin:0},children:"پیک باید از ورودی بارگیری خیابان بهشتی وارد شود و سه بستهٔ کاغذ را به مسئول پذیرش تدارکات در طبقهٔ همکف تحویل دهد. اگر ورودی بسته بود، پیش از ترک محل با گیرنده تماس بگیرد تا مسیر جایگزین را اعلام کند."})})})}const Oe=`import {BaftCard} from '../../react';\r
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
`,Pe=`import {Component} from '@angular/core';\r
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
`;function Ue(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"card",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:e.jsx(F,{cardTitle:"Delivery instructions for order 1042 at Aban headquarters",children:e.jsx("p",{style:{margin:0},children:"Use the Beheshti Street loading entrance and deliver three packages of paper to the ground-floor procurement desk. If the entrance is closed, call the recipient for an alternate route before leaving."})})})}const Me=`import {BaftCard} from '../../react';
import '../../styles/tokens.css';
import '../../styles/presentation.css';

export function CardDemo() {
  return (
    <div lang="en" dir="ltr" data-example="card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>
      <BaftCard cardTitle="Delivery instructions for order 1042 at Aban headquarters">
        <p style={{margin: 0}}>
          Use the Beheshti Street loading entrance and deliver three packages of paper to the ground-floor procurement desk.
          If the entrance is closed, call the recipient for an alternate route before leaving.
        </p>
      </BaftCard>
    </div>
  );
}
`,$e=`import {Component} from '@angular/core';
import {BaftCardComponent} from '../../angular';

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-card-demo',
  standalone: true,
  imports: [BaftCardComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <baft-card cardTitle="Delivery instructions for order 1042 at Aban headquarters">
        <p style="margin: 0">
          Use the Beheshti Street loading entrance and deliver three packages of paper to the ground-floor procurement desk.
          If the entrance is closed, call the recipient for an alternate route before leaving.
        </p>
      </baft-card>
    </div>
  \`,
})
export class CardDemo {}
`,He=new Intl.NumberFormat("fa-IR");function We(){const[t,a]=i.useState(0);return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"action-card",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:[e.jsx(w,{title:"بررسی آمادگی بسته‌های سفارش ۱۰۴۲ برای تحویل به پیک در نوبت بعدازظهر",description:"با انتخاب این کارت، نتیجهٔ بررسی سه بستهٔ کاغذ را در همین صفحه ببینید. این کار فقط روی دادهٔ نمونه انجام می‌شود و نه پیکی رزرو می‌کند و نه وضعیت سفارش را تغییر می‌دهد.",onActivate:()=>a(r=>r+1)}),e.jsx("p",{role:"status",style:{margin:"var(--ui-space-3) 0 0",color:"var(--ui-text-muted)"},children:t===0?"هنوز بررسی انجام نشده است.":`هر سه بسته آماده‌اند. تعداد بررسی‌ها: ${He.format(t)}`})]})}const Ke=`import {useState} from 'react';\r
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
`,Ve=`import {Component, computed, signal} from '@angular/core';\r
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
`,Ze=new Intl.NumberFormat("en-US");function qe(){const[t,a]=i.useState(0);return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"action-card",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:[e.jsx(w,{title:"Check whether order 1042 is ready for afternoon pickup",description:"Select this card to check three packages of paper. The check uses sample data: it does not book a courier or change the order status.",onActivate:()=>a(r=>r+1)}),e.jsx("p",{role:"status",style:{margin:"var(--ui-space-3) 0 0",color:"var(--ui-text-muted)"},children:t===0?"No check has been run yet.":`All three packages are ready. Checks run: ${Ze.format(t)}`})]})}const Ge=`import {useState} from 'react';
import {ActionCard} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

const number = new Intl.NumberFormat('en-US');

export function ActionCardDemo() {
  const [checks, setChecks] = useState(0);

  return (
    <div lang="en" dir="ltr" data-example="action-card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>
      <ActionCard
        title="Check whether order 1042 is ready for afternoon pickup"
        description="Select this card to check three packages of paper. The check uses sample data: it does not book a courier or change the order status."
        onActivate={() => setChecks(count => count + 1)}
      />
      <p role="status" style={{margin: 'var(--ui-space-3) 0 0', color: 'var(--ui-text-muted)'}}>
        {checks === 0 ? 'No check has been run yet.' : \`All three packages are ready. Checks run: \${number.format(checks)}\`}
      </p>
    </div>
  );
}
`,Je=`import {Component, computed, signal} from '@angular/core';
import {UiActionCardComponent} from '../../angular';

const number = new Intl.NumberFormat('en-US');

// Load styles/tokens.css globally in the host application. This example uses no icon font.
@Component({
  selector: 'app-docs-action-card-demo',
  standalone: true,
  imports: [UiActionCardComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="action-card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <app-action-card
        title="Check whether order 1042 is ready for afternoon pickup"
        description="Select this card to check three packages of paper. The check uses sample data: it does not book a courier or change the order status."
        icon=""
        (activated)="activate()"
      />
      <p role="status" style="margin: var(--ui-space-3) 0 0; color: var(--ui-text-muted)">{{ status() }}</p>
    </div>
  \`,
})
export class ActionCardDemo {
  private readonly checks = signal(0);
  readonly status = computed(() => this.checks() === 0 ? 'No check has been run yet.' :
    \`All three packages are ready. Checks run: \${number.format(this.checks())}\`);

  activate() {
    this.checks.update(count => count + 1);
  }
}
`,Qe=new Intl.NumberFormat("fa-IR").format(24);function Xe(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"stat-card",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:e.jsx(S,{title:"سفارش‌های آمادهٔ تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران",value:Qe,unit:"سفارش",children:e.jsx("p",{className:"bf-support",children:"این عدد در گزارش نمونه فقط سفارش‌هایی را می‌شمارد که بسته‌بندی آن‌ها کامل شده و برچسب مقصد دارند. سفارش‌های منتظر بسته‌بندی یا تحویل‌شده به پیک در این شمار نیستند."})})})}const Ye=`import {StatCard} from '../../react';\r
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
`,_e=`import {Component} from '@angular/core';\r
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
`,et=new Intl.NumberFormat("en-US").format(24);function tt(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"stat-card",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:e.jsx(S,{title:"Orders ready for afternoon pickup at the central Tehran warehouse",value:et,unit:"orders",children:e.jsx("p",{className:"bf-support",children:"This sample report counts only packed orders with a destination label. It excludes orders awaiting packing or already handed to the courier."})})})}const at=`import {StatCard} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

const readyOrders = new Intl.NumberFormat('en-US').format(24);

export function StatCardDemo() {
  return (
    <div lang="en" dir="ltr" data-example="stat-card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>
      <StatCard title="Orders ready for afternoon pickup at the central Tehran warehouse" value={readyOrders} unit="orders">
        <p className="bf-support">
          This sample report counts only packed orders with a destination label.
          It excludes orders awaiting packing or already handed to the courier.
        </p>
      </StatCard>
    </div>
  );
}
`,rt=`import {Component} from '@angular/core';
import {UiStatCardComponent} from '../../angular';

// Load styles/tokens.css globally in the host application.
@Component({
  selector: 'app-docs-stat-card-demo',
  standalone: true,
  imports: [UiStatCardComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="stat-card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <app-stat-card
        title="Orders ready for afternoon pickup at the central Tehran warehouse"
        [value]="readyOrders"
        unit="orders"
        description="This sample report counts only packed orders with a destination label. It excludes orders awaiting packing or already handed to the courier."
      />
    </div>
  \`,
})
export class StatCardDemo {
  readonly readyOrders = new Intl.NumberFormat('en-US').format(24);
}
`,nt=["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور"],it=[{label:"ثبت‌شده",values:[24,32,28,41,36,48]},{label:"ارسال‌شده",values:[18,23,25,31,29,42]}];function ot(){const[t,a]=i.useState("column"),[r,l]=i.useState(!0),[o,d]=i.useState(!0),[m,v]=i.useState(!0),[c,p]=i.useState(),y=t==="pie"||t==="donut";return e.jsxs("div",{className:"ref-docs-chart-example",lang:"fa","data-example":"chart",children:[e.jsx(B,{label:"نوع نمودار",children:({id:s})=>e.jsxs(j,{id:s,value:t,onChange:b=>{a(b.target.value),p(void 0)},children:[e.jsx("option",{value:"column",children:"ستونی"}),e.jsx("option",{value:"bar",children:"میله‌ای افقی"}),e.jsx("option",{value:"line",children:"خطی"}),e.jsx("option",{value:"area",children:"مساحتی"}),e.jsx("option",{value:"pie",children:"دایره‌ای"}),e.jsx("option",{value:"donut",children:"دونات"})]})}),e.jsxs("fieldset",{className:"ref-docs-chart-controls",children:[e.jsx("legend",{children:"رفتار نمودار"}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:r,onChange:s=>l(s.target.checked)})," نمایش جزئیات با نشانگر"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:o,onChange:s=>{d(s.target.checked),p(void 0)}})," انتخاب نقطه"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:m,onChange:s=>v(s.target.checked)})," انیمیشن"]})]}),e.jsx(T,{label:y?"سهم هر ماه از سفارش‌های ثبت‌شده":"سفارش‌های نیمهٔ اول سال",description:"دادهٔ آزمایشی · تعداد سفارش",categories:nt,series:it,type:t,showTooltip:r,interactive:o,animated:m,onPointClick:p}),e.jsx("p",{className:"ref-docs-chart-status",role:"status",children:c?e.jsxs(e.Fragment,{children:["آخرین نقطهٔ فعال‌شده: ",e.jsxs("bdi",{children:[c.category," · ",c.series,": ",c.formattedValue]})]}):o?"برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید.":"انتخاب نقطه خاموش است."})]})}const lt=`import {useState} from 'react';
import {BaftChart, FormField, Select, type BaftChartPoint, type BaftChartType} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/chart.css';

const categories = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور'];
const series = [
  {label: 'ثبت‌شده', values: [24, 32, 28, 41, 36, 48]},
  {label: 'ارسال‌شده', values: [18, 23, 25, 31, 29, 42]},
];

export function ChartDemo() {
  const [type, setType] = useState<BaftChartType>('column');
  const [showTooltip, setShowTooltip] = useState(true);
  const [interactive, setInteractive] = useState(true);
  const [animated, setAnimated] = useState(true);
  const [lastPoint, setLastPoint] = useState<BaftChartPoint>();
  const radial = type === 'pie' || type === 'donut';
  return <div className="ref-docs-chart-example" lang="fa" data-example="chart">
    <FormField label="نوع نمودار">
      {({id}) => <Select id={id} value={type} onChange={event => { setType(event.target.value as BaftChartType); setLastPoint(undefined); }}>
        <option value="column">ستونی</option>
        <option value="bar">میله‌ای افقی</option>
        <option value="line">خطی</option>
        <option value="area">مساحتی</option>
        <option value="pie">دایره‌ای</option>
        <option value="donut">دونات</option>
      </Select>}
    </FormField>
    <fieldset className="ref-docs-chart-controls">
      <legend>رفتار نمودار</legend>
      <label><input type="checkbox" checked={showTooltip} onChange={event => setShowTooltip(event.target.checked)} /> نمایش جزئیات با نشانگر</label>
      <label><input type="checkbox" checked={interactive} onChange={event => { setInteractive(event.target.checked); setLastPoint(undefined); }} /> انتخاب نقطه</label>
      <label><input type="checkbox" checked={animated} onChange={event => setAnimated(event.target.checked)} /> انیمیشن</label>
    </fieldset>
    <BaftChart label={radial ? 'سهم هر ماه از سفارش‌های ثبت‌شده' : 'سفارش‌های نیمهٔ اول سال'}
      description="دادهٔ آزمایشی · تعداد سفارش" categories={categories} series={series} type={type}
      showTooltip={showTooltip} interactive={interactive} animated={animated} onPointClick={setLastPoint} />
    <p className="ref-docs-chart-status" role="status">
      {lastPoint ? <>آخرین نقطهٔ فعال‌شده: <bdi>{lastPoint.category} · {lastPoint.series}: {lastPoint.formattedValue}</bdi></>
        : interactive ? 'برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید.' : 'انتخاب نقطه خاموش است.'}
    </p>
  </div>;
}
`,st=`import {Component, computed, signal} from '@angular/core';
import {BaftChartComponent, UiSelectDirective, type BaftChartPoint, type BaftChartType} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/chart.css globally.
@Component({
  selector: 'app-docs-chart-demo',
  standalone: true,
  imports: [BaftChartComponent, UiSelectDirective],
  template: \`
    <div lang="fa" dir="rtl" data-example="chart">
      <label>
        نوع نمودار
        <select app-select [value]="type()" (change)="setType($event)">
          <option value="column">ستونی</option>
          <option value="bar">میله‌ای افقی</option>
          <option value="line">خطی</option>
          <option value="area">مساحتی</option>
          <option value="pie">دایره‌ای</option>
          <option value="donut">دونات</option>
        </select>
      </label>
      <fieldset>
        <legend>رفتار نمودار</legend>
        <label><input #tooltip type="checkbox" [checked]="showTooltip()" (change)="showTooltip.set(tooltip.checked)" /> نمایش جزئیات با نشانگر</label>
        <label><input #points type="checkbox" [checked]="interactive()" (change)="interactive.set(points.checked); lastPoint.set(undefined)" /> انتخاب نقطه</label>
        <label><input #motion type="checkbox" [checked]="animated()" (change)="animated.set(motion.checked)" /> انیمیشن</label>
      </fieldset>
      <baft-chart [label]="label()" description="دادهٔ آزمایشی · تعداد سفارش"
        [categories]="categories" [series]="series" [type]="type()" [showTooltip]="showTooltip()"
        [interactive]="interactive()" [animated]="animated()" (pointClick)="lastPoint.set($event)" />
      <p role="status">
        @if (lastPoint(); as point) {
          آخرین نقطهٔ فعال‌شده: <bdi>{{point.category}} · {{point.series}}: {{point.formattedValue}}</bdi>
        } @else if (interactive()) {
          برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید.
        } @else { انتخاب نقطه خاموش است. }
      </p>
    </div>
  \`,
})
export class ChartDemoComponent {
  readonly categories = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور'];
  readonly series = [
    {label: 'ثبت‌شده', values: [24, 32, 28, 41, 36, 48]},
    {label: 'ارسال‌شده', values: [18, 23, 25, 31, 29, 42]},
  ];
  readonly type = signal<BaftChartType>('column');
  readonly showTooltip = signal(true);
  readonly interactive = signal(true);
  readonly animated = signal(true);
  readonly lastPoint = signal<BaftChartPoint | undefined>(undefined);
  readonly label = computed(() => ['pie', 'donut'].includes(this.type()) ? 'سهم هر ماه از سفارش‌های ثبت‌شده' : 'سفارش‌های نیمهٔ اول سال');

  setType(event: Event) {
    this.lastPoint.set(undefined);
    this.type.set((event.target as HTMLSelectElement).value as BaftChartType);
  }
}
`,ct=["Farvardin","Ordibehesht","Khordad","Tir","Mordad","Shahrivar"],dt=[{label:"Placed",values:[24,32,28,41,36,48]},{label:"Shipped",values:[18,23,25,31,29,42]}];function pt(){const[t,a]=i.useState("column"),[r,l]=i.useState(!0),[o,d]=i.useState(!0),[m,v]=i.useState(!0),[c,p]=i.useState(),y=t==="pie"||t==="donut";return e.jsxs("div",{className:"ref-docs-chart-example",lang:"en",dir:"ltr","data-example":"chart",children:[e.jsx(B,{label:"Chart type",children:({id:s})=>e.jsxs(j,{id:s,value:t,onChange:b=>{a(b.target.value),p(void 0)},children:[e.jsx("option",{value:"column",children:"Column"}),e.jsx("option",{value:"bar",children:"Horizontal bar"}),e.jsx("option",{value:"line",children:"Line"}),e.jsx("option",{value:"area",children:"Area"}),e.jsx("option",{value:"pie",children:"Pie"}),e.jsx("option",{value:"donut",children:"Donut"})]})}),e.jsxs("fieldset",{className:"ref-docs-chart-controls",children:[e.jsx("legend",{children:"Chart behavior"}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:r,onChange:s=>l(s.target.checked)})," Show tooltips"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:o,onChange:s=>{d(s.target.checked),p(void 0)}})," Allow point selection"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:m,onChange:s=>v(s.target.checked)})," Animate chart"]})]}),e.jsx(T,{label:y?"Share of orders placed by month":"Orders in the first half of the Persian year",locale:"en-US",description:"Sample data · Order count",categories:ct,series:dt,type:t,showTooltip:r,interactive:o,animated:m,onPointClick:p}),e.jsx("p",{className:"ref-docs-chart-status",role:"status",children:c?e.jsxs(e.Fragment,{children:["Last point activated: ",e.jsxs("bdi",{children:[c.category," · ",c.series,": ",c.formattedValue]})]}):o?"To select a point, tap or click it, or press Tab to focus it and then press Enter.":"Point selection is off."})]})}const mt=`import {useState} from 'react';
import {BaftChart, FormField, Select, type BaftChartPoint, type BaftChartType} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/chart.css';

const categories = ['Farvardin', 'Ordibehesht', 'Khordad', 'Tir', 'Mordad', 'Shahrivar'];
const series = [
  {label: 'Placed', values: [24, 32, 28, 41, 36, 48]},
  {label: 'Shipped', values: [18, 23, 25, 31, 29, 42]},
];

export function ChartDemo() {
  const [type, setType] = useState<BaftChartType>('column');
  const [showTooltip, setShowTooltip] = useState(true);
  const [interactive, setInteractive] = useState(true);
  const [animated, setAnimated] = useState(true);
  const [lastPoint, setLastPoint] = useState<BaftChartPoint>();
  const radial = type === 'pie' || type === 'donut';
  return <div className="ref-docs-chart-example" lang="en" dir="ltr" data-example="chart">
    <FormField label="Chart type">
      {({id}) => <Select id={id} value={type} onChange={event => { setType(event.target.value as BaftChartType); setLastPoint(undefined); }}>
        <option value="column">Column</option>
        <option value="bar">Horizontal bar</option>
        <option value="line">Line</option>
        <option value="area">Area</option>
        <option value="pie">Pie</option>
        <option value="donut">Donut</option>
      </Select>}
    </FormField>
    <fieldset className="ref-docs-chart-controls">
      <legend>Chart behavior</legend>
      <label><input type="checkbox" checked={showTooltip} onChange={event => setShowTooltip(event.target.checked)} /> Show tooltips</label>
      <label><input type="checkbox" checked={interactive} onChange={event => { setInteractive(event.target.checked); setLastPoint(undefined); }} /> Allow point selection</label>
      <label><input type="checkbox" checked={animated} onChange={event => setAnimated(event.target.checked)} /> Animate chart</label>
    </fieldset>
    <BaftChart label={radial ? 'Share of orders placed by month' : 'Orders in the first half of the Persian year'}
      locale="en-US" description="Sample data · Order count" categories={categories} series={series} type={type}
      showTooltip={showTooltip} interactive={interactive} animated={animated} onPointClick={setLastPoint} />
    <p className="ref-docs-chart-status" role="status">
      {lastPoint ? <>Last point activated: <bdi>{lastPoint.category} · {lastPoint.series}: {lastPoint.formattedValue}</bdi></>
        : interactive ? 'To select a point, tap or click it, or press Tab to focus it and then press Enter.' : 'Point selection is off.'}
    </p>
  </div>;
}
`,ut=`import {Component, computed, signal} from '@angular/core';
import {BaftChartComponent, UiSelectDirective, type BaftChartPoint, type BaftChartType} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/chart.css globally.
@Component({
  selector: 'app-docs-chart-demo',
  standalone: true,
  imports: [BaftChartComponent, UiSelectDirective],
  template: \`
    <div lang="en" dir="ltr" data-example="chart">
      <label>
        Chart type
        <select app-select [value]="type()" (change)="setType($event)">
          <option value="column">Column</option>
          <option value="bar">Horizontal bar</option>
          <option value="line">Line</option>
          <option value="area">Area</option>
          <option value="pie">Pie</option>
          <option value="donut">Donut</option>
        </select>
      </label>
      <fieldset>
        <legend>Chart behavior</legend>
        <label><input #tooltip type="checkbox" [checked]="showTooltip()" (change)="showTooltip.set(tooltip.checked)" /> Show tooltips</label>
        <label><input #points type="checkbox" [checked]="interactive()" (change)="interactive.set(points.checked); lastPoint.set(undefined)" /> Allow point selection</label>
        <label><input #motion type="checkbox" [checked]="animated()" (change)="animated.set(motion.checked)" /> Animate chart</label>
      </fieldset>
      <baft-chart [label]="label()" locale="en-US" description="Sample data · Order count"
        [categories]="categories" [series]="series" [type]="type()" [showTooltip]="showTooltip()"
        [interactive]="interactive()" [animated]="animated()" (pointClick)="lastPoint.set($event)" />
      <p role="status">
        @if (lastPoint(); as point) {
          Last point activated: <bdi>{{point.category}} · {{point.series}}: {{point.formattedValue}}</bdi>
        } @else if (interactive()) {
          To select a point, tap or click it, or press Tab to focus it and then press Enter.
        } @else { Point selection is off. }
      </p>
    </div>
  \`,
})
export class ChartDemoComponent {
  readonly categories = ['Farvardin', 'Ordibehesht', 'Khordad', 'Tir', 'Mordad', 'Shahrivar'];
  readonly series = [
    {label: 'Placed', values: [24, 32, 28, 41, 36, 48]},
    {label: 'Shipped', values: [18, 23, 25, 31, 29, 42]},
  ];
  readonly type = signal<BaftChartType>('column');
  readonly showTooltip = signal(true);
  readonly interactive = signal(true);
  readonly animated = signal(true);
  readonly lastPoint = signal<BaftChartPoint | undefined>(undefined);
  readonly label = computed(() => ['pie', 'donut'].includes(this.type()) ? 'Share of orders placed by month' : 'Orders in the first half of the Persian year');

  setType(event: Event) {
    this.lastPoint.set(undefined);
    this.type.set((event.target as HTMLSelectElement).value as BaftChartType);
  }
}
`,ht=new Intl.NumberFormat("fa-IR");function gt(){const[t,a]=i.useState(0);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"widget-shell",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:e.jsx(A,{title:"گزارش آماده‌سازی مرسوله‌ها برای تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران",subtitle:"در این گزارش آزمایشی، بسته‌های آمادهٔ تحویل و بسته‌های منتظر بازبینی جداگانه نشان داده می‌شوند تا تیم ارسال پیش از رسیدن پیک بداند کدام مرسوله‌ها هنوز به پیگیری نیاز دارند.",actions:e.jsx(f,{variant:"secondary",size:"lg",style:{justifySelf:"start"},onClick:()=>a(r=>r+1),children:"بازخوانی گزارش نمونه"}),footer:e.jsxs("p",{className:"bf-support",role:"status",children:["تعداد بازخوانی‌های محلی: ",ht.format(t)]}),children:e.jsx("p",{style:{margin:0},children:"۳ بسته آمادهٔ تحویل‌اند و ۲ بسته هنوز به بازبینی برچسب مقصد نیاز دارند."})})})}const ft=`import {useState} from 'react';\r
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
`,vt=`import {Component, computed, signal} from '@angular/core';\r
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
`,yt=new Intl.NumberFormat("en-US");function bt(){const[t,a]=i.useState(0);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"widget-shell",style:{minInlineSize:0,overflowWrap:"anywhere",lineHeight:1.65},children:e.jsx(A,{title:"Afternoon pickup readiness at the central Tehran warehouse",subtitle:"This sample report shows which parcels are ready and which still need checking before the courier arrives.",actions:e.jsx(f,{variant:"secondary",size:"lg",style:{justifySelf:"start"},onClick:()=>a(r=>r+1),children:"Refresh sample report"}),footer:e.jsxs("p",{className:"bf-support",role:"status",children:["Local refreshes: ",yt.format(t)]}),children:e.jsx("p",{style:{margin:0},children:"3 parcels are ready for pickup and 2 still need their destination labels checked."})})})}const xt=`import {useState} from 'react';
import {Button, WidgetShell} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

const number = new Intl.NumberFormat('en-US');

export function WidgetShellDemo() {
  const [reads, setReads] = useState(0);

  return (
    <div lang="en" dir="ltr" data-example="widget-shell" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>
      <WidgetShell
        title="Afternoon pickup readiness at the central Tehran warehouse"
        subtitle="This sample report shows which parcels are ready and which still need checking before the courier arrives."
        actions={
          <Button variant="secondary" size="lg" style={{justifySelf: 'start'}} onClick={() => setReads(count => count + 1)}>
            Refresh sample report
          </Button>
        }
        footer={<p className="bf-support" role="status">Local refreshes: {number.format(reads)}</p>}
      >
        <p style={{margin: 0}}>3 parcels are ready for pickup and 2 still need their destination labels checked.</p>
      </WidgetShell>
    </div>
  );
}
`,Ct=`import {Component, computed, signal} from '@angular/core';
import {UiButtonComponent, UiWidgetShellComponent} from '../../angular';

const number = new Intl.NumberFormat('en-US');

// Load styles/tokens.css globally in the host application.
@Component({
  selector: 'app-docs-widget-shell-demo',
  standalone: true,
  imports: [UiButtonComponent, UiWidgetShellComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="widget-shell" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <app-widget-shell
        title="Afternoon pickup readiness at the central Tehran warehouse"
        subtitle="This sample report shows which parcels are ready and which still need checking before the courier arrives."
      >
        <button widget-actions app-button variant="secondary" size="lg" (click)="readReport()">Refresh sample report</button>
        <p style="margin: 0">3 parcels are ready for pickup and 2 still need their destination labels checked.</p>
        <p widget-footer role="status" style="margin: 0; color: var(--ui-text-muted); font-size: 0.875rem">
          Local refreshes: {{ readCount() }}
        </p>
      </app-widget-shell>
    </div>
  \`,
})
export class WidgetShellDemo {
  private readonly reads = signal(0);
  readonly readCount = computed(() => number.format(this.reads()));

  readReport() {
    this.reads.update(count => count + 1);
  }
}
`,kt=[{id:"courier-note",label:"هماهنگی با نگهبانی و راهنمای ورود پیک به محل تحویل سفارش",content:"اگر پیک از ورودی اصلی می‌رسد، نگهبانی او را به درِ بارگیری در ضلع شرقی ساختمان راهنمایی می‌کند. گیرنده خواسته است پیک پیش از ورود تماس بگیرد تا برای تحویل گرفتن بسته‌ها به بارانداز بیاید."},{id:"receipt-note",label:"ثبت رسید پس از تحویل",content:"پس از تحویل بسته‌ها، نام تحویل‌گیرنده و ساعت تحویل را روی رسید بنویسید. یک نسخه از رسید نزد گیرنده می‌ماند."}],wt=["courier-note"];function St(){return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"accordion",children:[e.jsxs("p",{style:{marginBlock:"0 var(--ui-space-3)"},children:["نوبت تحویل سفارش ",e.jsx("bdi",{dir:"ltr",children:"ORD-1042"}),": ۴ آذر، ساعت ۱۴ تا ۱۶"]}),e.jsx(D,{label:"یادداشت‌های تحویل سفارش",items:kt,defaultOpenIds:wt})]})}const Bt=`import {BaftAccordion, type BaftAccordionItem} from '../../react';\r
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
`,jt=`import {Component} from '@angular/core';\r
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
`,Tt=[{id:"courier-note",label:"Courier access and security instructions",content:"If the courier arrives at the main entrance, security can direct them to the loading door on the east side. Call ahead so the recipient can meet the courier at the loading dock."},{id:"receipt-note",label:"Recording the delivery receipt",content:"After handing over the parcels, record the recipient’s name and the delivery time on the receipt. Leave a copy with the recipient."}],At=["courier-note"];function Dt(){return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"accordion",children:[e.jsxs("p",{style:{marginBlock:"0 var(--ui-space-3)"},children:["Delivery window for order ",e.jsx("bdi",{dir:"ltr",children:"ORD-1042"}),": Nov 25, 2–4 p.m."]}),e.jsx(D,{label:"Order delivery notes",items:Tt,defaultOpenIds:At})]})}const Rt=`import {BaftAccordion, type BaftAccordionItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/accordion.css';

const items: readonly BaftAccordionItem[] = [
  {
    id: 'courier-note',
    label: 'Courier access and security instructions',
    content: 'If the courier arrives at the main entrance, security can direct them to the loading door on the east side. Call ahead so the recipient can meet the courier at the loading dock.',
  },
  {
    id: 'receipt-note',
    label: 'Recording the delivery receipt',
    content: 'After handing over the parcels, record the recipient’s name and the delivery time on the receipt. Leave a copy with the recipient.',
  },
];
const defaultOpenIds = ['courier-note'];

export function AccordionDemo() {
  return (
    <div lang="en" dir="ltr" data-example="accordion">
      <p style={{marginBlock: '0 var(--ui-space-3)'}}>
        Delivery window for order <bdi dir="ltr">ORD-1042</bdi>: Nov 25, 2–4 p.m.
      </p>
      <BaftAccordion label="Order delivery notes" items={items} defaultOpenIds={defaultOpenIds} />
    </div>
  );
}
`,It=`import {Component} from '@angular/core';
import {BaftAccordionComponent, type BaftAccordionItem} from '../../angular';

// Load styles/tokens.css and styles/accordion.css globally in the host application.
@Component({
  selector: 'app-docs-accordion-demo',
  standalone: true,
  imports: [BaftAccordionComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="accordion">
      <p style="margin-block: 0 var(--ui-space-3)">
        Delivery window for order <bdi dir="ltr">ORD-1042</bdi>: Nov 25, 2–4 p.m.
      </p>
      <baft-accordion label="Order delivery notes" [items]="items" [defaultOpenIds]="defaultOpenIds" />
    </div>
  \`,
})
export class AccordionDemo {
  readonly items: readonly BaftAccordionItem[] = [
    {
      id: 'courier-note',
      label: 'Courier access and security instructions',
      content: 'If the courier arrives at the main entrance, security can direct them to the loading door on the east side. Call ahead so the recipient can meet the courier at the loading dock.',
    },
    {
      id: 'receipt-note',
      label: 'Recording the delivery receipt',
      content: 'After handing over the parcels, record the recipient’s name and the delivery time on the receipt. Leave a copy with the recipient.',
    },
  ];
  readonly defaultOpenIds = ['courier-note'];
}
`,zt=[{label:"شمارهٔ سفارش",value:"ORD-1042"},{label:"گیرنده",value:"تدارکات شرکت آبان"},{label:"نشانی تحویل",value:"تهران، خیابان بهشتی، بعد از تقاطع سهروردی، ورودی بارگیری ساختمان مرکزی شرکت آبان، طبقهٔ همکف، میز پذیرش واحد تدارکات"},{label:"شمارهٔ رسید تحویل",value:null}];function Nt(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"record-details",children:e.jsx(R,{label:"جزئیات سفارش ۱۰۴۲",fields:zt,missingValue:"هنوز ثبت نشده"})})}const Ft=`import {BaftRecordDetails, type BaftRecordField} from '../../react';\r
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
`,Et=`import {Component} from '@angular/core';\r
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
`,Lt=[{label:"Order number",value:"ORD-1042"},{label:"Recipient",value:"Aban Company Procurement"},{label:"Delivery address",value:"Beheshti Street, past the Sohrevardi intersection, Tehran. Use the Aban headquarters loading entrance and check in at the ground-floor procurement desk."},{label:"Delivery receipt number",value:null}];function Ot(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"record-details",children:e.jsx(R,{label:"Order 1042 details",fields:Lt,missingValue:"Not yet recorded"})})}const Pt=`import {BaftRecordDetails, type BaftRecordField} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/record-views.css';\r
\r
const fields: readonly BaftRecordField[] = [\r
  {label: 'Order number', value: 'ORD-1042'},\r
  {label: 'Recipient', value: 'Aban Company Procurement'},\r
  {\r
    label: 'Delivery address',\r
    value: 'Beheshti Street, past the Sohrevardi intersection, Tehran. Use the Aban headquarters loading entrance and check in at the ground-floor procurement desk.',\r
  },\r
  {label: 'Delivery receipt number', value: null},\r
];\r
\r
export function RecordDetailsDemo() {\r
  return (\r
    <div lang="en" dir="ltr" data-example="record-details">\r
      <BaftRecordDetails label="Order 1042 details" fields={fields} missingValue="Not yet recorded" />\r
    </div>\r
  );\r
}\r
`,Ut=`import {Component} from '@angular/core';\r
import {BaftRecordDetailsComponent, type BaftRecordField} from '../../angular';\r
\r
// Load styles/tokens.css and styles/record-views.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-record-details-demo',\r
  standalone: true,\r
  imports: [BaftRecordDetailsComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="record-details">\r
      <baft-record-details label="Order 1042 details" [fields]="fields" missingValue="Not yet recorded" />\r
    </div>\r
  \`,\r
})\r
export class RecordDetailsDemo {\r
  readonly fields: readonly BaftRecordField[] = [\r
    {label: 'Order number', value: 'ORD-1042'},\r
    {label: 'Recipient', value: 'Aban Company Procurement'},\r
    {\r
      label: 'Delivery address',\r
      value: 'Beheshti Street, past the Sohrevardi intersection, Tehran. Use the Aban headquarters loading entrance and check in at the ground-floor procurement desk.',\r
    },\r
    {label: 'Delivery receipt number', value: null},\r
  ];\r
}\r
`,Mt=[{id:"registered",title:"ثبت سفارش در واحد تدارکات",dateTime:"2026-11-25T08:30:00+03:30",timeLabel:"۴ آذر ۱۴۰۵، ساعت ۸:۳۰",description:"سفارش سه بسته کاغذ برای شرکت آبان ثبت شد."},{id:"approved",title:"تأیید نهایی سفارش پس از تطبیق اقلام بسته‌بندی‌شده با فهرست انبار",dateTime:"2026-11-25T10:15:00+03:30",timeLabel:"۴ آذر ۱۴۰۵، ساعت ۱۰:۱۵",description:"مسئول انبار تعداد بسته‌ها را با برگهٔ سفارش تطبیق داد و نشانی ورودی بارگیری و نام تحویل‌گیرنده را روی برگهٔ همراه بسته‌ها نوشت."},{id:"dispatched",title:"تحویل بسته‌ها به پیک",dateTime:"2026-11-25T13:45:00+03:30",timeLabel:"۴ آذر ۱۴۰۵، ساعت ۱۳:۴۵",description:"پیک بسته‌ها را از انبار تحویل گرفت. نوبت تحویل به گیرنده ساعت ۱۴ تا ۱۶ است."}];function $t(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"timeline",children:e.jsx(I,{label:"رویدادهای سفارش ۱۰۴۲",events:Mt})})}const Ht=`import {BaftTimeline, type BaftTimelineEvent} from '../../react';\r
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
`,Wt=`import {Component} from '@angular/core';\r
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
`,Kt=[{id:"registered",title:"Order logged by Procurement",dateTime:"2026-11-25T08:30:00+03:30",timeLabel:"Nov 25, 2026, 8:30 a.m.",description:"Procurement logged an order for three packages of paper for Aban Company."},{id:"approved",title:"Order approved after checking the packed items against the warehouse list",dateTime:"2026-11-25T10:15:00+03:30",timeLabel:"Nov 25, 2026, 10:15 a.m.",description:"Warehouse staff checked the parcel count against the order and noted the loading entrance address and recipient’s name on the packing slip."},{id:"dispatched",title:"Parcels handed to the courier",dateTime:"2026-11-25T13:45:00+03:30",timeLabel:"Nov 25, 2026, 1:45 p.m.",description:"The courier collected the parcels from the warehouse. Delivery is scheduled for 2–4 p.m."}];function Vt(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"timeline",children:e.jsx(I,{label:"Order 1042 events",events:Kt})})}const Zt=`import {BaftTimeline, type BaftTimelineEvent} from '../../react';
import '../../styles/tokens.css';
import '../../styles/record-views.css';

const events: readonly BaftTimelineEvent[] = [
  {
    id: 'registered',
    title: 'Order logged by Procurement',
    dateTime: '2026-11-25T08:30:00+03:30',
    timeLabel: 'Nov 25, 2026, 8:30 a.m.',
    description: 'Procurement logged an order for three packages of paper for Aban Company.',
  },
  {
    id: 'approved',
    title: 'Order approved after checking the packed items against the warehouse list',
    dateTime: '2026-11-25T10:15:00+03:30',
    timeLabel: 'Nov 25, 2026, 10:15 a.m.',
    description: 'Warehouse staff checked the parcel count against the order and noted the loading entrance address and recipient’s name on the packing slip.',
  },
  {
    id: 'dispatched',
    title: 'Parcels handed to the courier',
    dateTime: '2026-11-25T13:45:00+03:30',
    timeLabel: 'Nov 25, 2026, 1:45 p.m.',
    description: 'The courier collected the parcels from the warehouse. Delivery is scheduled for 2–4 p.m.',
  },
];

export function TimelineDemo() {
  return (
    <div lang="en" dir="ltr" data-example="timeline">
      <BaftTimeline label="Order 1042 events" events={events} />
    </div>
  );
}
`,qt=`import {Component} from '@angular/core';
import {BaftTimelineComponent, type BaftTimelineEvent} from '../../angular';

// Load styles/tokens.css and styles/record-views.css globally in the host application.
@Component({
  selector: 'app-docs-timeline-demo',
  standalone: true,
  imports: [BaftTimelineComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="timeline">
      <baft-timeline label="Order 1042 events" [events]="events" />
    </div>
  \`,
})
export class TimelineDemo {
  readonly events: readonly BaftTimelineEvent[] = [
    {
      id: 'registered',
      title: 'Order logged by Procurement',
      dateTime: '2026-11-25T08:30:00+03:30',
      timeLabel: 'Nov 25, 2026, 8:30 a.m.',
      description: 'Procurement logged an order for three packages of paper for Aban Company.',
    },
    {
      id: 'approved',
      title: 'Order approved after checking the packed items against the warehouse list',
      dateTime: '2026-11-25T10:15:00+03:30',
      timeLabel: 'Nov 25, 2026, 10:15 a.m.',
      description: 'Warehouse staff checked the parcel count against the order and noted the loading entrance address and recipient’s name on the packing slip.',
    },
    {
      id: 'dispatched',
      title: 'Parcels handed to the courier',
      dateTime: '2026-11-25T13:45:00+03:30',
      timeLabel: 'Nov 25, 2026, 1:45 p.m.',
      description: 'The courier collected the parcels from the warehouse. Delivery is scheduled for 2–4 p.m.',
    },
  ];
}
`;function n(t,a,r){return{preview:e.jsx("div",{className:"ref-docs-display-example",children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}}const Gt={"key-hint":{usage:"ترکیب کلیدهای یک فرمان را کنار نام همان فرمان نشان دهید. راهنمای کلید فقط برای نمایش است؛ تعریف میان‌بر و اجرای فرمان بر عهدهٔ برنامه است.",example:{...n(O,P,U),english:n($,H,W)},api:[{name:"label / keys",values:"string / readonly string[]",description:"نام فرمان و کلیدهای آن را به ترتیب بدهید. ترتیب کلیدها در متن راست‌به‌چپ هم از چپ به راست باقی می‌ماند."}],accessibility:e.jsx(e.Fragment,{children:"نام فرمان را با متن مشخص کنید و کلیدها را با نام آشنا بنویسید. راهنما دکمه نیست و به ترتیب فوکوس یا رفتار صفحه‌کلید چیزی اضافه نمی‌کند."})},"capacity-meter":{usage:"از نشانگر ظرفیت برای نمایش مقدار استفاده‌شده در یک بازهٔ معلوم استفاده کنید، نه برای پیشرفت یک عملیات در حال اجرا.",example:{...n(K,V,Z),english:n(q,G,J)},api:[{name:"label / value / max",values:"string / number / number",description:"نام و واحد اندازه‌گیری را در برچسب بیاورید. مقدار نمایشی بین صفر و سقف محدود می‌شود؛ سقف پیش‌فرض ۱۰۰ است."}],accessibility:e.jsxs(e.Fragment,{children:["برچسب به نشانگر بومی ",e.jsx("code",{dir:"ltr",lang:"en",children:"meter"})," متصل است. مقدار و سقف به‌صورت متن هم دیده می‌شوند تا طول یا رنگ نوار تنها راه فهم ظرفیت نباشد."]})},avatar:{usage:"آواتار برای شناسایی یک نفر است. اگر عکس در دسترس نباشد، از حروف آغازین نام استفاده می‌شود. آواتار را فقط زمانی تعاملی کنید که عمل مشخصی دارد.",example:{...n(Y,_,ee),english:n(re,ne,ie)},api:[{name:"name / imageUrl",values:"string / string",description:"نام کامل را حتی وقتی عکس دارید بدهید؛ اگر بارگیری عکس شکست بخورد، جایگزین متنی نشان داده می‌شود."},{name:"onAvatarClick",values:"() => void",description:"با این تابع، آواتار React به دکمه تبدیل می‌شود. بدون تابع، فقط هویت شخص را نشان می‌دهد."}],accessibility:e.jsxs(e.Fragment,{children:["نام کامل در هر دو حالت اعلام می‌شود؛ عکس و حروف تکراری جداگانه اعلام نمی‌شوند. نسخهٔ دکمه را می‌توان با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Enter"})," یا ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Space"})," فعال کرد."]})},"count-badge":{usage:"شمارنده را کنار نام چیزی قرار دهید که شمرده می‌شود. وقتی شمار از سقف نمایشی می‌گذرد، نشان کوتاه می‌ماند، اما مقدار دقیق از دست نمی‌رود.",example:{...n(se,ce,de),english:n(ue,he,ge)},api:[{name:"count / max / showZero",values:"number / number / boolean",description:"شمار باید عدد صحیح نامنفی باشد. مقدار بالاتر از سقف به‌صورت «سقف+» نمایش داده می‌شود. برای نمایش صفر، showZero را فعال کنید."}],accessibility:e.jsx(e.Fragment,{children:"شمار دقیق برای فناوری کمکی قابل خواندن است و مقدار کوتاه‌شده جداگانه اعلام نمی‌شود. نام قلم یا دسته را کنار شمارنده نگه دارید تا عدد بدون زمینه نباشد."})},chip:{usage:"برای نشان‌دادن یک برچسب یا فیلتر فعال از چیپ استفاده کنید. حذف برچسب را در دادهٔ برنامه اعمال کنید؛ خود چیپ فقط درخواست حذف می‌دهد.",example:{...n(ye,be,xe),english:n(we,Se,Be)},api:[{name:"text / tone / appearance",values:"string / BaftChipTone / BaftChipAppearance",description:"متنی بدهید که برچسب را مشخص کند. رنگ و حالت پر یا دورخط‌دار به تشخیص بصری کمک می‌کنند."},{name:"onRemove / disabled",values:"() => void / boolean",description:"با تابع حذف، دکمه اضافه می‌شود. در حالت غیرفعال دکمه دیده می‌شود، اما قابل فعال‌سازی نیست."}],accessibility:e.jsx(e.Fragment,{children:"نام دکمهٔ حذف شامل متن همان برچسب است. اگر حذف، دکمهٔ دارای فوکوس را از صفحه برمی‌دارد، فوکوس را به کنترل مرتبط بعدی یا راه بازگردانی برچسب منتقل کنید."})},"status-badge":{usage:"وضعیت یک سفارش، رکورد یا کار را در چند واژه مشخص کنید. نشان وضعیت کنترل تعاملی نیست.",example:{...n(Ae,De,Re),english:n(Ne,Fe,Ee)},api:[{name:"label / tone",values:"string / neutral | success | warning | danger | info",description:"نام وضعیت را در برچسب بنویسید و رنگِ هم‌معنا با آن را انتخاب کنید."},{name:"icon",values:"ReactNode",description:"در صورت نیاز نماد تزئینی بدهید. نام وضعیت همچنان از متن خوانده می‌شود."}],accessibility:e.jsx(e.Fragment,{children:"معنی وضعیت را به رنگ یا نماد محدود نکنید. نشان به‌خودی‌خود ناحیهٔ زنده نیست؛ اگر تغییر باید بی‌درنگ اعلام شود، از پیام زندهٔ مناسب در برنامه استفاده کنید."})},card:{usage:"برای گروه‌بندی اطلاعات یک موضوع، کارت ساده بگذارید. محتوای داخل کارت را برنامه تعیین می‌کند؛ برای عملی که تمام سطح کارت آن را اجرا می‌کند، کارت اقدام مناسب‌تر است.",example:{...n(Le,Oe,Pe),english:n(Ue,Me,$e)},api:[{name:"cardTitle / children",values:"string / ReactNode",description:"عنوان و محتوای کارت را جداگانه بدهید. کارت ساده وضعیت بارگیری یا رفتار کلیک ندارد."}],accessibility:e.jsx(e.Fragment,{children:"عنوان کارت در سطح دوم رندر می‌شود. جای کارت را با سلسله‌مراتب عنوان‌های صفحه هماهنگ کنید. کارت به‌تنهایی در ترتیب فوکوس نیست؛ پیوند و دکمهٔ داخل آن رفتار عادی خود را دارند."})},"action-card":{usage:"وقتی کل کارت یک کار انجام می‌دهد یا یک مقصد را باز می‌کند، از کارت اقدام استفاده کنید. در نمونه، فعال‌کردن کارت فقط نتیجه‌ای محلی نشان می‌دهد.",example:{...n(We,Ke,Ve),english:n(qe,Ge,Je)},api:[{name:"title / description",values:"string / string",description:"نام عمل را در عنوان و نتیجه یا شرایط انجام آن را در توضیح بنویسید."},{name:"href / onActivate / disabled",values:"string / callback / boolean",description:"برای رفتن به مقصد، نشانی و برای عمل در همان صفحه، تابع بدهید. در حالت غیرفعال، کارت یک دکمهٔ غیرفعال است."}],accessibility:e.jsxs(e.Fragment,{children:["پیوند با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Enter"})," و دکمه با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Enter"})," یا ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Space"})," فعال می‌شود. کنترل دیگری را داخل کارت اقدام قرار ندهید."]})},"stat-card":{usage:"یک شاخص مشخص را با نام، مقدار، واحد و زمینهٔ آن نشان دهید تا کاربر بتواند عدد را درست تفسیر کند.",example:{...n(Xe,Ye,_e),english:n(tt,at,rt)},api:[{name:"title / value / unit",values:"string / string | number | null / string",description:"شاخص و واحد خوانا بدهید. قالب‌بندی مقدار در برنامه انجام می‌شود؛ مقدار null با خط تیره نمایش داده می‌شود، اما صفر دادهٔ معتبر است."},{name:"state / children",values:"ready | loading | empty | error / ReactNode",description:"وضعیت دریافت شاخص و متن تکمیلی را جدا از مقدار اصلی بدهید."}],accessibility:e.jsx(e.Fragment,{children:"به رنگ تکیه نکنید؛ نام شاخص و واحد را کنار عدد بگذارید. اگر عدد در دسترس نیست، دلیل آن را با متن وضعیت توضیح دهید."})},chart:{usage:"نوع نمودار را با سؤال گزارش هماهنگ کنید: ستونی یا میله‌ای برای مقایسه، خطی یا مساحتی برای روند، و دایره‌ای یا دونات برای سهم از کل. همهٔ حالت‌ها با SVG خود بافت رندر می‌شوند.",example:{preview:e.jsx("div",{className:"ref-docs-display-example",lang:"fa",children:e.jsx(ot,{})}),snippets:[{framework:"React",code:lt},{framework:"Angular",code:st}],english:n(pt,mt,ut)},api:[{name:"label / description",values:"string / string",description:"عنوان و زمینهٔ گزارش؛ واحد اندازه‌گیری را در توضیح یا عنوان سری بیاورید."},{name:"type",values:"column | bar | line | area | pie | donut",description:"پیش‌فرض ستونی است. دایره‌ای و دونات فقط سری اول را در نظر می‌گیرند و سهم‌ها را از مقادیر مثبت محاسبه می‌کنند."},{name:"categories / series",values:"readonly string[] / readonly BaftChartSeries[]",description:"مقادیر هر سری به‌ترتیب با دسته‌ها تطبیق دارند. صفر و مقدار منفی در نمودار محوری معتبرند. مقدار ناموجود یا نامتناهی، شکاف است."},{name:"showTooltip",values:"boolean · false",description:"نمایش نام دسته، سری و مقدار روی نقطه؛ برای نمودارهای سهمی، درصد نیز نمایش داده می‌شود."},{name:"interactive",values:"boolean · false",description:"انتخاب با کلیک، لمس، Enter یا Space. فعال‌سازی دوبارهٔ همان نقطه یا Escape انتخاب را پاک می‌کند."},{name:"animated",values:"boolean · false",description:"ظاهرشدن نرم نمودار در شروع و هنگام تغییر نوع. مدت پیش‌فرض ۳۶۰ میلی‌ثانیه است و با --ui-motion-duration-chart-reveal در همان بخش تنظیم می‌شود. در حالت کاهش حرکت اجرا نمی‌شود."},{name:"onPointClick / pointClick / point-click",values:"BaftChartPoint",description:"رویداد React، Angular و Vue برای فعال‌سازی نقطه؛ شامل مقدار خام و قالب‌بندی‌شده، نام و اندیس دسته و سری."},{name:"locale / dir / emptyMessage",values:"string / rtl | ltr / string",description:"قالب عدد با locale (پیش‌فرض fa)، جهت با dir یا چیدمان میزبان، و متن جایگزین با emptyMessage کنترل می‌شود."}],accessibility:e.jsx(e.Fragment,{children:"توضیح نمودار را با واحد و زمینه کامل کنید. «مشاهدهٔ داده‌ها» جدول مقادیر را با صفحه‌کلید باز می‌کند؛ لازم نیست برای خواندن عدد، رنگ‌ها را تشخیص دهید یا نشانگر را روی نمودار ببرید."})},"widget-shell":{usage:"بدنهٔ یک ابزارک داشبورد را همراه عنوان، عملیات و وضعیت دریافت داده در قاب قرار دهید. قاب برای وضعیت‌های بارگیری، بدون داده و خطا نمای جداگانه دارد.",example:{...n(gt,ft,vt),english:n(bt,xt,Ct)},api:[{name:"title / subtitle / actions / footer",values:"string / string / ReactNode / ReactNode",description:"نام ابزارک، زمینهٔ گزارش، کنترل‌های مرتبط و محتوای پایین قاب را وارد کنید."},{name:"state / description / onRetry",values:"ready | loading | empty | error / string / callback",description:"وضعیت بدنه را تعیین کنید. در حالت خطا، با دادن تابع، امکان تلاش مجدد فراهم می‌شود."}],accessibility:e.jsx(e.Fragment,{children:"عنوان، نام ناحیهٔ ابزارک است. وضعیت‌های بدنه برچسب متنی دارند و دکمهٔ تلاش مجدد فقط در صورت وجود عمل بازیابی نشان داده می‌شود."})},accordion:{usage:"برای نمایش توضیح تکمیلی به درخواست کاربر، محتوای مرتبط را در بخش‌های بازشونده بگذارید. در حالت تک‌پنلی، باز کردن بخش دوم، بخش قبلی را می‌بندد.",example:{...n(St,Bt,jt),english:n(Dt,Rt,It)},api:[{name:"items / label",values:"readonly BaftAccordionItem[] / string",description:"برای هر بخش شناسهٔ پایدار، عنوانی روشن و محتوا بدهید. label در صورت نیاز نام گروه را مشخص می‌کند."},{name:"multiple / defaultOpenIds / onOpenChange",values:"boolean / readonly string[] / callback",description:"تعداد بخش‌های هم‌زمان و شناسه‌های باز در شروع را مشخص کنید. رویداد تغییر، شناسه‌های باز کنونی را به ترتیب نمایش می‌دهد."}],accessibility:e.jsxs(e.Fragment,{children:["با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Tab"})," به عنوان بروید و با ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Enter"})," یا ",e.jsx("kbd",{dir:"ltr",lang:"en",children:"Space"})," بخش را باز یا بسته کنید. بازبودن پنل به‌صورت بومی اعلام می‌شود و آیکون پیکان تزئینی است. در حالت کنتراست بالای سیستم، عنوان بخش باز علاوه بر چرخش پیکان، نشانه‌ای مستقل از رنگ پس‌زمینه دارد."]})},"record-details":{usage:"وقتی جزئیات یک رکورد خواندنی است و نیاز به ویرایش ندارد، آن را به شکل جفتِ برچسب و مقدار نشان دهید، نه به شکل فرم غیرفعال.",example:{...n(Nt,Ft,Et),english:n(Ot,Pt,Ut)},api:[{name:"fields / label",values:"readonly BaftRecordField[] / string",description:"فیلدها را به ترتیب خواندن بدهید. با label ناحیهٔ جزئیات را نام‌گذاری کنید."},{name:"missingValue / emptyMessage",values:"string / string",description:"جایگزین یک مقدار ناموجود را جدا از پیام نبودن همهٔ فیلدها تنظیم کنید."}],accessibility:e.jsx(e.Fragment,{children:"برچسب و مقدار با فهرست توصیفی به هم مربوط‌اند. جهت مقدارها از متن پیرامون جداست تا شناسه‌های لاتین کنار متن فارسی به‌هم نریزند."})},timeline:{usage:"تاریخچهٔ یک فرایند را به شکل خط زمانی بخوانید. رویدادها با همان ترتیبی نمایش داده می‌شوند که برنامه فرستاده است؛ مرتب‌سازی زمانی خودکار نیست.",example:{...n($t,Ht,Wt),english:n(Vt,Zt,qt)},api:[{name:"events / label / emptyMessage",values:"readonly BaftTimelineEvent[] / string / string",description:"رویدادها، نام ناحیه و پیام فهرست خالی را بدهید. برای رویدادها عنوان و مقدار زمانی معتبر و در صورت نیاز متن نمایشی تاریخ و توضیح بگذارید."}],accessibility:e.jsxs(e.Fragment,{children:["ترتیب از ساختار فهرست و تاریخ هر رویداد هم مشخص است، نه فقط از اتصال نقاط. تاریخ نمایشی خوانا را همراه زمان ماشین‌خوان در ",e.jsx("code",{dir:"ltr",lang:"en",children:"dateTime"})," بدهید."]})}};function ta({id:t}){return e.jsx(E,{guide:Gt[t]})}export{ta as default};
