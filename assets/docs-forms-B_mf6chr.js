import{r as o,j as e,I as m,U as F,S as k,T as S,F as d,B as E}from"./index-Co7Claz1.js";import{e as b}from"./docs-extra-72BvVgpj.js";import{m as y}from"./docs-more-BnvCz1cM.js";import{c as T}from"./docs-compact-components-DdSSvfUu.js";import{D as N}from"./docs-component-guide-DMRLPQ9s.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{c as I,b as j,a as M,B}from"./lookup-C6FQTn-X.js";import{P as L,b as U}from"./crud-DSJO00-z.js";import"./progress-ring-By1YTm3w.js";import"./progress-ring-HwDpDtmh.js";import"./control-locale-BDvF_iUQ.js";import"./tooltip-jg6J17f7.js";import"./tooltip-CaOK0ejC.js";import"./copy-button-Cp6jMnNq.js";import"./messages-CLo2Nvjs.js";import"./number-stepper-DShgJdHS.js";import"./clipboard-eHCfDiAZ.js";import"./tabs-y6sIbNcw.js";import"./tabs-DDIEm6ar.js";import"./format-C-ECBABG.js";import"./table-model-BTksKqqT.js";import"./numeric-format-CBE_Wl02.js";function R(){const t=o.useId(),[r,n]=o.useState("");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("label",{htmlFor:t,children:"نام گیرنده"}),e.jsx(m,{id:t,type:"text",dir:"auto",value:r,onChange:a=>n(a.currentTarget.value)}),e.jsxs("p",{role:"status",children:["نام واردشده: ",e.jsx("bdi",{children:r.trim()||"هنوز وارد نشده"})]})]})}const w=`import {useId, useState} from 'react';\r
import {Input} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
export default function InputExample() {\r
  const id = useId();\r
  const [name, setName] = useState('');\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <label htmlFor={id}>نام گیرنده</label>\r
      <Input id={id} type="text" dir="auto" value={name} onChange={event => setName(event.currentTarget.value)} />\r
      <p role="status">نام واردشده: <bdi>{name.trim() || 'هنوز وارد نشده'}</bdi></p>\r
    </div>\r
  );\r
}\r
`,D=`import {Component, signal} from '@angular/core';\r
import {UiInputComponent} from '../../angular';\r
\r
// Load styles/tokens.css globally. UiInputComponent includes its own control styles.\r
@Component({\r
  selector: 'app-docs-input-example',\r
  standalone: true,\r
  imports: [UiInputComponent],\r
  host: {lang: 'fa', dir: 'rtl'},\r
  template: \`\r
    <label>\r
      نام گیرنده\r
      <input app-input type="text" dir="auto" style="box-sizing: border-box"\r
        [value]="name()" (input)="updateName($event)" />\r
    </label>\r
    <p role="status">نام واردشده: <bdi>{{ name().trim() || 'هنوز وارد نشده' }}</bdi></p>\r
  \`,\r
})\r
export class InputExampleComponent {\r
  readonly name = signal('');\r
\r
  updateName(event: Event) {\r
    if (event.currentTarget instanceof HTMLInputElement) {\r
      this.name.set(event.currentTarget.value);\r
    }\r
  }\r
}\r
`;function K(){const t=o.useId(),[r,n]=o.useState("");return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("label",{htmlFor:t,children:"Recipient name"}),e.jsx(m,{id:t,type:"text",dir:"auto",value:r,onChange:a=>n(a.currentTarget.value)}),e.jsxs("p",{role:"status",children:["Name entered: ",e.jsx("bdi",{children:r.trim()||"Not entered yet"})]})]})}const A=`import {useId, useState} from 'react';\r
import {Input} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
export default function InputExample() {\r
  const id = useId();\r
  const [name, setName] = useState('');\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <label htmlFor={id}>Recipient name</label>\r
      <Input id={id} type="text" dir="auto" value={name} onChange={event => setName(event.currentTarget.value)} />\r
      <p role="status">Name entered: <bdi>{name.trim() || 'Not entered yet'}</bdi></p>\r
    </div>\r
  );\r
}\r
`,$=`import {Component, signal} from '@angular/core';\r
import {UiInputComponent} from '../../angular';\r
\r
// Load styles/tokens.css globally. UiInputComponent includes its own control styles.\r
@Component({\r
  selector: 'app-docs-input-example-en',\r
  standalone: true,\r
  imports: [UiInputComponent],\r
  host: {lang: 'en', dir: 'ltr'},\r
  template: \`\r
    <label>\r
      Recipient name\r
      <input app-input type="text" dir="auto" style="box-sizing: border-box"\r
        [value]="name()" (input)="updateName($event)" />\r
    </label>\r
    <p role="status">Name entered: <bdi>{{ name().trim() || 'Not entered yet' }}</bdi></p>\r
  \`,\r
})\r
export class InputEnglishExampleComponent {\r
  readonly name = signal('');\r
\r
  updateName(event: Event) {\r
    if (event.currentTarget instanceof HTMLInputElement) {\r
      this.name.set(event.currentTarget.value);\r
    }\r
  }\r
}\r
`,x=120;function O(){const t=o.useId(),[r,n]=o.useState("");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("label",{htmlFor:t,children:"یادداشت سفارش"}),e.jsx(F,{id:t,"aria-describedby":`${t}-count`,rows:3,maxLength:x,value:r,onChange:a=>n(a.currentTarget.value)}),e.jsxs("p",{id:`${t}-count`,role:"status",children:["تعداد نویسه‌ها: ",r.length.toLocaleString("fa")," از ",x.toLocaleString("fa")]})]})}const G=`import {useId, useState} from 'react';\r
import {Textarea} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
const maxLength = 120;\r
\r
export default function TextareaExample() {\r
  const id = useId();\r
  const [note, setNote] = useState('');\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <label htmlFor={id}>یادداشت سفارش</label>\r
      <Textarea\r
        id={id}\r
        aria-describedby={\`\${id}-count\`}\r
        rows={3}\r
        maxLength={maxLength}\r
        value={note}\r
        onChange={event => setNote(event.currentTarget.value)}\r
      />\r
      <p id={\`\${id}-count\`} role="status">\r
        تعداد نویسه‌ها: {note.length.toLocaleString('fa')} از {maxLength.toLocaleString('fa')}\r
      </p>\r
    </div>\r
  );\r
}\r
`,z=`import {Component, signal} from '@angular/core';\r
import {UiInputComponent} from '../../angular';\r
\r
// Load styles/tokens.css globally. UiInputComponent includes its own control styles.\r
@Component({\r
  selector: 'app-docs-textarea-example',\r
  standalone: true,\r
  imports: [UiInputComponent],\r
  host: {lang: 'fa', dir: 'rtl'},\r
  template: \`\r
    <label>\r
      یادداشت سفارش\r
      <textarea app-input rows="3" aria-describedby="baft-docs-angular-note-count"\r
        style="box-sizing: border-box" [maxLength]="maxLength" [value]="note()"\r
        (input)="updateNote($event)"></textarea>\r
    </label>\r
    <p id="baft-docs-angular-note-count" role="status">\r
      تعداد نویسه‌ها: {{ note().length.toLocaleString('fa') }} از {{ maxLength.toLocaleString('fa') }}\r
    </p>\r
  \`,\r
})\r
export class TextareaExampleComponent {\r
  readonly maxLength = 120;\r
  readonly note = signal('');\r
\r
  updateNote(event: Event) {\r
    if (event.currentTarget instanceof HTMLTextAreaElement) {\r
      this.note.set(event.currentTarget.value);\r
    }\r
  }\r
}\r
`,v=120;function P(){const t=o.useId(),[r,n]=o.useState("");return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("label",{htmlFor:t,children:"Order note"}),e.jsx(F,{id:t,"aria-describedby":`${t}-count`,rows:3,maxLength:v,value:r,onChange:a=>n(a.currentTarget.value)}),e.jsxs("p",{id:`${t}-count`,role:"status",children:["Characters: ",r.length.toLocaleString("en-US")," of ",v.toLocaleString("en-US")]})]})}const q=`import {useId, useState} from 'react';\r
import {Textarea} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
const maxLength = 120;\r
\r
export default function TextareaExample() {\r
  const id = useId();\r
  const [note, setNote] = useState('');\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <label htmlFor={id}>Order note</label>\r
      <Textarea\r
        id={id}\r
        aria-describedby={\`\${id}-count\`}\r
        rows={3}\r
        maxLength={maxLength}\r
        value={note}\r
        onChange={event => setNote(event.currentTarget.value)}\r
      />\r
      <p id={\`\${id}-count\`} role="status">\r
        Characters: {note.length.toLocaleString('en-US')} of {maxLength.toLocaleString('en-US')}\r
      </p>\r
    </div>\r
  );\r
}\r
`,V=`import {Component, signal} from '@angular/core';\r
import {UiInputComponent} from '../../angular';\r
\r
// Load styles/tokens.css globally. UiInputComponent includes its own control styles.\r
@Component({\r
  selector: 'app-docs-textarea-example-en',\r
  standalone: true,\r
  imports: [UiInputComponent],\r
  host: {lang: 'en', dir: 'ltr'},\r
  template: \`\r
    <label>\r
      Order note\r
      <textarea app-input rows="3" aria-describedby="baft-docs-angular-note-count"\r
        style="box-sizing: border-box" [maxLength]="maxLength" [value]="note()"\r
        (input)="updateNote($event)"></textarea>\r
    </label>\r
    <p id="baft-docs-angular-note-count" role="status">\r
      Characters: {{ note().length.toLocaleString('en-US') }} of {{ maxLength.toLocaleString('en-US') }}\r
    </p>\r
  \`,\r
})\r
export class TextareaEnglishExampleComponent {\r
  readonly maxLength = 120;\r
  readonly note = signal('');\r
\r
  updateNote(event: Event) {\r
    if (event.currentTarget instanceof HTMLTextAreaElement) {\r
      this.note.set(event.currentTarget.value);\r
    }\r
  }\r
}\r
`;function H(){const t=o.useId(),[r,n]=o.useState("normal");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("label",{htmlFor:t,children:"روش ارسال"}),e.jsxs(k,{id:t,value:r,onChange:a=>n(a.currentTarget.value),children:[e.jsx("option",{value:"normal",children:"ارسال عادی"}),e.jsx("option",{value:"express",children:"ارسال سریع"})]}),e.jsxs("p",{role:"status",children:["روش انتخاب‌شده: ",r==="express"?"ارسال سریع":"ارسال عادی"]})]})}const Q=`import {useId, useState} from 'react';\r
import {Select} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
export default function SelectExample() {\r
  const id = useId();\r
  const [method, setMethod] = useState('normal');\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <label htmlFor={id}>روش ارسال</label>\r
      <Select id={id} value={method} onChange={event => setMethod(event.currentTarget.value)}>\r
        <option value="normal">ارسال عادی</option>\r
        <option value="express">ارسال سریع</option>\r
      </Select>\r
      <p role="status">روش انتخاب‌شده: {method === 'express' ? 'ارسال سریع' : 'ارسال عادی'}</p>\r
    </div>\r
  );\r
}\r
`,_=`import {Component, signal} from '@angular/core';\r
import {UiSelectDirective} from '../../angular';\r
\r
// Load styles/tokens.css and styles/angular-controls.css globally for app-select.\r
// In a shared host, styles/react.css styles the React examples, not app-select.\r
@Component({\r
  selector: 'app-docs-select-example',\r
  standalone: true,\r
  imports: [UiSelectDirective],\r
  host: {lang: 'fa', dir: 'rtl'},\r
  template: \`\r
    <label>\r
      روش ارسال\r
      <select #shipping app-select [value]="method()" (change)="method.set(shipping.value)">\r
        <option value="normal">ارسال عادی</option>\r
        <option value="express">ارسال سریع</option>\r
      </select>\r
    </label>\r
    <p role="status">روش انتخاب‌شده: {{ method() === 'express' ? 'ارسال سریع' : 'ارسال عادی' }}</p>\r
  \`,\r
})\r
export class SelectExampleComponent {\r
  readonly method = signal('normal');\r
}\r
`;function Y(){const t=o.useId(),[r,n]=o.useState("normal");return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("label",{htmlFor:t,children:"Shipping method"}),e.jsxs(k,{id:t,value:r,onChange:a=>n(a.currentTarget.value),children:[e.jsx("option",{value:"normal",children:"Standard shipping"}),e.jsx("option",{value:"express",children:"Express shipping"})]}),e.jsxs("p",{role:"status",children:["Selected method: ",r==="express"?"Express shipping":"Standard shipping"]})]})}const J=`import {useId, useState} from 'react';\r
import {Select} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
export default function SelectExample() {\r
  const id = useId();\r
  const [method, setMethod] = useState('normal');\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <label htmlFor={id}>Shipping method</label>\r
      <Select id={id} value={method} onChange={event => setMethod(event.currentTarget.value)}>\r
        <option value="normal">Standard shipping</option>\r
        <option value="express">Express shipping</option>\r
      </Select>\r
      <p role="status">Selected method: {method === 'express' ? 'Express shipping' : 'Standard shipping'}</p>\r
    </div>\r
  );\r
}\r
`,W=`import {Component, signal} from '@angular/core';\r
import {UiSelectDirective} from '../../angular';\r
\r
// Load styles/tokens.css and styles/angular-controls.css globally for app-select.\r
// In a shared host, styles/react.css styles the React examples, not app-select.\r
@Component({\r
  selector: 'app-docs-select-example-en',\r
  standalone: true,\r
  imports: [UiSelectDirective],\r
  host: {lang: 'en', dir: 'ltr'},\r
  template: \`\r
    <label>\r
      Shipping method\r
      <select #shipping app-select [value]="method()" (change)="method.set(shipping.value)">\r
        <option value="normal">Standard shipping</option>\r
        <option value="express">Express shipping</option>\r
      </select>\r
    </label>\r
    <p role="status">Selected method: {{ method() === 'express' ? 'Express shipping' : 'Standard shipping' }}</p>\r
  \`,\r
})\r
export class SelectEnglishExampleComponent {\r
  readonly method = signal('normal');\r
}\r
`;function X(){const[t,r]=o.useState(!1);return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsxs("label",{children:[e.jsx(S,{type:"checkbox",checked:t,onChange:n=>r(n.currentTarget.checked)})," ","دریافت اعلان سفارش"]}),e.jsx("p",{role:"status",children:t?"اعلان سفارش روشن است.":"اعلان سفارش خاموش است."})]})}const Z=`import {useState} from 'react';\r
import {Choice} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
export default function ChoiceExample() {\r
  const [checked, setChecked] = useState(false);\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <label>\r
        <Choice type="checkbox" checked={checked} onChange={event => setChecked(event.currentTarget.checked)} />{' '}\r
        دریافت اعلان سفارش\r
      </label>\r
      <p role="status">{checked ? 'اعلان سفارش روشن است.' : 'اعلان سفارش خاموش است.'}</p>\r
    </div>\r
  );\r
}\r
`,ee=`import {Component, signal} from '@angular/core';\r
import {UiChoiceDirective} from '../../angular';\r
\r
// Load styles/tokens.css and styles/angular-controls.css globally for app-choice.\r
// styles/react.css also supplies its accent color in a shared host.\r
@Component({\r
  selector: 'app-docs-choice-example',\r
  standalone: true,\r
  imports: [UiChoiceDirective],\r
  host: {lang: 'fa', dir: 'rtl'},\r
  template: \`\r
    <label>\r
      <input #alerts app-choice type="checkbox" [checked]="checked()" (change)="checked.set(alerts.checked)" />\r
      دریافت اعلان سفارش\r
    </label>\r
    <p role="status">{{ checked() ? 'اعلان سفارش روشن است.' : 'اعلان سفارش خاموش است.' }}</p>\r
  \`,\r
})\r
export class ChoiceExampleComponent {\r
  readonly checked = signal(false);\r
}\r
`;function te(){const[t,r]=o.useState(!1);return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsxs("label",{children:[e.jsx(S,{type:"checkbox",checked:t,onChange:n=>r(n.currentTarget.checked)})," ","Receive order notifications"]}),e.jsx("p",{role:"status",children:t?"Order notifications are on.":"Order notifications are off."})]})}const re=`import {useState} from 'react';\r
import {Choice} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
export default function ChoiceExample() {\r
  const [checked, setChecked] = useState(false);\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <label>\r
        <Choice type="checkbox" checked={checked} onChange={event => setChecked(event.currentTarget.checked)} />{' '}\r
        Receive order notifications\r
      </label>\r
      <p role="status">{checked ? 'Order notifications are on.' : 'Order notifications are off.'}</p>\r
    </div>\r
  );\r
}\r
`,ne=`import {Component, signal} from '@angular/core';\r
import {UiChoiceDirective} from '../../angular';\r
\r
// Load styles/tokens.css and styles/angular-controls.css globally for app-choice.\r
// styles/react.css also supplies its accent color in a shared host.\r
@Component({\r
  selector: 'app-docs-choice-example-en',\r
  standalone: true,\r
  imports: [UiChoiceDirective],\r
  host: {lang: 'en', dir: 'ltr'},\r
  template: \`\r
    <label>\r
      <input #alerts app-choice type="checkbox" [checked]="checked()" (change)="checked.set(alerts.checked)" />\r
      Receive order notifications\r
    </label>\r
    <p role="status">{{ checked() ? 'Order notifications are on.' : 'Order notifications are off.' }}</p>\r
  \`,\r
})\r
export class ChoiceEnglishExampleComponent {\r
  readonly checked = signal(false);\r
}\r
`;function oe(){const t=o.useId(),r=o.useRef(null),[n,a]=o.useState(""),[h,p]=o.useState(""),[u,c]=o.useState("");function g(i){a(i),c(""),i.trim()&&p("")}function f(i){i.preventDefault();const s=n.trim();c(s),p(s?"":"کد سفارش را وارد کنید."),s||r.current?.focus()}return e.jsxs("form",{lang:"fa",dir:"rtl",noValidate:!0,onSubmit:f,style:{display:"grid",gap:"var(--ui-space-3)"},children:[e.jsx(d,{id:t,label:"کد سفارش",hint:"مثلاً AB-1024. خالی بودن کد هنگام ثبت بررسی می‌شود.",required:!0,error:h,children:i=>e.jsx(m,{...i,ref:r,type:"text",dir:"auto",value:n,onChange:s=>g(s.currentTarget.value)})}),e.jsx(E,{type:"submit",style:{justifySelf:"start"},children:"بررسی کد"}),e.jsx("div",{role:"status",children:u&&e.jsxs(e.Fragment,{children:["کد واردشده: ",e.jsx("bdi",{children:u})]})})]})}const ae=`import {useId, useRef, useState, type FormEvent} from 'react';\r
import {Button, FormField, Input} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
export default function FormFieldExample() {\r
  const id = useId();\r
  const input = useRef<HTMLInputElement>(null);\r
  const [code, setCode] = useState('');\r
  const [error, setError] = useState('');\r
  const [submittedCode, setSubmittedCode] = useState('');\r
\r
  function updateCode(value: string) {\r
    setCode(value);\r
    setSubmittedCode('');\r
    if (value.trim()) setError('');\r
  }\r
\r
  function submit(event: FormEvent<HTMLFormElement>) {\r
    event.preventDefault();\r
    const value = code.trim();\r
    setSubmittedCode(value);\r
    setError(value ? '' : 'کد سفارش را وارد کنید.');\r
    if (!value) input.current?.focus();\r
  }\r
\r
  return (\r
    <form lang="fa" dir="rtl" noValidate onSubmit={submit} style={{display: 'grid', gap: 'var(--ui-space-3)'}}>\r
      <FormField\r
        id={id}\r
        label="کد سفارش"\r
        hint="مثلاً AB-1024. خالی بودن کد هنگام ثبت بررسی می‌شود."\r
        required\r
        error={error}\r
      >\r
        {attrs => <Input {...attrs} ref={input} type="text" dir="auto" value={code}\r
          onChange={event => updateCode(event.currentTarget.value)} />}\r
      </FormField>\r
      <Button type="submit" style={{justifySelf: 'start'}}>بررسی کد</Button>\r
      <div role="status">\r
        {submittedCode && <>کد واردشده: <bdi>{submittedCode}</bdi></>}\r
      </div>\r
    </form>\r
  );\r
}\r
`,ie=`import {Component, ElementRef, signal, viewChild} from '@angular/core';\r
import {UiButtonComponent, UiFormFieldComponent, UiInputComponent} from '../../angular';\r
\r
// Load styles/tokens.css globally. The Baft components include their own styles.\r
@Component({\r
  selector: 'app-docs-form-field-example',\r
  standalone: true,\r
  imports: [UiButtonComponent, UiFormFieldComponent, UiInputComponent],\r
  template: \`\r
    <form lang="fa" dir="rtl" novalidate (submit)="submit($event)">\r
      <app-form-field [controlId]="controlId" label="کد سفارش" required [error]="error()"\r
        hint="مثلاً AB-1024. خالی بودن کد هنگام ثبت بررسی می‌شود.">\r
        <input #orderCode app-input [id]="controlId" type="text" dir="auto" required\r
          [invalid]="!!error()" [attr.aria-describedby]="descriptionIds()" (input)="updateCode()" />\r
      </app-form-field>\r
      <button app-button type="submit">بررسی کد</button>\r
      <div role="status">\r
        @if (submittedCode()) { کد واردشده: <bdi>{{ submittedCode() }}</bdi> }\r
      </div>\r
    </form>\r
  \`,\r
  styles: \`\r
    form { display: grid; gap: var(--ui-space-3); }\r
    input { box-sizing: border-box; }\r
    button { justify-self: start; }\r
  \`,\r
})\r
export class FormFieldExampleComponent {\r
  readonly controlId = 'baft-docs-angular-order-code';\r
  readonly error = signal('');\r
  readonly submittedCode = signal('');\r
  private readonly orderCode = viewChild.required<unknown, ElementRef<HTMLInputElement>>('orderCode', {read: ElementRef});\r
\r
  descriptionIds(): string {\r
    const hintId = \`\${this.controlId}-hint\`;\r
    return this.error() ? \`\${hintId} \${this.controlId}-error\` : hintId;\r
  }\r
\r
  updateCode() {\r
    this.submittedCode.set('');\r
    if (this.orderCode().nativeElement.value.trim()) this.error.set('');\r
  }\r
\r
  submit(event: Event) {\r
    event.preventDefault();\r
    const input = this.orderCode().nativeElement;\r
    const value = input.value.trim();\r
    this.submittedCode.set(value);\r
    this.error.set(value ? '' : 'کد سفارش را وارد کنید.');\r
    if (!value) input.focus();\r
  }\r
}\r
`;function se(){const t=o.useId(),r=o.useRef(null),[n,a]=o.useState(""),[h,p]=o.useState(""),[u,c]=o.useState("");function g(i){a(i),c(""),i.trim()&&p("")}function f(i){i.preventDefault();const s=n.trim();c(s),p(s?"":"Enter the order code."),s||r.current?.focus()}return e.jsxs("form",{lang:"en",dir:"ltr",noValidate:!0,onSubmit:f,style:{display:"grid",gap:"var(--ui-space-3)"},children:[e.jsx(d,{id:t,label:"Order code",hint:"For example, AB-1024. The code is required when you submit.",required:!0,error:h,children:i=>e.jsx(m,{...i,ref:r,type:"text",dir:"auto",value:n,onChange:s=>g(s.currentTarget.value)})}),e.jsx(E,{type:"submit",style:{justifySelf:"start"},children:"Check code"}),e.jsx("div",{role:"status",children:u&&e.jsxs(e.Fragment,{children:["Code entered: ",e.jsx("bdi",{children:u})]})})]})}const le=`import {useId, useRef, useState, type FormEvent} from 'react';\r
import {Button, FormField, Input} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
export default function FormFieldExample() {\r
  const id = useId();\r
  const input = useRef<HTMLInputElement>(null);\r
  const [code, setCode] = useState('');\r
  const [error, setError] = useState('');\r
  const [submittedCode, setSubmittedCode] = useState('');\r
\r
  function updateCode(value: string) {\r
    setCode(value);\r
    setSubmittedCode('');\r
    if (value.trim()) setError('');\r
  }\r
\r
  function submit(event: FormEvent<HTMLFormElement>) {\r
    event.preventDefault();\r
    const value = code.trim();\r
    setSubmittedCode(value);\r
    setError(value ? '' : 'Enter the order code.');\r
    if (!value) input.current?.focus();\r
  }\r
\r
  return (\r
    <form lang="en" dir="ltr" noValidate onSubmit={submit} style={{display: 'grid', gap: 'var(--ui-space-3)'}}>\r
      <FormField\r
        id={id}\r
        label="Order code"\r
        hint="For example, AB-1024. The code is required when you submit."\r
        required\r
        error={error}\r
      >\r
        {attrs => <Input {...attrs} ref={input} type="text" dir="auto" value={code}\r
          onChange={event => updateCode(event.currentTarget.value)} />}\r
      </FormField>\r
      <Button type="submit" style={{justifySelf: 'start'}}>Check code</Button>\r
      <div role="status">\r
        {submittedCode && <>Code entered: <bdi>{submittedCode}</bdi></>}\r
      </div>\r
    </form>\r
  );\r
}\r
`,de=`import {Component, ElementRef, signal, viewChild} from '@angular/core';\r
import {UiButtonComponent, UiFormFieldComponent, UiInputComponent} from '../../angular';\r
\r
// Load styles/tokens.css globally. The Baft components include their own styles.\r
@Component({\r
  selector: 'app-docs-form-field-example-en',\r
  standalone: true,\r
  imports: [UiButtonComponent, UiFormFieldComponent, UiInputComponent],\r
  template: \`\r
    <form lang="en" dir="ltr" novalidate (submit)="submit($event)">\r
      <app-form-field [controlId]="controlId" label="Order code" required [error]="error()"\r
        hint="For example, AB-1024. The code is required when you submit.">\r
        <input #orderCode app-input [id]="controlId" type="text" dir="auto" required\r
          [invalid]="!!error()" [attr.aria-describedby]="descriptionIds()" (input)="updateCode()" />\r
      </app-form-field>\r
      <button app-button type="submit">Check code</button>\r
      <div role="status">\r
        @if (submittedCode()) { Code entered: <bdi>{{ submittedCode() }}</bdi> }\r
      </div>\r
    </form>\r
  \`,\r
  styles: \`\r
    form { display: grid; gap: var(--ui-space-3); }\r
    input { box-sizing: border-box; }\r
    button { justify-self: start; }\r
  \`,\r
})\r
export class FormFieldEnglishExampleComponent {\r
  readonly controlId = 'baft-docs-angular-order-code';\r
  readonly error = signal('');\r
  readonly submittedCode = signal('');\r
  private readonly orderCode = viewChild.required<unknown, ElementRef<HTMLInputElement>>('orderCode', {read: ElementRef});\r
\r
  descriptionIds(): string {\r
    const hintId = \`\${this.controlId}-hint\`;\r
    return this.error() ? \`\${hintId} \${this.controlId}-error\` : hintId;\r
  }\r
\r
  updateCode() {\r
    this.submittedCode.set('');\r
    if (this.orderCode().nativeElement.value.trim()) this.error.set('');\r
  }\r
\r
  submit(event: Event) {\r
    event.preventDefault();\r
    const input = this.orderCode().nativeElement;\r
    const value = input.value.trim();\r
    this.submittedCode.set(value);\r
    this.error.set(value ? '' : 'Enter the order code.');\r
    if (!value) input.focus();\r
  }\r
}\r
`;function pe(){const[t,r]=o.useState("09120000000");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(d,{label:"شمارهٔ همراه",hint:"شماره را با صفر آغاز کنید؛ حداکثر ۱۱ رقم.",children:n=>e.jsx(I,{...n,className:"bf-input",dir:"ltr",mask:"mobile",value:t,onValueChange:r})}),e.jsxs("p",{role:"status",children:["مقدار مدل: ",e.jsxs("code",{dir:"ltr",children:['"',t,'"']})]})]})}const ue=`import {useState} from 'react';\r
import {BaftMaskedInput, FormField} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
export default function MaskedInputExample() {\r
  const [mobile, setMobile] = useState('09120000000');\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <FormField label="شمارهٔ همراه" hint="شماره را با صفر آغاز کنید؛ حداکثر ۱۱ رقم.">\r
        {attrs => <BaftMaskedInput {...attrs} className="bf-input" dir="ltr" mask="mobile"\r
          value={mobile} onValueChange={setMobile} />}\r
      </FormField>\r
      <p role="status">مقدار مدل: <code dir="ltr">"{mobile}"</code></p>\r
    </div>\r
  );\r
}\r
`,ce=`import {Component} from '@angular/core';\r
import {FormsModule} from '@angular/forms';\r
import {BaftInputMaskDirective, UiFormFieldComponent, UiInputComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/angular-controls.css globally in the host application.\r
@Component({\r
  selector: 'app-masked-input-example',\r
  standalone: true,\r
  imports: [FormsModule, BaftInputMaskDirective, UiFormFieldComponent, UiInputComponent],\r
  host: {lang: 'fa', dir: 'rtl'},\r
  template: \`\r
    <app-form-field label="شمارهٔ همراه" controlId="example-mobile"\r
      hint="شماره را با صفر آغاز کنید؛ حداکثر ۱۱ رقم.">\r
      <input app-input id="example-mobile" aria-describedby="example-mobile-hint"\r
        type="text" dir="ltr" baftInputMask="mobile" [(ngModel)]="mobile" />\r
    </app-form-field>\r
    <p role="status">مقدار مدل: <code dir="ltr">"{{ mobile }}"</code></p>\r
  \`,\r
  styles: \`input { box-sizing: border-box; } code { overflow-wrap: anywhere; }\`,\r
})\r
export class MaskedInputExampleComponent {\r
  mobile = '09120000000';\r
}\r
`;function me(){const[t,r]=o.useState("09120000000");return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx(d,{label:"Mobile number",hint:"Start with zero and enter up to 11 digits.",children:n=>e.jsx(I,{...n,className:"bf-input",dir:"ltr",mask:"mobile",value:t,onValueChange:r})}),e.jsxs("p",{role:"status",children:["Model value: ",e.jsxs("code",{dir:"ltr",children:['"',t,'"']})]})]})}const he=`import {useState} from 'react';\r
import {BaftMaskedInput, FormField} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
export default function MaskedInputExample() {\r
  const [mobile, setMobile] = useState('09120000000');\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <FormField label="Mobile number" hint="Start with zero and enter up to 11 digits.">\r
        {attrs => <BaftMaskedInput {...attrs} className="bf-input" dir="ltr" mask="mobile"\r
          value={mobile} onValueChange={setMobile} />}\r
      </FormField>\r
      <p role="status">Model value: <code dir="ltr">"{mobile}"</code></p>\r
    </div>\r
  );\r
}\r
`,ge=`import {Component} from '@angular/core';\r
import {FormsModule} from '@angular/forms';\r
import {BaftInputMaskDirective, UiFormFieldComponent, UiInputComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/angular-controls.css globally in the host application.\r
@Component({\r
  selector: 'app-masked-input-example-en',\r
  standalone: true,\r
  imports: [FormsModule, BaftInputMaskDirective, UiFormFieldComponent, UiInputComponent],\r
  host: {lang: 'en', dir: 'ltr'},\r
  template: \`\r
    <app-form-field label="Mobile number" controlId="example-mobile"\r
      hint="Start with zero and enter up to 11 digits.">\r
      <input app-input id="example-mobile" aria-describedby="example-mobile-hint"\r
        type="text" dir="ltr" baftInputMask="mobile" [(ngModel)]="mobile" />\r
    </app-form-field>\r
    <p role="status">Model value: <code dir="ltr">"{{ mobile }}"</code></p>\r
  \`,\r
  styles: \`input { box-sizing: border-box; } code { overflow-wrap: anywhere; }\`,\r
})\r
export class MaskedInputEnglishExampleComponent {\r
  mobile = '09120000000';\r
}\r
`;function fe(){const[t,r]=o.useState(125e4);return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(d,{label:"مبلغ سفارش",hint:"مبلغ را به تومان و بدون علامت منفی وارد کنید.",children:n=>e.jsx(L,{...n,className:"bf-input",dir:"ltr",value:t,onValueChange:r})}),e.jsxs("p",{role:"status",children:["مقدار مدل: ",e.jsx("code",{dir:"ltr",children:t??"null"})]})]})}const be=`import {useState} from 'react';\r
import {FormField, PriceInput} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
export default function PriceInputExample() {\r
  const [amount, setAmount] = useState<number | null>(1250000);\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <FormField label="مبلغ سفارش" hint="مبلغ را به تومان و بدون علامت منفی وارد کنید.">\r
        {attrs => <PriceInput {...attrs} className="bf-input" dir="ltr"\r
          value={amount} onValueChange={setAmount} />}\r
      </FormField>\r
      <p role="status">مقدار مدل: <code dir="ltr">{amount ?? 'null'}</code></p>\r
    </div>\r
  );\r
}\r
`,ye=`import {Component} from '@angular/core';\r
import {FormsModule} from '@angular/forms';\r
import {PriceInputDirective, UiFormFieldComponent, UiInputComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/angular-controls.css globally in the host application.\r
@Component({\r
  selector: 'app-price-input-example',\r
  standalone: true,\r
  imports: [FormsModule, PriceInputDirective, UiFormFieldComponent, UiInputComponent],\r
  host: {lang: 'fa', dir: 'rtl'},\r
  template: \`\r
    <app-form-field label="مبلغ سفارش" controlId="example-price"\r
      hint="مبلغ را به تومان و بدون علامت منفی وارد کنید.">\r
      <input app-input id="example-price" aria-describedby="example-price-hint"\r
        dir="ltr" appPriceInput [(ngModel)]="amount" />\r
    </app-form-field>\r
    <p role="status">مقدار مدل: <code dir="ltr">{{ amount ?? 'null' }}</code></p>\r
  \`,\r
  styles: \`input { box-sizing: border-box; }\`,\r
})\r
export class PriceInputExampleComponent {\r
  amount: number | null = 1250000;\r
}\r
`;function xe(){const[t,r]=o.useState(125e4);return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx(d,{label:"Order amount (tomans)",hint:"Enter a nonnegative amount in tomans.",children:n=>e.jsx(L,{...n,className:"bf-input",dir:"ltr",value:t,onValueChange:r})}),e.jsxs("p",{role:"status",children:["Model value: ",e.jsx("code",{dir:"ltr",children:t??"null"})]})]})}const ve=`import {useState} from 'react';\r
import {FormField, PriceInput} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
export default function PriceInputExample() {\r
  const [amount, setAmount] = useState<number | null>(1250000);\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <FormField label="Order amount (tomans)" hint="Enter a nonnegative amount in tomans.">\r
        {attrs => <PriceInput {...attrs} className="bf-input" dir="ltr"\r
          value={amount} onValueChange={setAmount} />}\r
      </FormField>\r
      <p role="status">Model value: <code dir="ltr">{amount ?? 'null'}</code></p>\r
    </div>\r
  );\r
}\r
`,Ce=`import {Component} from '@angular/core';\r
import {FormsModule} from '@angular/forms';\r
import {PriceInputDirective, UiFormFieldComponent, UiInputComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/angular-controls.css globally in the host application.\r
@Component({\r
  selector: 'app-price-input-example-en',\r
  standalone: true,\r
  imports: [FormsModule, PriceInputDirective, UiFormFieldComponent, UiInputComponent],\r
  host: {lang: 'en', dir: 'ltr'},\r
  template: \`\r
    <app-form-field label="Order amount (tomans)" controlId="example-price"\r
      hint="Enter a nonnegative amount in tomans.">\r
      <input app-input id="example-price" aria-describedby="example-price-hint"\r
        dir="ltr" appPriceInput [(ngModel)]="amount" />\r
    </app-form-field>\r
    <p role="status">Model value: <code dir="ltr">{{ amount ?? 'null' }}</code></p>\r
  \`,\r
  styles: \`input { box-sizing: border-box; }\`,\r
})\r
export class PriceInputEnglishExampleComponent {\r
  amount: number | null = 1250000;\r
}\r
`;function Fe(){const[t,r]=o.useState(-2400);return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(d,{label:"تغییر موجودی",hint:"برای کاهش موجودی، عدد منفی وارد کنید.",children:n=>e.jsx(U,{...n,className:"bf-input",dir:"ltr",value:t,onValueChange:r})}),e.jsxs("p",{role:"status",children:["مقدار مدل: ",e.jsx("code",{dir:"ltr",children:t??"null"})]})]})}const ke=`import {useState} from 'react';\r
import {FormField, GroupedNumberInput} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
export default function GroupedNumberInputExample() {\r
  const [adjustment, setAdjustment] = useState<number | null>(-2400);\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <FormField label="تغییر موجودی" hint="برای کاهش موجودی، عدد منفی وارد کنید.">\r
        {attrs => <GroupedNumberInput {...attrs} className="bf-input" dir="ltr"\r
          value={adjustment} onValueChange={setAdjustment} />}\r
      </FormField>\r
      <p role="status">مقدار مدل: <code dir="ltr">{adjustment ?? 'null'}</code></p>\r
    </div>\r
  );\r
}\r
`,Se=`import {Component} from '@angular/core';\r
import {FormsModule} from '@angular/forms';\r
import {GroupedNumberInputDirective, UiFormFieldComponent, UiInputComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/angular-controls.css globally in the host application.\r
@Component({\r
  selector: 'app-grouped-number-input-example',\r
  standalone: true,\r
  imports: [FormsModule, GroupedNumberInputDirective, UiFormFieldComponent, UiInputComponent],\r
  host: {lang: 'fa', dir: 'rtl'},\r
  template: \`\r
    <app-form-field label="تغییر موجودی" controlId="example-stock-adjustment"\r
      hint="برای کاهش موجودی، عدد منفی وارد کنید.">\r
      <input app-input id="example-stock-adjustment" aria-describedby="example-stock-adjustment-hint"\r
        dir="ltr" appGroupedNumber [(ngModel)]="adjustment" />\r
    </app-form-field>\r
    <p role="status">مقدار مدل: <code dir="ltr">{{ adjustment ?? 'null' }}</code></p>\r
  \`,\r
  styles: \`input { box-sizing: border-box; }\`,\r
})\r
export class GroupedNumberInputExampleComponent {\r
  adjustment: number | null = -2400;\r
}\r
`;function Ee(){const[t,r]=o.useState(-2400);return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx(d,{label:"Stock adjustment",hint:"Enter a negative number to reduce stock.",children:n=>e.jsx(U,{...n,className:"bf-input",dir:"ltr",value:t,onValueChange:r})}),e.jsxs("p",{role:"status",children:["Model value: ",e.jsx("code",{dir:"ltr",children:t??"null"})]})]})}const Ie=`import {useState} from 'react';\r
import {FormField, GroupedNumberInput} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
\r
export default function GroupedNumberInputExample() {\r
  const [adjustment, setAdjustment] = useState<number | null>(-2400);\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <FormField label="Stock adjustment" hint="Enter a negative number to reduce stock.">\r
        {attrs => <GroupedNumberInput {...attrs} className="bf-input" dir="ltr"\r
          value={adjustment} onValueChange={setAdjustment} />}\r
      </FormField>\r
      <p role="status">Model value: <code dir="ltr">{adjustment ?? 'null'}</code></p>\r
    </div>\r
  );\r
}\r
`,je=`import {Component} from '@angular/core';\r
import {FormsModule} from '@angular/forms';\r
import {GroupedNumberInputDirective, UiFormFieldComponent, UiInputComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/angular-controls.css globally in the host application.\r
@Component({\r
  selector: 'app-grouped-number-input-example-en',\r
  standalone: true,\r
  imports: [FormsModule, GroupedNumberInputDirective, UiFormFieldComponent, UiInputComponent],\r
  host: {lang: 'en', dir: 'ltr'},\r
  template: \`\r
    <app-form-field label="Stock adjustment" controlId="example-stock-adjustment"\r
      hint="Enter a negative number to reduce stock.">\r
      <input app-input id="example-stock-adjustment" aria-describedby="example-stock-adjustment-hint"\r
        dir="ltr" appGroupedNumber [(ngModel)]="adjustment" />\r
    </app-form-field>\r
    <p role="status">Model value: <code dir="ltr">{{ adjustment ?? 'null' }}</code></p>\r
  \`,\r
  styles: \`input { box-sizing: border-box; }\`,\r
})\r
export class GroupedNumberInputEnglishExampleComponent {\r
  adjustment: number | null = -2400;\r
}\r
`;function Me(){const[t,r]=o.useState([]);return e.jsxs("div",{dir:"rtl",lang:"fa",children:[e.jsxs("p",{children:["تا ۲ تصویر (",e.jsx("bdi",{dir:"ltr",children:e.jsx("code",{children:"image/*"})}),") با حجم مجموع حداکثر ۲ مِبی‌بایت انتخاب کنید. فایل‌ها ارسال نمی‌شوند."]}),e.jsx(j,{label:"تصاویر پیوست",allowedTypes:["image/*"],maxFiles:2,maxBytes:2*1024**2,value:t,onChange:r}),e.jsxs("p",{role:"status",children:["تعداد فایل‌های انتخاب‌شده: ",t.length.toLocaleString("fa")]})]})}const Be=`import {useState} from 'react';\r
import {BaftFileUpload} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/fields.css';\r
\r
export default function FileUploadExample() {\r
  const [files, setFiles] = useState<File[]>([]);\r
\r
  return (\r
    <div dir="rtl" lang="fa">\r
      <p>تا ۲ تصویر (<bdi dir="ltr"><code>image/*</code></bdi>) با حجم مجموع حداکثر ۲ مِبی‌بایت انتخاب کنید. فایل‌ها ارسال نمی‌شوند.</p>\r
      <BaftFileUpload\r
        label="تصاویر پیوست"\r
        allowedTypes={['image/*']}\r
        maxFiles={2}\r
        maxBytes={2 * 1024 ** 2}\r
        value={files}\r
        onChange={setFiles}\r
      />\r
      <p role="status">تعداد فایل‌های انتخاب‌شده: {files.length.toLocaleString('fa')}</p>\r
    </div>\r
  );\r
}\r
`,Le=`import {Component} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftFileUploadComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/fields.css globally in the host application.\r
@Component({\r
  selector: 'app-file-upload-example',\r
  standalone: true,\r
  imports: [BaftFileUploadComponent, ReactiveFormsModule],\r
  template: \`\r
    <div dir="rtl" lang="fa">\r
      <p>تا ۲ تصویر (<bdi dir="ltr"><code>image/*</code></bdi>) با حجم مجموع حداکثر ۲ مِبی‌بایت انتخاب کنید. فایل‌ها ارسال نمی‌شوند.</p>\r
      <baft-file-upload\r
        label="تصاویر پیوست"\r
        [allowedTypes]="['image/*']"\r
        [maxFiles]="2"\r
        [maxBytes]="maxBytes"\r
        [formControl]="files"\r
      />\r
      <p role="status">تعداد فایل‌های انتخاب‌شده: {{ files.value.length.toLocaleString('fa') }}</p>\r
    </div>\r
  \`,\r
})\r
export class FileUploadExampleComponent {\r
  readonly maxBytes = 2 * 1024 ** 2;\r
  readonly files = new FormControl<readonly File[]>([], {nonNullable: true});\r
}\r
`;function Ue(){const[t,r]=o.useState([]);return e.jsxs("div",{dir:"ltr",lang:"en",children:[e.jsxs("p",{children:["Choose up to two images (",e.jsx("bdi",{dir:"ltr",children:e.jsx("code",{children:"image/*"})}),"), up to 2 MiB total. Files are not uploaded."]}),e.jsx(j,{locale:"en",label:"Image attachments",allowedTypes:["image/*"],maxFiles:2,maxBytes:2*1024**2,value:t,onChange:r}),e.jsxs("p",{role:"status",children:["Selected files: ",t.length.toLocaleString("en-US")]})]})}const Te=`import {useState} from 'react';\r
import {BaftFileUpload} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/fields.css';\r
\r
export default function FileUploadExample() {\r
  const [files, setFiles] = useState<File[]>([]);\r
\r
  return (\r
    <div dir="ltr" lang="en">\r
      <p>Choose up to two images (<bdi dir="ltr"><code>image/*</code></bdi>), up to 2 MiB total. Files are not uploaded.</p>\r
      <BaftFileUpload\r
        locale="en"\r
        label="Image attachments"\r
        allowedTypes={['image/*']}\r
        maxFiles={2}\r
        maxBytes={2 * 1024 ** 2}\r
        value={files}\r
        onChange={setFiles}\r
      />\r
      <p role="status">Selected files: {files.length.toLocaleString('en-US')}</p>\r
    </div>\r
  );\r
}\r
`,Ne=`import {Component} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftFileUploadComponent} from '../../angular';\r
\r
// Load styles/tokens.css and styles/fields.css globally in the host application.\r
@Component({\r
  selector: 'app-file-upload-example-en',\r
  standalone: true,\r
  imports: [BaftFileUploadComponent, ReactiveFormsModule],\r
  template: \`\r
    <div dir="ltr" lang="en">\r
      <p>Choose up to two images (<bdi dir="ltr"><code>image/*</code></bdi>), up to 2 MiB total. Files are not uploaded.</p>\r
      <baft-file-upload\r
        locale="en"\r
        label="Image attachments"\r
        [allowedTypes]="['image/*']"\r
        [maxFiles]="2"\r
        [maxBytes]="maxBytes"\r
        [formControl]="files"\r
      />\r
      <p role="status">Selected files: {{ files.value.length.toLocaleString('en-US') }}</p>\r
    </div>\r
  \`,\r
})\r
export class FileUploadEnglishExampleComponent {\r
  readonly maxBytes = 2 * 1024 ** 2;\r
  readonly files = new FormControl<readonly File[]>([], {nonNullable: true});\r
}\r
`,Re=[{key:"rasht",label:"رشت",group:"شمال"},{key:"sari",label:"ساری",group:"شمال"},{key:"tehran",label:"تهران",group:"مرکز"},{key:"isfahan",label:"اصفهان",group:"مرکز"},{key:"qom",label:"قم",group:"مرکز",disabled:!0}];function we(){const[t,r]=o.useState([]);return e.jsxs("div",{dir:"rtl",lang:"fa",children:[e.jsx("p",{children:"با نام شهر یا گروه جست‌وجو کنید. مقصد قم در این نمونه قابل انتخاب نیست."}),e.jsx(M,{label:"مقصدهای ارسال",options:Re,value:t,onChange:r}),e.jsxs("p",{role:"status",children:["تعداد انتخاب‌ها: ",t.length.toLocaleString("fa"),"؛ کلیدها:"," ",t.length?e.jsx("bdi",{dir:"ltr",children:t.join(", ")}):"هیچ‌کدام"]})]})}const De=`import {useState} from 'react';\r
import {BaftMultiSelect, type BaftFieldKey, type BaftFieldOption} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/fields.css';\r
\r
const destinations: readonly BaftFieldOption[] = [\r
  {key: 'rasht', label: 'رشت', group: 'شمال'},\r
  {key: 'sari', label: 'ساری', group: 'شمال'},\r
  {key: 'tehran', label: 'تهران', group: 'مرکز'},\r
  {key: 'isfahan', label: 'اصفهان', group: 'مرکز'},\r
  {key: 'qom', label: 'قم', group: 'مرکز', disabled: true},\r
];\r
\r
export default function MultiSelectExample() {\r
  const [destinationKeys, setDestinationKeys] = useState<BaftFieldKey[]>([]);\r
\r
  return (\r
    <div dir="rtl" lang="fa">\r
      <p>با نام شهر یا گروه جست‌وجو کنید. مقصد قم در این نمونه قابل انتخاب نیست.</p>\r
      <BaftMultiSelect\r
        label="مقصدهای ارسال"\r
        options={destinations}\r
        value={destinationKeys}\r
        onChange={setDestinationKeys}\r
      />\r
      <p role="status">\r
        تعداد انتخاب‌ها: {destinationKeys.length.toLocaleString('fa')}؛ کلیدها:{' '}\r
        {destinationKeys.length ? <bdi dir="ltr">{destinationKeys.join(', ')}</bdi> : 'هیچ‌کدام'}\r
      </p>\r
    </div>\r
  );\r
}\r
`,Ke=`import {Component} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftMultiSelectComponent, type BaftFieldKey, type BaftFieldOption} from '../../angular';\r
\r
// Load styles/tokens.css and styles/fields.css globally in the host application.\r
@Component({\r
  selector: 'app-multi-select-example',\r
  standalone: true,\r
  imports: [BaftMultiSelectComponent, ReactiveFormsModule],\r
  template: \`\r
    <div dir="rtl" lang="fa">\r
      <p>با نام شهر یا گروه جست‌وجو کنید. مقصد قم در این نمونه قابل انتخاب نیست.</p>\r
      <baft-multi-select label="مقصدهای ارسال" [options]="destinations" [formControl]="destinationKeys" />\r
      <p role="status">\r
        تعداد انتخاب‌ها: {{ destinationKeys.value.length.toLocaleString('fa') }}؛ کلیدها:\r
        @if (destinationKeys.value.length) {\r
          <bdi dir="ltr">{{ destinationKeys.value.join(', ') }}</bdi>\r
        } @else { هیچ‌کدام }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class MultiSelectExampleComponent {\r
  readonly destinations: readonly BaftFieldOption[] = [\r
    {key: 'rasht', label: 'رشت', group: 'شمال'},\r
    {key: 'sari', label: 'ساری', group: 'شمال'},\r
    {key: 'tehran', label: 'تهران', group: 'مرکز'},\r
    {key: 'isfahan', label: 'اصفهان', group: 'مرکز'},\r
    {key: 'qom', label: 'قم', group: 'مرکز', disabled: true},\r
  ];\r
  readonly destinationKeys = new FormControl<readonly BaftFieldKey[]>([], {nonNullable: true});\r
}\r
`,Ae=[{key:"rasht",label:"Rasht",group:"North"},{key:"sari",label:"Sari",group:"North"},{key:"tehran",label:"Tehran",group:"Central"},{key:"isfahan",label:"Isfahan",group:"Central"},{key:"qom",label:"Qom",group:"Central",disabled:!0}];function $e(){const[t,r]=o.useState([]);return e.jsxs("div",{dir:"ltr",lang:"en",children:[e.jsx("p",{children:"Search by city or region. Qom cannot be selected in this example."}),e.jsx(M,{locale:"en",label:"Shipping destinations",options:Ae,value:t,onChange:r}),e.jsxs("p",{role:"status",children:["Selected destinations: ",t.length.toLocaleString("en-US"),". Keys:"," ",t.length?e.jsx("bdi",{dir:"ltr",children:t.join(", ")}):"None"]})]})}const Oe=`import {useState} from 'react';\r
import {BaftMultiSelect, type BaftFieldKey, type BaftFieldOption} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/fields.css';\r
\r
const destinations: readonly BaftFieldOption[] = [\r
  {key: 'rasht', label: 'Rasht', group: 'North'},\r
  {key: 'sari', label: 'Sari', group: 'North'},\r
  {key: 'tehran', label: 'Tehran', group: 'Central'},\r
  {key: 'isfahan', label: 'Isfahan', group: 'Central'},\r
  {key: 'qom', label: 'Qom', group: 'Central', disabled: true},\r
];\r
\r
export default function MultiSelectExample() {\r
  const [destinationKeys, setDestinationKeys] = useState<BaftFieldKey[]>([]);\r
\r
  return (\r
    <div dir="ltr" lang="en">\r
      <p>Search by city or region. Qom cannot be selected in this example.</p>\r
      <BaftMultiSelect\r
        locale="en"\r
        label="Shipping destinations"\r
        options={destinations}\r
        value={destinationKeys}\r
        onChange={setDestinationKeys}\r
      />\r
      <p role="status">\r
        Selected destinations: {destinationKeys.length.toLocaleString('en-US')}. Keys:{' '}\r
        {destinationKeys.length ? <bdi dir="ltr">{destinationKeys.join(', ')}</bdi> : 'None'}\r
      </p>\r
    </div>\r
  );\r
}\r
`,Ge=`import {Component} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftMultiSelectComponent, type BaftFieldKey, type BaftFieldOption} from '../../angular';\r
\r
// Load styles/tokens.css and styles/fields.css globally in the host application.\r
@Component({\r
  selector: 'app-multi-select-example-en',\r
  standalone: true,\r
  imports: [BaftMultiSelectComponent, ReactiveFormsModule],\r
  template: \`\r
    <div dir="ltr" lang="en">\r
      <p>Search by city or region. Qom cannot be selected in this example.</p>\r
      <baft-multi-select locale="en" label="Shipping destinations" [options]="destinations" [formControl]="destinationKeys" />\r
      <p role="status">\r
        Selected destinations: {{ destinationKeys.value.length.toLocaleString('en-US') }}. Keys:\r
        @if (destinationKeys.value.length) {\r
          <bdi dir="ltr">{{ destinationKeys.value.join(', ') }}</bdi>\r
        } @else { None }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class MultiSelectEnglishExampleComponent {\r
  readonly destinations: readonly BaftFieldOption[] = [\r
    {key: 'rasht', label: 'Rasht', group: 'North'},\r
    {key: 'sari', label: 'Sari', group: 'North'},\r
    {key: 'tehran', label: 'Tehran', group: 'Central'},\r
    {key: 'isfahan', label: 'Isfahan', group: 'Central'},\r
    {key: 'qom', label: 'Qom', group: 'Central', disabled: true},\r
  ];\r
  readonly destinationKeys = new FormControl<readonly BaftFieldKey[]>([], {nonNullable: true});\r
}\r
`,ze=[{key:"tehran",label:"تهران",province:"تهران"},{key:"rasht",label:"رشت",province:"گیلان"},{key:"shiraz",label:"شیراز",province:"فارس"}];function Pe(){const[t,r]=o.useState(null);return e.jsxs("div",{dir:"rtl",lang:"fa",children:[e.jsx("p",{children:"نام شهر را جست‌وجو کنید و سپس آن را از فهرست انتخاب کنید."}),e.jsx(B,{label:"جست‌وجوی مقصد",options:ze,value:t?.key??null,onChange:(n,a)=>r(a)}),e.jsx("p",{role:"status",children:t?e.jsxs(e.Fragment,{children:["مقصد انتخاب‌شده: ",t.label," (استان ",t.province,")؛ کلید: ",e.jsx("bdi",{dir:"ltr",children:t.key})]}):"مقصدی انتخاب نشده است."})]})}const qe=`import {useState} from 'react';\r
import {BaftLookup, type BaftFieldOption} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/fields.css';\r
\r
interface Destination extends BaftFieldOption {\r
  province: string;\r
}\r
\r
const destinations: readonly Destination[] = [\r
  {key: 'tehran', label: 'تهران', province: 'تهران'},\r
  {key: 'rasht', label: 'رشت', province: 'گیلان'},\r
  {key: 'shiraz', label: 'شیراز', province: 'فارس'},\r
];\r
\r
export default function LookupExample() {\r
  const [destination, setDestination] = useState<Destination | null>(null);\r
\r
  return (\r
    <div dir="rtl" lang="fa">\r
      <p>نام شهر را جست‌وجو کنید و سپس آن را از فهرست انتخاب کنید.</p>\r
      <BaftLookup\r
        label="جست‌وجوی مقصد"\r
        options={destinations}\r
        value={destination?.key ?? null}\r
        onChange={(_, entity) => setDestination(entity)}\r
      />\r
      <p role="status">\r
        {destination ? (\r
          <>مقصد انتخاب‌شده: {destination.label} (استان {destination.province})؛ کلید: <bdi dir="ltr">{destination.key}</bdi></>\r
        ) : 'مقصدی انتخاب نشده است.'}\r
      </p>\r
    </div>\r
  );\r
}\r
`,Ve=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftLookupComponent, type BaftFieldKey, type BaftFieldOption} from '../../angular';\r
\r
interface Destination extends BaftFieldOption {\r
  province: string;\r
}\r
\r
// Load styles/tokens.css and styles/fields.css globally in the host application.\r
@Component({\r
  selector: 'app-lookup-example',\r
  standalone: true,\r
  imports: [BaftLookupComponent, ReactiveFormsModule],\r
  template: \`\r
    <div dir="rtl" lang="fa">\r
      <p>نام شهر را جست‌وجو کنید و سپس آن را از فهرست انتخاب کنید.</p>\r
      <baft-lookup\r
        label="جست‌وجوی مقصد"\r
        [options]="destinations"\r
        [formControl]="destinationKey"\r
        (entityChange)="destination.set($event)"\r
      />\r
      <p role="status">\r
        @if (destination(); as entity) {\r
          مقصد انتخاب‌شده: {{ entity.label }} (استان {{ entity.province }})؛ کلید: <bdi dir="ltr">{{ destinationKey.value }}</bdi>\r
        } @else { مقصدی انتخاب نشده است. }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class LookupExampleComponent {\r
  readonly destinations: readonly Destination[] = [\r
    {key: 'tehran', label: 'تهران', province: 'تهران'},\r
    {key: 'rasht', label: 'رشت', province: 'گیلان'},\r
    {key: 'shiraz', label: 'شیراز', province: 'فارس'},\r
  ];\r
  readonly destinationKey = new FormControl<BaftFieldKey | null>(null);\r
  readonly destination = signal<Destination | null>(null);\r
}\r
`,He=[{key:"tehran",label:"Tehran",province:"Tehran"},{key:"rasht",label:"Rasht",province:"Gilan"},{key:"shiraz",label:"Shiraz",province:"Fars"}];function Qe(){const[t,r]=o.useState(null);return e.jsxs("div",{dir:"ltr",lang:"en",children:[e.jsx("p",{children:"Search for a city, then select it from the list."}),e.jsx(B,{locale:"en",label:"Find a destination",options:He,value:t?.key??null,onChange:(n,a)=>r(a)}),e.jsx("p",{role:"status",children:t?e.jsxs(e.Fragment,{children:["Selected destination: ",t.label," (",t.province," Province). Key: ",e.jsx("bdi",{dir:"ltr",children:t.key})]}):"No destination selected."})]})}const _e=`import {useState} from 'react';\r
import {BaftLookup, type BaftFieldOption} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/fields.css';\r
\r
interface Destination extends BaftFieldOption {\r
  province: string;\r
}\r
\r
const destinations: readonly Destination[] = [\r
  {key: 'tehran', label: 'Tehran', province: 'Tehran'},\r
  {key: 'rasht', label: 'Rasht', province: 'Gilan'},\r
  {key: 'shiraz', label: 'Shiraz', province: 'Fars'},\r
];\r
\r
export default function LookupExample() {\r
  const [destination, setDestination] = useState<Destination | null>(null);\r
\r
  return (\r
    <div dir="ltr" lang="en">\r
      <p>Search for a city, then select it from the list.</p>\r
      <BaftLookup\r
        locale="en"\r
        label="Find a destination"\r
        options={destinations}\r
        value={destination?.key ?? null}\r
        onChange={(_, entity) => setDestination(entity)}\r
      />\r
      <p role="status">\r
        {destination ? (\r
          <>Selected destination: {destination.label} ({destination.province} Province). Key: <bdi dir="ltr">{destination.key}</bdi></>\r
        ) : 'No destination selected.'}\r
      </p>\r
    </div>\r
  );\r
}\r
`,Ye=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftLookupComponent, type BaftFieldKey, type BaftFieldOption} from '../../angular';\r
\r
interface Destination extends BaftFieldOption {\r
  province: string;\r
}\r
\r
// Load styles/tokens.css and styles/fields.css globally in the host application.\r
@Component({\r
  selector: 'app-lookup-example-en',\r
  standalone: true,\r
  imports: [BaftLookupComponent, ReactiveFormsModule],\r
  template: \`\r
    <div dir="ltr" lang="en">\r
      <p>Search for a city, then select it from the list.</p>\r
      <baft-lookup locale="en"\r
        label="Find a destination"\r
        [options]="destinations"\r
        [formControl]="destinationKey"\r
        (entityChange)="destination.set($event)"\r
      />\r
      <p role="status">\r
        @if (destination(); as entity) {\r
          Selected destination: {{ entity.label }} ({{ entity.province }} Province). Key: <bdi dir="ltr">{{ destinationKey.value }}</bdi>\r
        } @else { No destination selected. }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class LookupEnglishExampleComponent {\r
  readonly destinations: readonly Destination[] = [\r
    {key: 'tehran', label: 'Tehran', province: 'Tehran'},\r
    {key: 'rasht', label: 'Rasht', province: 'Gilan'},\r
    {key: 'shiraz', label: 'Shiraz', province: 'Fars'},\r
  ];\r
  readonly destinationKey = new FormControl<BaftFieldKey | null>(null);\r
  readonly destination = signal<Destination | null>(null);\r
}\r
`;function C([t,r,n]){return{preview:e.jsx("div",{className:"ref-docs-form-example",children:e.jsx(t,{})}),snippets:[{framework:"React",code:r},{framework:"Angular",code:n}]}}function l(t,r){return{...C(t),english:C(r)}}const Je={...T,switch:b.switch,slider:b.slider,"segmented-control":y["segmented-control"],"tag-input":y["tag-input"],input:{usage:"برای دادهٔ تک‌خطی مثل نام گیرنده از ورودی متن استفاده کنید. در این نمونه، نام واردشده را بلافاصله زیر ورودی می‌بینید.",example:l([R,w,D],[K,A,$]),api:[{name:"value / onChange",values:"string / event handler",description:"در ورودی کنترل‌شده، متن را از رویداد تغییر بخوانید و در وضعیت فرم نگه دارید.",descriptionEn:"For a controlled input, read the text from the change event and store it in form state."},{name:"controlSize",values:"sm | md | lg",description:"ارتفاع و فاصلهٔ داخلی ورودی را تنظیم می‌کند.",descriptionEn:"Sets the height and padding of the input."}],accessibility:"برچسب «نام گیرنده» حتی پس از تایپ دیده می‌شود. متن جای‌نگهدار جای برچسب را نمی‌گیرد."},textarea:{usage:"برای یادداشت یا توضیحی که ممکن است چند خط شود از ورودی چندخطی استفاده کنید. این نمونه شمارنده و حد طول متن دارد.",example:l([O,G,z],[P,q,V]),api:[{name:"rows / maxLength",values:"number",description:"تعداد سطرهای اولیه و حداکثر طول ورودی را تعیین می‌کند.",descriptionEn:"Set the initial number of visible lines and the maximum input length."},{name:"value / onChange",values:"string / event handler",description:"متن فعلی را بخوانید؛ برای شمارنده نیازی به ارسال فرم نیست.",descriptionEn:"Read the current text to update a character count without submitting the form."}],accessibility:"حد طول متن را کنار ورودی بنویسید. کاربر باید بتواند بدون از دست دادن برچسب یا راهنما، روی چند خط تایپ کند."},select:{usage:"وقتی یک گزینه از فهرستی کوتاه لازم است، از فهرست انتخاب بومی استفاده کنید. اینجا روش ارسال را تغییر دهید.",example:l([H,Q,_],[Y,J,W]),api:[{name:"value / onChange",values:"string / event handler",description:"شناسهٔ گزینهٔ فعلی را نگه می‌دارد و پس از تغییر آن را در اختیار فرم می‌گذارد.",descriptionEn:"Keep the selected option ID in form state and update it when the selection changes."},{name:"children",values:"<option> | <optgroup>",description:"عنوان نمایشی را از مقدار ارسالی هر گزینه جدا کنید.",descriptionEn:"Keep the display label of each option separate from its submitted value."}],accessibility:"با کلیدهای جهت در گزینه‌های فهرست حرکت کنید. برای هر گزینه عنوان قابل فهم بنویسید، نه صرفاً شناسهٔ آن."},choice:{usage:"برای یک انتخاب مستقل مثل دریافت اعلان از چک‌باکس استفاده کنید. برای انتخاب دقیقاً یک گزینه از یک گروه، دکمه‌های رادیویی با نام مشترک مناسب‌اند.",example:l([X,Z,ee],[te,re,ne]),api:[{name:"type",values:"checkbox | radio",description:"پیش‌فرض چک‌باکس است. نوع رادیویی را برای گزینه‌های انحصاری به کار ببرید.",descriptionEn:"Defaults to a checkbox. Use radio buttons for mutually exclusive choices."},{name:"checked / onChange",values:"boolean / event handler",description:"وضعیت انتخاب را تعیین می‌کند؛ مقدار بولی را از checked بخوانید.",descriptionEn:"Set the selection state and read the boolean value from checked."}],accessibility:"برچسبِ متصل به ورودی، سطح کلیک را بزرگ‌تر می‌کند. چک‌باکسِ دارای فوکوس با کلید فاصله تغییر می‌کند."},"form-field":{usage:"برچسب، راهنما و خطای یک ورودی را با فیلد فرم کنار هم قرار دهید. برای دیدن خطا نمونه را با کد خالی ثبت کنید.",example:l([oe,ae,ie],[se,le,de]),api:[{name:"label / hint / error",values:"string",description:"عنوان، راهنمای کوتاه و پیام مشخصِ اصلاح ورودی را نمایش می‌دهد.",descriptionEn:"Show a label, a short hint and a specific message explaining how to correct the input."},{name:"children",values:"render function",description:"ویژگی‌های دریافتی را به ورودی منتقل کنید تا شناسه، توضیح و وضعیت نامعتبر به آن متصل شوند.",descriptionEn:"Pass the supplied attributes to the input to associate it with its ID, description and invalid state."}],accessibility:"راهنما و خطا باید به همان ورودی مرتبط باشند. هنگام خطا علاوه بر رنگ، پیام متنی نمایش دهید."},"masked-input":{usage:"برای داده‌ای با شکل مشخص، مثل شمارهٔ همراه، از ورودی قالب‌دار استفاده کنید. رقم‌های فارسی را امتحان کنید و مقدار خام را ببینید.",example:l([pe,ue,ce],[me,he,ge]),api:[{name:"mask",values:"mobile | integer | grouped",description:"قالب نمایش و محدودیت رقم‌ها را مشخص می‌کند.",descriptionEn:"Sets the display format and digit limits."},{name:"value / onValueChange",values:"string / callback",description:"رقم‌های خام به‌صورت رشته خوانده می‌شوند تا صفرِ اول شماره از بین نرود.",descriptionEn:"Read the raw digits as a string to preserve leading zeros."}],accessibility:"ورودی شماره را چپ‌به‌راست و کنار برچسب فارسی نمایش دهید. قالب فقط شکل ورودی را محدود می‌کند؛ اعتبار شماره را جداگانه بررسی کنید."},"price-input":{usage:"برای مبلغ غیرمنفی از ورودی قیمت استفاده کنید. نمایش رقم‌ها گروه‌بندی می‌شود اما مقدار فرم یک عدد است.",example:l([fe,be,ye],[xe,ve,Ce]),api:[{name:"value / onValueChange",values:"number | null / callback",description:"مبلغ را بدون جداکننده می‌دهد؛ در حالت خالی مقدار null است.",descriptionEn:"Returns the amount without grouping separators, or null when the input is empty."}],accessibility:"واحد مبلغ را در برچسب یا راهنمای قابل مشاهده مشخص کنید. مبلغ صفر با ورودی خالی یکسان نیست."},"grouped-number-input":{usage:"برای عددی که می‌تواند مثبت یا منفی باشد، مثل تغییر موجودی انبار، از ورودی عدد با جداکننده استفاده کنید.",example:l([Fe,ke,Se],[Ee,Ie,je]),api:[{name:"value / onValueChange",values:"number | null / callback",description:"عدد علامت‌دار بدون جداکننده را برمی‌گرداند؛ ورودی خالی null است.",descriptionEn:"Returns the signed number without grouping separators, or null when the input is empty."}],accessibility:"واحد و معنی علامت منفی را توضیح دهید. علامت نباید با تغییر راستای صفحه جابه‌جا یا مبهم شود."},"file-upload":{usage:"برای افزودن پیوست به یک فرم، ابتدا فایل‌ها را محلی انتخاب و بررسی کنید. این نمونه انتخاب، پیش‌نمایش و حذف تصویر را بدون ارسال به سرور نشان می‌دهد.",example:l([Me,Be,Le],[Ue,Te,Ne]),api:[{name:"value / onChange",values:"File[] / callback",description:"به فهرست فایل‌های محلی دسترسی می‌دهد. ساخت FormData و ارسال بر عهدهٔ برنامه است.",descriptionEn:"Provides the list of local files. Your app builds the FormData and uploads it."},{name:"allowedTypes / accept",values:"string[] / string",description:"اولی نوع فایل را در کامپوننت بررسی می‌کند؛ دومی صرفاً راهنمای پنجرهٔ انتخاب است.",descriptionEn:"The component checks file types against allowedTypes. The accept attribute only guides the file picker."},{name:"maxFiles / maxBytes",values:"number",description:"سقف تعداد و حجم مجموع فایل‌ها را تعیین می‌کند. در سرور نیز فایل‌ها را اعتبارسنجی کنید.",descriptionEn:"Limit the number of files and their combined size in bytes. Validate files on the server as well."}],accessibility:"پیش از انتخاب، محدودیت‌ها را به کاربر بگویید. هر فایل دکمهٔ حذف نام‌دار دارد و خطاهای انتخاب به‌صورت متنی اعلام می‌شوند."},"multi-select":{usage:"برای انتخاب چند گزینه از یک فهرستِ جست‌وجوشدنی استفاده کنید. جست‌وجو فقط موارد قابل مشاهده را تغییر می‌دهد، نه انتخاب‌های قبلی را.",example:l([we,De,Ke],[$e,Oe,Ge]),api:[{name:"options",values:"BaftFieldOption[]",description:"گزینه‌ها کلید یکتا دارند و می‌توانند گروه یا وضعیت غیرفعال داشته باشند.",descriptionEn:"Give each option a unique key. Options can belong to a group or be disabled."},{name:"value / onChange",values:"BaftFieldKey[] / callback",description:"آرایه‌ای از کلیدهای انتخاب‌شده را نگه می‌دارد.",descriptionEn:"Stores the selected keys as an array."}],accessibility:"با کلید فاصله وضعیت هر چک‌باکس را عوض کنید. گزینهٔ غیرفعال در انتخاب گروهی هم انتخاب نمی‌شود."},lookup:{usage:"برای پیدا کردن و انتخاب یک موجودیت، مثل مقصد ارسال، جست‌وجو و انتخاب را کنار هم قرار دهید. این نمونه با دادهٔ محلی کار می‌کند.",example:l([Pe,qe,Ve],[Qe,_e,Ye]),api:[{name:"options",values:"BaftFieldOption[]",description:"فهرست موجودیت‌ها را با کلید یکتا و عنوان نمایشی می‌گیرد.",descriptionEn:"Provide a list of entities, each with a unique key and a display label."},{name:"value / onChange",values:"BaftFieldKey | null / callback",description:"کلید انتخاب‌شده و شیء متناظر را می‌دهد؛ پاک کردن انتخاب مقدار null می‌دهد.",descriptionEn:"Returns the selected key and the corresponding object. Clearing the selection returns null."},{name:"onSearch",values:"callback",description:"در صورت نیاز، متن جست‌وجو را برای جست‌وجوی سمت برنامه دریافت کنید.",descriptionEn:"Receive the search text if you want to run the search in your app."}],accessibility:"کادر جست‌وجو و فهرست انتخاب کنترل‌هایی جدا با برچسب‌اند. انتخاب موجود با تغییر متن جست‌وجو حذف نمی‌شود."}};function vt({id:t}){return e.jsx(N,{guide:Je[t]})}export{vt as default};
