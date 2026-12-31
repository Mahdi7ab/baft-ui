import{r as i,j as e}from"./index-DVBAIjbM.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{B as p,a as u}from"./filter-builder-Cr6R_K1p.js";import"./index-wueXaWri.js";const m=[{id:"warehouse",label:"انبارها",children:[{id:"tehran",label:"تهران"},{id:"rasht",label:"رشت"},{id:"closed",label:"انبار بسته",disabled:!0}]}];function b(){const[t,l]=i.useState("tehran");return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(p,{label:"مقصد",nodes:m,selectedId:t,onSelect:l,locale:"fa",dir:"rtl"})})}const h=`import {useState} from 'react';
import {BaftTreeSelect, type BaftTreeNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/tree-select.css';
const nodes: readonly BaftTreeNode[] = [{id: 'warehouse', label: 'انبارها', children: [
  {id: 'tehran', label: 'تهران'}, {id: 'rasht', label: 'رشت'}, {id: 'closed', label: 'انبار بسته', disabled: true},
]}];
export default function TreeSelectExample() {
  const [selected, setSelected] = useState('tehran');
  return <div lang="fa" dir="rtl"><BaftTreeSelect label="مقصد" nodes={nodes} selectedId={selected} onSelect={setSelected} locale="fa" dir="rtl"/></div>;
}
`,y=`import {Component, signal} from '@angular/core';
import {BaftTreeSelectComponent, type BaftTreeNode} from '../../angular';
// Load styles/tokens.css and styles/tree-select.css globally.
@Component({selector: 'app-tree-select-example', standalone: true, imports: [BaftTreeSelectComponent],
  template: \`<baft-tree-select label="مقصد" locale="fa" dir="rtl" [nodes]="nodes" [selectedId]="selected()" (selectChange)="selected.set($event)"/>\`})
export class TreeSelectExampleComponent {
  readonly selected = signal('tehran');
  readonly nodes: readonly BaftTreeNode[] = [{id: 'warehouse', label: 'انبارها', children: [
    {id: 'tehran', label: 'تهران'}, {id: 'rasht', label: 'رشت'}, {id: 'closed', label: 'انبار بسته', disabled: true},
  ]}];
}
`,B=[{id:"warehouse",label:"Warehouses",children:[{id:"tehran",label:"Tehran"},{id:"rasht",label:"Rasht"},{id:"closed",label:"Closed warehouse",disabled:!0}]}];function x(){const[t,l]=i.useState("tehran");return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(p,{label:"Destination",nodes:B,selectedId:t,onSelect:l,locale:"en",dir:"ltr"})})}const g=`import {useState} from 'react';
import {BaftTreeSelect, type BaftTreeNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/tree-select.css';
const nodes: readonly BaftTreeNode[] = [{id: 'warehouse', label: 'Warehouses', children: [
  {id: 'tehran', label: 'Tehran'}, {id: 'rasht', label: 'Rasht'}, {id: 'closed', label: 'Closed warehouse', disabled: true},
]}];
export default function TreeSelectExample() {
  const [selected, setSelected] = useState('tehran');
  return <div lang="en" dir="ltr"><BaftTreeSelect label="Destination" nodes={nodes} selectedId={selected} onSelect={setSelected} locale="en" dir="ltr"/></div>;
}
`,v=`import {Component, signal} from '@angular/core';
import {BaftTreeSelectComponent, type BaftTreeNode} from '../../angular';
// Load styles/tokens.css and styles/tree-select.css globally.
@Component({selector: 'app-tree-select-example', standalone: true, imports: [BaftTreeSelectComponent],
  template: \`<baft-tree-select label="Destination" locale="en" dir="ltr" [nodes]="nodes" [selectedId]="selected()" (selectChange)="selected.set($event)"/>\`})
export class TreeSelectExampleComponent {
  readonly selected = signal('tehran');
  readonly nodes: readonly BaftTreeNode[] = [{id: 'warehouse', label: 'Warehouses', children: [
    {id: 'tehran', label: 'Tehran'}, {id: 'rasht', label: 'Rasht'}, {id: 'closed', label: 'Closed warehouse', disabled: true},
  ]}];
}
`,F=[{id:"city",label:"شهر",type:"text"},{id:"count",label:"تعداد",type:"number"}];function S(){const[t,l]=i.useState({match:"all",rules:[{id:"rule-1",field:"city",operator:"contains",value:"تهران"}]}),[s,a]=i.useState(!1);return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(u,{label:"فیلتر سفارش‌ها",fields:F,value:t,locale:"fa",dir:"rtl",onChange:o=>{l(o),a(!1)},onApply:()=>a(!0)}),s&&e.jsx("p",{role:"status",children:"فیلتر اعمال شد."})]})}const C=`import {useState} from 'react';
import {BaftFilterBuilder, type BaftFilterExpression, type BaftFilterField} from '../../react';
import '../../styles/tokens.css';
import '../../styles/filter-builder.css';
const fields: readonly BaftFilterField[] = [{id: 'city', label: 'شهر', type: 'text'}, {id: 'count', label: 'تعداد', type: 'number'}];
export default function FilterBuilderExample() {
  const [value, setValue] = useState<BaftFilterExpression>({match: 'all', rules: [{id: 'rule-1', field: 'city', operator: 'contains', value: 'تهران'}]});
  const [applied, setApplied] = useState(false);
  return <div lang="fa" dir="rtl"><BaftFilterBuilder label="فیلتر سفارش‌ها" fields={fields} value={value} locale="fa" dir="rtl"
    onChange={next => {setValue(next); setApplied(false);}} onApply={() => setApplied(true)}/>
    {applied && <p role="status">فیلتر اعمال شد.</p>}</div>;
}
`,T=`import {Component, signal} from '@angular/core';
import {BaftFilterBuilderComponent, type BaftFilterExpression, type BaftFilterField} from '../../angular';
// Load styles/tokens.css and styles/filter-builder.css globally.
@Component({selector: 'app-filter-builder-example', standalone: true, imports: [BaftFilterBuilderComponent],
  template: \`<div lang="fa" dir="rtl"><baft-filter-builder label="فیلتر سفارش‌ها" locale="fa" dir="rtl" [fields]="fields"
    [value]="value()" (valueChange)="value.set($event); applied.set(false)" (apply)="applied.set(true)"/>
    @if (applied()) {<p role="status">فیلتر اعمال شد.</p>}</div>\`})
export class FilterBuilderExampleComponent {
  readonly fields: readonly BaftFilterField[] = [{id: 'city', label: 'شهر', type: 'text'}, {id: 'count', label: 'تعداد', type: 'number'}];
  readonly value = signal<BaftFilterExpression>({match: 'all', rules: [{id: 'rule-1', field: 'city', operator: 'contains', value: 'تهران'}]});
  readonly applied = signal(false);
}
`,E=[{id:"city",label:"City",type:"text"},{id:"count",label:"Count",type:"number"}];function A(){const[t,l]=i.useState({match:"all",rules:[{id:"rule-1",field:"city",operator:"contains",value:"Tehran"}]}),[s,a]=i.useState(!1);return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx(u,{label:"Order filters",fields:E,value:t,locale:"en",dir:"ltr",onChange:o=>{l(o),a(!1)},onApply:()=>a(!0)}),s&&e.jsx("p",{role:"status",children:"Filters applied."})]})}const w=`import {useState} from 'react';
import {BaftFilterBuilder, type BaftFilterExpression, type BaftFilterField} from '../../react';
import '../../styles/tokens.css';
import '../../styles/filter-builder.css';
const fields: readonly BaftFilterField[] = [{id: 'city', label: 'City', type: 'text'}, {id: 'count', label: 'Count', type: 'number'}];
export default function FilterBuilderExample() {
  const [value, setValue] = useState<BaftFilterExpression>({match: 'all', rules: [{id: 'rule-1', field: 'city', operator: 'contains', value: 'Tehran'}]});
  const [applied, setApplied] = useState(false);
  return <div lang="en" dir="ltr"><BaftFilterBuilder label="Order filters" fields={fields} value={value} locale="en" dir="ltr"
    onChange={next => {setValue(next); setApplied(false);}} onApply={() => setApplied(true)}/>
    {applied && <p role="status">Filters applied.</p>}</div>;
}
`,k=`import {Component, signal} from '@angular/core';
import {BaftFilterBuilderComponent, type BaftFilterExpression, type BaftFilterField} from '../../angular';
// Load styles/tokens.css and styles/filter-builder.css globally.
@Component({selector: 'app-filter-builder-example', standalone: true, imports: [BaftFilterBuilderComponent],
  template: \`<div lang="en" dir="ltr"><baft-filter-builder label="Order filters" locale="en" dir="ltr" [fields]="fields"
    [value]="value()" (valueChange)="value.set($event); applied.set(false)" (apply)="applied.set(true)"/>
    @if (applied()) {<p role="status">Filters applied.</p>}</div>\`})
export class FilterBuilderExampleComponent {
  readonly fields: readonly BaftFilterField[] = [{id: 'city', label: 'City', type: 'text'}, {id: 'count', label: 'Count', type: 'number'}];
  readonly value = signal<BaftFilterExpression>({match: 'all', rules: [{id: 'rule-1', field: 'city', operator: 'contains', value: 'Tehran'}]});
  readonly applied = signal(false);
}
`,n=(t,l,s,a)=>({preview:e.jsx("div",{className:`ref-docs-${a}-example`,children:e.jsx(t,{})}),snippets:[{framework:"React",code:l},{framework:"Angular",code:s}]}),r=(t,l,s,a)=>({name:t,values:l,description:s,descriptionEn:a}),f=r("label / locale / dir","string / string / rtl | ltr","عنوان، زبان و جهت را مشخص کنید.","Set the label, locale and direction."),d=[r("nodes","readonly BaftTreeNode[]","شناسهٔ یکتا و عنوان هر گزینه را بدهید. غیرفعال بودن به فرزندان نیز منتقل می‌شود.","Give each node a unique ID and label. Disabled branches also disable their descendants."),r("selectedId / onSelect / selectChange / select","string / callback / output / event","شناسهٔ گزینهٔ نهایی را در برنامه نگه دارید. انتخاب شاخه فقط آن را باز یا بسته می‌کند.","Keep the selected leaf ID in your app. Selecting a branch expands or collapses it."),r("placeholder","string","متن جایگزین هنگام نبود انتخاب را تعیین کنید.","Set the text shown before a leaf is selected."),f],c=[r("fields","readonly BaftFilterField[]","فیلدهای متنی، عددی، تاریخ یا انتخابی را با شناسهٔ یکتا تعریف کنید. فیلد انتخابی به options نیاز دارد.","Define unique text, number, date or choice fields. Choice fields require options."),r("value","BaftFilterExpression","حالت all یا any و فهرست شرط‌های دارای شناسه را کنترل کنید.","Control the all/any match mode and the list of rules with unique IDs."),r("onChange / valueChange / value-change","callback / output / event","با هر تغییر، عبارت جدید را در برنامه ذخیره کنید.","Store the updated expression after each change."),r("onApply / apply","callback / output / event","هنگام اعمال شرط‌های معتبر، عبارت را دریافت کنید.","Receive the valid expression when the user applies it."),f],D={usage:"برای انتخاب یک گزینهٔ نهایی از ساختار سلسله‌مراتبی، فهرست را با جست‌وجو و مسیر انتخاب نمایش دهید.",accessibility:"با Tab به عنوان فهرست بروید و با Enter آن را باز کنید. با کلیدهای جهت‌دار در درخت حرکت کنید و با Escape به عنوان بازگردید.",example:{...n(b,h,y,"navigation"),english:n(x,g,v,"navigation")},frameworkApi:{React:{component:"BaftTreeSelect",members:d},Angular:{component:"BaftTreeSelectComponent",selector:"baft-tree-select",members:d},Vue:{component:"BaftTreeSelect",members:d}}},V={usage:"شرط‌ها را از فیلدها و عملگرهای مناسب بسازید. برنامه عبارت را نگه می‌دارد و هنگام اعمال از آن استفاده می‌کند.",accessibility:"هر شرط گروهی با برچسب و کنترل‌های بومی است. پس از افزودن یا حذف، فوکوس به شرط بعدی یا دکمهٔ افزودن منتقل می‌شود.",example:{...n(S,C,T,"data"),english:n(A,w,k,"data")},frameworkApi:{React:{component:"BaftFilterBuilder",members:c},Angular:{component:"BaftFilterBuilderComponent",selector:"baft-filter-builder",members:c},Vue:{component:"BaftFilterBuilder",members:c}}};export{V as f,D as t};
