import{j as e,r as o}from"./index-BYrlZbPZ.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{b as d,a as i,B as p}from"./split-pane-DjN1IZYW.js";function c(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"code-block",children:e.jsx(d,{label:"نمونهٔ پاسخ",language:"TypeScript",locale:"fa",code:`const shipment = {
  id: 1042,
  status: "ready"
};`})})}const m=`import {BaftCodeBlock} from '../../react';
import '../../styles/tokens.css';
import '../../styles/code-block.css';

export function CodeBlockDemo() {
  return <div lang="fa" dir="rtl" data-example="code-block">
    <BaftCodeBlock label="نمونهٔ پاسخ" language="TypeScript" locale="fa" code={"const shipment = {\\n  id: 1042,\\n  status: \\"ready\\"\\n};"}/>
  </div>;
}
`,g=`import {Component} from '@angular/core';
import {BaftCodeBlockComponent} from '../../angular';

// Load styles/tokens.css and styles/code-block.css globally.
@Component({selector: 'app-docs-code-block-demo', standalone: true, imports: [BaftCodeBlockComponent],
  template: \`
    <div lang="fa" dir="rtl" data-example="code-block">
      <baft-code-block label="نمونهٔ پاسخ" language="TypeScript" locale="fa" [code]="code"/>
    </div>\`,
})
export class CodeBlockDemo {
  readonly code = "const shipment = {\\n  id: 1042,\\n  status: \\"ready\\"\\n};";
}
`;function u(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"code-block",children:e.jsx(d,{label:"Sample response",language:"TypeScript",locale:"en",code:`const shipment = {
  id: 1042,
  status: "ready"
};`})})}const b=`import {BaftCodeBlock} from '../../react';
import '../../styles/tokens.css';
import '../../styles/code-block.css';

export function CodeBlockDemo() {
  return <div lang="en" dir="ltr" data-example="code-block">
    <BaftCodeBlock label="Sample response" language="TypeScript" locale="en" code={"const shipment = {\\n  id: 1042,\\n  status: \\"ready\\"\\n};"}/>
  </div>;
}
`,f=`import {Component} from '@angular/core';
import {BaftCodeBlockComponent} from '../../angular';

// Load styles/tokens.css and styles/code-block.css globally.
@Component({selector: 'app-docs-code-block-demo', standalone: true, imports: [BaftCodeBlockComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="code-block">
      <baft-code-block label="Sample response" language="TypeScript" locale="en" [code]="code"/>
    </div>\`,
})
export class CodeBlockDemo {
  readonly code = "const shipment = {\\n  id: 1042,\\n  status: \\"ready\\"\\n};";
}
`;function y(){const[t,n]=o.useState(40);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"split-pane",children:e.jsx(i,{label:"تغییر اندازهٔ بخش‌ها",value:t,onValueChange:n,primary:e.jsx("p",{style:{padding:"1rem"},children:"فهرست سفارش‌ها"}),secondary:e.jsx("p",{style:{padding:"1rem"},children:"جزئیات سفارش ۱۰۴۲"})})})}const x=`import {useState} from 'react';
import {BaftSplitPane} from '../../react';
import '../../styles/tokens.css';
import '../../styles/split-pane.css';

export function SplitPaneDemo() {
  const [size, setSize] = useState(40);
  return <div lang="fa" dir="rtl" data-example="split-pane">
    <BaftSplitPane label="تغییر اندازهٔ بخش‌ها" value={size} onValueChange={setSize}
      primary={<p style={{padding: '1rem'}}>فهرست سفارش‌ها</p>}
      secondary={<p style={{padding: '1rem'}}>جزئیات سفارش ۱۰۴۲</p>}/>
  </div>;
}
`,v=`import {Component, signal} from '@angular/core';
import {BaftSplitPaneComponent} from '../../angular';

// Load styles/tokens.css and styles/split-pane.css globally.
@Component({selector: 'app-docs-split-pane-demo', standalone: true, imports: [BaftSplitPaneComponent],
  template: \`
    <div lang="fa" dir="rtl" data-example="split-pane">
      <baft-split-pane label="تغییر اندازهٔ بخش‌ها" [value]="size()" (valueChange)="size.set($event)">
        <p splitPrimary style="padding: 1rem">فهرست سفارش‌ها</p>
        <p splitSecondary style="padding: 1rem">جزئیات سفارش ۱۰۴۲</p>
      </baft-split-pane>
    </div>\`,
})
export class SplitPaneDemo {
  readonly size = signal(40);
}
`;function h(){const[t,n]=o.useState(40);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"split-pane",children:e.jsx(i,{label:"Resize panels",value:t,onValueChange:n,primary:e.jsx("p",{style:{padding:"1rem"},children:"Order list"}),secondary:e.jsx("p",{style:{padding:"1rem"},children:"Order 1042 details"})})})}const S=`import {useState} from 'react';
import {BaftSplitPane} from '../../react';
import '../../styles/tokens.css';
import '../../styles/split-pane.css';

export function SplitPaneDemo() {
  const [size, setSize] = useState(40);
  return <div lang="en" dir="ltr" data-example="split-pane">
    <BaftSplitPane label="Resize panels" value={size} onValueChange={setSize}
      primary={<p style={{padding: '1rem'}}>Order list</p>}
      secondary={<p style={{padding: '1rem'}}>Order 1042 details</p>}/>
  </div>;
}
`,C=`import {Component, signal} from '@angular/core';
import {BaftSplitPaneComponent} from '../../angular';

// Load styles/tokens.css and styles/split-pane.css globally.
@Component({selector: 'app-docs-split-pane-demo', standalone: true, imports: [BaftSplitPaneComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="split-pane">
      <baft-split-pane label="Resize panels" [value]="size()" (valueChange)="size.set($event)">
        <p splitPrimary style="padding: 1rem">Order list</p>
        <p splitSecondary style="padding: 1rem">Order 1042 details</p>
      </baft-split-pane>
    </div>\`,
})
export class SplitPaneDemo {
  readonly size = signal(40);
}
`,B=[{id:"projects",label:"پروژه‌ها",children:[{id:"orders",label:"سفارش‌ها"},{id:"reports",label:"گزارش‌ها"}]},{id:"settings",label:"تنظیمات"}];function k(){const t={projects:"پروژه‌ها",orders:"سفارش‌ها",reports:"گزارش‌ها",settings:"تنظیمات"},[n,r]=o.useState(["projects"]),[a,l]=o.useState("orders");return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"tree-view",children:[e.jsx(p,{label:"پروژه‌ها",nodes:B,selectedId:a,expandedIds:n,onSelectedChange:l,onExpandedChange:r}),e.jsxs("p",{role:"status",children:["انتخاب: ",t[a]]})]})}const j=`import {useState} from 'react';
import {BaftTreeView, type BaftTreeNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/tree-view.css';

const nodes: readonly BaftTreeNode[] = [
  {
    "id": "projects",
    "label": "پروژه‌ها",
    "children": [
      {
        "id": "orders",
        "label": "سفارش‌ها"
      },
      {
        "id": "reports",
        "label": "گزارش‌ها"
      }
    ]
  },
  {
    "id": "settings",
    "label": "تنظیمات"
  }
];

export function TreeViewDemo() {
  const nodeLabels: Record<string, string> = {projects: "پروژه‌ها", orders: "سفارش‌ها", reports: "گزارش‌ها", settings: "تنظیمات"};
  const [expanded, setExpanded] = useState(['projects']);
  const [selected, setSelected] = useState('orders');
  return <div lang="fa" dir="rtl" data-example="tree-view">
    <BaftTreeView label="پروژه‌ها" nodes={nodes} selectedId={selected} expandedIds={expanded}
      onSelectedChange={setSelected} onExpandedChange={setExpanded}/>
    <p role="status">انتخاب: {nodeLabels[selected]}</p>
  </div>;
}
`,P=`import {Component, signal} from '@angular/core';
import {BaftTreeViewComponent, type BaftTreeNode} from '../../angular';

// Load styles/tokens.css and styles/tree-view.css globally.
@Component({selector: 'app-docs-tree-view-demo', standalone: true, imports: [BaftTreeViewComponent],
  template: \`
    <div lang="fa" dir="rtl" data-example="tree-view">
      <baft-tree-view label="پروژه‌ها" [nodes]="nodes" [selectedId]="selected()" [expandedIds]="expanded()"
        (selectedChange)="selected.set($event)" (expandedChange)="expanded.set($event)"/>
      <p role="status">انتخاب: {{nodeLabels[selected()]}}</p>
    </div>\`,
})
export class TreeViewDemo {
  readonly nodeLabels: Record<string, string> = {projects: "پروژه‌ها", orders: "سفارش‌ها", reports: "گزارش‌ها", settings: "تنظیمات"};
  readonly nodes: readonly BaftTreeNode[] = [
  {
    "id": "projects",
    "label": "پروژه‌ها",
    "children": [
      {
        "id": "orders",
        "label": "سفارش‌ها"
      },
      {
        "id": "reports",
        "label": "گزارش‌ها"
      }
    ]
  },
  {
    "id": "settings",
    "label": "تنظیمات"
  }
];
  readonly expanded = signal(['projects']);
  readonly selected = signal('orders');
}
`,w=[{id:"projects",label:"Projects",children:[{id:"orders",label:"Orders"},{id:"reports",label:"Reports"}]},{id:"settings",label:"Settings"}];function E(){const t={projects:"Projects",orders:"Orders",reports:"Reports",settings:"Settings"},[n,r]=o.useState(["projects"]),[a,l]=o.useState("orders");return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"tree-view",children:[e.jsx(p,{label:"Projects",nodes:w,selectedId:a,expandedIds:n,onSelectedChange:l,onExpandedChange:r}),e.jsxs("p",{role:"status",children:["Selected: ",t[a]]})]})}const T=`import {useState} from 'react';
import {BaftTreeView, type BaftTreeNode} from '../../react';
import '../../styles/tokens.css';
import '../../styles/tree-view.css';

const nodes: readonly BaftTreeNode[] = [
  {
    "id": "projects",
    "label": "Projects",
    "children": [
      {
        "id": "orders",
        "label": "Orders"
      },
      {
        "id": "reports",
        "label": "Reports"
      }
    ]
  },
  {
    "id": "settings",
    "label": "Settings"
  }
];

export function TreeViewDemo() {
  const nodeLabels: Record<string, string> = {projects: "Projects", orders: "Orders", reports: "Reports", settings: "Settings"};
  const [expanded, setExpanded] = useState(['projects']);
  const [selected, setSelected] = useState('orders');
  return <div lang="en" dir="ltr" data-example="tree-view">
    <BaftTreeView label="Projects" nodes={nodes} selectedId={selected} expandedIds={expanded}
      onSelectedChange={setSelected} onExpandedChange={setExpanded}/>
    <p role="status">Selected: {nodeLabels[selected]}</p>
  </div>;
}
`,V=`import {Component, signal} from '@angular/core';
import {BaftTreeViewComponent, type BaftTreeNode} from '../../angular';

// Load styles/tokens.css and styles/tree-view.css globally.
@Component({selector: 'app-docs-tree-view-demo', standalone: true, imports: [BaftTreeViewComponent],
  template: \`
    <div lang="en" dir="ltr" data-example="tree-view">
      <baft-tree-view label="Projects" [nodes]="nodes" [selectedId]="selected()" [expandedIds]="expanded()"
        (selectedChange)="selected.set($event)" (expandedChange)="expanded.set($event)"/>
      <p role="status">Selected: {{nodeLabels[selected()]}}</p>
    </div>\`,
})
export class TreeViewDemo {
  readonly nodeLabels: Record<string, string> = {projects: "Projects", orders: "Orders", reports: "Reports", settings: "Settings"};
  readonly nodes: readonly BaftTreeNode[] = [
  {
    "id": "projects",
    "label": "Projects",
    "children": [
      {
        "id": "orders",
        "label": "Orders"
      },
      {
        "id": "reports",
        "label": "Reports"
      }
    ]
  },
  {
    "id": "settings",
    "label": "Settings"
  }
];
  readonly expanded = signal(['projects']);
  readonly selected = signal('orders');
}
`;function s(t,n,r,a){return{preview:e.jsx("div",{className:a,children:e.jsx(t,{})}),snippets:[{framework:"React",code:n},{framework:"Angular",code:r}]}}const L={"code-block":{usage:"برای نمایش قطعه‌کد خوانا با امکان کپی و شکستن خط‌ها از نمایش کد استفاده کنید.",accessibility:"دکمه‌ها نام قابل خواندن دارند و نتیجهٔ کپی اعلام می‌شود. محتوای کد از صفحه‌کلید قابل پیمایش است.",example:{...s(c,m,g,"ref-docs-display-example"),english:s(u,b,f,"ref-docs-display-example")},frameworkApi:{React:{component:"BaftCodeBlock",members:[{name:"code / language / label",values:"string / string / string",description:"متن اصلی، نام زبان و عنوان نمایش را بدهید.",descriptionEn:"Provide the source text, language name and display label."},{name:"lineNumbers / copyable / locale",values:"boolean / boolean / string",description:"شمارهٔ خط و دکمهٔ کپی به‌طور پیش‌فرض فعال‌اند. زبان رابط پیش‌فرض فارسی است.",descriptionEn:"Line numbers and copying are enabled by default. UI labels default to Persian."}]},Angular:{component:"BaftCodeBlockComponent",selector:"baft-code-block",members:[{name:"code / language / label",values:"string / string / string",description:"متن اصلی، نام زبان و عنوان نمایش را بدهید.",descriptionEn:"Provide the source text, language name and display label."},{name:"lineNumbers / copyable / locale",values:"boolean / boolean / string",description:"شمارهٔ خط و دکمهٔ کپی به‌طور پیش‌فرض فعال‌اند. زبان رابط پیش‌فرض فارسی است.",descriptionEn:"Line numbers and copying are enabled by default. UI labels default to Persian."}]},Vue:{component:"BaftCodeBlock",members:[{name:"code / language / label",values:"string / string / string",description:"متن اصلی، نام زبان و عنوان نمایش را بدهید.",descriptionEn:"Provide the source text, language name and display label."},{name:"lineNumbers / copyable / locale",values:"boolean / boolean / string",description:"شمارهٔ خط و دکمهٔ کپی به‌طور پیش‌فرض فعال‌اند. زبان رابط پیش‌فرض فارسی است.",descriptionEn:"Line numbers and copying are enabled by default. UI labels default to Persian."}]}}},"split-pane":{usage:"برای دو ناحیهٔ کنار هم که کاربر می‌تواند اندازه‌شان را تغییر دهد از پنل‌های قابل تنظیم استفاده کنید.",accessibility:"جداکننده فوکوس می‌گیرد و با کلیدهای جهت، Home و End اندازه را تغییر می‌دهد. با نگه داشتن Shift گام بزرگ‌تر می‌شود.",example:{...s(y,x,v,"ref-docs-display-example"),english:s(h,S,C,"ref-docs-display-example")},frameworkApi:{React:{component:"BaftSplitPane",members:[{name:"value / onValueChange",values:"number / (number) => void",description:"درصد پنل نخست و تابع دریافت مقدار جدید را بدهید.",descriptionEn:"Provide the first panel percentage and a callback for changes."},{name:"min / max / label / locale",values:"number / number / string / string",description:"حدود درصد و نام جداکننده را تعیین کنید. حدود پیش‌فرض ۲۰ و ۸۰ هستند.",descriptionEn:"Set percentage bounds and the separator name. The default bounds are 20 and 80."},{name:"primary / secondary",values:"ReactNode / ReactNode",description:"محتوای هر دو پنل را مشخص کنید.",descriptionEn:"Provide content for both panels."}]},Angular:{component:"BaftSplitPaneComponent",selector:"baft-split-pane",members:[{name:"value / valueChange",values:"number / output<number>",description:"درصد پنل نخست را کنترل کنید و رویداد تغییر را دریافت کنید.",descriptionEn:"Control the first panel percentage and handle value changes."},{name:"min / max / label / locale",values:"number / number / string / string",description:"حدود درصد و نام جداکننده را تعیین کنید. حدود پیش‌فرض ۲۰ و ۸۰ هستند.",descriptionEn:"Set percentage bounds and the separator name. The default bounds are 20 and 80."},{name:"splitPrimary / splitSecondary",values:"content selectors",description:"محتوا را با نشانگرهای splitPrimary و splitSecondary به مؤلفه بدهید.",descriptionEn:"Project content using the splitPrimary and splitSecondary attributes."}]},Vue:{component:"BaftSplitPane",members:[{name:"min / max / label / locale",values:"number / number / string / string",description:"حدود درصد و نام جداکننده را تعیین کنید. حدود پیش‌فرض ۲۰ و ۸۰ هستند.",descriptionEn:"Set percentage bounds and the separator name. The default bounds are 20 and 80."},{name:"modelValue / update:modelValue",values:"number / event",description:"درصد پنل نخست را با v-model کنترل کنید.",descriptionEn:"Control the first panel percentage with v-model."},{name:"primary / secondary",values:"named slots",description:"محتوای هر پنل را در اسلات نام‌دار آن بگذارید.",descriptionEn:"Provide each panel’s content in its named slot."}]}}}},N={"tree-view":{usage:"برای مرور ساختارهای سلسله‌مراتبی مانند پوشه‌ها از نمای درختی استفاده کنید. شناسهٔ هر گره باید در کل درخت یکتا باشد. غیرفعال کردن شاخه فرزندان آن را هم غیرفعال می‌کند.",accessibility:"با Tab وارد درخت شوید. با کلیدهای جهت بین گره‌ها حرکت کنید و شاخه‌ها را باز یا بسته کنید. Enter یا Space گره را انتخاب می‌کند. جهت باز شدن در رابط راست‌به‌چپ هماهنگ می‌شود.",example:{...s(k,j,P,"ref-docs-navigation-example"),english:s(E,T,V,"ref-docs-navigation-example")},frameworkApi:{React:{component:"BaftTreeView",members:[{name:"label / nodes",values:"string / readonly BaftTreeNode[]",description:"نام درخت و گره‌ها را بدهید. هر گره شناسه، برچسب و در صورت نیاز فرزند یا وضعیت غیرفعال دارد.",descriptionEn:"Provide a tree name and nodes. Each node has an ID, label and optional children or disabled state."},{name:"selectedId / expandedIds",values:"string / readonly string[]",description:"شناسهٔ انتخاب‌شده و فهرست شاخه‌های باز را در برنامه نگه دارید.",descriptionEn:"Keep the selected ID and expanded branch IDs in the host."},{name:"onSelectedChange / onExpandedChange",values:"(string) => void / (string[]) => void",description:"درخواست انتخاب یا تغییر شاخه‌های باز را در برنامه اعمال کنید.",descriptionEn:"Apply selection and expansion requests in the host."}]},Angular:{component:"BaftTreeViewComponent",selector:"baft-tree-view",members:[{name:"label / nodes",values:"string / readonly BaftTreeNode[]",description:"نام درخت و گره‌ها را بدهید. هر گره شناسه، برچسب و در صورت نیاز فرزند یا وضعیت غیرفعال دارد.",descriptionEn:"Provide a tree name and nodes. Each node has an ID, label and optional children or disabled state."},{name:"selectedId / selectedChange / expandedIds / expandedChange",values:"inputs / outputs",description:"شناسهٔ انتخاب و شاخه‌های باز را کنترل کنید.",descriptionEn:"Control the selected ID and expanded branches through inputs and outputs."}]},Vue:{component:"BaftTreeView",members:[{name:"label / nodes",values:"string / readonly BaftTreeNode[]",description:"نام درخت و گره‌ها را بدهید. هر گره شناسه، برچسب و در صورت نیاز فرزند یا وضعیت غیرفعال دارد.",descriptionEn:"Provide a tree name and nodes. Each node has an ID, label and optional children or disabled state."},{name:"selectedId / expandedIds",values:"v-model:selectedId / v-model:expandedIds",description:"انتخاب و شاخه‌های باز را با مدل‌های نام‌دار کنترل کنید.",descriptionEn:"Control selection and expanded branches with named v-model bindings."}]}}}};export{L as a,N as n};
