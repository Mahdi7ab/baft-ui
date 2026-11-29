import{x as o,j as r}from"./index-bDX4mtkg.js";import{D as i}from"./docs-component-guide-BUXIrfyJ.js";import{BaftTextEditor as a}from"./editor-CeJE_qZu.js";/* empty css               */import"./tabs-DKvvYGFC.js";import"./toolbar-DfyMbQAm.js";const l="<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>",n=["bold","italic","link","table"];function s(){const[t,e]=o.useState(l);return r.jsxs("div",{dir:"rtl",lang:"fa",children:[r.jsx(a,{label:"یادداشت سفارش",toolbar:n,showCharacterCount:!1,value:t,onChange:e}),r.jsxs("figure",{style:{marginInline:0},children:[r.jsxs("figcaption",{children:["خروجی ",r.jsx("bdi",{dir:"ltr",lang:"en",children:"HTML"})]}),t?r.jsx("pre",{dir:"ltr",style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere",textAlign:"start"},children:r.jsx("code",{children:t})}):r.jsx("p",{children:"خروجی خالی است."})]})]})}const d=`import {useState} from 'react';\r
import {BaftTextEditor, type BaftTextEditorAction} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/editor.css';\r
\r
const initialHtml = '<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>';\r
const toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];\r
\r
export default function TextEditorExample() {\r
  const [html, setHtml] = useState(initialHtml);\r
\r
  return (\r
    <div dir="rtl" lang="fa">\r
      <BaftTextEditor\r
        label="یادداشت سفارش"\r
        toolbar={toolbar}\r
        showCharacterCount={false}\r
        value={html}\r
        onChange={setHtml}\r
      />\r
      <figure style={{marginInline: 0}}>\r
        <figcaption>خروجی <bdi dir="ltr" lang="en">HTML</bdi></figcaption>\r
        {html ? (\r
          <pre dir="ltr" style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', textAlign: 'start'}}><code>{html}</code></pre>\r
        ) : <p>خروجی خالی است.</p>}\r
      </figure>\r
    </div>\r
  );\r
}\r
`,p=`import {Component} from '@angular/core';\r
import {toSignal} from '@angular/core/rxjs-interop';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftTextEditorComponent, type BaftTextEditorAction} from '../../angular';\r
\r
const initialHtml = '<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>';\r
\r
// Load styles/tokens.css and styles/editor.css globally in the host application.\r
@Component({\r
  selector: 'app-text-editor-example',\r
  standalone: true,\r
  imports: [BaftTextEditorComponent, ReactiveFormsModule],\r
  template: \`\r
    <div dir="rtl" lang="fa">\r
      <baft-text-editor\r
        label="یادداشت سفارش"\r
        [toolbar]="toolbar"\r
        [showCharacterCount]="false"\r
        [formControl]="note"\r
      />\r
      <figure style="margin-inline: 0">\r
        <figcaption>خروجی <bdi dir="ltr" lang="en">HTML</bdi></figcaption>\r
        @if (html(); as value) {\r
          <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere; text-align: start"><code>{{ value }}</code></pre>\r
        } @else {\r
          <p>خروجی خالی است.</p>\r
        }\r
      </figure>\r
    </div>\r
  \`,\r
})\r
export class TextEditorExampleComponent {\r
  readonly toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];\r
  readonly note = new FormControl(initialHtml, {nonNullable: true});\r
  readonly html = toSignal(this.note.valueChanges, {initialValue: this.note.value});\r
}\r
`,c={usage:r.jsxs(r.Fragment,{children:["برای محتوایی مثل یادداشت سفارش که به قالب‌بندی نیاز دارد، از ویرایشگر متن غنی استفاده کنید. یادداشت را تغییر دهید یا بخشی از آن را با نوار ابزار قالب‌بندی کنید؛ خروجی ",r.jsx("bdi",{lang:"en",children:"HTML"})," به‌صورت متن زیر ویرایشگر دیده می‌شود."]}),example:{preview:r.jsx("div",{className:"ref-docs-editing-example",children:r.jsx(s,{})}),snippets:[{framework:"React",code:d},{framework:"Angular",code:p}]},api:[{name:"value / onChange",values:"string / callback",description:"محتوا را به صورت HTML نگه دارید و رشتهٔ جدید را بعد از ویرایش دریافت کنید. برای نمایش کد خروجی، آن را به‌صورت متن درج کنید."},{name:"label / dir",values:"string / rtl | ltr",description:"برای خود ویرایشگر برچسب خوانا تعیین کنید و راستای متن را با زبان محتوا هماهنگ کنید."},{name:"toolbar",values:"readonly BaftTextEditorAction[]",description:"ابزارهایی را که کاربر برای قالب‌بندی نیاز دارد مشخص می‌کند."}],accessibility:"برای ناحیهٔ ویرایش برچسب کوتاه و پایدار بگذارید. نام دکمه‌های نوار ابزار باید کارشان را توضیح دهد. بهتر است خروجی HTML در هر بار تایپ به گویشگر اعلام نشود."};function b(){return r.jsx(i,{guide:c})}export{b as default};
