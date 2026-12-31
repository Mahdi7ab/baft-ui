import{r as o,j as t}from"./index-DVBAIjbM.js";import{D as a}from"./docs-component-guide-CfLqguxu.js";import"./report-locales-CEI7TTaw.js";import{BaftTextEditor as l}from"./editor-dRAOQIwV.js";import"./index-wueXaWri.js";/* empty css               */import"./tabs-DJGkKCeE.js";import"./tabs-DYBoRfFy.js";import"./index-DWfQLfCo.js";import"./toolbar-DfyMbQAm.js";const i="<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>",n=["bold","italic","link","table"];function s(){const[e,r]=o.useState(i);return t.jsxs("div",{dir:"rtl",lang:"fa",children:[t.jsx(l,{label:"یادداشت سفارش",toolbar:n,showCharacterCount:!1,value:e,onChange:r}),t.jsxs("figure",{style:{marginInline:0},children:[t.jsxs("figcaption",{children:["خروجی ",t.jsx("bdi",{dir:"ltr",lang:"en",children:"HTML"})]}),e?t.jsx("pre",{dir:"ltr",style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere",textAlign:"start"},children:t.jsx("code",{children:e})}):t.jsx("p",{children:"خروجی خالی است."})]})]})}const d=`import {useState} from 'react';\r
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
`,c="<p>Delivery is scheduled for <strong>the morning</strong>.</p>",m={toolbar:"Text formatting",bold:"Bold",italic:"Italic",link:"Insert or edit link",table:"Insert table",url:"URL",apply:"Apply",cancel:"Cancel",invalidUrl:"Enter a valid, supported URL.",addRow:"Add row",addColumn:"Add column",deleteRow:"Delete row",deleteColumn:"Delete column",deleteTable:"Delete table"},u=["bold","italic","link","table"];function f(){const[e,r]=o.useState(c);return t.jsxs("div",{dir:"ltr",lang:"en",children:[t.jsx(l,{label:"Order note",labels:m,dir:"ltr",toolbar:u,showCharacterCount:!1,value:e,onChange:r}),t.jsxs("figure",{style:{marginInline:0},children:[t.jsx("figcaption",{children:"HTML output"}),e?t.jsx("pre",{dir:"ltr",style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere",textAlign:"start"},children:t.jsx("code",{children:e})}):t.jsx("p",{children:"The output is empty."})]})]})}const g=`import {useState} from 'react';\r
import {BaftTextEditor, type BaftTextEditorAction, type BaftTextEditorLabels} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/editor.css';\r
\r
const initialHtml = '<p>Delivery is scheduled for <strong>the morning</strong>.</p>';\r
const labels = {\r
  toolbar: 'Text formatting',\r
  bold: 'Bold', italic: 'Italic', link: 'Insert or edit link', table: 'Insert table',\r
  url: 'URL', apply: 'Apply', cancel: 'Cancel', invalidUrl: 'Enter a valid, supported URL.',\r
  addRow: 'Add row', addColumn: 'Add column', deleteRow: 'Delete row',\r
  deleteColumn: 'Delete column', deleteTable: 'Delete table',\r
} satisfies Partial<BaftTextEditorLabels>;\r
const toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];\r
\r
export default function TextEditorExample() {\r
  const [html, setHtml] = useState(initialHtml);\r
\r
  return (\r
    <div dir="ltr" lang="en">\r
      <BaftTextEditor\r
        label="Order note"\r
        labels={labels}\r
        dir="ltr"\r
        toolbar={toolbar}\r
        showCharacterCount={false}\r
        value={html}\r
        onChange={setHtml}\r
      />\r
      <figure style={{marginInline: 0}}>\r
        <figcaption>HTML output</figcaption>\r
        {html ? (\r
          <pre dir="ltr" style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', textAlign: 'start'}}><code>{html}</code></pre>\r
        ) : <p>The output is empty.</p>}\r
      </figure>\r
    </div>\r
  );\r
}\r
`,h=`import {Component} from '@angular/core';\r
import {toSignal} from '@angular/core/rxjs-interop';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftTextEditorComponent, type BaftTextEditorAction, type BaftTextEditorLabels} from '../../angular';\r
\r
const initialHtml = '<p>Delivery is scheduled for <strong>the morning</strong>.</p>';\r
const labels = {\r
  toolbar: 'Text formatting',\r
  bold: 'Bold', italic: 'Italic', link: 'Insert or edit link', table: 'Insert table',\r
  url: 'URL', apply: 'Apply', cancel: 'Cancel', invalidUrl: 'Enter a valid, supported URL.',\r
  addRow: 'Add row', addColumn: 'Add column', deleteRow: 'Delete row',\r
  deleteColumn: 'Delete column', deleteTable: 'Delete table',\r
} satisfies Partial<BaftTextEditorLabels>;\r
\r
// Load styles/tokens.css and styles/editor.css globally in the host application.\r
@Component({\r
  selector: 'app-text-editor-example-en',\r
  standalone: true,\r
  imports: [BaftTextEditorComponent, ReactiveFormsModule],\r
  template: \`\r
    <div dir="ltr" lang="en">\r
      <baft-text-editor\r
        label="Order note"\r
        [labels]="labels"\r
        dir="ltr"\r
        [toolbar]="toolbar"\r
        [showCharacterCount]="false"\r
        [formControl]="note"\r
      />\r
      <figure style="margin-inline: 0">\r
        <figcaption>HTML output</figcaption>\r
        @if (html(); as value) {\r
          <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere; text-align: start"><code>{{ value }}</code></pre>\r
        } @else {\r
          <p>The output is empty.</p>\r
        }\r
      </figure>\r
    </div>\r
  \`,\r
})\r
export class TextEditorEnglishExampleComponent {\r
  readonly labels = labels;\r
  readonly toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];\r
  readonly note = new FormControl(initialHtml, {nonNullable: true});\r
  readonly html = toSignal(this.note.valueChanges, {initialValue: this.note.value});\r
}\r
`,x={usage:t.jsxs(t.Fragment,{children:["برای محتوایی مثل یادداشت سفارش که به قالب‌بندی نیاز دارد، از ویرایشگر متن غنی استفاده کنید. یادداشت را تغییر دهید یا بخشی از آن را با نوار ابزار قالب‌بندی کنید؛ خروجی ",t.jsx("bdi",{lang:"en",children:"HTML"})," به‌صورت متن زیر ویرایشگر دیده می‌شود."]}),example:{preview:t.jsx("div",{className:"ref-docs-editing-example",children:t.jsx(s,{})}),snippets:[{framework:"React",code:d},{framework:"Angular",code:p}],english:{preview:t.jsx("div",{className:"ref-docs-editing-example",children:t.jsx(f,{})}),snippets:[{framework:"React",code:g},{framework:"Angular",code:h}]}},api:[{name:"value / onChange",values:"string / callback",description:"محتوا را به صورت HTML نگه دارید و رشتهٔ جدید را بعد از ویرایش دریافت کنید. برای نمایش کد خروجی، آن را به‌صورت متن درج کنید.",descriptionEn:"Store the content as HTML and read the updated string after each edit. To show the HTML source, render it as text."},{name:"label / dir",values:"string / rtl | ltr",description:"برای خود ویرایشگر برچسب خوانا تعیین کنید و راستای متن را با زبان محتوا هماهنگ کنید.",descriptionEn:"Give the editor a clear label and match the text direction to the language of the content."},{name:"toolbar",values:"readonly BaftTextEditorAction[]",description:"ابزارهایی را که کاربر برای قالب‌بندی نیاز دارد مشخص می‌کند.",descriptionEn:"Choose which formatting tools to make available."}],accessibility:"برای ناحیهٔ ویرایش برچسب کوتاه و پایدار بگذارید. نام دکمه‌های نوار ابزار باید کارشان را توضیح دهد. در حالت کنتراست بالای سیستم، خط زیر دکمهٔ قالب‌بندی فعال و خط‌چین دور دکمهٔ دارای فوکوس دیده می‌شود. بهتر است خروجی HTML در هر بار تایپ به گویشگر اعلام نشود."};function B(){return t.jsx(a,{guide:x})}export{B as default};
