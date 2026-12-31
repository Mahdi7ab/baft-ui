import{r as s,j as e}from"./index-DVBAIjbM.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{c as g,a as h,b as C,B as y}from"./filter-bar-Bw_mo0Kp.js";import"./index-wueXaWri.js";const x=[{id:"1",label:"انبار مرکزی"},{id:"2",label:"انبار غرب"},{id:"3",label:"انبار شرق"}];function B(){const[o,t]=s.useState("");return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(g,{label:"مقصد ارسال",locale:"fa",options:x,value:o,onValueChange:t})})}const w=[{id:"1",label:"Central warehouse"},{id:"2",label:"West warehouse"},{id:"3",label:"East warehouse"}];function F(){const[o,t]=s.useState("");return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(g,{label:"Shipping destination",locale:"en",options:w,value:o,onValueChange:t})})}const k=`import {useState} from 'react';
import {BaftCombobox, type BaftComboboxOption} from '../../react';
import '../../styles/tokens.css';
import '../../styles/combobox.css';

const options: readonly BaftComboboxOption[] = [
  {
    "id": "1",
    "label": "انبار مرکزی"
  },
  {
    "id": "2",
    "label": "انبار غرب"
  },
  {
    "id": "3",
    "label": "انبار شرق"
  }
];

export function ComboboxDemo() {
  const [value, setValue] = useState('');
  return <div lang="fa" dir="rtl">
    <BaftCombobox label="مقصد ارسال" locale="fa" options={options} value={value} onValueChange={setValue}/>
  </div>;
}
`,R=`import {Component} from '@angular/core';
import {BaftComboboxComponent, type BaftComboboxOption} from '../../angular';

// Load styles/tokens.css and styles/combobox.css globally.
@Component({
  selector: 'app-combobox-demo', standalone: true, imports: [BaftComboboxComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: \`<baft-combobox fieldId="shipping-destination" label="مقصد ارسال" locale="fa" [options]="options" />\`,
})
export class ComboboxDemo {
  readonly options: readonly BaftComboboxOption[] = [
  {
    "id": "1",
    "label": "انبار مرکزی"
  },
  {
    "id": "2",
    "label": "انبار غرب"
  },
  {
    "id": "3",
    "label": "انبار شرق"
  }
];
}
`,A=`import {useState} from 'react';
import {BaftCombobox, type BaftComboboxOption} from '../../react';
import '../../styles/tokens.css';
import '../../styles/combobox.css';

const options: readonly BaftComboboxOption[] = [
  {
    "id": "1",
    "label": "Central warehouse"
  },
  {
    "id": "2",
    "label": "West warehouse"
  },
  {
    "id": "3",
    "label": "East warehouse"
  }
];

export function ComboboxDemo() {
  const [value, setValue] = useState('');
  return <div lang="en" dir="ltr">
    <BaftCombobox label="Shipping destination" locale="en" options={options} value={value} onValueChange={setValue}/>
  </div>;
}
`,S=`import {Component} from '@angular/core';
import {BaftComboboxComponent, type BaftComboboxOption} from '../../angular';

// Load styles/tokens.css and styles/combobox.css globally.
@Component({
  selector: 'app-combobox-demo', standalone: true, imports: [BaftComboboxComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: \`<baft-combobox fieldId="shipping-destination" label="Shipping destination" locale="en" [options]="options" />\`,
})
export class ComboboxDemo {
  readonly options: readonly BaftComboboxOption[] = [
  {
    "id": "1",
    "label": "Central warehouse"
  },
  {
    "id": "2",
    "label": "West warehouse"
  },
  {
    "id": "3",
    "label": "East warehouse"
  }
];
}
`;function D(){const[o,t]=s.useState(!1);return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsxs(h,{triggerLabel:"اطلاعات ارسال",title:"بازهٔ تحویل",locale:"fa",children:[e.jsx("p",{children:"تحویل از ساعت ۹ تا ۱۲ انجام می‌شود."}),e.jsx("button",{type:"button",className:"bf-popover__close",onClick:()=>t(!0),children:"علامت‌گذاری به‌عنوان بررسی‌شده"}),o&&e.jsx("p",{role:"status",children:"بررسی شد."})]})})}function T(){const[o,t]=s.useState(!1);return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsxs(h,{triggerLabel:"Shipping information",title:"Delivery window",locale:"en",children:[e.jsx("p",{children:"Delivery is available from 9 AM to noon."}),e.jsx("button",{type:"button",className:"bf-popover__close",onClick:()=>t(!0),children:"Mark as reviewed"}),o&&e.jsx("p",{role:"status",children:"Reviewed."})]})})}const L=`import {useState} from 'react';
import {BaftPopover} from '../../react';
import '../../styles/tokens.css';
import '../../styles/popover.css';

export function PopoverDemo() {
  const [reviewed, setReviewed] = useState(false);
  return <div lang="fa" dir="rtl">
    <BaftPopover triggerLabel="اطلاعات ارسال" title="بازهٔ تحویل" locale="fa">
      <p>تحویل از ساعت ۹ تا ۱۲ انجام می‌شود.</p>
      <button type="button" className="bf-popover__close" onClick={() => setReviewed(true)}>علامت‌گذاری به‌عنوان بررسی‌شده</button>
      {reviewed && <p role="status">بررسی شد.</p>}
    </BaftPopover>
  </div>;
}
`,P=`import {Component, signal} from '@angular/core';
import {BaftPopoverComponent} from '../../angular';

// Load styles/tokens.css and styles/popover.css globally.
@Component({
  selector: 'app-popover-demo', standalone: true, imports: [BaftPopoverComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: \`<baft-popover panelId="shipping-information" triggerLabel="اطلاعات ارسال" title="بازهٔ تحویل" locale="fa">
    <p>تحویل از ساعت ۹ تا ۱۲ انجام می‌شود.</p>
    <button type="button" class="bf-popover__close" (click)="reviewed.set(true)">علامت‌گذاری به‌عنوان بررسی‌شده</button>
    @if (reviewed()) { <p role="status">بررسی شد.</p> }
  </baft-popover>\`,
})
export class PopoverDemo {
  readonly reviewed = signal(false);
}
`,j=`import {useState} from 'react';
import {BaftPopover} from '../../react';
import '../../styles/tokens.css';
import '../../styles/popover.css';

export function PopoverDemo() {
  const [reviewed, setReviewed] = useState(false);
  return <div lang="en" dir="ltr">
    <BaftPopover triggerLabel="Shipping information" title="Delivery window" locale="en">
      <p>Delivery is available from 9 AM to noon.</p>
      <button type="button" className="bf-popover__close" onClick={() => setReviewed(true)}>Mark as reviewed</button>
      {reviewed && <p role="status">Reviewed.</p>}
    </BaftPopover>
  </div>;
}
`,V=`import {Component, signal} from '@angular/core';
import {BaftPopoverComponent} from '../../angular';

// Load styles/tokens.css and styles/popover.css globally.
@Component({
  selector: 'app-popover-demo', standalone: true, imports: [BaftPopoverComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: \`<baft-popover panelId="shipping-information" triggerLabel="Shipping information" title="Delivery window" locale="en">
    <p>Delivery is available from 9 AM to noon.</p>
    <button type="button" class="bf-popover__close" (click)="reviewed.set(true)">Mark as reviewed</button>
    @if (reviewed()) { <p role="status">Reviewed.</p> }
  </baft-popover>\`,
})
export class PopoverDemo {
  readonly reviewed = signal(false);
}
`;function i(o,t,a,r){return{preview:e.jsx("div",{className:`ref-docs-${r}-example`,children:e.jsx(o,{})}),snippets:[{framework:"React",code:t},{framework:"Angular",code:a}]}}const l=(o,t,a,r)=>({name:o,values:t,description:a,descriptionEn:r}),c=[l("label / options","string / readonly BaftComboboxOption[]","عنوان و پیشنهادهای دارای شناسه و برچسب را بدهید. گزینه می‌تواند غیرفعال باشد.","Provide a label and suggestions with unique IDs and labels. Options may be disabled."),l("filter / required / disabled / name / placeholder","boolean / boolean / boolean / string / string","فیلتر محلی به‌طور پیش‌فرض فعال است. برای پیشنهادهای سمت سرور آن را خاموش کنید. ورودی می‌تواند اجباری یا غیرفعال باشد.","Local filtering is enabled by default. Turn it off for server-provided suggestions. The field can be required or disabled.")],d=[l("triggerLabel / title","string / string","متن دکمه و عنوان پنجره را مشخص کنید.","Name the trigger and the contextual panel."),l("placement / locale / closeLabel","'top' | 'bottom' / string / string","جایگاه ترجیحی و زبان را مشخص کنید. پنجره در صورت کمبود فضا جابه‌جا می‌شود.","Set the preferred side and language. The panel moves when space is limited.")],ee={usage:"برای وارد کردن متن همراه با پیشنهادهای قابل جست‌وجو از این ورودی استفاده کنید. کاربر می‌تواند متن دلخواه را هم نگه دارد.",accessibility:"با کلیدهای بالا و پایین پیشنهادهای فعال را مرور کنید. Enter پیشنهاد را انتخاب می‌کند و Escape فهرست را می‌بندد. فوکوس در ورودی می‌ماند.",example:{...i(B,k,R,"form"),english:i(F,A,S,"form")},frameworkApi:{React:{component:"BaftCombobox",members:[...c,l("value / onValueChange / onSelect","string / callback / callback","متن و رویداد انتخاب را دریافت کنید. defaultValue برای حالت کنترل‌نشده است.","Receive text changes and selected options. Use defaultValue for an uncontrolled field.")]},Angular:{component:"BaftComboboxComponent",selector:"baft-combobox",members:[...c,l("fieldId","string","شناسهٔ یکتای پایدار صفحه را بدهید.","Supply a stable, page-unique ID."),l("FormControl / valueChange / selected","string / output / output","از فرم Angular یا رویدادهای تغییر متن و انتخاب استفاده کنید.","Use Angular forms or the text-change and selection outputs.")]},Vue:{component:"BaftCombobox",members:[...c,l("modelValue / update:modelValue / select","string / event / event","متن را با v-model کنترل کنید و گزینهٔ انتخاب‌شده را دریافت کنید.","Control text with v-model and receive the selected option.")]}}},te={usage:"برای اطلاعات و اقدام‌های کوتاه مرتبط با یک دکمه، پنجرهٔ شناور را باز کنید. محتوای پنجره می‌تواند کنترل تعاملی داشته باشد.",accessibility:"فوکوس پس از بازشدن به پنجره می‌رود. Escape و دکمهٔ بستن فوکوس را به دکمهٔ آغاز برمی‌گردانند. خروج فوکوس یا کلیک بیرون پنجره آن را می‌بندد.",example:{...i(D,L,P,"feedback"),english:i(T,j,V,"feedback")},frameworkApi:{React:{component:"BaftPopover",members:[...d,l("children / onOpenChange","ReactNode / callback<boolean>","محتوا و تغییر وضعیت بازبودن را مشخص کنید.","Provide content and observe open-state changes.")]},Angular:{component:"BaftPopoverComponent",selector:"baft-popover",members:[...d,l("panelId / openChange","string / output<boolean>","شناسهٔ یکتای پایدار و رویداد تغییر وضعیت را بدهید.","Provide a stable unique ID and observe open-state changes.")]},Vue:{component:"BaftPopover",members:[...d,l("default slot / openChange","slot / event<boolean>","محتوا را در اسلات قرار دهید و تغییر وضعیت را دریافت کنید.","Provide slot content and observe open-state changes.")]}}},O=[{id:"sara",label:"سارا احمدی"},{id:"amir",label:"امیر کریمی"},{id:"mina",label:"مینا رحیمی"}];function E(){const[o,t]=s.useState(["sara"]);return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(C,{label:"اعضای تیم",options:O,value:o,onChange:t,locale:"fa"})})}const I=[{id:"sara",label:"Sara Ahmadi"},{id:"amir",label:"Amir Karimi"},{id:"mina",label:"Mina Rahimi"}];function $(){const[o,t]=s.useState(["sara"]);return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(C,{label:"Team members",options:I,value:o,onChange:t,locale:"en"})})}const M=`import {useState} from 'react';
import {BaftTransferList, type BaftTransferOption} from '../../react';
import '../../styles/tokens.css';
import '../../styles/transfer-list.css';

const options: readonly BaftTransferOption[] = [
  {
    "id": "sara",
    "label": "سارا احمدی"
  },
  {
    "id": "amir",
    "label": "امیر کریمی"
  },
  {
    "id": "mina",
    "label": "مینا رحیمی"
  }
];

export function TransferListDemo() {
  const [value, setValue] = useState(['sara']);
  return <div lang="fa" dir="rtl">
    <BaftTransferList label="اعضای تیم" options={options} value={value} onChange={setValue} locale="fa"/>
  </div>;
}
`,_=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTransferListComponent, type BaftTransferOption} from '../../angular';

// Load styles/tokens.css and styles/transfer-list.css globally.
@Component({selector: 'app-transfer-list-demo', standalone: true, imports: [ReactiveFormsModule, BaftTransferListComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-transfer-list label="اعضای تیم" locale="fa" [options]="options" [formControl]="members" />\`})
export class TransferListDemo {
  readonly options: readonly BaftTransferOption[] = [
  {
    "id": "sara",
    "label": "سارا احمدی"
  },
  {
    "id": "amir",
    "label": "امیر کریمی"
  },
  {
    "id": "mina",
    "label": "مینا رحیمی"
  }
];
  readonly members = new FormControl<readonly string[]>(['sara'], {nonNullable: true});
}
`,N=`import {useState} from 'react';
import {BaftTransferList, type BaftTransferOption} from '../../react';
import '../../styles/tokens.css';
import '../../styles/transfer-list.css';

const options: readonly BaftTransferOption[] = [
  {
    "id": "sara",
    "label": "Sara Ahmadi"
  },
  {
    "id": "amir",
    "label": "Amir Karimi"
  },
  {
    "id": "mina",
    "label": "Mina Rahimi"
  }
];

export function TransferListDemo() {
  const [value, setValue] = useState(['sara']);
  return <div lang="en" dir="ltr">
    <BaftTransferList label="Team members" options={options} value={value} onChange={setValue} locale="en"/>
  </div>;
}
`,q=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTransferListComponent, type BaftTransferOption} from '../../angular';

// Load styles/tokens.css and styles/transfer-list.css globally.
@Component({selector: 'app-transfer-list-demo', standalone: true, imports: [ReactiveFormsModule, BaftTransferListComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-transfer-list label="Team members" locale="en" [options]="options" [formControl]="members" />\`})
export class TransferListDemo {
  readonly options: readonly BaftTransferOption[] = [
  {
    "id": "sara",
    "label": "Sara Ahmadi"
  },
  {
    "id": "amir",
    "label": "Amir Karimi"
  },
  {
    "id": "mina",
    "label": "Mina Rahimi"
  }
];
  readonly members = new FormControl<readonly string[]>(['sara'], {nonNullable: true});
}
`,b=[{id:"status",label:"وضعیت",value:"باز"},{id:"region",label:"منطقه",value:"غرب"}];function W(){const[o,t]=s.useState(b);return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(y,{label:"فیلترهای فعال",filters:o,locale:"fa",onRemove:a=>t(r=>r.filter(m=>m.id!==a)),onClear:()=>t([])}),!o.length&&e.jsx("button",{type:"button",onClick:()=>t(b),children:"بازنشانی نمونه"})]})}const v=[{id:"status",label:"Status",value:"Open"},{id:"region",label:"Region",value:"West"}];function G(){const[o,t]=s.useState(v);return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx(y,{label:"Active filters",filters:o,locale:"en",onRemove:a=>t(r=>r.filter(m=>m.id!==a)),onClear:()=>t([])}),!o.length&&e.jsx("button",{type:"button",onClick:()=>t(v),children:"Reset example"})]})}const K=`import {useState} from 'react';
import {BaftFilterBar, type BaftActiveFilter} from '../../react';
import '../../styles/tokens.css';
import '../../styles/filter-bar.css';

const initial: readonly BaftActiveFilter[] = [
  {
    "id": "status",
    "label": "وضعیت",
    "value": "باز"
  },
  {
    "id": "region",
    "label": "منطقه",
    "value": "غرب"
  }
];

export function FilterBarDemo() {
  const [filters, setFilters] = useState(initial);
  return <div lang="fa" dir="rtl">
    <BaftFilterBar label="فیلترهای فعال" filters={filters} locale="fa"
      onRemove={id => setFilters(current => current.filter(filter => filter.id !== id))}
      onClear={() => setFilters([])}/>
    {!filters.length && <button type="button" onClick={() => setFilters(initial)}>بازنشانی نمونه</button>}
  </div>;
}
`,U=`import {Component, signal} from '@angular/core';
import {BaftFilterBarComponent, type BaftActiveFilter} from '../../angular';

// Load styles/tokens.css and styles/filter-bar.css globally.
@Component({selector: 'app-filter-bar-demo', standalone: true, imports: [BaftFilterBarComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: \`<baft-filter-bar label="فیلترهای فعال" locale="fa" [filters]="filters()"
    (remove)="remove($event)" (clear)="filters.set([])" />
    @if (!filters().length) { <button type="button" (click)="reset()">بازنشانی نمونه</button> }\`})
export class FilterBarDemo {
  readonly filters = signal<readonly BaftActiveFilter[]>([
  {
    "id": "status",
    "label": "وضعیت",
    "value": "باز"
  },
  {
    "id": "region",
    "label": "منطقه",
    "value": "غرب"
  }
]);
  remove(id: string) {this.filters.update(current => current.filter(filter => filter.id !== id));}
  reset() {this.filters.set([{id: 'status', label: 'وضعیت', value: 'باز'}, {id: 'region', label: 'منطقه', value: 'غرب'}]);}
}
`,H=`import {useState} from 'react';
import {BaftFilterBar, type BaftActiveFilter} from '../../react';
import '../../styles/tokens.css';
import '../../styles/filter-bar.css';

const initial: readonly BaftActiveFilter[] = [
  {
    "id": "status",
    "label": "Status",
    "value": "Open"
  },
  {
    "id": "region",
    "label": "Region",
    "value": "West"
  }
];

export function FilterBarDemo() {
  const [filters, setFilters] = useState(initial);
  return <div lang="en" dir="ltr">
    <BaftFilterBar label="Active filters" filters={filters} locale="en"
      onRemove={id => setFilters(current => current.filter(filter => filter.id !== id))}
      onClear={() => setFilters([])}/>
    {!filters.length && <button type="button" onClick={() => setFilters(initial)}>Reset example</button>}
  </div>;
}
`,z=`import {Component, signal} from '@angular/core';
import {BaftFilterBarComponent, type BaftActiveFilter} from '../../angular';

// Load styles/tokens.css and styles/filter-bar.css globally.
@Component({selector: 'app-filter-bar-demo', standalone: true, imports: [BaftFilterBarComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: \`<baft-filter-bar label="Active filters" locale="en" [filters]="filters()"
    (remove)="remove($event)" (clear)="filters.set([])" />
    @if (!filters().length) { <button type="button" (click)="reset()">Reset example</button> }\`})
export class FilterBarDemo {
  readonly filters = signal<readonly BaftActiveFilter[]>([
  {
    "id": "status",
    "label": "Status",
    "value": "Open"
  },
  {
    "id": "region",
    "label": "Region",
    "value": "West"
  }
]);
  remove(id: string) {this.filters.update(current => current.filter(filter => filter.id !== id));}
  reset() {this.filters.set([{id: 'status', label: 'Status', value: 'Open'}, {id: 'region', label: 'Region', value: 'West'}]);}
}
`;function p(o,t,a,r){return{preview:e.jsx("div",{className:`ref-docs-${r}-example`,children:e.jsx(o,{})}),snippets:[{framework:"React",code:t},{framework:"Angular",code:a}]}}const n=(o,t,a,r)=>({name:o,values:t,description:a,descriptionEn:r}),f=[n("label / options","string / readonly BaftTransferOption[]","عنوان و گزینه‌های دارای شناسهٔ یکتا را بدهید. گزینهٔ غیرفعال جابه‌جا نمی‌شود.","Provide a label and options with unique IDs. Disabled options cannot be moved."),n("locale / disabled / name","string / boolean / string","زبان، غیرفعال بودن و نام فیلد در فرم بومی را مشخص کنید.","Set the language, disabled state and optional native form name.")],u=[n("label / filters","string / readonly BaftActiveFilter[]","عنوان و فیلترهای دارای شناسهٔ یکتا، نام و مقدار اختیاری را بدهید.","Provide a label and filters with unique IDs, names and optional values."),n("locale / disabled","string / boolean","زبان پیام‌های داخلی و وضعیت کنترل‌ها را تنظیم کنید.","Set the language of built-in messages and disable the controls when needed.")],oe={usage:"برای جابه‌جایی چند گزینه میان دو فهرست، مانند اعضای تیم، از این کنترل استفاده کنید. جست‌وجو فقط موارد نمایان را برای انتخاب گروهی و جابه‌جایی در نظر می‌گیرد.",accessibility:"هر فهرست جست‌وجو و گزینه‌های قابل انتخاب دارد. پس از جابه‌جایی، فوکوس به جست‌وجوی فهرست مبدأ برمی‌گردد و نتیجه اعلام می‌شود.",example:{...p(E,M,_,"form"),english:p($,N,q,"form")},frameworkApi:{React:{component:"BaftTransferList",members:[...f,n("value / onChange","readonly string[] / callback","شناسه‌های انتخاب‌شده و رویداد تغییر آن‌ها را بدهید.","Provide selected IDs and receive changes.")]},Angular:{component:"BaftTransferListComponent",selector:"baft-transfer-list",members:[...f,n("FormControl / valueChange","string[] / output","با فرم Angular مقدار را متصل کنید یا تغییر را دریافت کنید.","Connect an Angular form control or observe value changes.")]},Vue:{component:"BaftTransferList",members:[...f,n("modelValue / update:modelValue","readonly string[] / event","شناسه‌های انتخاب‌شده را با v-model متصل کنید.","Bind selected IDs with v-model.")]}}},ae={usage:"فیلترهای اعمال‌شده را نمایش دهید تا کاربر بتواند هر فیلتر یا همه را پاک کند. برنامه وضعیت فیلترها را مدیریت می‌کند.",accessibility:"هر دکمهٔ حذف نام فیلتر را اعلام می‌کند. پس از حذف، فوکوس به کنترل بعدی یا ناحیهٔ فیلترها برمی‌گردد.",example:{...p(W,K,U,"feedback"),english:p(G,H,z,"feedback")},frameworkApi:{React:{component:"BaftFilterBar",members:[...u,n("onRemove / onClear","callback","حذف یک فیلتر یا پاک‌کردن همه را مدیریت کنید.","Handle individual removal and clearing all filters.")]},Angular:{component:"BaftFilterBarComponent",selector:"baft-filter-bar",members:[...u,n("remove / clear","output","رویداد حذف شناسه یا پاک‌کردن همه را دریافت کنید.","Receive the removed ID or a clear request.")]},Vue:{component:"BaftFilterBar",members:[...u,n("remove / clear","event","رویداد حذف شناسه یا پاک‌کردن همه را دریافت کنید.","Receive the removed ID or a clear request.")]}}};export{ee as c,ae as f,te as p,oe as t};
