import{r as l,j as t}from"./index-DVKW4oFm.js";import{D as a}from"./docs-component-guide-Ds2Fkkv6.js";import{BaftTextEditor as o}from"./editor-1t6kdfUz.js";/* empty css               */import"./tabs-Dum7pRLE.js";import"./index--913GYoI.js";import"./toolbar-DfyMbQAm.js";const i="<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>",n=["bold","italic","link","table"];function s(){const[e,r]=l.useState(i);return t.jsxs("div",{dir:"rtl",lang:"fa",children:[t.jsx(o,{label:"یادداشت سفارش",toolbar:n,showCharacterCount:!1,value:e,onChange:r}),t.jsxs("figure",{style:{marginInline:0},children:[t.jsxs("figcaption",{children:["خروجی ",t.jsx("bdi",{dir:"ltr",lang:"en",children:"HTML"})]}),e?t.jsx("pre",{dir:"ltr",style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere",textAlign:"start"},children:t.jsx("code",{children:e})}):t.jsx("p",{children:"خروجی خالی است."})]})]})}const d=`import {useState} from 'react';\r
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
`,c="<p>Delivery is scheduled for <strong>the morning</strong>.</p>",m={toolbar:"Text formatting",bold:"Bold",italic:"Italic",link:"Insert or edit link",table:"Insert table",url:"URL",apply:"Apply",cancel:"Cancel",invalidUrl:"Enter a valid, supported URL.",addRow:"Add row",addColumn:"Add column",deleteRow:"Delete row",deleteColumn:"Delete column",deleteTable:"Delete table"},u=["bold","italic","link","table"];function f(){const[e,r]=l.useState(c);return t.jsxs("div",{dir:"ltr",lang:"en",children:[t.jsx(o,{label:"Order note",labels:m,dir:"ltr",toolbar:u,showCharacterCount:!1,value:e,onChange:r}),t.jsxs("figure",{style:{marginInline:0},children:[t.jsx("figcaption",{children:"HTML output"}),e?t.jsx("pre",{dir:"ltr",style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere",textAlign:"start"},children:t.jsx("code",{children:e})}):t.jsx("p",{children:"The output is empty."})]})]})}const g=`import {useState} from 'react';
import {BaftTextEditor, type BaftTextEditorAction, type BaftTextEditorLabels} from '../../react';
import '../../styles/tokens.css';
import '../../styles/editor.css';

const initialHtml = '<p>Delivery is scheduled for <strong>the morning</strong>.</p>';
const labels = {
  toolbar: 'Text formatting',
  bold: 'Bold', italic: 'Italic', link: 'Insert or edit link', table: 'Insert table',
  url: 'URL', apply: 'Apply', cancel: 'Cancel', invalidUrl: 'Enter a valid, supported URL.',
  addRow: 'Add row', addColumn: 'Add column', deleteRow: 'Delete row',
  deleteColumn: 'Delete column', deleteTable: 'Delete table',
} satisfies Partial<BaftTextEditorLabels>;
const toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];

export default function TextEditorExample() {
  const [html, setHtml] = useState(initialHtml);

  return (
    <div dir="ltr" lang="en">
      <BaftTextEditor
        label="Order note"
        labels={labels}
        dir="ltr"
        toolbar={toolbar}
        showCharacterCount={false}
        value={html}
        onChange={setHtml}
      />
      <figure style={{marginInline: 0}}>
        <figcaption>HTML output</figcaption>
        {html ? (
          <pre dir="ltr" style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', textAlign: 'start'}}><code>{html}</code></pre>
        ) : <p>The output is empty.</p>}
      </figure>
    </div>
  );
}
`,x=`import {Component} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTextEditorComponent, type BaftTextEditorAction, type BaftTextEditorLabels} from '../../angular';

const initialHtml = '<p>Delivery is scheduled for <strong>the morning</strong>.</p>';
const labels = {
  toolbar: 'Text formatting',
  bold: 'Bold', italic: 'Italic', link: 'Insert or edit link', table: 'Insert table',
  url: 'URL', apply: 'Apply', cancel: 'Cancel', invalidUrl: 'Enter a valid, supported URL.',
  addRow: 'Add row', addColumn: 'Add column', deleteRow: 'Delete row',
  deleteColumn: 'Delete column', deleteTable: 'Delete table',
} satisfies Partial<BaftTextEditorLabels>;

// Load styles/tokens.css and styles/editor.css globally in the host application.
@Component({
  selector: 'app-text-editor-example-en',
  standalone: true,
  imports: [BaftTextEditorComponent, ReactiveFormsModule],
  template: \`
    <div dir="ltr" lang="en">
      <baft-text-editor
        label="Order note"
        [labels]="labels"
        dir="ltr"
        [toolbar]="toolbar"
        [showCharacterCount]="false"
        [formControl]="note"
      />
      <figure style="margin-inline: 0">
        <figcaption>HTML output</figcaption>
        @if (html(); as value) {
          <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere; text-align: start"><code>{{ value }}</code></pre>
        } @else {
          <p>The output is empty.</p>
        }
      </figure>
    </div>
  \`,
})
export class TextEditorEnglishExampleComponent {
  readonly labels = labels;
  readonly toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];
  readonly note = new FormControl(initialHtml, {nonNullable: true});
  readonly html = toSignal(this.note.valueChanges, {initialValue: this.note.value});
}
`,h={usage:t.jsxs(t.Fragment,{children:["برای محتوایی مثل یادداشت سفارش که به قالب‌بندی نیاز دارد، از ویرایشگر متن غنی استفاده کنید. یادداشت را تغییر دهید یا بخشی از آن را با نوار ابزار قالب‌بندی کنید؛ خروجی ",t.jsx("bdi",{lang:"en",children:"HTML"})," به‌صورت متن زیر ویرایشگر دیده می‌شود."]}),example:{preview:t.jsx("div",{className:"ref-docs-editing-example",children:t.jsx(s,{})}),snippets:[{framework:"React",code:d},{framework:"Angular",code:p}],english:{preview:t.jsx("div",{className:"ref-docs-editing-example",children:t.jsx(f,{})}),snippets:[{framework:"React",code:g},{framework:"Angular",code:x}]}},api:[{name:"value / onChange",values:"string / callback",description:"محتوا را به صورت HTML نگه دارید و رشتهٔ جدید را بعد از ویرایش دریافت کنید. برای نمایش کد خروجی، آن را به‌صورت متن درج کنید."},{name:"label / dir",values:"string / rtl | ltr",description:"برای خود ویرایشگر برچسب خوانا تعیین کنید و راستای متن را با زبان محتوا هماهنگ کنید."},{name:"toolbar",values:"readonly BaftTextEditorAction[]",description:"ابزارهایی را که کاربر برای قالب‌بندی نیاز دارد مشخص می‌کند."}],accessibility:"برای ناحیهٔ ویرایش برچسب کوتاه و پایدار بگذارید. نام دکمه‌های نوار ابزار باید کارشان را توضیح دهد. در حالت کنتراست بالای سیستم، خط زیر دکمهٔ قالب‌بندی فعال و خط‌چین دور دکمهٔ دارای فوکوس دیده می‌شود. بهتر است خروجی HTML در هر بار تایپ به گویشگر اعلام نشود."};function j(){return t.jsx(a,{guide:h})}export{j as default};
