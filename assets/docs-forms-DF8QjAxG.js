import{x as o,j as e,I as f,T as x,v,C as y,F as p,w as C}from"./index-bDX4mtkg.js";import{D as F}from"./docs-component-guide-BUXIrfyJ.js";import"./toolbar-DfyMbQAm.js";import{c as k,b as I,a as j,B as S}from"./lookup-C8Detndw.js";import{P as B,b as E}from"./crud-D63JMsOX.js";import"./tabs-DKvvYGFC.js";import"./chip-DYBP5KP8.js";function L(){const r=o.useId(),[t,n]=o.useState("");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("label",{htmlFor:r,children:"نام گیرنده"}),e.jsx(f,{id:r,type:"text",dir:"auto",value:t,onChange:l=>n(l.currentTarget.value)}),e.jsxs("p",{role:"status",children:["نام واردشده: ",e.jsx("bdi",{children:t.trim()||"هنوز وارد نشده"})]})]})}const M=`import {useId, useState} from 'react';\r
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
`,U=`import {Component, signal} from '@angular/core';\r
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
`,m=120;function T(){const r=o.useId(),[t,n]=o.useState("");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("label",{htmlFor:r,children:"یادداشت سفارش"}),e.jsx(x,{id:r,"aria-describedby":`${r}-count`,rows:3,maxLength:m,value:t,onChange:l=>n(l.currentTarget.value)}),e.jsxs("p",{id:`${r}-count`,role:"status",children:["تعداد نویسه‌ها: ",t.length.toLocaleString("fa")," از ",m.toLocaleString("fa")]})]})}const N=`import {useId, useState} from 'react';\r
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
`,D=`import {Component, signal} from '@angular/core';\r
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
`;function R(){const r=o.useId(),[t,n]=o.useState("normal");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("label",{htmlFor:r,children:"روش ارسال"}),e.jsxs(v,{id:r,value:t,onChange:l=>n(l.currentTarget.value),children:[e.jsx("option",{value:"normal",children:"ارسال عادی"}),e.jsx("option",{value:"express",children:"ارسال سریع"})]}),e.jsxs("p",{role:"status",children:["روش انتخاب‌شده: ",t==="express"?"ارسال سریع":"ارسال عادی"]})]})}const K=`import {useId, useState} from 'react';\r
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
`,A=`import {Component, signal} from '@angular/core';\r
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
`;function w(){const[r,t]=o.useState(!1);return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsxs("label",{children:[e.jsx(y,{type:"checkbox",checked:r,onChange:n=>t(n.currentTarget.checked)})," ","دریافت اعلان سفارش"]}),e.jsx("p",{role:"status",children:r?"اعلان سفارش روشن است.":"اعلان سفارش خاموش است."})]})}const G=`import {useState} from 'react';\r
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
`,P=`import {Component, signal} from '@angular/core';\r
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
`;function $(){const r=o.useId(),t=o.useRef(null),[n,l]=o.useState(""),[g,d]=o.useState(""),[u,c]=o.useState("");function b(s){l(s),c(""),s.trim()&&d("")}function h(s){s.preventDefault();const i=n.trim();c(i),d(i?"":"کد سفارش را وارد کنید."),i||t.current?.focus()}return e.jsxs("form",{lang:"fa",dir:"rtl",noValidate:!0,onSubmit:h,style:{display:"grid",gap:"var(--ui-space-3)"},children:[e.jsx(p,{id:r,label:"کد سفارش",hint:"مثلاً AB-1024. خالی بودن کد هنگام ثبت بررسی می‌شود.",required:!0,error:g,children:s=>e.jsx(f,{...s,ref:t,type:"text",dir:"auto",value:n,onChange:i=>b(i.currentTarget.value)})}),e.jsx(C,{type:"submit",style:{justifySelf:"start"},children:"بررسی کد"}),e.jsx("div",{role:"status",children:u&&e.jsxs(e.Fragment,{children:["کد واردشده: ",e.jsx("bdi",{children:u})]})})]})}const V=`import {useId, useRef, useState, type FormEvent} from 'react';\r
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
`,z=`import {Component, ElementRef, signal, viewChild} from '@angular/core';\r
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
`;function O(){const[r,t]=o.useState("09120000000");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(p,{label:"شمارهٔ همراه",hint:"شماره را با صفر آغاز کنید؛ حداکثر ۱۱ رقم.",children:n=>e.jsx(k,{...n,className:"bf-input",dir:"ltr",mask:"mobile",value:r,onValueChange:t})}),e.jsxs("p",{role:"status",children:["مقدار مدل: ",e.jsxs("code",{dir:"ltr",children:['"',r,'"']})]})]})}const q=`import {useState} from 'react';\r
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
`,H=`import {Component} from '@angular/core';\r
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
  styles: \`input { box-sizing: border-box; }\`,\r
})\r
export class MaskedInputExampleComponent {\r
  mobile = '09120000000';\r
}\r
`;function _(){const[r,t]=o.useState(125e4);return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(p,{label:"مبلغ سفارش",hint:"مبلغ را به تومان و بدون علامت منفی وارد کنید.",children:n=>e.jsx(B,{...n,className:"bf-input",dir:"ltr",value:r,onValueChange:t})}),e.jsxs("p",{role:"status",children:["مقدار مدل: ",e.jsx("code",{dir:"ltr",children:r??"null"})]})]})}const J=`import {useState} from 'react';\r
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
`,Q=`import {Component} from '@angular/core';\r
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
`;function W(){const[r,t]=o.useState(-2400);return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(p,{label:"تغییر موجودی",hint:"برای کاهش موجودی، عدد منفی وارد کنید.",children:n=>e.jsx(E,{...n,className:"bf-input",dir:"ltr",value:r,onValueChange:t})}),e.jsxs("p",{role:"status",children:["مقدار مدل: ",e.jsx("code",{dir:"ltr",children:r??"null"})]})]})}const X=`import {useState} from 'react';\r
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
`,Y=`import {Component} from '@angular/core';\r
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
`;function Z(){const[r,t]=o.useState([]);return e.jsxs("div",{dir:"rtl",lang:"fa",children:[e.jsxs("p",{children:["تا ۲ تصویر (",e.jsx("bdi",{dir:"ltr",children:e.jsx("code",{children:"image/*"})}),") با حجم مجموع حداکثر ۲ مِبی‌بایت انتخاب کنید. فایل‌ها ارسال نمی‌شوند."]}),e.jsx(I,{label:"تصاویر پیوست",allowedTypes:["image/*"],maxFiles:2,maxBytes:2*1024**2,value:r,onChange:t}),e.jsxs("p",{role:"status",children:["تعداد فایل‌های انتخاب‌شده: ",r.length.toLocaleString("fa")]})]})}const ee=`import {useState} from 'react';\r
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
`,re=`import {Component} from '@angular/core';\r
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
`,te=[{key:"rasht",label:"رشت",group:"شمال"},{key:"sari",label:"ساری",group:"شمال"},{key:"tehran",label:"تهران",group:"مرکز"},{key:"isfahan",label:"اصفهان",group:"مرکز"},{key:"qom",label:"قم",group:"مرکز",disabled:!0}];function ne(){const[r,t]=o.useState([]);return e.jsxs("div",{dir:"rtl",lang:"fa",children:[e.jsx("p",{children:"با نام شهر یا گروه جست‌وجو کنید. مقصد قم در این نمونه قابل انتخاب نیست."}),e.jsx(j,{label:"مقصدهای ارسال",options:te,value:r,onChange:t}),e.jsxs("p",{role:"status",children:["تعداد انتخاب‌ها: ",r.length.toLocaleString("fa"),"؛ کلیدها:"," ",r.length?e.jsx("bdi",{dir:"ltr",children:r.join(", ")}):"هیچ‌کدام"]})]})}const oe=`import {useState} from 'react';\r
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
`,ae=`import {Component} from '@angular/core';\r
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
`,le=[{key:"tehran",label:"تهران",province:"تهران"},{key:"rasht",label:"رشت",province:"گیلان"},{key:"shiraz",label:"شیراز",province:"فارس"}];function se(){const[r,t]=o.useState(null);return e.jsxs("div",{dir:"rtl",lang:"fa",children:[e.jsx("p",{children:"نام شهر را جست‌وجو کنید و سپس آن را از فهرست انتخاب کنید."}),e.jsx(S,{label:"جست‌وجوی مقصد",options:le,value:r?.key??null,onChange:(n,l)=>t(l)}),e.jsx("p",{role:"status",children:r?e.jsxs(e.Fragment,{children:["مقصد انتخاب‌شده: ",r.label," (استان ",r.province,")؛ کلید: ",e.jsx("bdi",{dir:"ltr",children:r.key})]}):"مقصدی انتخاب نشده است."})]})}const ie=`import {useState} from 'react';\r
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
`,pe=`import {Component, signal} from '@angular/core';\r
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
`;function a(r,t,n){return{preview:e.jsx("div",{className:"ref-docs-form-example",children:e.jsx(r,{})}),snippets:[{framework:"React",code:t},{framework:"Angular",code:n}]}}const de={input:{usage:"برای دادهٔ تک‌خطی مثل نام گیرنده از ورودی متن استفاده کنید. در این نمونه، نام واردشده را بلافاصله زیر ورودی می‌بینید.",example:a(L,M,U),api:[{name:"value / onChange",values:"string / event handler",description:"در ورودی کنترل‌شده، متن را از رویداد تغییر بخوانید و در وضعیت فرم نگه دارید."},{name:"controlSize",values:"sm | md | lg",description:"ارتفاع و فاصلهٔ داخلی ورودی را تنظیم می‌کند."}],accessibility:"برچسب «نام گیرنده» حتی پس از تایپ دیده می‌شود. متن جای‌نگهدار جای برچسب را نمی‌گیرد."},textarea:{usage:"برای یادداشت یا توضیحی که ممکن است چند خط شود از ورودی چندخطی استفاده کنید. این نمونه شمارنده و حد طول متن دارد.",example:a(T,N,D),api:[{name:"rows / maxLength",values:"number",description:"تعداد سطرهای اولیه و حداکثر طول ورودی را تعیین می‌کند."},{name:"value / onChange",values:"string / event handler",description:"متن فعلی را بخوانید؛ برای شمارنده نیازی به ارسال فرم نیست."}],accessibility:"حد طول متن را کنار ورودی بنویسید. کاربر باید بتواند بدون از دست دادن برچسب یا راهنما، روی چند خط تایپ کند."},select:{usage:"وقتی یک گزینه از فهرستی کوتاه لازم است، از فهرست انتخاب بومی استفاده کنید. اینجا روش ارسال را تغییر دهید.",example:a(R,K,A),api:[{name:"value / onChange",values:"string / event handler",description:"شناسهٔ گزینهٔ فعلی را نگه می‌دارد و پس از تغییر آن را در اختیار فرم می‌گذارد."},{name:"children",values:"<option> | <optgroup>",description:"عنوان نمایشی را از مقدار ارسالی هر گزینه جدا کنید."}],accessibility:"با کلیدهای جهت در گزینه‌های فهرست حرکت کنید. برای هر گزینه عنوان قابل فهم بنویسید، نه صرفاً شناسهٔ آن."},choice:{usage:"برای یک انتخاب مستقل مثل دریافت اعلان از چک‌باکس استفاده کنید. برای انتخاب دقیقاً یک گزینه از یک گروه، دکمه‌های رادیویی با نام مشترک مناسب‌اند.",example:a(w,G,P),api:[{name:"type",values:"checkbox | radio",description:"پیش‌فرض چک‌باکس است. نوع رادیویی را برای گزینه‌های انحصاری به کار ببرید."},{name:"checked / onChange",values:"boolean / event handler",description:"وضعیت انتخاب را تعیین می‌کند؛ مقدار بولی را از checked بخوانید."}],accessibility:"برچسبِ متصل به ورودی، سطح کلیک را بزرگ‌تر می‌کند. چک‌باکسِ دارای فوکوس با کلید فاصله تغییر می‌کند."},"form-field":{usage:"برچسب، راهنما و خطای یک ورودی را با فیلد فرم کنار هم قرار دهید. برای دیدن خطا نمونه را با کد خالی ثبت کنید.",example:a($,V,z),api:[{name:"label / hint / error",values:"string",description:"عنوان، راهنمای کوتاه و پیام مشخصِ اصلاح ورودی را نمایش می‌دهد."},{name:"children",values:"render function",description:"ویژگی‌های دریافتی را به ورودی منتقل کنید تا شناسه، توضیح و وضعیت نامعتبر به آن متصل شوند."}],accessibility:"راهنما و خطا باید به همان ورودی مرتبط باشند. هنگام خطا علاوه بر رنگ، پیام متنی نمایش دهید."},"masked-input":{usage:"برای داده‌ای با شکل مشخص، مثل شمارهٔ همراه، از ورودی قالب‌دار استفاده کنید. رقم‌های فارسی را امتحان کنید و مقدار خام را ببینید.",example:a(O,q,H),api:[{name:"mask",values:"mobile | integer | grouped",description:"قالب نمایش و محدودیت رقم‌ها را مشخص می‌کند."},{name:"value / onValueChange",values:"string / callback",description:"رقم‌های خام به‌صورت رشته خوانده می‌شوند تا صفرِ اول شماره از بین نرود."}],accessibility:"ورودی شماره را چپ‌به‌راست و کنار برچسب فارسی نمایش دهید. قالب فقط شکل ورودی را محدود می‌کند؛ اعتبار شماره را جداگانه بررسی کنید."},"price-input":{usage:"برای مبلغ غیرمنفی از ورودی قیمت استفاده کنید. نمایش رقم‌ها گروه‌بندی می‌شود اما مقدار فرم یک عدد است.",example:a(_,J,Q),api:[{name:"value / onValueChange",values:"number | null / callback",description:"مبلغ را بدون جداکننده می‌دهد؛ در حالت خالی مقدار null است."}],accessibility:"واحد مبلغ را در برچسب یا راهنمای قابل مشاهده مشخص کنید. مبلغ صفر با ورودی خالی یکسان نیست."},"grouped-number-input":{usage:"برای عددی که می‌تواند مثبت یا منفی باشد، مثل تغییر موجودی انبار، از ورودی عدد با جداکننده استفاده کنید.",example:a(W,X,Y),api:[{name:"value / onValueChange",values:"number | null / callback",description:"عدد علامت‌دار بدون جداکننده را برمی‌گرداند؛ ورودی خالی null است."}],accessibility:"واحد و معنی علامت منفی را توضیح دهید. علامت نباید با تغییر راستای صفحه جابه‌جا یا مبهم شود."},"file-upload":{usage:"برای افزودن پیوست به یک فرم، ابتدا فایل‌ها را محلی انتخاب و بررسی کنید. این نمونه انتخاب، پیش‌نمایش و حذف تصویر را بدون ارسال به سرور نشان می‌دهد.",example:a(Z,ee,re),api:[{name:"value / onChange",values:"File[] / callback",description:"به فهرست فایل‌های محلی دسترسی می‌دهد. ساخت FormData و ارسال بر عهدهٔ برنامه است."},{name:"allowedTypes / accept",values:"string[] / string",description:"اولی نوع فایل را در کامپوننت بررسی می‌کند؛ دومی صرفاً راهنمای پنجرهٔ انتخاب است."},{name:"maxFiles / maxBytes",values:"number",description:"سقف تعداد و حجم مجموع فایل‌ها را تعیین می‌کند. در سرور نیز فایل‌ها را اعتبارسنجی کنید."}],accessibility:"پیش از انتخاب، محدودیت‌ها را به کاربر بگویید. هر فایل دکمهٔ حذف نام‌دار دارد و خطاهای انتخاب به‌صورت متنی اعلام می‌شوند."},"multi-select":{usage:"برای انتخاب چند گزینه از یک فهرستِ جست‌وجوشدنی استفاده کنید. جست‌وجو فقط موارد قابل مشاهده را تغییر می‌دهد، نه انتخاب‌های قبلی را.",example:a(ne,oe,ae),api:[{name:"options",values:"BaftFieldOption[]",description:"گزینه‌ها کلید یکتا دارند و می‌توانند گروه یا وضعیت غیرفعال داشته باشند."},{name:"value / onChange",values:"BaftFieldKey[] / callback",description:"آرایه‌ای از کلیدهای انتخاب‌شده را نگه می‌دارد."}],accessibility:"با کلید فاصله وضعیت هر چک‌باکس را عوض کنید. گزینهٔ غیرفعال در انتخاب گروهی هم انتخاب نمی‌شود."},lookup:{usage:"برای پیدا کردن و انتخاب یک موجودیت، مثل مقصد ارسال، جست‌وجو و انتخاب را کنار هم قرار دهید. این نمونه با دادهٔ محلی کار می‌کند.",example:a(se,ie,pe),api:[{name:"options",values:"BaftFieldOption[]",description:"فهرست موجودیت‌ها را با کلید یکتا و عنوان نمایشی می‌گیرد."},{name:"value / onChange",values:"BaftFieldKey | null / callback",description:"کلید انتخاب‌شده و شیء متناظر را می‌دهد؛ پاک کردن انتخاب مقدار null می‌دهد."},{name:"onSearch",values:"callback",description:"در صورت نیاز، متن جست‌وجو را برای جست‌وجوی سمت برنامه دریافت کنید."}],accessibility:"کادر جست‌وجو و فهرست انتخاب کنترل‌هایی جدا با برچسب‌اند. انتخاب موجود با تغییر متن جست‌وجو حذف نمی‌شود."}};function xe({id:r}){return e.jsx(F,{guide:de[r]})}export{xe as default};
