import{r as i,j as e,B as c,Y as m,z as g}from"./index-ByWtEOaI.js";import{D as z}from"./docs-component-guide-Hr9ZWOaw.js";import{c as y}from"./docs-workflow-api-DwRoVNFa.js";import"./report-locales-CEI7TTaw.js";import{A as v,P as b}from"./audit-log-table-C4gMuSXt.js";import"./toolbar-DfyMbQAm.js";import{a as x,G as w,C}from"./crud-4VLrwHpp.js";import{c as S}from"./table-model-C8CUYWXK.js";import"./tabs-DDgXVN3E.js";import"./numeric-format-CBE_Wl02.js";const A=[{id:3,actorDisplayName:"",action:"همگام‌سازی وضعیت ارسال",httpMethod:"POST",route:"/shipments/sync",occurredAt:"2025-04-09T07:25:00Z",level:"error",workspaceName:"عملیات ارسال",statusCode:503,durationMilliseconds:1240},{id:2,actorDisplayName:"نرگس احمدی",action:"درخواست لغو ارسال",httpMethod:"PATCH",route:"/shipments/1028",occurredAt:"2025-04-09T07:05:00Z",level:"warning",workshopName:"نخ و نقش",statusCode:409,durationMilliseconds:180},{id:1,actorDisplayName:"سامان کریمی",action:"ثبت سفارش",httpMethod:"POST",route:"/orders",occurredAt:"2025-04-09T06:40:00Z",level:"info",storeName:"خانهٔ بافت",statusCode:201,durationMilliseconds:240}],j=`
  .docs-audit-options { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-4); margin-block-end: var(--ui-space-3); }
  .docs-audit-options label { display: inline-flex; align-items: center; gap: var(--ui-space-2); min-block-size: var(--ui-control-touch); cursor: pointer; }
  .docs-audit-options input { margin: 0; accent-color: var(--ui-primary); }
  .docs-audit-options input:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
  .docs-audit-scroll { max-inline-size: 100%; max-block-size: min(32rem, 65vh); overflow: auto; }
  .docs-audit-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
  .docs-audit-scroll .baft-pattern-audit { overflow: visible; max-block-size: none; }
  .docs-audit-scroll table { min-inline-size: 23rem; }
  .docs-audit-scroll[data-management='true'] table { min-inline-size: 38rem; }
`;function E(){const[r,s]=i.useState(!1),[t,a]=i.useState(!1);return e.jsxs("div",{lang:"fa",dir:"rtl",style:{minInlineSize:0},children:[e.jsx("style",{children:j}),e.jsx("p",{children:"با گزینه‌های زیر، سطح رویداد یا فضای کاری، نتیجه و مدت اجرای هر درخواست را در جدول ببینید."}),e.jsxs("div",{className:"docs-audit-options",children:[e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:r,onChange:o=>s(o.currentTarget.checked)}),"نمایش سطح رویداد"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:t,onChange:o=>a(o.currentTarget.checked)}),"نمایش جزئیات مدیریتی"]})]}),e.jsx("div",{className:"docs-audit-scroll",role:"region","aria-label":"ناحیهٔ پیمایش سوابق تغییرات",tabIndex:0,"data-management":t,children:e.jsx(v,{entries:A,showLevel:r,managementMode:t})})]})}const M=`import {useState} from 'react';\r
import {AuditLogTable, type AuditLogEntry} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/pattern-audit.css';\r
\r
const entries: readonly AuditLogEntry[] = [\r
  {\r
    id: 3, actorDisplayName: '', action: 'همگام‌سازی وضعیت ارسال',\r
    httpMethod: 'POST', route: '/shipments/sync', occurredAt: '2025-04-09T07:25:00Z',\r
    level: 'error', workspaceName: 'عملیات ارسال', statusCode: 503, durationMilliseconds: 1240,\r
  },\r
  {\r
    id: 2, actorDisplayName: 'نرگس احمدی', action: 'درخواست لغو ارسال',\r
    httpMethod: 'PATCH', route: '/shipments/1028', occurredAt: '2025-04-09T07:05:00Z',\r
    level: 'warning', workshopName: 'نخ و نقش', statusCode: 409, durationMilliseconds: 180,\r
  },\r
  {\r
    id: 1, actorDisplayName: 'سامان کریمی', action: 'ثبت سفارش',\r
    httpMethod: 'POST', route: '/orders', occurredAt: '2025-04-09T06:40:00Z',\r
    level: 'info', storeName: 'خانهٔ بافت', statusCode: 201, durationMilliseconds: 240,\r
  },\r
];\r
\r
const exampleStyles = \`\r
  .docs-audit-options { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-4); margin-block-end: var(--ui-space-3); }\r
  .docs-audit-options label { display: inline-flex; align-items: center; gap: var(--ui-space-2); min-block-size: var(--ui-control-touch); cursor: pointer; }\r
  .docs-audit-options input { margin: 0; accent-color: var(--ui-primary); }\r
  .docs-audit-options input:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }\r
  .docs-audit-scroll { max-inline-size: 100%; max-block-size: min(32rem, 65vh); overflow: auto; }\r
  .docs-audit-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }\r
  .docs-audit-scroll .baft-pattern-audit { overflow: visible; max-block-size: none; }\r
  .docs-audit-scroll table { min-inline-size: 23rem; }\r
  .docs-audit-scroll[data-management='true'] table { min-inline-size: 38rem; }\r
\`;\r
\r
export default function AuditLogTableExample() {\r
  const [showLevel, setShowLevel] = useState(false);\r
  const [managementMode, setManagementMode] = useState(false);\r
\r
  return (\r
    <div lang="fa" dir="rtl" style={{minInlineSize: 0}}>\r
      <style>{exampleStyles}</style>\r
      <p>با گزینه‌های زیر، سطح رویداد یا فضای کاری، نتیجه و مدت اجرای هر درخواست را در جدول ببینید.</p>\r
      <div className="docs-audit-options">\r
        <label><input type="checkbox" checked={showLevel} onChange={event => setShowLevel(event.currentTarget.checked)} />نمایش سطح رویداد</label>\r
        <label><input type="checkbox" checked={managementMode} onChange={event => setManagementMode(event.currentTarget.checked)} />نمایش جزئیات مدیریتی</label>\r
      </div>\r
      <div className="docs-audit-scroll" role="region" aria-label="ناحیهٔ پیمایش سوابق تغییرات" tabIndex={0} data-management={managementMode}>\r
        <AuditLogTable entries={entries} showLevel={showLevel} managementMode={managementMode} />\r
      </div>\r
    </div>\r
  );\r
}\r
`,P=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
import {AuditLogTableComponent, type AuditLogEntry} from '../../angular';\r
\r
// Load styles/tokens.css and styles/pattern-audit.css globally in the host application.\r
@Component({\r
  selector: 'app-audit-log-table-example',\r
  standalone: true,\r
  imports: [AuditLogTableComponent],\r
  host: {style: 'display: block; min-inline-size: 0'},\r
  // The example-specific selectors also reach the audit table's own scroll wrapper.\r
  encapsulation: ViewEncapsulation.None,\r
  styles: [\`\r
    .docs-audit-options { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-4); margin-block-end: var(--ui-space-3); }\r
    .docs-audit-options label { display: inline-flex; align-items: center; gap: var(--ui-space-2); min-block-size: var(--ui-control-touch); cursor: pointer; }\r
    .docs-audit-options input { margin: 0; accent-color: var(--ui-primary); }\r
    .docs-audit-options input:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }\r
    .docs-audit-scroll { max-inline-size: 100%; max-block-size: min(32rem, 65vh); overflow: auto; }\r
    .docs-audit-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }\r
    .docs-audit-scroll .baft-pattern-audit { overflow: visible; max-block-size: none; }\r
    .docs-audit-scroll table { min-inline-size: 23rem; }\r
    .docs-audit-scroll[data-management='true'] table { min-inline-size: 38rem; }\r
  \`],\r
  template: \`\r
    <div lang="fa" dir="rtl" style="min-inline-size: 0">\r
      <p>با گزینه‌های زیر، سطح رویداد یا فضای کاری، نتیجه و مدت اجرای هر درخواست را در جدول ببینید.</p>\r
      <div class="docs-audit-options">\r
        <label><input type="checkbox" #level [checked]="showLevel()" (change)="showLevel.set(level.checked)" />نمایش سطح رویداد</label>\r
        <label><input type="checkbox" #management [checked]="managementMode()" (change)="managementMode.set(management.checked)" />نمایش جزئیات مدیریتی</label>\r
      </div>\r
      <div class="docs-audit-scroll" role="region" aria-label="ناحیهٔ پیمایش سوابق تغییرات" tabindex="0" [attr.data-management]="managementMode()">\r
        <app-audit-log-table [entries]="entries" [showLevel]="showLevel()" [managementMode]="managementMode()" />\r
      </div>\r
    </div>\r
  \`,\r
})\r
export class AuditLogTableExampleComponent {\r
  readonly showLevel = signal(false);\r
  readonly managementMode = signal(false);\r
  readonly entries: readonly AuditLogEntry[] = [\r
    {\r
      id: 3, actorDisplayName: '', action: 'همگام‌سازی وضعیت ارسال',\r
      httpMethod: 'POST', route: '/shipments/sync', occurredAt: '2025-04-09T07:25:00Z',\r
      level: 'error', workspaceName: 'عملیات ارسال', statusCode: 503, durationMilliseconds: 1240,\r
    },\r
    {\r
      id: 2, actorDisplayName: 'نرگس احمدی', action: 'درخواست لغو ارسال',\r
      httpMethod: 'PATCH', route: '/shipments/1028', occurredAt: '2025-04-09T07:05:00Z',\r
      level: 'warning', workshopName: 'نخ و نقش', statusCode: 409, durationMilliseconds: 180,\r
    },\r
    {\r
      id: 1, actorDisplayName: 'سامان کریمی', action: 'ثبت سفارش',\r
      httpMethod: 'POST', route: '/orders', occurredAt: '2025-04-09T06:40:00Z',\r
      level: 'info', storeName: 'خانهٔ بافت', statusCode: 201, durationMilliseconds: 240,\r
    },\r
  ];\r
}\r
`,N=[{id:3,actorDisplayName:"",action:"Sync shipment status",httpMethod:"POST",route:"/shipments/sync",occurredAt:"2025-04-09T07:25:00Z",level:"error",workspaceName:"Shipping operations",statusCode:503,durationMilliseconds:1240},{id:2,actorDisplayName:"Narges Ahmadi",action:"Request shipment cancellation",httpMethod:"PATCH",route:"/shipments/1028",occurredAt:"2025-04-09T07:05:00Z",level:"warning",workshopName:"Thread and Pattern",statusCode:409,durationMilliseconds:180},{id:1,actorDisplayName:"Saman Karimi",action:"Create order",httpMethod:"POST",route:"/orders",occurredAt:"2025-04-09T06:40:00Z",level:"info",storeName:"Baft House",statusCode:201,durationMilliseconds:240}],R=`
  .docs-audit-options { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-4); margin-block-end: var(--ui-space-3); }
  .docs-audit-options label { display: inline-flex; align-items: center; gap: var(--ui-space-2); min-block-size: var(--ui-control-touch); cursor: pointer; }
  .docs-audit-options input { margin: 0; accent-color: var(--ui-primary); }
  .docs-audit-options input:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
  .docs-audit-scroll { max-inline-size: 100%; max-block-size: min(32rem, 65vh); overflow: auto; }
  .docs-audit-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
  .docs-audit-scroll .baft-pattern-audit { overflow: visible; max-block-size: none; }
  .docs-audit-scroll table { min-inline-size: 23rem; }
  .docs-audit-scroll[data-management='true'] table { min-inline-size: 38rem; }
`;function q(){const[r,s]=i.useState(!1),[t,a]=i.useState(!1);return e.jsxs("div",{lang:"en",dir:"ltr",style:{minInlineSize:0},children:[e.jsx("style",{children:R}),e.jsx("p",{children:"Use the options below to show the event level or the workspace, outcome, and duration of each request."}),e.jsxs("div",{className:"docs-audit-options",children:[e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:r,onChange:o=>s(o.currentTarget.checked)}),"Show event level"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:t,onChange:o=>a(o.currentTarget.checked)}),"Show management details"]})]}),e.jsx("div",{className:"docs-audit-scroll",role:"region","aria-label":"Scrollable audit log",tabIndex:0,"data-management":t,children:e.jsx(v,{locale:"en",entries:N,showLevel:r,managementMode:t})})]})}const F=`import {useState} from 'react';\r
import {AuditLogTable, type AuditLogEntry} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/pattern-audit.css';\r
\r
const entries: readonly AuditLogEntry[] = [\r
  {\r
    id: 3, actorDisplayName: '', action: 'Sync shipment status',\r
    httpMethod: 'POST', route: '/shipments/sync', occurredAt: '2025-04-09T07:25:00Z',\r
    level: 'error', workspaceName: 'Shipping operations', statusCode: 503, durationMilliseconds: 1240,\r
  },\r
  {\r
    id: 2, actorDisplayName: 'Narges Ahmadi', action: 'Request shipment cancellation',\r
    httpMethod: 'PATCH', route: '/shipments/1028', occurredAt: '2025-04-09T07:05:00Z',\r
    level: 'warning', workshopName: 'Thread and Pattern', statusCode: 409, durationMilliseconds: 180,\r
  },\r
  {\r
    id: 1, actorDisplayName: 'Saman Karimi', action: 'Create order',\r
    httpMethod: 'POST', route: '/orders', occurredAt: '2025-04-09T06:40:00Z',\r
    level: 'info', storeName: 'Baft House', statusCode: 201, durationMilliseconds: 240,\r
  },\r
];\r
\r
const exampleStyles = \`\r
  .docs-audit-options { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-4); margin-block-end: var(--ui-space-3); }\r
  .docs-audit-options label { display: inline-flex; align-items: center; gap: var(--ui-space-2); min-block-size: var(--ui-control-touch); cursor: pointer; }\r
  .docs-audit-options input { margin: 0; accent-color: var(--ui-primary); }\r
  .docs-audit-options input:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }\r
  .docs-audit-scroll { max-inline-size: 100%; max-block-size: min(32rem, 65vh); overflow: auto; }\r
  .docs-audit-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }\r
  .docs-audit-scroll .baft-pattern-audit { overflow: visible; max-block-size: none; }\r
  .docs-audit-scroll table { min-inline-size: 23rem; }\r
  .docs-audit-scroll[data-management='true'] table { min-inline-size: 38rem; }\r
\`;\r
\r
export default function AuditLogTableExample() {\r
  const [showLevel, setShowLevel] = useState(false);\r
  const [managementMode, setManagementMode] = useState(false);\r
\r
  return (\r
    <div lang="en" dir="ltr" style={{minInlineSize: 0}}>\r
      <style>{exampleStyles}</style>\r
      <p>Use the options below to show the event level or the workspace, outcome, and duration of each request.</p>\r
      <div className="docs-audit-options">\r
        <label><input type="checkbox" checked={showLevel} onChange={event => setShowLevel(event.currentTarget.checked)} />Show event level</label>\r
        <label><input type="checkbox" checked={managementMode} onChange={event => setManagementMode(event.currentTarget.checked)} />Show management details</label>\r
      </div>\r
      <div className="docs-audit-scroll" role="region" aria-label="Scrollable audit log" tabIndex={0} data-management={managementMode}>\r
        <AuditLogTable locale="en" entries={entries} showLevel={showLevel} managementMode={managementMode} />\r
      </div>\r
    </div>\r
  );\r
}\r
`,L=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
import {AuditLogTableComponent, type AuditLogEntry} from '../../angular';\r
\r
// Load styles/tokens.css and styles/pattern-audit.css globally in the host application.\r
@Component({\r
  selector: 'app-audit-log-table-example',\r
  standalone: true,\r
  imports: [AuditLogTableComponent],\r
  host: {style: 'display: block; min-inline-size: 0'},\r
  // The example-specific selectors also reach the audit table's own scroll wrapper.\r
  encapsulation: ViewEncapsulation.None,\r
  styles: [\`\r
    .docs-audit-options { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-4); margin-block-end: var(--ui-space-3); }\r
    .docs-audit-options label { display: inline-flex; align-items: center; gap: var(--ui-space-2); min-block-size: var(--ui-control-touch); cursor: pointer; }\r
    .docs-audit-options input { margin: 0; accent-color: var(--ui-primary); }\r
    .docs-audit-options input:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }\r
    .docs-audit-scroll { max-inline-size: 100%; max-block-size: min(32rem, 65vh); overflow: auto; }\r
    .docs-audit-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }\r
    .docs-audit-scroll .baft-pattern-audit { overflow: visible; max-block-size: none; }\r
    .docs-audit-scroll table { min-inline-size: 23rem; }\r
    .docs-audit-scroll[data-management='true'] table { min-inline-size: 38rem; }\r
  \`],\r
  template: \`\r
    <div lang="en" dir="ltr" style="min-inline-size: 0">\r
      <p>Use the options below to show the event level or the workspace, outcome, and duration of each request.</p>\r
      <div class="docs-audit-options">\r
        <label><input type="checkbox" #level [checked]="showLevel()" (change)="showLevel.set(level.checked)" />Show event level</label>\r
        <label><input type="checkbox" #management [checked]="managementMode()" (change)="managementMode.set(management.checked)" />Show management details</label>\r
      </div>\r
      <div class="docs-audit-scroll" role="region" aria-label="Scrollable audit log" tabindex="0" [attr.data-management]="managementMode()">\r
        <app-audit-log-table locale="en" [entries]="entries" [showLevel]="showLevel()" [managementMode]="managementMode()" />\r
      </div>\r
    </div>\r
  \`,\r
})\r
export class AuditLogTableExampleComponent {\r
  readonly showLevel = signal(false);\r
  readonly managementMode = signal(false);\r
  readonly entries: readonly AuditLogEntry[] = [\r
    {\r
      id: 3, actorDisplayName: '', action: 'Sync shipment status',\r
      httpMethod: 'POST', route: '/shipments/sync', occurredAt: '2025-04-09T07:25:00Z',\r
      level: 'error', workspaceName: 'Shipping operations', statusCode: 503, durationMilliseconds: 1240,\r
    },\r
    {\r
      id: 2, actorDisplayName: 'Narges Ahmadi', action: 'Request shipment cancellation',\r
      httpMethod: 'PATCH', route: '/shipments/1028', occurredAt: '2025-04-09T07:05:00Z',\r
      level: 'warning', workshopName: 'Thread and Pattern', statusCode: 409, durationMilliseconds: 180,\r
    },\r
    {\r
      id: 1, actorDisplayName: 'Saman Karimi', action: 'Create order',\r
      httpMethod: 'POST', route: '/orders', occurredAt: '2025-04-09T06:40:00Z',\r
      level: 'info', storeName: 'Baft House', statusCode: 201, durationMilliseconds: 240,\r
    },\r
  ];\r
}\r
`,D=[{key:"productName",header:"نام کالا",required:!0},{key:"unitPrice",header:"قیمت واحد (تومان)",type:"price",required:!0,min:1,hint:"مثلاً ۱۲۰٬۰۰۰ تومان"},{key:"note",header:"یادداشت کالا",type:"textarea"}];function I(){const[r,s]=i.useState({}),[t,a]=i.useState(null),o=i.useRef(null),n=i.useRef(!1);i.useEffect(()=>{n.current&&o.current?.focus()},[t]);function l(u){n.current=!0,a(u)}function d(){s({}),a(null)}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"crud-form",children:[e.jsx("p",{ref:o,tabIndex:-1,children:t?"مقادیر ثبت‌شدهٔ کالا در این نمونه":"اطلاعات یک کالا را وارد کنید. داده‌ای به سرور فرستاده نمی‌شود."}),t?e.jsxs(e.Fragment,{children:[e.jsx("pre",{dir:"ltr",style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere",textAlign:"start"},children:e.jsx("code",{children:JSON.stringify(t,null,2)})}),e.jsx(c,{variant:"secondary",onClick:d,children:"ثبت کالای دیگر"})]}):e.jsx(x,{messages:S,fields:D,values:r,onValuesChange:s,onSave:l})]})}const B=`import {useEffect, useRef, useState} from 'react';\r
import {Button, CrudSimpleForm, crudFormMessagesFa, type CrudField, type CrudValues} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/crud.css';\r
\r
const fields: readonly CrudField[] = [\r
  {key: 'productName', header: 'نام کالا', required: true},\r
  {key: 'unitPrice', header: 'قیمت واحد (تومان)', type: 'price', required: true, min: 1,\r
    hint: 'مثلاً ۱۲۰٬۰۰۰ تومان'},\r
  {key: 'note', header: 'یادداشت کالا', type: 'textarea'},\r
];\r
\r
export default function CrudFormExample() {\r
  const [values, setValues] = useState<CrudValues>({});\r
  const [submitted, setSubmitted] = useState<CrudValues | null>(null);\r
  const message = useRef<HTMLParagraphElement>(null);\r
  const hasSubmitted = useRef(false);\r
\r
  useEffect(() => {\r
    if (hasSubmitted.current) message.current?.focus();\r
  }, [submitted]);\r
\r
  function save(record: CrudValues) {\r
    hasSubmitted.current = true;\r
    setSubmitted(record);\r
  }\r
\r
  function retry() {\r
    setValues({});\r
    setSubmitted(null);\r
  }\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="crud-form">\r
      <p ref={message} tabIndex={-1}>{submitted\r
        ? 'مقادیر ثبت‌شدهٔ کالا در این نمونه'\r
        : 'اطلاعات یک کالا را وارد کنید. داده‌ای به سرور فرستاده نمی‌شود.'}</p>\r
      {submitted ? <>\r
        <pre dir="ltr" style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', textAlign: 'start'}}>\r
          <code>{JSON.stringify(submitted, null, 2)}</code>\r
        </pre>\r
        <Button variant="secondary" onClick={retry}>ثبت کالای دیگر</Button>\r
      </> : (\r
        <CrudSimpleForm messages={crudFormMessagesFa} fields={fields} values={values} onValuesChange={setValues} onSave={save} />\r
      )}\r
    </div>\r
  );\r
}\r
`,V=`import {JsonPipe} from '@angular/common';\r
import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {CrudSimpleFormComponent, UiButtonComponent, crudFormMessagesFa, type CrudField, type CrudValues} from '../../angular';\r
\r
// Load styles/tokens.css and styles/crud.css globally in the host application.\r
@Component({\r
  selector: 'app-crud-form-example',\r
  standalone: true,\r
  imports: [CrudSimpleFormComponent, JsonPipe, UiButtonComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="crud-form">\r
      <p #message tabindex="-1">{{ submitted()\r
        ? 'مقادیر ثبت‌شدهٔ کالا در این نمونه'\r
        : 'اطلاعات یک کالا را وارد کنید. داده‌ای به سرور فرستاده نمی‌شود.' }}</p>\r
      @if (submitted(); as record) {\r
        <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere; text-align: start"><code>{{ record | json }}</code></pre>\r
        <button app-button variant="secondary" (click)="retry()">ثبت کالای دیگر</button>\r
      } @else {\r
        <baft-crud-simple-form [messages]="messages" [fields]="fields" [values]="values()" (valuesChange)="values.set($event)"\r
          (saved)="save($event)" />\r
      }\r
    </div>\r
  \`,\r
})\r
export class CrudFormExampleComponent {\r
  readonly messages = crudFormMessagesFa;\r
  readonly fields: readonly CrudField[] = [\r
    {key: 'productName', header: 'نام کالا', required: true},\r
    {key: 'unitPrice', header: 'قیمت واحد (تومان)', type: 'price', required: true, min: 1,\r
      hint: 'مثلاً ۱۲۰٬۰۰۰ تومان'},\r
    {key: 'note', header: 'یادداشت کالا', type: 'textarea'},\r
  ];\r
  readonly values = signal<CrudValues>({});\r
  readonly submitted = signal<CrudValues | null>(null);\r
  private readonly injector = inject(Injector);\r
  private readonly message = viewChild.required<ElementRef<HTMLParagraphElement>>('message');\r
\r
  save(record: CrudValues) {\r
    this.submitted.set(record);\r
    this.focusMessage();\r
  }\r
\r
  retry() {\r
    this.values.set({});\r
    this.submitted.set(null);\r
    this.focusMessage();\r
  }\r
\r
  private focusMessage() {\r
    afterNextRender({write: () => this.message().nativeElement.focus()}, {injector: this.injector});\r
  }\r
}\r
`,O=[{key:"productName",header:"Product name",required:!0},{key:"unitPrice",header:"Unit price (tomans)",type:"price",required:!0,min:1,hint:"For example, 120,000 tomans"},{key:"note",header:"Product note",type:"textarea"}];function G(){const[r,s]=i.useState({}),[t,a]=i.useState(null),o=i.useRef(null),n=i.useRef(!1);i.useEffect(()=>{n.current&&o.current?.focus()},[t]);function l(u){n.current=!0,a(u)}function d(){s({}),a(null)}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"crud-form",children:[e.jsx("p",{ref:o,tabIndex:-1,children:t?"Product values saved in this example":"Enter the details for one product. No data is sent to a server."}),t?e.jsxs(e.Fragment,{children:[e.jsx("pre",{dir:"ltr",style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere",textAlign:"start"},children:e.jsx("code",{children:JSON.stringify(t,null,2)})}),e.jsx(c,{variant:"secondary",onClick:d,children:"Add another product"})]}):e.jsx(x,{fields:O,values:r,onValuesChange:s,onSave:l})]})}const Q=`import {useEffect, useRef, useState} from 'react';\r
import {Button, CrudSimpleForm, type CrudField, type CrudValues} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/crud.css';\r
\r
const fields: readonly CrudField[] = [\r
  {key: 'productName', header: 'Product name', required: true},\r
  {key: 'unitPrice', header: 'Unit price (tomans)', type: 'price', required: true, min: 1,\r
    hint: 'For example, 120,000 tomans'},\r
  {key: 'note', header: 'Product note', type: 'textarea'},\r
];\r
\r
export default function CrudFormExample() {\r
  const [values, setValues] = useState<CrudValues>({});\r
  const [submitted, setSubmitted] = useState<CrudValues | null>(null);\r
  const message = useRef<HTMLParagraphElement>(null);\r
  const hasSubmitted = useRef(false);\r
\r
  useEffect(() => {\r
    if (hasSubmitted.current) message.current?.focus();\r
  }, [submitted]);\r
\r
  function save(record: CrudValues) {\r
    hasSubmitted.current = true;\r
    setSubmitted(record);\r
  }\r
\r
  function retry() {\r
    setValues({});\r
    setSubmitted(null);\r
  }\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="crud-form">\r
      <p ref={message} tabIndex={-1}>{submitted\r
        ? 'Product values saved in this example'\r
        : 'Enter the details for one product. No data is sent to a server.'}</p>\r
      {submitted ? <>\r
        <pre dir="ltr" style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', textAlign: 'start'}}>\r
          <code>{JSON.stringify(submitted, null, 2)}</code>\r
        </pre>\r
        <Button variant="secondary" onClick={retry}>Add another product</Button>\r
      </> : (\r
        <CrudSimpleForm fields={fields} values={values} onValuesChange={setValues} onSave={save} />\r
      )}\r
    </div>\r
  );\r
}\r
`,$=`import {JsonPipe} from '@angular/common';\r
import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {CrudSimpleFormComponent, UiButtonComponent, type CrudField, type CrudValues} from '../../angular';\r
\r
// Load styles/tokens.css and styles/crud.css globally in the host application.\r
@Component({\r
  selector: 'app-crud-form-example',\r
  standalone: true,\r
  imports: [CrudSimpleFormComponent, JsonPipe, UiButtonComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="crud-form">\r
      <p #message tabindex="-1">{{ submitted()\r
        ? 'Product values saved in this example'\r
        : 'Enter the details for one product. No data is sent to a server.' }}</p>\r
      @if (submitted(); as record) {\r
        <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere; text-align: start"><code>{{ record | json }}</code></pre>\r
        <button app-button variant="secondary" (click)="retry()">Add another product</button>\r
      } @else {\r
        <baft-crud-simple-form [fields]="fields" [values]="values()" (valuesChange)="values.set($event)"\r
          (saved)="save($event)" />\r
      }\r
    </div>\r
  \`,\r
})\r
export class CrudFormExampleComponent {\r
  readonly fields: readonly CrudField[] = [\r
    {key: 'productName', header: 'Product name', required: true},\r
    {key: 'unitPrice', header: 'Unit price (tomans)', type: 'price', required: true, min: 1,\r
      hint: 'For example, 120,000 tomans'},\r
    {key: 'note', header: 'Product note', type: 'textarea'},\r
  ];\r
  readonly values = signal<CrudValues>({});\r
  readonly submitted = signal<CrudValues | null>(null);\r
  private readonly injector = inject(Injector);\r
  private readonly message = viewChild.required<ElementRef<HTMLParagraphElement>>('message');\r
\r
  save(record: CrudValues) {\r
    this.submitted.set(record);\r
    this.focusMessage();\r
  }\r
\r
  retry() {\r
    this.values.set({});\r
    this.submitted.set(null);\r
    this.focusMessage();\r
  }\r
\r
  private focusMessage() {\r
    afterNextRender({write: () => this.message().nativeElement.focus()}, {injector: this.injector});\r
  }\r
}\r
`,K=[{id:1028,recipient:"مریم کیانی",status:"آمادهٔ ارسال",city:"کرج"},{id:1021,recipient:"علی رضایی",status:"ارسال‌شده",city:"رشت"},{id:1034,recipient:"سارا محمدی",status:"در انتظار بسته‌بندی",city:"شیراز"}],k=new Intl.NumberFormat("fa-IR",{useGrouping:!1}),U=[{key:"id",header:"شمارهٔ سفارش",format:r=>k.format(r.id)},{key:"recipient",header:"گیرنده"},{key:"status",header:"وضعیت"}],W=[{id:"details",label:"جزئیات"}],Z=r=>r.id,H=`
  .docs-crud-scroll { max-inline-size: 100%; overflow-x: auto; container-type: inline-size; }
  .docs-crud-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
  .docs-crud-scroll .baft-crud { inline-size: max-content; min-inline-size: 100%; }
  .docs-crud-scroll .baft-crud > :is(h2, .baft-crud-tools, p) {
    position: sticky;
    inset-inline-start: 0;
    inline-size: 100cqi;
  }
  .docs-crud-scroll .baft-crud-scroll { overflow: visible; }
  .docs-crud-scroll table { min-inline-size: 26rem; }
`;function J(){const[r,s]=i.useState(null);return e.jsxs("div",{lang:"fa",dir:"rtl",style:{minInlineSize:0},children:[e.jsx("style",{children:H}),e.jsxs("p",{children:["شماره یا نام گیرنده را در کادر ",e.jsx("bdi",{dir:"ltr",lang:"en",children:"Search"})," جست‌وجو کنید، یا برای مرتب‌سازی روی عنوان ستون بزنید."]}),e.jsx("div",{className:"docs-crud-scroll",role:"region","aria-label":"ناحیهٔ پیمایش سفارش‌ها",tabIndex:0,children:e.jsx(w,{title:"سفارش‌های فروشگاه",rows:K,columns:U,rowKey:Z,actions:W,onAction:(t,a)=>{t==="details"&&s(a)}})}),e.jsx("p",{role:"status",children:r?e.jsxs(e.Fragment,{children:["سفارش ",e.jsx("bdi",{children:k.format(r.id)})," برای ",r.recipient,"؛ مقصد ارسال: ",r.city,"."]}):"برای دیدن مقصد ارسال، «جزئیات» یکی از سفارش‌ها را بزنید."})]})}const _=`import {useState} from 'react';\r
import {GenericCrudTable, type CrudAction, type CrudColumn} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/crud.css';\r
\r
type Order = {id: number; recipient: string; status: string; city: string};\r
\r
const orders: readonly Order[] = [\r
  {id: 1028, recipient: 'مریم کیانی', status: 'آمادهٔ ارسال', city: 'کرج'},\r
  {id: 1021, recipient: 'علی رضایی', status: 'ارسال‌شده', city: 'رشت'},\r
  {id: 1034, recipient: 'سارا محمدی', status: 'در انتظار بسته‌بندی', city: 'شیراز'},\r
];\r
const digits = new Intl.NumberFormat('fa-IR', {useGrouping: false});\r
const columns: readonly CrudColumn<Order>[] = [\r
  {key: 'id', header: 'شمارهٔ سفارش', format: order => digits.format(order.id)},\r
  {key: 'recipient', header: 'گیرنده'},\r
  {key: 'status', header: 'وضعیت'},\r
];\r
const actions: readonly CrudAction<Order>[] = [{id: 'details', label: 'جزئیات'}];\r
const rowKey = (order: Order) => order.id;\r
\r
// Let the named, focusable region scroll instead of nesting two scroll areas.\r
const exampleStyles = \`\r
  .docs-crud-scroll { max-inline-size: 100%; overflow-x: auto; container-type: inline-size; }\r
  .docs-crud-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }\r
  .docs-crud-scroll .baft-crud { inline-size: max-content; min-inline-size: 100%; }\r
  .docs-crud-scroll .baft-crud > :is(h2, .baft-crud-tools, p) {\r
    position: sticky;\r
    inset-inline-start: 0;\r
    inline-size: 100cqi;\r
  }\r
  .docs-crud-scroll .baft-crud-scroll { overflow: visible; }\r
  .docs-crud-scroll table { min-inline-size: 26rem; }\r
\`;\r
\r
export default function CrudTableExample() {\r
  const [selected, setSelected] = useState<Order | null>(null);\r
\r
  return (\r
    <div lang="fa" dir="rtl" style={{minInlineSize: 0}}>\r
      <style>{exampleStyles}</style>\r
      <p>شماره یا نام گیرنده را در کادر <bdi dir="ltr" lang="en">Search</bdi> جست‌وجو کنید، یا برای مرتب‌سازی روی عنوان ستون بزنید.</p>\r
      <div className="docs-crud-scroll" role="region" aria-label="ناحیهٔ پیمایش سفارش‌ها" tabIndex={0}>\r
        <GenericCrudTable\r
          title="سفارش‌های فروشگاه"\r
          rows={orders}\r
          columns={columns}\r
          rowKey={rowKey}\r
          actions={actions}\r
          onAction={(id, order) => { if (id === 'details') setSelected(order); }}\r
        />\r
      </div>\r
      <p role="status">\r
        {selected ? (\r
          <>سفارش <bdi>{digits.format(selected.id)}</bdi> برای {selected.recipient}؛ مقصد ارسال: {selected.city}.</>\r
        ) : 'برای دیدن مقصد ارسال، «جزئیات» یکی از سفارش‌ها را بزنید.'}\r
      </p>\r
    </div>\r
  );\r
}\r
`,Y=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
import {GenericCrudTableComponent, type CrudAction, type CrudColumn} from '../../angular';\r
\r
type Order = {id: number; recipient: string; status: string; city: string};\r
\r
const digits = new Intl.NumberFormat('fa-IR', {useGrouping: false});\r
\r
// Load styles/tokens.css and styles/crud.css globally in the host application.\r
@Component({\r
  selector: 'app-crud-table-example',\r
  standalone: true,\r
  imports: [GenericCrudTableComponent],\r
  host: {style: 'display: block; min-inline-size: 0'},\r
  // The example-specific selectors also reach the table's own scroll wrapper.\r
  encapsulation: ViewEncapsulation.None,\r
  styles: [\`\r
    .docs-crud-scroll .baft-crud { inline-size: max-content; min-inline-size: 100%; }\r
    .docs-crud-scroll .baft-crud > :is(h2, .baft-crud-tools, p) {\r
      position: sticky;\r
      inset-inline-start: 0;\r
      inline-size: 100cqi;\r
    }\r
    .docs-crud-scroll .baft-crud-scroll { overflow: visible; }\r
    .docs-crud-scroll table { min-inline-size: 26rem; }\r
    .docs-crud-scroll { max-inline-size: 100%; overflow-x: auto; container-type: inline-size; }\r
    .docs-crud-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }\r
  \`],\r
  template: \`\r
    <div lang="fa" dir="rtl" style="min-inline-size: 0">\r
      <p>شماره یا نام گیرنده را در کادر <bdi dir="ltr" lang="en">Search</bdi> جست‌وجو کنید، یا برای مرتب‌سازی روی عنوان ستون بزنید.</p>\r
      <div class="docs-crud-scroll" role="region" aria-label="ناحیهٔ پیمایش سفارش‌ها" tabindex="0">\r
        <baft-generic-crud-table\r
          title="سفارش‌های فروشگاه"\r
          [rows]="orders"\r
          [columns]="columns"\r
          [rowKey]="rowKey"\r
          [actions]="actions"\r
          (action)="selectOrder($event)"\r
        />\r
      </div>\r
      <p role="status">\r
        @if (selected(); as order) {\r
          سفارش <bdi>{{ digits.format(order.id) }}</bdi> برای {{ order.recipient }}؛ مقصد ارسال: {{ order.city }}.\r
        } @else {\r
          برای دیدن مقصد ارسال، «جزئیات» یکی از سفارش‌ها را بزنید.\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class CrudTableExampleComponent {\r
  readonly orders: readonly Order[] = [\r
    {id: 1028, recipient: 'مریم کیانی', status: 'آمادهٔ ارسال', city: 'کرج'},\r
    {id: 1021, recipient: 'علی رضایی', status: 'ارسال‌شده', city: 'رشت'},\r
    {id: 1034, recipient: 'سارا محمدی', status: 'در انتظار بسته‌بندی', city: 'شیراز'},\r
  ];\r
  readonly digits = digits;\r
  readonly columns: readonly CrudColumn<Order>[] = [\r
    {key: 'id', header: 'شمارهٔ سفارش', format: order => digits.format(order.id)},\r
    {key: 'recipient', header: 'گیرنده'},\r
    {key: 'status', header: 'وضعیت'},\r
  ];\r
  readonly actions: readonly CrudAction<Order>[] = [{id: 'details', label: 'جزئیات'}];\r
  readonly rowKey = (order: Order) => order.id;\r
  readonly selected = signal<Order | null>(null);\r
\r
  selectOrder({id, row}: {id: string; row: Order}) {\r
    if (id === 'details') this.selected.set(row);\r
  }\r
}\r
`,X=[{id:1028,recipient:"Maryam Kiani",status:"Ready to ship",city:"Karaj"},{id:1021,recipient:"Ali Rezaei",status:"Shipped",city:"Rasht"},{id:1034,recipient:"Sara Mohammadi",status:"Awaiting packing",city:"Shiraz"}],T=new Intl.NumberFormat("en",{useGrouping:!1}),ee=[{key:"id",header:"Order number",format:r=>T.format(r.id)},{key:"recipient",header:"Recipient"},{key:"status",header:"Status"}],re=[{id:"details",label:"Details"}],te=r=>r.id,ie=`
  .docs-crud-scroll { max-inline-size: 100%; overflow-x: auto; container-type: inline-size; }
  .docs-crud-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
  .docs-crud-scroll .baft-crud { inline-size: max-content; min-inline-size: 100%; }
  .docs-crud-scroll .baft-crud > :is(h2, .baft-crud-tools, p) {
    position: sticky;
    inset-inline-start: 0;
    inline-size: 100cqi;
  }
  .docs-crud-scroll .baft-crud-scroll { overflow: visible; }
  .docs-crud-scroll table { min-inline-size: 26rem; }
`;function se(){const[r,s]=i.useState(null);return e.jsxs("div",{lang:"en",dir:"ltr",style:{minInlineSize:0},children:[e.jsx("style",{children:ie}),e.jsxs("p",{children:["Use ",e.jsx("bdi",{dir:"ltr",lang:"en",children:"Search"})," to find an order by number or recipient, or select a column heading to sort."]}),e.jsx("div",{className:"docs-crud-scroll",role:"region","aria-label":"Scrollable orders table",tabIndex:0,children:e.jsx(w,{title:"Store orders",rows:X,columns:ee,rowKey:te,actions:re,onAction:(t,a)=>{t==="details"&&s(a)}})}),e.jsx("p",{role:"status",children:r?e.jsxs(e.Fragment,{children:["Order ",e.jsx("bdi",{children:T.format(r.id)})," for ",r.recipient,"; shipping destination: ",r.city,"."]}):"Select Details on an order to see its shipping destination."})]})}const ae=`import {useState} from 'react';\r
import {GenericCrudTable, type CrudAction, type CrudColumn} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/crud.css';\r
\r
type Order = {id: number; recipient: string; status: string; city: string};\r
\r
const orders: readonly Order[] = [\r
  {id: 1028, recipient: 'Maryam Kiani', status: 'Ready to ship', city: 'Karaj'},\r
  {id: 1021, recipient: 'Ali Rezaei', status: 'Shipped', city: 'Rasht'},\r
  {id: 1034, recipient: 'Sara Mohammadi', status: 'Awaiting packing', city: 'Shiraz'},\r
];\r
const digits = new Intl.NumberFormat('en', {useGrouping: false});\r
const columns: readonly CrudColumn<Order>[] = [\r
  {key: 'id', header: 'Order number', format: order => digits.format(order.id)},\r
  {key: 'recipient', header: 'Recipient'},\r
  {key: 'status', header: 'Status'},\r
];\r
const actions: readonly CrudAction<Order>[] = [{id: 'details', label: 'Details'}];\r
const rowKey = (order: Order) => order.id;\r
\r
// Let the named, focusable region scroll instead of nesting two scroll areas.\r
const exampleStyles = \`\r
  .docs-crud-scroll { max-inline-size: 100%; overflow-x: auto; container-type: inline-size; }\r
  .docs-crud-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }\r
  .docs-crud-scroll .baft-crud { inline-size: max-content; min-inline-size: 100%; }\r
  .docs-crud-scroll .baft-crud > :is(h2, .baft-crud-tools, p) {\r
    position: sticky;\r
    inset-inline-start: 0;\r
    inline-size: 100cqi;\r
  }\r
  .docs-crud-scroll .baft-crud-scroll { overflow: visible; }\r
  .docs-crud-scroll table { min-inline-size: 26rem; }\r
\`;\r
\r
export default function CrudTableExample() {\r
  const [selected, setSelected] = useState<Order | null>(null);\r
\r
  return (\r
    <div lang="en" dir="ltr" style={{minInlineSize: 0}}>\r
      <style>{exampleStyles}</style>\r
      <p>Use <bdi dir="ltr" lang="en">Search</bdi> to find an order by number or recipient, or select a column heading to sort.</p>\r
      <div className="docs-crud-scroll" role="region" aria-label="Scrollable orders table" tabIndex={0}>\r
        <GenericCrudTable\r
          title="Store orders"\r
          rows={orders}\r
          columns={columns}\r
          rowKey={rowKey}\r
          actions={actions}\r
          onAction={(id, order) => { if (id === 'details') setSelected(order); }}\r
        />\r
      </div>\r
      <p role="status">\r
        {selected ? (\r
          <>Order <bdi>{digits.format(selected.id)}</bdi> for {selected.recipient}; shipping destination: {selected.city}.</>\r
        ) : 'Select Details on an order to see its shipping destination.'}\r
      </p>\r
    </div>\r
  );\r
}\r
`,oe=`import {Component, signal, ViewEncapsulation} from '@angular/core';\r
import {GenericCrudTableComponent, type CrudAction, type CrudColumn} from '../../angular';\r
\r
type Order = {id: number; recipient: string; status: string; city: string};\r
\r
const digits = new Intl.NumberFormat('en', {useGrouping: false});\r
\r
// Load styles/tokens.css and styles/crud.css globally in the host application.\r
@Component({\r
  selector: 'app-crud-table-example',\r
  standalone: true,\r
  imports: [GenericCrudTableComponent],\r
  host: {style: 'display: block; min-inline-size: 0'},\r
  // The example-specific selectors also reach the table's own scroll wrapper.\r
  encapsulation: ViewEncapsulation.None,\r
  styles: [\`\r
    .docs-crud-scroll .baft-crud { inline-size: max-content; min-inline-size: 100%; }\r
    .docs-crud-scroll .baft-crud > :is(h2, .baft-crud-tools, p) {\r
      position: sticky;\r
      inset-inline-start: 0;\r
      inline-size: 100cqi;\r
    }\r
    .docs-crud-scroll .baft-crud-scroll { overflow: visible; }\r
    .docs-crud-scroll table { min-inline-size: 26rem; }\r
    .docs-crud-scroll { max-inline-size: 100%; overflow-x: auto; container-type: inline-size; }\r
    .docs-crud-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }\r
  \`],\r
  template: \`\r
    <div lang="en" dir="ltr" style="min-inline-size: 0">\r
      <p>Use <bdi dir="ltr" lang="en">Search</bdi> to find an order by number or recipient, or select a column heading to sort.</p>\r
      <div class="docs-crud-scroll" role="region" aria-label="Scrollable orders table" tabindex="0">\r
        <baft-generic-crud-table\r
          title="Store orders"\r
          [rows]="orders"\r
          [columns]="columns"\r
          [rowKey]="rowKey"\r
          [actions]="actions"\r
          (action)="selectOrder($event)"\r
        />\r
      </div>\r
      <p role="status">\r
        @if (selected(); as order) {\r
          Order <bdi>{{ digits.format(order.id) }}</bdi> for {{ order.recipient }}; shipping destination: {{ order.city }}.\r
        } @else {\r
          Select Details on an order to see its shipping destination.\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class CrudTableExampleComponent {\r
  readonly orders: readonly Order[] = [\r
    {id: 1028, recipient: 'Maryam Kiani', status: 'Ready to ship', city: 'Karaj'},\r
    {id: 1021, recipient: 'Ali Rezaei', status: 'Shipped', city: 'Rasht'},\r
    {id: 1034, recipient: 'Sara Mohammadi', status: 'Awaiting packing', city: 'Shiraz'},\r
  ];\r
  readonly digits = digits;\r
  readonly columns: readonly CrudColumn<Order>[] = [\r
    {key: 'id', header: 'Order number', format: order => digits.format(order.id)},\r
    {key: 'recipient', header: 'Recipient'},\r
    {key: 'status', header: 'Status'},\r
  ];\r
  readonly actions: readonly CrudAction<Order>[] = [{id: 'details', label: 'Details'}];\r
  readonly rowKey = (order: Order) => order.id;\r
  readonly selected = signal<Order | null>(null);\r
\r
  selectOrder({id, row}: {id: string; row: Order}) {\r
    if (id === 'details') this.selected.set(row);\r
  }\r
}\r
`,ne=[{key:"orderNumber",header:"شمارهٔ سفارش",required:!0,hint:"مثلاً ۱۰۴۲",step:1,stepTitle:"مشخصات سفارش"},{key:"recipient",header:"نام گیرنده",required:!0,step:1},{key:"shippingMethod",header:"شیوهٔ ارسال",type:"select",required:!0,options:[{label:"پیک",value:"courier"},{label:"پست",value:"post"}],step:2,stepTitle:"جزئیات ارسال"},{key:"deliveryAddress",header:"نشانی تحویل",type:"textarea",required:!0,step:2}];function le(){const[r,s]=i.useState({}),[t,a]=i.useState(null),o=i.useRef(null),n=i.useRef(!1);i.useEffect(()=>{n.current&&o.current?.focus()},[t]);function l(u){n.current=!0,a(u)}function d(){s({}),a(null)}return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"crud-wizard",children:[e.jsx("p",{ref:o,tabIndex:-1,children:t?"مقادیر ثبت‌شدهٔ ارسال در این نمونه":"جزئیات ارسال سفارش را در دو مرحله تکمیل کنید. داده‌ای به سرور فرستاده نمی‌شود."}),t?e.jsxs(e.Fragment,{children:[e.jsx("pre",{dir:"ltr",style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere",textAlign:"start"},children:e.jsx("code",{children:JSON.stringify(t,null,2)})}),e.jsx(c,{variant:"secondary",onClick:d,children:"ثبت ارسال دیگر"})]}):e.jsx(C,{messages:S,fields:ne,values:r,onValuesChange:s,onSave:l})]})}const de=`import {useEffect, useRef, useState} from 'react';\r
import {Button, CrudWizard, crudFormMessagesFa, type CrudField, type CrudValues} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/crud.css';\r
\r
const fields: readonly CrudField[] = [\r
  {key: 'orderNumber', header: 'شمارهٔ سفارش', required: true, hint: 'مثلاً ۱۰۴۲',\r
    step: 1, stepTitle: 'مشخصات سفارش'},\r
  {key: 'recipient', header: 'نام گیرنده', required: true, step: 1},\r
  {key: 'shippingMethod', header: 'شیوهٔ ارسال', type: 'select', required: true,\r
    options: [{label: 'پیک', value: 'courier'}, {label: 'پست', value: 'post'}],\r
    step: 2, stepTitle: 'جزئیات ارسال'},\r
  {key: 'deliveryAddress', header: 'نشانی تحویل', type: 'textarea', required: true, step: 2},\r
];\r
\r
export default function CrudWizardExample() {\r
  const [values, setValues] = useState<CrudValues>({});\r
  const [submitted, setSubmitted] = useState<CrudValues | null>(null);\r
  const message = useRef<HTMLParagraphElement>(null);\r
  const hasSubmitted = useRef(false);\r
\r
  useEffect(() => {\r
    if (hasSubmitted.current) message.current?.focus();\r
  }, [submitted]);\r
\r
  function save(record: CrudValues) {\r
    hasSubmitted.current = true;\r
    setSubmitted(record);\r
  }\r
\r
  function retry() {\r
    setValues({});\r
    setSubmitted(null);\r
  }\r
\r
  return (\r
    <div lang="fa" dir="rtl" data-example="crud-wizard">\r
      <p ref={message} tabIndex={-1}>{submitted\r
        ? 'مقادیر ثبت‌شدهٔ ارسال در این نمونه'\r
        : 'جزئیات ارسال سفارش را در دو مرحله تکمیل کنید. داده‌ای به سرور فرستاده نمی‌شود.'}</p>\r
      {submitted ? <>\r
        <pre dir="ltr" style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', textAlign: 'start'}}>\r
          <code>{JSON.stringify(submitted, null, 2)}</code>\r
        </pre>\r
        <Button variant="secondary" onClick={retry}>ثبت ارسال دیگر</Button>\r
      </> : (\r
        <CrudWizard messages={crudFormMessagesFa} fields={fields} values={values} onValuesChange={setValues} onSave={save} />\r
      )}\r
    </div>\r
  );\r
}\r
`,ce=`import {JsonPipe} from '@angular/common';\r
import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {CrudWizardComponent, UiButtonComponent, crudFormMessagesFa, type CrudField, type CrudValues} from '../../angular';\r
\r
// Load styles/tokens.css and styles/crud.css globally in the host application.\r
@Component({\r
  selector: 'app-crud-wizard-example',\r
  standalone: true,\r
  imports: [CrudWizardComponent, JsonPipe, UiButtonComponent],\r
  template: \`\r
    <div lang="fa" dir="rtl" data-example="crud-wizard">\r
      <p #message tabindex="-1">{{ submitted()\r
        ? 'مقادیر ثبت‌شدهٔ ارسال در این نمونه'\r
        : 'جزئیات ارسال سفارش را در دو مرحله تکمیل کنید. داده‌ای به سرور فرستاده نمی‌شود.' }}</p>\r
      @if (submitted(); as record) {\r
        <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere; text-align: start"><code>{{ record | json }}</code></pre>\r
        <button app-button variant="secondary" (click)="retry()">ثبت ارسال دیگر</button>\r
      } @else {\r
        <baft-crud-wizard [messages]="messages" [fields]="fields" [values]="values()" (valuesChange)="values.set($event)"\r
          (saved)="save($event)" />\r
      }\r
    </div>\r
  \`,\r
})\r
export class CrudWizardExampleComponent {\r
  readonly messages = crudFormMessagesFa;\r
  readonly fields: readonly CrudField[] = [\r
    {key: 'orderNumber', header: 'شمارهٔ سفارش', required: true, hint: 'مثلاً ۱۰۴۲',\r
      step: 1, stepTitle: 'مشخصات سفارش'},\r
    {key: 'recipient', header: 'نام گیرنده', required: true, step: 1},\r
    {key: 'shippingMethod', header: 'شیوهٔ ارسال', type: 'select', required: true,\r
      options: [{label: 'پیک', value: 'courier'}, {label: 'پست', value: 'post'}],\r
      step: 2, stepTitle: 'جزئیات ارسال'},\r
    {key: 'deliveryAddress', header: 'نشانی تحویل', type: 'textarea', required: true, step: 2},\r
  ];\r
  readonly values = signal<CrudValues>({});\r
  readonly submitted = signal<CrudValues | null>(null);\r
  private readonly injector = inject(Injector);\r
  private readonly message = viewChild.required<ElementRef<HTMLParagraphElement>>('message');\r
\r
  save(record: CrudValues) {\r
    this.submitted.set(record);\r
    this.focusMessage();\r
  }\r
\r
  retry() {\r
    this.values.set({});\r
    this.submitted.set(null);\r
    this.focusMessage();\r
  }\r
\r
  private focusMessage() {\r
    afterNextRender({write: () => this.message().nativeElement.focus()}, {injector: this.injector});\r
  }\r
}\r
`,ue=[{key:"orderNumber",header:"Order number",required:!0,hint:"For example, 1042",step:1,stepTitle:"Order information"},{key:"recipient",header:"Recipient name",required:!0,step:1},{key:"shippingMethod",header:"Shipping method",type:"select",required:!0,options:[{label:"Courier",value:"courier"},{label:"Post",value:"post"}],step:2,stepTitle:"Shipping details"},{key:"deliveryAddress",header:"Delivery address",type:"textarea",required:!0,step:2}];function pe(){const[r,s]=i.useState({}),[t,a]=i.useState(null),o=i.useRef(null),n=i.useRef(!1);i.useEffect(()=>{n.current&&o.current?.focus()},[t]);function l(u){n.current=!0,a(u)}function d(){s({}),a(null)}return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"crud-wizard",children:[e.jsx("p",{ref:o,tabIndex:-1,children:t?"Shipment values saved in this example":"Complete the shipment details in two steps. No data is sent to a server."}),t?e.jsxs(e.Fragment,{children:[e.jsx("pre",{dir:"ltr",style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere",textAlign:"start"},children:e.jsx("code",{children:JSON.stringify(t,null,2)})}),e.jsx(c,{variant:"secondary",onClick:d,children:"Add another shipment"})]}):e.jsx(C,{fields:ue,values:r,onValuesChange:s,onSave:l})]})}const me=`import {useEffect, useRef, useState} from 'react';\r
import {Button, CrudWizard, type CrudField, type CrudValues} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/crud.css';\r
\r
const fields: readonly CrudField[] = [\r
  {key: 'orderNumber', header: 'Order number', required: true, hint: 'For example, 1042',\r
    step: 1, stepTitle: 'Order information'},\r
  {key: 'recipient', header: 'Recipient name', required: true, step: 1},\r
  {key: 'shippingMethod', header: 'Shipping method', type: 'select', required: true,\r
    options: [{label: 'Courier', value: 'courier'}, {label: 'Post', value: 'post'}],\r
    step: 2, stepTitle: 'Shipping details'},\r
  {key: 'deliveryAddress', header: 'Delivery address', type: 'textarea', required: true, step: 2},\r
];\r
\r
export default function CrudWizardExample() {\r
  const [values, setValues] = useState<CrudValues>({});\r
  const [submitted, setSubmitted] = useState<CrudValues | null>(null);\r
  const message = useRef<HTMLParagraphElement>(null);\r
  const hasSubmitted = useRef(false);\r
\r
  useEffect(() => {\r
    if (hasSubmitted.current) message.current?.focus();\r
  }, [submitted]);\r
\r
  function save(record: CrudValues) {\r
    hasSubmitted.current = true;\r
    setSubmitted(record);\r
  }\r
\r
  function retry() {\r
    setValues({});\r
    setSubmitted(null);\r
  }\r
\r
  return (\r
    <div lang="en" dir="ltr" data-example="crud-wizard">\r
      <p ref={message} tabIndex={-1}>{submitted\r
        ? 'Shipment values saved in this example'\r
        : 'Complete the shipment details in two steps. No data is sent to a server.'}</p>\r
      {submitted ? <>\r
        <pre dir="ltr" style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', textAlign: 'start'}}>\r
          <code>{JSON.stringify(submitted, null, 2)}</code>\r
        </pre>\r
        <Button variant="secondary" onClick={retry}>Add another shipment</Button>\r
      </> : (\r
        <CrudWizard fields={fields} values={values} onValuesChange={setValues} onSave={save} />\r
      )}\r
    </div>\r
  );\r
}\r
`,ye=`import {JsonPipe} from '@angular/common';\r
import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';\r
import {CrudWizardComponent, UiButtonComponent, type CrudField, type CrudValues} from '../../angular';\r
\r
// Load styles/tokens.css and styles/crud.css globally in the host application.\r
@Component({\r
  selector: 'app-crud-wizard-example',\r
  standalone: true,\r
  imports: [CrudWizardComponent, JsonPipe, UiButtonComponent],\r
  template: \`\r
    <div lang="en" dir="ltr" data-example="crud-wizard">\r
      <p #message tabindex="-1">{{ submitted()\r
        ? 'Shipment values saved in this example'\r
        : 'Complete the shipment details in two steps. No data is sent to a server.' }}</p>\r
      @if (submitted(); as record) {\r
        <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere; text-align: start"><code>{{ record | json }}</code></pre>\r
        <button app-button variant="secondary" (click)="retry()">Add another shipment</button>\r
      } @else {\r
        <baft-crud-wizard [fields]="fields" [values]="values()" (valuesChange)="values.set($event)"\r
          (saved)="save($event)" />\r
      }\r
    </div>\r
  \`,\r
})\r
export class CrudWizardExampleComponent {\r
  readonly fields: readonly CrudField[] = [\r
    {key: 'orderNumber', header: 'Order number', required: true, hint: 'For example, 1042',\r
      step: 1, stepTitle: 'Order information'},\r
    {key: 'recipient', header: 'Recipient name', required: true, step: 1},\r
    {key: 'shippingMethod', header: 'Shipping method', type: 'select', required: true,\r
      options: [{label: 'Courier', value: 'courier'}, {label: 'Post', value: 'post'}],\r
      step: 2, stepTitle: 'Shipping details'},\r
    {key: 'deliveryAddress', header: 'Delivery address', type: 'textarea', required: true, step: 2},\r
  ];\r
  readonly values = signal<CrudValues>({});\r
  readonly submitted = signal<CrudValues | null>(null);\r
  private readonly injector = inject(Injector);\r
  private readonly message = viewChild.required<ElementRef<HTMLParagraphElement>>('message');\r
\r
  save(record: CrudValues) {\r
    this.submitted.set(record);\r
    this.focusMessage();\r
  }\r
\r
  retry() {\r
    this.values.set({});\r
    this.submitted.set(null);\r
    this.focusMessage();\r
  }\r
\r
  private focusMessage() {\r
    afterNextRender({write: () => this.message().nativeElement.focus()}, {injector: this.injector});\r
  }\r
}\r
`,he=[{id:1,city:"تهران",status:"آمادهٔ ارسال"},{id:2,city:"رشت",status:"در مسیر"},{id:3,city:"شیراز",status:"تحویل شد"}],fe=[],ge=[{field:"city",header:"شهر مقصد",width:118},{field:"status",header:"وضعیت",width:90,filterable:!1}],ve=r=>r.id;function be(){const[r,s]=i.useState(!1),[t,a]=i.useState(()=>m()),o=r?fe:he,n=o.length===0?"هنوز مرسوله‌ای در منبع نیست. داده‌های نمونه را بازگردانید.":"هیچ مرسوله‌ای با این فیلتر پیدا نشد. فیلتر را تغییر دهید یا پاک کنید.";function l(){s(d=>!d),a(m())}return e.jsxs("div",{lang:"fa",dir:"rtl",style:{minInlineSize:0},children:[e.jsx("p",{children:"داده‌ها ساختگی‌اند. در فیلتر شهر مقصد، «رشت» را برای دیدن یک نتیجه و «تبریز» را برای دیدن حالت بی‌نتیجه وارد کنید."}),e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"var(--ui-space-2)"},children:[e.jsx(c,{variant:"secondary",onClick:l,children:r?"بازگرداندن داده‌های نمونه":"نمایش منبع خالی"}),e.jsx(c,{variant:"ghost",onClick:()=>a(m()),children:"پاک‌کردن فیلتر"})]}),e.jsxs("p",{role:"status",children:["تعداد ردیف‌های منبع: ",o.length.toLocaleString("fa")]}),e.jsx(g,{label:"مرسوله‌های نمونه",rows:o,columns:ge,rowKey:ve,filterable:!0,query:t,onQueryChange:a,emptyText:n})]})}const xe=`import {useState} from 'react';\r
import {BaftDataGrid, Button, defaultQuery, type BaftGridQuery, type DataGridColumn} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/data-grid.css';\r
\r
type Shipment = {id: number; city: string; status: string};\r
\r
const sampleRows: readonly Shipment[] = [\r
  {id: 1, city: 'تهران', status: 'آمادهٔ ارسال'},\r
  {id: 2, city: 'رشت', status: 'در مسیر'},\r
  {id: 3, city: 'شیراز', status: 'تحویل شد'},\r
];\r
const emptyRows: readonly Shipment[] = [];\r
const columns: readonly DataGridColumn<Shipment>[] = [\r
  {field: 'city', header: 'شهر مقصد', width: 118},\r
  {field: 'status', header: 'وضعیت', width: 90, filterable: false},\r
];\r
const rowKey = (row: Shipment) => row.id;\r
\r
export default function DataGridExample() {\r
  const [sourceEmpty, setSourceEmpty] = useState(false);\r
  const [query, setQuery] = useState<BaftGridQuery>(() => defaultQuery());\r
  const rows = sourceEmpty ? emptyRows : sampleRows;\r
  const emptyText = rows.length === 0\r
    ? 'هنوز مرسوله‌ای در منبع نیست. داده‌های نمونه را بازگردانید.'\r
    : 'هیچ مرسوله‌ای با این فیلتر پیدا نشد. فیلتر را تغییر دهید یا پاک کنید.';\r
\r
  function toggleSource() {\r
    setSourceEmpty(empty => !empty);\r
    setQuery(defaultQuery());\r
  }\r
\r
  return (\r
    <div lang="fa" dir="rtl" style={{minInlineSize: 0}}>\r
      <p>داده‌ها ساختگی‌اند. در فیلتر شهر مقصد، «رشت» را برای دیدن یک نتیجه و «تبریز» را برای دیدن حالت بی‌نتیجه وارد کنید.</p>\r
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 'var(--ui-space-2)'}}>\r
        <Button variant="secondary" onClick={toggleSource}>\r
          {sourceEmpty ? 'بازگرداندن داده‌های نمونه' : 'نمایش منبع خالی'}\r
        </Button>\r
        <Button variant="ghost" onClick={() => setQuery(defaultQuery())}>پاک‌کردن فیلتر</Button>\r
      </div>\r
      <p role="status">تعداد ردیف‌های منبع: {rows.length.toLocaleString('fa')}</p>\r
      <BaftDataGrid\r
        label="مرسوله‌های نمونه"\r
        rows={rows}\r
        columns={columns}\r
        rowKey={rowKey}\r
        filterable\r
        query={query}\r
        onQueryChange={setQuery}\r
        emptyText={emptyText}\r
      />\r
    </div>\r
  );\r
}\r
`,we=`import {Component, computed, signal} from '@angular/core';\r
import {BaftDataGridComponent, UiButtonComponent, defaultQuery, type BaftGridQuery, UiGridColumnDirective} from '../../angular';\r
\r
type Shipment = {id: number; city: string; status: string};\r
\r
const sampleRows: readonly Shipment[] = [\r
  {id: 1, city: 'تهران', status: 'آمادهٔ ارسال'},\r
  {id: 2, city: 'رشت', status: 'در مسیر'},\r
  {id: 3, city: 'شیراز', status: 'تحویل شد'},\r
];\r
const emptyRows: readonly Shipment[] = [];\r
\r
// Load styles/tokens.css globally. The Angular grid and button include their component styles.\r
@Component({\r
  selector: 'app-data-grid-example',\r
  standalone: true,\r
  imports: [BaftDataGridComponent, UiButtonComponent, UiGridColumnDirective],\r
  styles: [\`\r
    .list-filters { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2); }\r
    .list-filters select { font: inherit; color: var(--ui-text); background: var(--ui-surface);\r
      border: 1px solid var(--ui-control-border); border-radius: 999px; min-block-size: var(--ui-control-compact); padding-inline: var(--ui-space-2); }\r
    .list-filters select:focus-visible { outline: var(--ui-focus-width) solid var(--ui-primary); }\r
    .list-identity { display: flex; align-items: center; gap: var(--ui-space-2); }\r
    .list-identity svg { color: var(--ui-text-muted); flex: none; }\r
    .list-action { display: grid; place-items: center; margin-inline: auto; inline-size: var(--ui-control-touch); block-size: var(--ui-control-touch);\r
      color: var(--ui-text); background: transparent; border: 0; border-radius: 50%; }\r
    .list-action:hover, .list-action[aria-expanded=true] { background: var(--ui-surface-muted); }\r
    .list-details:not(:empty) { padding: var(--ui-space-3); background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }\r
  \`],\r
  template: \`\r
    <div lang="fa" dir="rtl" style="min-inline-size: 0">\r
      <p>داده‌ها ساختگی‌اند. در فیلتر شهر مقصد، «رشت» را برای دیدن یک نتیجه و «تبریز» را برای دیدن حالت بی‌نتیجه وارد کنید.</p>\r
      <div class="list-filters">\r
        <label>وضعیت\r
          <select #status [value]="query().filters['status'] || ''" (change)="filterStatus(status.value)">\r
            <option value="">همه وضعیت‌ها</option>\r
            @for (option of statuses; track option) { <option [value]="option">{{ option }}</option> }\r
          </select>\r
        </label>\r
        <button app-button class="list-source-toggle" variant="secondary" (click)="toggleSource()">\r
          {{ sourceEmpty() ? 'بازگرداندن داده‌های نمونه' : 'نمایش منبع خالی' }}\r
        </button>\r
        <button app-button variant="ghost" (click)="clearFilter()">پاک‌کردن فیلتر</button>\r
      </div>\r
      <p role="status">تعداد ردیف‌های منبع: {{ rows().length.toLocaleString('fa') }}</p>\r
      <ng-template #actions let-row>\r
        <button type="button" class="list-action" [attr.aria-label]="'جزئیات مرسولهٔ ' + row.city"\r
          [attr.aria-expanded]="details() === row" [attr.aria-controls]="detailsId" (click)="toggleDetails(row)">\r
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>\r
        </button>\r
      </ng-template>\r
      <baft-data-grid\r
        variant="list" locale="fa" sortable selectable [rowActions]="actions"\r
        label="مرسوله‌های نمونه"\r
        [rows]="rows()"\r
        [rowKey]="rowKey"\r
        filterable\r
        [(query)]="query"\r
        [emptyText]="emptyText()"\r
      >\r
        <ng-template uiGridColumn="city" header="شهر مقصد" [width]="144" let-row>\r
          <span class="list-identity">\r
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/></svg>\r
            {{ row.city }}\r
          </span>\r
        </ng-template>\r
        <ng-template uiGridColumn="status" header="وضعیت" [width]="120" [filterable]="false" let-row>{{ row.status }}</ng-template>\r
      </baft-data-grid>\r
      <div class="list-details" role="status" [id]="detailsId">@if (details(); as row) {\r
        <strong>مرسوله {{ row.id }}:</strong> {{ row.city }} · {{ row.status }}\r
      }</div>\r
    </div>\r
  \`,\r
})\r
export class DataGridExampleComponent {\r
  private static nextId = 0;\r
  readonly detailsId = \`baft-grid-example-details-\${DataGridExampleComponent.nextId++}\`;\r
  readonly statuses = sampleRows.map(row => row.status);\r
  readonly details = signal<Shipment | null>(null);\r
\r
  toggleDetails(row: Shipment) {\r
    this.details.update(current => current === row ? null : row);\r
  }\r
\r
  filterStatus(status: string) {\r
    this.details.set(null);\r
    this.query.update(query => ({...query, page: 0, filters: {...query.filters, status}}));\r
  }\r
  readonly rowKey = (row: Shipment) => row.id;\r
  readonly sourceEmpty = signal(false);\r
  readonly rows = computed(() => this.sourceEmpty() ? emptyRows : sampleRows);\r
  readonly query = signal<BaftGridQuery>(defaultQuery());\r
  readonly emptyText = computed(() => this.rows().length === 0\r
    ? 'هنوز مرسوله‌ای در منبع نیست. داده‌های نمونه را بازگردانید.'\r
    : 'هیچ مرسوله‌ای با این فیلتر پیدا نشد. فیلتر را تغییر دهید یا پاک کنید.');\r
\r
  toggleSource() {\r
    this.sourceEmpty.update(empty => !empty);\r
    this.clearFilter();\r
  }\r
\r
  clearFilter() {\r
    this.details.set(null);\r
    this.query.update(query => ({...query, page: 0, filters: {}}));\r
  }\r
}\r
`,Ce=[{id:1,city:"Tehran",status:"Ready to ship"},{id:2,city:"Rasht",status:"In transit"},{id:3,city:"Shiraz",status:"Delivered"}],Se=[],ke=[{field:"city",header:"Destination city",width:118},{field:"status",header:"Status",width:90,filterable:!1}],Te=r=>r.id;function ze(){const[r,s]=i.useState(!1),[t,a]=i.useState(()=>m()),o=r?Se:Ce,n=o.length===0?"The source has no shipments yet. Restore the sample data.":"No shipments match this filter. Change or clear the filter.";function l(){s(d=>!d),a(m())}return e.jsxs("div",{lang:"en",dir:"ltr",style:{minInlineSize:0},children:[e.jsx("p",{children:"In the destination city filter, enter “Rasht” for one result or “Tabriz” for no results."}),e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"var(--ui-space-2)"},children:[e.jsx(c,{variant:"secondary",onClick:l,children:r?"Restore sample data":"Show empty source"}),e.jsx(c,{variant:"ghost",onClick:()=>a(m()),children:"Clear filter"})]}),e.jsxs("p",{role:"status",children:["Source rows: ",o.length.toLocaleString("en")]}),e.jsx(g,{language:"en",label:"Sample shipments",rows:o,columns:ke,rowKey:Te,filterable:!0,query:t,onQueryChange:a,emptyText:n})]})}const Ae=`import {useState} from 'react';\r
import {BaftDataGrid, Button, defaultQuery, type BaftGridQuery, type DataGridColumn} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/data-grid.css';\r
\r
type Shipment = {id: number; city: string; status: string};\r
\r
const sampleRows: readonly Shipment[] = [\r
  {id: 1, city: 'Tehran', status: 'Ready to ship'},\r
  {id: 2, city: 'Rasht', status: 'In transit'},\r
  {id: 3, city: 'Shiraz', status: 'Delivered'},\r
];\r
const emptyRows: readonly Shipment[] = [];\r
const columns: readonly DataGridColumn<Shipment>[] = [\r
  {field: 'city', header: 'Destination city', width: 118},\r
  {field: 'status', header: 'Status', width: 90, filterable: false},\r
];\r
const rowKey = (row: Shipment) => row.id;\r
\r
export default function DataGridExample() {\r
  const [sourceEmpty, setSourceEmpty] = useState(false);\r
  const [query, setQuery] = useState<BaftGridQuery>(() => defaultQuery());\r
  const rows = sourceEmpty ? emptyRows : sampleRows;\r
  const emptyText = rows.length === 0\r
    ? 'The source has no shipments yet. Restore the sample data.'\r
    : 'No shipments match this filter. Change or clear the filter.';\r
\r
  function toggleSource() {\r
    setSourceEmpty(empty => !empty);\r
    setQuery(defaultQuery());\r
  }\r
\r
  return (\r
    <div lang="en" dir="ltr" style={{minInlineSize: 0}}>\r
      <p>In the destination city filter, enter “Rasht” for one result or “Tabriz” for no results.</p>\r
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 'var(--ui-space-2)'}}>\r
        <Button variant="secondary" onClick={toggleSource}>\r
          {sourceEmpty ? 'Restore sample data' : 'Show empty source'}\r
        </Button>\r
        <Button variant="ghost" onClick={() => setQuery(defaultQuery())}>Clear filter</Button>\r
      </div>\r
      <p role="status">Source rows: {rows.length.toLocaleString('en')}</p>\r
      <BaftDataGrid\r
        language="en" label="Sample shipments"\r
        rows={rows}\r
        columns={columns}\r
        rowKey={rowKey}\r
        filterable\r
        query={query}\r
        onQueryChange={setQuery}\r
        emptyText={emptyText}\r
      />\r
    </div>\r
  );\r
}\r
`,je=`import {Component, computed, signal} from '@angular/core';\r
import {BaftDataGridComponent, UiButtonComponent, defaultQuery, type BaftGridQuery, UiGridColumnDirective} from '../../angular';\r
\r
type Shipment = {id: number; city: string; status: string};\r
\r
const sampleRows: readonly Shipment[] = [\r
  {id: 1, city: 'Tehran', status: 'Ready to ship'},\r
  {id: 2, city: 'Rasht', status: 'In transit'},\r
  {id: 3, city: 'Shiraz', status: 'Delivered'},\r
];\r
const emptyRows: readonly Shipment[] = [];\r
\r
// Load styles/tokens.css globally. The Angular grid and button include their component styles.\r
@Component({\r
  selector: 'app-data-grid-example',\r
  standalone: true,\r
  imports: [BaftDataGridComponent, UiButtonComponent, UiGridColumnDirective],\r
  styles: [\`\r
    .list-filters { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2); }\r
    .list-filters select { font: inherit; color: var(--ui-text); background: var(--ui-surface);\r
      border: 1px solid var(--ui-control-border); border-radius: 999px; min-block-size: var(--ui-control-compact); padding-inline: var(--ui-space-2); }\r
    .list-filters select:focus-visible { outline: var(--ui-focus-width) solid var(--ui-primary); }\r
    .list-identity { display: flex; align-items: center; gap: var(--ui-space-2); }\r
    .list-identity svg { color: var(--ui-text-muted); flex: none; }\r
    .list-action { display: grid; place-items: center; margin-inline: auto; inline-size: var(--ui-control-touch); block-size: var(--ui-control-touch);\r
      color: var(--ui-text); background: transparent; border: 0; border-radius: 50%; }\r
    .list-action:hover, .list-action[aria-expanded=true] { background: var(--ui-surface-muted); }\r
    .list-details:not(:empty) { padding: var(--ui-space-3); background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }\r
  \`],\r
  template: \`\r
    <div lang="en" dir="ltr" style="min-inline-size: 0">\r
      <p>In the destination city filter, enter “Rasht” for one result or “Tabriz” for no results.</p>\r
      <div class="list-filters">\r
        <label>Status\r
          <select #status [value]="query().filters['status'] || ''" (change)="filterStatus(status.value)">\r
            <option value="">All statuses</option>\r
            @for (option of statuses; track option) { <option [value]="option">{{ option }}</option> }\r
          </select>\r
        </label>\r
        <button app-button class="list-source-toggle" variant="secondary" (click)="toggleSource()">\r
          {{ sourceEmpty() ? 'Restore sample data' : 'Show empty source' }}\r
        </button>\r
        <button app-button variant="ghost" (click)="clearFilter()">Clear filter</button>\r
      </div>\r
      <p role="status">Source rows: {{ rows().length.toLocaleString('en') }}</p>\r
      <ng-template #actions let-row>\r
        <button type="button" class="list-action" [attr.aria-label]="'Shipment details for ' + row.city"\r
          [attr.aria-expanded]="details() === row" [attr.aria-controls]="detailsId" (click)="toggleDetails(row)">\r
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>\r
        </button>\r
      </ng-template>\r
      <baft-data-grid\r
        variant="list" locale="en" sortable selectable [rowActions]="actions"\r
        label="Sample shipments"\r
        [rows]="rows()"\r
        [rowKey]="rowKey"\r
        filterable\r
        [(query)]="query"\r
        [emptyText]="emptyText()"\r
      >\r
        <ng-template uiGridColumn="city" header="Destination city" [width]="144" let-row>\r
          <span class="list-identity">\r
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/></svg>\r
            {{ row.city }}\r
          </span>\r
        </ng-template>\r
        <ng-template uiGridColumn="status" header="Status" [width]="120" [filterable]="false" let-row>{{ row.status }}</ng-template>\r
      </baft-data-grid>\r
      <div class="list-details" role="status" [id]="detailsId">@if (details(); as row) {\r
        <strong>Shipment {{ row.id }}:</strong> {{ row.city }} · {{ row.status }}\r
      }</div>\r
    </div>\r
  \`,\r
})\r
export class DataGridExampleComponent {\r
  private static nextId = 0;\r
  readonly detailsId = \`baft-grid-example-details-\${DataGridExampleComponent.nextId++}\`;\r
  readonly statuses = sampleRows.map(row => row.status);\r
  readonly details = signal<Shipment | null>(null);\r
\r
  toggleDetails(row: Shipment) {\r
    this.details.update(current => current === row ? null : row);\r
  }\r
\r
  filterStatus(status: string) {\r
    this.details.set(null);\r
    this.query.update(query => ({...query, page: 0, filters: {...query.filters, status}}));\r
  }\r
  readonly rowKey = (row: Shipment) => row.id;\r
  readonly sourceEmpty = signal(false);\r
  readonly rows = computed(() => this.sourceEmpty() ? emptyRows : sampleRows);\r
  readonly query = signal<BaftGridQuery>(defaultQuery());\r
  readonly emptyText = computed(() => this.rows().length === 0\r
    ? 'The source has no shipments yet. Restore the sample data.'\r
    : 'No shipments match this filter. Change or clear the filter.');\r
\r
  toggleSource() {\r
    this.sourceEmpty.update(empty => !empty);\r
    this.clearFilter();\r
  }\r
\r
  clearFilter() {\r
    this.details.set(null);\r
    this.query.update(query => ({...query, page: 0, filters: {}}));\r
  }\r
}\r
`,h=[{minQuantity:1,unitPrice:12e4},{minQuantity:10,unitPrice:11e4},{minQuantity:50,unitPrice:98e3}],Ee=new Intl.NumberFormat("fa-IR"),Me=r=>`${Ee.format(r)} تومان`;function Pe(){const[r,s]=i.useState(!1);return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("p",{children:"قیمت نمونهٔ هر بسته کاغذ، بر اساس تعداد سفارش"}),e.jsx(b,{tiers:h,unitName:"بسته",limit:r?h.length:2,formatPrice:Me}),e.jsx(c,{variant:"secondary","aria-pressed":r,onClick:()=>s(t=>!t),children:"نمایش همهٔ پله‌ها"})]})}const Ne=`import {useState} from 'react';\r
import {Button, PriceTierDisplay, type PriceTier} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/pattern-price-tier.css';\r
\r
const tiers: readonly PriceTier[] = [\r
  {minQuantity: 1, unitPrice: 120_000},\r
  {minQuantity: 10, unitPrice: 110_000},\r
  {minQuantity: 50, unitPrice: 98_000},\r
];\r
const number = new Intl.NumberFormat('fa-IR');\r
const formatPrice = (value: number) => \`\${number.format(value)} تومان\`;\r
\r
export default function PriceTierExample() {\r
  const [showAll, setShowAll] = useState(false);\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <p>قیمت نمونهٔ هر بسته کاغذ، بر اساس تعداد سفارش</p>\r
      <PriceTierDisplay tiers={tiers} unitName="بسته" limit={showAll ? tiers.length : 2} formatPrice={formatPrice} />\r
      <Button variant="secondary" aria-pressed={showAll} onClick={() => setShowAll(visible => !visible)}>\r
        نمایش همهٔ پله‌ها\r
      </Button>\r
    </div>\r
  );\r
}\r
`,Re=`import {Component, signal} from '@angular/core';\r
import {PriceTierDisplayComponent, UiButtonComponent, type PriceTier} from '../../angular';\r
\r
const number = new Intl.NumberFormat('fa-IR');\r
\r
// Load styles/tokens.css and styles/pattern-price-tier.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-price-tier-example',\r
  standalone: true,\r
  imports: [PriceTierDisplayComponent, UiButtonComponent],\r
  host: {lang: 'fa', dir: 'rtl'},\r
  template: \`\r
    <p>قیمت نمونهٔ هر بسته کاغذ، بر اساس تعداد سفارش</p>\r
    <app-price-tier-display [tiers]="tiers" unitName="بسته"\r
      [limit]="showAll() ? tiers.length : 2" [formatPrice]="formatPrice" />\r
    <button app-button variant="secondary" [attr.aria-pressed]="showAll()" (click)="showAll.set(!showAll())">\r
      نمایش همهٔ پله‌ها\r
    </button>\r
  \`,\r
})\r
export class PriceTierExampleComponent {\r
  readonly showAll = signal(false);\r
  readonly tiers: readonly PriceTier[] = [\r
    {minQuantity: 1, unitPrice: 120_000},\r
    {minQuantity: 10, unitPrice: 110_000},\r
    {minQuantity: 50, unitPrice: 98_000},\r
  ];\r
  readonly formatPrice = (value: number) => \`\${number.format(value)} تومان\`;\r
}\r
`,f=[{minQuantity:1,unitPrice:12e4},{minQuantity:10,unitPrice:11e4},{minQuantity:50,unitPrice:98e3}],qe=new Intl.NumberFormat("en"),Fe=r=>`${qe.format(r)} tomans`;function Le(){const[r,s]=i.useState(!1);return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("p",{children:"Sample price per pack of paper by order quantity"}),e.jsx(b,{locale:"en",tiers:f,unitName:"pk.",limit:r?f.length:2,formatPrice:Fe}),e.jsx(c,{variant:"secondary","aria-pressed":r,onClick:()=>s(t=>!t),children:"Show all tiers"})]})}const De=`import {useState} from 'react';\r
import {Button, PriceTierDisplay, type PriceTier} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/pattern-price-tier.css';\r
\r
const tiers: readonly PriceTier[] = [\r
  {minQuantity: 1, unitPrice: 120_000},\r
  {minQuantity: 10, unitPrice: 110_000},\r
  {minQuantity: 50, unitPrice: 98_000},\r
];\r
const number = new Intl.NumberFormat('en');\r
const formatPrice = (value: number) => \`\${number.format(value)} tomans\`;\r
\r
export default function PriceTierExample() {\r
  const [showAll, setShowAll] = useState(false);\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <p>Sample price per pack of paper by order quantity</p>\r
      <PriceTierDisplay locale="en" tiers={tiers} unitName="pk." limit={showAll ? tiers.length : 2} formatPrice={formatPrice} />\r
      <Button variant="secondary" aria-pressed={showAll} onClick={() => setShowAll(visible => !visible)}>\r
        Show all tiers\r
      </Button>\r
    </div>\r
  );\r
}\r
`,Ie=`import {Component, signal} from '@angular/core';\r
import {PriceTierDisplayComponent, UiButtonComponent, type PriceTier} from '../../angular';\r
\r
const number = new Intl.NumberFormat('en');\r
\r
// Load styles/tokens.css and styles/pattern-price-tier.css globally in the host application.\r
@Component({\r
  selector: 'app-docs-price-tier-example',\r
  standalone: true,\r
  imports: [PriceTierDisplayComponent, UiButtonComponent],\r
  host: {lang: 'en', dir: 'ltr'},\r
  template: \`\r
    <p>Sample price per pack of paper by order quantity</p>\r
    <app-price-tier-display locale="en" [tiers]="tiers" unitName="pk."\r
      [limit]="showAll() ? tiers.length : 2" [formatPrice]="formatPrice" />\r
    <button app-button variant="secondary" [attr.aria-pressed]="showAll()" (click)="showAll.set(!showAll())">\r
      Show all tiers\r
    </button>\r
  \`,\r
})\r
export class PriceTierExampleComponent {\r
  readonly showAll = signal(false);\r
  readonly tiers: readonly PriceTier[] = [\r
    {minQuantity: 1, unitPrice: 120_000},\r
    {minQuantity: 10, unitPrice: 110_000},\r
    {minQuantity: 50, unitPrice: 98_000},\r
  ];\r
  readonly formatPrice = (value: number) => \`\${number.format(value)} tomans\`;\r
}\r
`;function p(r,s,t,a,o,n){return{preview:e.jsx("div",{className:"ref-docs-data-example",children:e.jsx(r,{})}),snippets:[{framework:"React",code:s},{framework:"Angular",code:t}],english:{preview:e.jsx("div",{className:"ref-docs-data-example",lang:"en",dir:"ltr",children:e.jsx(a,{})}),snippets:[{framework:"React",code:o},{framework:"Angular",code:n}]}}}const Be={"data-grid":{usage:e.jsx(e.Fragment,{children:"از گرید برای نمایش ردیف‌هایی استفاده کنید که کاربر می‌تواند آن‌ها را فیلتر یا مرتب کند. خالی بودن منبع با خالی بودن نتیجهٔ فیلتر فرق دارد: در حالت اول باید داده اضافه شود؛ در حالت دوم تغییر یا پاک کردن فیلتر کافی است."}),example:p(be,xe,we,ze,Ae,je),api:[{name:"rows / columns / rowKey",values:"T[] / DataGridColumn<T>[] / (row) => key",description:"ردیف‌های منبع، ستون‌های قابل نمایش و کلید یکتای پایدار هر ردیف را مشخص کنید.",descriptionEn:"Provide the source rows, the columns to display and a stable, unique key for each row."},{name:"query / onQueryChange",values:"BaftGridQuery / callback",description:"وضعیت فیلتر، مرتب‌سازی و صفحه را در برنامه نگه دارید. در حالت سمت کاربر، گرید خودش ردیف‌های ورودی را فیلتر می‌کند.",descriptionEn:"Keep filters, sort order and pagination in application state. In client-side mode, the grid filters the supplied rows itself."},{name:"emptyText",values:"string",description:"در حالت بدون ردیفِ قابل نمایش استفاده می‌شود. متن پیام را با توجه به خالی بودن منبع یا فعال بودن فیلتر تعیین کنید.",descriptionEn:"Shown when there are no rows to display. Use different messages for an empty source and a filter that matches no rows."}],accessibility:"عنوان گرید و ستون‌ها را مشخص کنید. علت خالی بودن جدول و راه برگشت را با متن توضیح دهید؛ رنگ به‌تنهایی کافی نیست."},"crud-table":{usage:"از جدول مدیریت رکوردها برای یافتن، مرتب‌کردن و اجرای عملیات روی ردیف‌ها استفاده کنید. عملیات روی رکورد در برنامهٔ میزبان انجام می‌شود، نه در جدول.",example:p(J,_,Y,se,ae,oe),api:[{name:"rows / columns / rowKey",values:"T[] / CrudColumn<T>[] / (row) => key",description:"ستون‌ها دادهٔ قابل مشاهده و جست‌وجو را مشخص می‌کنند؛ هر رکورد کلید ثابت خودش را دارد.",descriptionEn:"Columns define which data users can see and search. Give each record a stable key."},{name:"actions / onAction",values:"CrudAction<T>[] / (id, row) => void",description:"شناسهٔ عملیات و رکورد مربوط به آن را در برنامه دریافت کنید. امکان نمایش یا غیرفعال کردن هر عملیات برای هر ردیف وجود دارد.",descriptionEn:"The handler receives the action ID and the target row. You can show, hide or disable each action per row."}],accessibility:"برای ستون‌ها و عملیات نام قابل فهم انتخاب کنید. از دکمهٔ عنوان ستون برای مرتب‌سازی استفاده کنید؛ وضعیت ترتیب روی همان ستون مشخص می‌شود."},"crud-form":{usage:e.jsx(e.Fragment,{children:"برای ساخت یا ویرایش رکوردی که فیلدهایش در یک صفحه جا می‌گیرند، فرم را از تعریف فیلدها بسازید. در نمونه، «ذخیره» را بزنید تا خطاهای فرم یا مدل ثبت‌شده را ببینید؛ داده‌ای به سرور فرستاده نمی‌شود."}),example:p(I,B,V,G,Q,$),frameworkApi:y(!1),accessibility:"عنوان هر فیلد و واحد داده را روشن بنویسید. متن خطا را کنار همان فیلد نگه دارید تا هم علت خطا و هم فیلد مربوط به آن مشخص باشند."},"crud-wizard":{usage:e.jsx(e.Fragment,{children:"وقتی رکورد چند بخش دارد، فیلدهای مرتبط را در یک مرحله قرار دهید. «بعدی» مرحلهٔ جاری را اعتبارسنجی می‌کند و «قبلی» به مرحلهٔ پیش برمی‌گردد. «ذخیره» همهٔ مرحله‌های قابل‌نمایش را بررسی می‌کند و اگر خطایی باشد به نخستین مرحلهٔ نامعتبر برمی‌گردد."}),example:p(le,de,ce,pe,me,ye),frameworkApi:y(!0),accessibility:"عنوان مرحله را از روی فیلدهای همان مرحله انتخاب کنید. کاربر باید بتواند با صفحه‌کلید جلو و عقب برود و خطاهای متنی را در مرحلهٔ مربوط ببیند."},"price-tier-display":{usage:"وقتی قیمت هر واحد به تعداد سفارش وابسته است، آستانه و قیمت هر پله را کنار هم نمایش دهید. در نمونه به‌طور پیش‌فرض دو پله دیده می‌شود و می‌توانید هر سه را باز کنید.",example:p(Pe,Ne,Re,Le,De,Ie),api:[{name:"tiers / limit",values:"PriceTier[] / number",description:"پله‌ها را از کمترین آستانه به بیشترین بدهید. limit فقط تعداد سطرهای قابل مشاهده را محدود می‌کند و قیمت سفارش را محاسبه نمی‌کند.",descriptionEn:"Order tiers from the lowest quantity threshold to the highest. The limit only caps the number of visible rows; it does not calculate the order price."},{name:"unitName / formatPrice",values:"string / (value) => string",description:"واحد تعداد و واحد پول را جداگانه مشخص کنید؛ در نمونه به‌ترتیب بسته و تومان‌اند.",descriptionEn:"Specify the quantity unit and currency separately. The example uses packs and tomans, respectively."}],accessibility:"آستانه و قیمت در فهرست توصیفی جفت می‌شوند. واحد قیمت را با متن مشخص کنید و امکان دیدن پله‌های پنهان را در اختیار کاربر بگذارید."},"audit-log-table":{usage:"برای مرور سوابق فعالیت از جدول ممیزی استفاده کنید. داده‌های نمونه واقعی نیستند؛ ستون‌های تکمیلی را می‌توان برای بررسی دقیق‌تر نمایش داد.",example:p(E,M,P,q,F,L),api:[{name:"entries",values:"AuditLogEntry[]",description:"عملیات، کاربر، زمان و نتیجه را از منبع سوابق به جدول بدهید. جدول خودش داده‌ای از سرور نمی‌گیرد.",descriptionEn:"Supply the action, user, timestamp and outcome from your audit log. The table does not fetch records from a server."},{name:"managementMode / showLevel",values:"boolean / boolean",description:"اولی فضای کاری و نتیجه و دومی سطح رویداد را نمایش می‌دهد. حالت مدیریت فقط نمایش ستون‌ها را تغییر می‌دهد؛ کنترل دسترسی همچنان بر عهدهٔ برنامه است.",descriptionEn:"Use managementMode to show the workspace and outcome, and showLevel to show the event level. Management mode only changes column visibility. Your app must still enforce access controls."}],accessibility:"سطح و نتیجهٔ رویداد را با متن بخوانید، نه فقط با رنگ. اگر عرض کافی نیست، جدول را در ناحیه‌ای قابل اسکرول نگه دارید تا بقیهٔ صفحه جابه‌جا نشود."}};function Je({id:r}){return e.jsx(z,{guide:Be[r]})}export{Je as default};
