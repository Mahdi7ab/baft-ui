import{r as l,j as e}from"./index-DVBAIjbM.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{a as m,B as p}from"./action-menu-Bq7zLmsE.js";import"./index-wueXaWri.js";function f(){const[n,t]=l.useState("انبار مرکزی");return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(m,{label:"نام انبار",locale:"fa",value:n,onSave:t,required:!0,maxLength:80})})}function v(){const[n,t]=l.useState("Central warehouse");return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(m,{label:"Warehouse name",locale:"en",value:n,onSave:t,required:!0,maxLength:80})})}const b=`import {useState} from 'react';
import {BaftInlineEdit} from '../../react';
import '../../styles/tokens.css';
import '../../styles/inline-edit.css';

export function InlineEditDemo() {
  const [value, setValue] = useState("انبار مرکزی");
  return <div lang="fa" dir="rtl">
    <BaftInlineEdit label="نام انبار" locale="fa" value={value} onSave={setValue} required maxLength={80}/>
  </div>;
}
`,g=`import {Component, signal} from '@angular/core';
import {BaftInlineEditComponent} from '../../angular';

// Load styles/tokens.css and styles/inline-edit.css globally.
@Component({selector: 'app-inline-edit-demo', standalone: true, imports: [BaftInlineEditComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`
    <baft-inline-edit fieldId="demo-inline-warehouse" label="نام انبار" locale="fa"
      [value]="value()" [save]="save" [maxLength]="80" required />\`})
export class InlineEditDemoComponent {
  readonly value = signal("انبار مرکزی");
  readonly save = (value: string) => {this.value.set(value);};
}
`,h=`import {useState} from 'react';
import {BaftInlineEdit} from '../../react';
import '../../styles/tokens.css';
import '../../styles/inline-edit.css';

export function InlineEditDemo() {
  const [value, setValue] = useState("Central warehouse");
  return <div lang="en" dir="ltr">
    <BaftInlineEdit label="Warehouse name" locale="en" value={value} onSave={setValue} required maxLength={80}/>
  </div>;
}
`,A=`import {Component, signal} from '@angular/core';
import {BaftInlineEditComponent} from '../../angular';

// Load styles/tokens.css and styles/inline-edit.css globally.
@Component({selector: 'app-inline-edit-demo', standalone: true, imports: [BaftInlineEditComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`
    <baft-inline-edit fieldId="demo-inline-warehouse" label="Warehouse name" locale="en"
      [value]="value()" [save]="save" [maxLength]="80" required />\`})
export class InlineEditDemoComponent {
  readonly value = signal("Central warehouse");
  readonly save = (value: string) => {this.value.set(value);};
}
`,d=[{id:"view",label:"مشاهدهٔ جزئیات"},{id:"rename",label:"تغییر نام"},{id:"archive",label:"بایگانی",disabled:!0},{id:"delete",label:"حذف",danger:!0}];function y(){const[n,t]=l.useState("");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(p,{label:"عملیات انبار",actions:d,onAction:t}),e.jsx("p",{role:"status",children:d.find(o=>o.id===n)?.label??"هنوز عملیاتی انتخاب نشده است"})]})}const u=[{id:"view",label:"View details"},{id:"rename",label:"Rename"},{id:"archive",label:"Archive",disabled:!0},{id:"delete",label:"Delete",danger:!0}];function x(){const[n,t]=l.useState("");return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx(p,{label:"Warehouse actions",actions:u,onAction:t}),e.jsx("p",{role:"status",children:u.find(o=>o.id===n)?.label??"No action selected"})]})}const B=`import {useState} from 'react';
import {BaftActionMenu, type BaftMenuAction} from '../../react';
import '../../styles/tokens.css';
import '../../styles/action-menu.css';

const actions: readonly BaftMenuAction[] = [
  {
    "id": "view",
    "label": "مشاهدهٔ جزئیات"
  },
  {
    "id": "rename",
    "label": "تغییر نام"
  },
  {
    "id": "archive",
    "label": "بایگانی",
    "disabled": true
  },
  {
    "id": "delete",
    "label": "حذف",
    "danger": true
  }
];

export function ActionMenuDemo() {
  const [selection, setSelection] = useState('');
  return <div lang="fa" dir="rtl">
    <BaftActionMenu label="عملیات انبار" actions={actions} onAction={setSelection}/>
    <p role="status">{actions.find(action => action.id === selection)?.label ?? 'هنوز عملیاتی انتخاب نشده است'}</p>
  </div>;
}
`,I=`import {Component, signal} from '@angular/core';
import {BaftActionMenuComponent, type BaftMenuAction} from '../../angular';

// Load styles/tokens.css and styles/action-menu.css globally.
@Component({selector: 'app-action-menu-demo', standalone: true, imports: [BaftActionMenuComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`
    <baft-action-menu panelId="demo-warehouse-actions" label="عملیات انبار" [actions]="actions" (action)="selection.set($event)" />
    <p role="status">{{selectedLabel() ?? 'هنوز عملیاتی انتخاب نشده است'}}</p>\`})
export class ActionMenuDemoComponent {
  readonly actions: readonly BaftMenuAction[] = [
  {
    "id": "view",
    "label": "مشاهدهٔ جزئیات"
  },
  {
    "id": "rename",
    "label": "تغییر نام"
  },
  {
    "id": "archive",
    "label": "بایگانی",
    "disabled": true
  },
  {
    "id": "delete",
    "label": "حذف",
    "danger": true
  }
];
  readonly selection = signal('');
  selectedLabel() {return this.actions.find(action => action.id === this.selection())?.label;}
}
`,M=`import {useState} from 'react';
import {BaftActionMenu, type BaftMenuAction} from '../../react';
import '../../styles/tokens.css';
import '../../styles/action-menu.css';

const actions: readonly BaftMenuAction[] = [
  {
    "id": "view",
    "label": "View details"
  },
  {
    "id": "rename",
    "label": "Rename"
  },
  {
    "id": "archive",
    "label": "Archive",
    "disabled": true
  },
  {
    "id": "delete",
    "label": "Delete",
    "danger": true
  }
];

export function ActionMenuDemo() {
  const [selection, setSelection] = useState('');
  return <div lang="en" dir="ltr">
    <BaftActionMenu label="Warehouse actions" actions={actions} onAction={setSelection}/>
    <p role="status">{actions.find(action => action.id === selection)?.label ?? 'No action selected'}</p>
  </div>;
}
`,E=`import {Component, signal} from '@angular/core';
import {BaftActionMenuComponent, type BaftMenuAction} from '../../angular';

// Load styles/tokens.css and styles/action-menu.css globally.
@Component({selector: 'app-action-menu-demo', standalone: true, imports: [BaftActionMenuComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`
    <baft-action-menu panelId="demo-warehouse-actions" label="Warehouse actions" [actions]="actions" (action)="selection.set($event)" />
    <p role="status">{{selectedLabel() ?? 'No action selected'}}</p>\`})
export class ActionMenuDemoComponent {
  readonly actions: readonly BaftMenuAction[] = [
  {
    "id": "view",
    "label": "View details"
  },
  {
    "id": "rename",
    "label": "Rename"
  },
  {
    "id": "archive",
    "label": "Archive",
    "disabled": true
  },
  {
    "id": "delete",
    "label": "Delete",
    "danger": true
  }
];
  readonly selection = signal('');
  selectedLabel() {return this.actions.find(action => action.id === this.selection())?.label;}
}
`;function i(n,t,o,s){return{preview:e.jsx("div",{className:`ref-docs-${s}-example`,children:e.jsx(n,{})}),snippets:[{framework:"React",code:t},{framework:"Angular",code:o}]}}const a=(n,t,o,s)=>({name:n,values:t,description:o,descriptionEn:s}),r=[a("label / value","string / string","نام و مقدار ذخیره‌شده را مشخص کنید.","Provide the label and saved value."),a("required / disabled / maxLength","boolean / boolean / number","اعتبارسنجی، وضعیت و طول ورودی را تنظیم کنید.","Set validation, availability and the input length limit."),a("locale / errorMessage","string / string","زبان پیام‌ها و پیام اختیاری خطای ذخیره را تنظیم کنید.","Set the message language and an optional save error message.")],c=[a("label / actions","string / readonly BaftMenuAction[]","عنوان دکمه و عملیات با شناسهٔ یکتا را بدهید. هر عملیات می‌تواند غیرفعال یا پرخطر باشد.","Provide a button label and actions with unique IDs. Actions may be disabled or marked as dangerous."),a("placement / disabled","PanelPlacement / boolean","جایگاه فهرست و وضعیت دکمه را تنظیم کنید.","Set the preferred panel placement and disable the trigger when needed.")],L={usage:"برای ویرایش یک مقدار کوتاه در همان محل از این کنترل استفاده کنید. برنامه مقدار ذخیره‌شده را نگه می‌دارد و پس از موفقیت، آن را به‌روز می‌کند. تابع ذخیره می‌تواند ناهمگام باشد.",accessibility:"دکمهٔ ویرایش نام فیلد را اعلام می‌کند. با Enter ذخیره و با Escape انصراف دهید. خطا اعلام می‌شود و متن واردشده برای تلاش دوباره باقی می‌ماند.",example:{...i(f,b,g,"form"),english:i(v,h,A,"form")},frameworkApi:{React:{component:"BaftInlineEdit",members:[...r,a("onSave","(value: string) => void | Promise<void>","مقدار را ذخیره و وضعیت برنامه را به‌روز کنید.","Save the value and update host state.")]},Angular:{component:"BaftInlineEditComponent",selector:"baft-inline-edit",members:[...r,a("fieldId / save","string / callback","شناسهٔ یکتا و تابع ذخیره را بدهید.","Provide a unique input ID and save callback.")]},Vue:{component:"BaftInlineEdit",members:[...r,a("save","(value: string) => void | Promise<void>","تابع ذخیره را بدهید و مقدار را پس از موفقیت به‌روز کنید.","Provide a save function and update the value after success.")]}}},j={usage:"برای مجموعه‌ای از عملیات مرتبط با یک مورد، منوی دکمه‌ای باز کنید. شناسهٔ عملیات انتخاب‌شده را در برنامه مدیریت کنید.",accessibility:"با کلیدهای جهت‌نما، Home و End بین عملیات فعال حرکت کنید. تایپ نام، گزینه را پیدا می‌کند. Tab به کنترل بعدی می‌رود و Escape فوکوس را به دکمه برمی‌گرداند.",example:{...i(y,B,I,"navigation"),english:i(x,M,E,"navigation")},frameworkApi:{React:{component:"BaftActionMenu",members:[...c,a("onAction / onOpenChange","callback","شناسهٔ عملیات و تغییر وضعیت منو را دریافت کنید.","Receive the action ID and optional open-state changes.")]},Angular:{component:"BaftActionMenuComponent",selector:"baft-action-menu",members:[...c,a("panelId / action / openChange","string / output","شناسهٔ یکتا بدهید و رویدادها را دریافت کنید.","Provide a unique panel ID and observe events.")]},Vue:{component:"BaftActionMenu",members:[...c,a("action / openChange","event","شناسهٔ عملیات و تغییر وضعیت را دریافت کنید.","Receive the action ID and open-state changes.")]}}};export{j as a,L as i};
