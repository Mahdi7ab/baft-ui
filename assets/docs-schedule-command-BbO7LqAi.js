import{j as e,r as o,B as C}from"./index-DVBAIjbM.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{d as B,c as x,B as S,e as w,a as P,f as E}from"./split-pane-CODupUPo.js";import"./index-wueXaWri.js";import{B as I}from"./tree-view-lApQNK_T.js";function O(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"code-block",children:e.jsx(B,{label:"نمونهٔ پاسخ",language:"TypeScript",locale:"fa",code:`const shipment = {
  id: 1042,
  status: "ready"
};`})})}const D=`import {BaftCodeBlock} from '../../react';
import '../../styles/tokens.css';
import '../../styles/code-block.css';

export function CodeBlockDemo() {
  return <div lang="fa" dir="rtl" data-example="code-block">
    <BaftCodeBlock label="نمونهٔ پاسخ" language="TypeScript" locale="fa" code={"const shipment = {\\n  id: 1042,\\n  status: \\"ready\\"\\n};"}/>
  </div>;
}
`,R=`import {Component} from '@angular/core';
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
`;function T(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"code-block",children:e.jsx(B,{label:"Sample response",language:"TypeScript",locale:"en",code:`const shipment = {
  id: 1042,
  status: "ready"
};`})})}const A=`import {BaftCodeBlock} from '../../react';
import '../../styles/tokens.css';
import '../../styles/code-block.css';

export function CodeBlockDemo() {
  return <div lang="en" dir="ltr" data-example="code-block">
    <BaftCodeBlock label="Sample response" language="TypeScript" locale="en" code={"const shipment = {\\n  id: 1042,\\n  status: \\"ready\\"\\n};"}/>
  </div>;
}
`,V=`import {Component} from '@angular/core';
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
`;function $(){const[a,n]=o.useState(40);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"split-pane",children:e.jsx(x,{label:"تغییر اندازهٔ بخش‌ها",value:a,onValueChange:n,primary:e.jsx("p",{style:{padding:"1rem"},children:"فهرست سفارش‌ها"}),secondary:e.jsx("p",{style:{padding:"1rem"},children:"جزئیات سفارش ۱۰۴۲"})})})}const N=`import {useState} from 'react';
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
`,L=`import {Component, signal} from '@angular/core';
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
`;function z(){const[a,n]=o.useState(40);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"split-pane",children:e.jsx(x,{label:"Resize panels",value:a,onValueChange:n,primary:e.jsx("p",{style:{padding:"1rem"},children:"Order list"}),secondary:e.jsx("p",{style:{padding:"1rem"},children:"Order 1042 details"})})})}const M=`import {useState} from 'react';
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
`,F=`import {Component, signal} from '@angular/core';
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
`,G=[{id:"projects",label:"پروژه‌ها",children:[{id:"orders",label:"سفارش‌ها"},{id:"reports",label:"گزارش‌ها"}]},{id:"settings",label:"تنظیمات"}];function U(){const a={projects:"پروژه‌ها",orders:"سفارش‌ها",reports:"گزارش‌ها",settings:"تنظیمات"},[n,l]=o.useState(["projects"]),[t,s]=o.useState("orders");return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"tree-view",children:[e.jsx(I,{label:"پروژه‌ها",nodes:G,selectedId:t,expandedIds:n,onSelectedChange:s,onExpandedChange:l}),e.jsxs("p",{role:"status",children:["انتخاب: ",a[t]]})]})}const q=`import {useState} from 'react';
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
`,H=`import {Component, signal} from '@angular/core';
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
`,W=[{id:"projects",label:"Projects",children:[{id:"orders",label:"Orders"},{id:"reports",label:"Reports"}]},{id:"settings",label:"Settings"}];function J(){const a={projects:"Projects",orders:"Orders",reports:"Reports",settings:"Settings"},[n,l]=o.useState(["projects"]),[t,s]=o.useState("orders");return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"tree-view",children:[e.jsx(I,{label:"Projects",nodes:W,selectedId:t,expandedIds:n,onSelectedChange:s,onExpandedChange:l}),e.jsxs("p",{role:"status",children:["Selected: ",a[t]]})]})}const K=`import {useState} from 'react';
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
`,Q=`import {Component, signal} from '@angular/core';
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
`;function i(a,n,l,t){return{preview:e.jsx("div",{className:t,children:e.jsx(a,{})}),snippets:[{framework:"React",code:n},{framework:"Angular",code:l}]}}const Re={"code-block":{usage:"برای نمایش قطعه‌کد خوانا با امکان کپی و شکستن خط‌ها از نمایش کد استفاده کنید.",accessibility:"دکمه‌ها نام قابل خواندن دارند و نتیجهٔ کپی اعلام می‌شود. محتوای کد از صفحه‌کلید قابل پیمایش است.",example:{...i(O,D,R,"ref-docs-display-example"),english:i(T,A,V,"ref-docs-display-example")},frameworkApi:{React:{component:"BaftCodeBlock",members:[{name:"code / language / label",values:"string / string / string",description:"متن اصلی، نام زبان و عنوان نمایش را بدهید.",descriptionEn:"Provide the source text, language name and display label."},{name:"lineNumbers / copyable / locale",values:"boolean / boolean / string",description:"شمارهٔ خط و دکمهٔ کپی به‌طور پیش‌فرض فعال‌اند. زبان رابط پیش‌فرض فارسی است.",descriptionEn:"Line numbers and copying are enabled by default. UI labels default to Persian."}]},Angular:{component:"BaftCodeBlockComponent",selector:"baft-code-block",members:[{name:"code / language / label",values:"string / string / string",description:"متن اصلی، نام زبان و عنوان نمایش را بدهید.",descriptionEn:"Provide the source text, language name and display label."},{name:"lineNumbers / copyable / locale",values:"boolean / boolean / string",description:"شمارهٔ خط و دکمهٔ کپی به‌طور پیش‌فرض فعال‌اند. زبان رابط پیش‌فرض فارسی است.",descriptionEn:"Line numbers and copying are enabled by default. UI labels default to Persian."}]},Vue:{component:"BaftCodeBlock",members:[{name:"code / language / label",values:"string / string / string",description:"متن اصلی، نام زبان و عنوان نمایش را بدهید.",descriptionEn:"Provide the source text, language name and display label."},{name:"lineNumbers / copyable / locale",values:"boolean / boolean / string",description:"شمارهٔ خط و دکمهٔ کپی به‌طور پیش‌فرض فعال‌اند. زبان رابط پیش‌فرض فارسی است.",descriptionEn:"Line numbers and copying are enabled by default. UI labels default to Persian."}]}}},"split-pane":{usage:"برای دو ناحیهٔ کنار هم که کاربر می‌تواند اندازه‌شان را تغییر دهد از پنل‌های قابل تنظیم استفاده کنید.",accessibility:"جداکننده فوکوس می‌گیرد و با کلیدهای جهت، Home و End اندازه را تغییر می‌دهد. با نگه داشتن Shift گام بزرگ‌تر می‌شود.",example:{...i($,N,L,"ref-docs-display-example"),english:i(z,M,F,"ref-docs-display-example")},frameworkApi:{React:{component:"BaftSplitPane",members:[{name:"value / onValueChange",values:"number / (number) => void",description:"درصد پنل نخست و تابع دریافت مقدار جدید را بدهید.",descriptionEn:"Provide the first panel percentage and a callback for changes."},{name:"min / max / label / locale",values:"number / number / string / string",description:"حدود درصد و نام جداکننده را تعیین کنید. حدود پیش‌فرض ۲۰ و ۸۰ هستند.",descriptionEn:"Set percentage bounds and the separator name. The default bounds are 20 and 80."},{name:"primary / secondary",values:"ReactNode / ReactNode",description:"محتوای هر دو پنل را مشخص کنید.",descriptionEn:"Provide content for both panels."}]},Angular:{component:"BaftSplitPaneComponent",selector:"baft-split-pane",members:[{name:"value / valueChange",values:"number / output<number>",description:"درصد پنل نخست را کنترل کنید و رویداد تغییر را دریافت کنید.",descriptionEn:"Control the first panel percentage and handle value changes."},{name:"min / max / label / locale",values:"number / number / string / string",description:"حدود درصد و نام جداکننده را تعیین کنید. حدود پیش‌فرض ۲۰ و ۸۰ هستند.",descriptionEn:"Set percentage bounds and the separator name. The default bounds are 20 and 80."},{name:"splitPrimary / splitSecondary",values:"content selectors",description:"محتوا را با نشانگرهای splitPrimary و splitSecondary به مؤلفه بدهید.",descriptionEn:"Project content using the splitPrimary and splitSecondary attributes."}]},Vue:{component:"BaftSplitPane",members:[{name:"min / max / label / locale",values:"number / number / string / string",description:"حدود درصد و نام جداکننده را تعیین کنید. حدود پیش‌فرض ۲۰ و ۸۰ هستند.",descriptionEn:"Set percentage bounds and the separator name. The default bounds are 20 and 80."},{name:"modelValue / update:modelValue",values:"number / event",description:"درصد پنل نخست را با v-model کنترل کنید.",descriptionEn:"Control the first panel percentage with v-model."},{name:"primary / secondary",values:"named slots",description:"محتوای هر پنل را در اسلات نام‌دار آن بگذارید.",descriptionEn:"Provide each panel’s content in its named slot."}]}}}},Te={"tree-view":{usage:"برای مرور ساختارهای سلسله‌مراتبی مانند پوشه‌ها از نمای درختی استفاده کنید. شناسهٔ هر گره باید در کل درخت یکتا باشد. غیرفعال کردن شاخه فرزندان آن را هم غیرفعال می‌کند.",accessibility:"با Tab وارد درخت شوید. با کلیدهای جهت بین گره‌ها حرکت کنید و شاخه‌ها را باز یا بسته کنید. Enter یا Space گره را انتخاب می‌کند. جهت باز شدن در رابط راست‌به‌چپ هماهنگ می‌شود.",example:{...i(U,q,H,"ref-docs-navigation-example"),english:i(J,K,Q,"ref-docs-navigation-example")},frameworkApi:{React:{component:"BaftTreeView",members:[{name:"label / nodes",values:"string / readonly BaftTreeNode[]",description:"نام درخت و گره‌ها را بدهید. هر گره شناسه، برچسب و در صورت نیاز فرزند یا وضعیت غیرفعال دارد.",descriptionEn:"Provide a tree name and nodes. Each node has an ID, label and optional children or disabled state."},{name:"selectedId / expandedIds",values:"string / readonly string[]",description:"شناسهٔ انتخاب‌شده و فهرست شاخه‌های باز را در برنامه نگه دارید.",descriptionEn:"Keep the selected ID and expanded branch IDs in the host."},{name:"onSelectedChange / onExpandedChange",values:"(string) => void / (string[]) => void",description:"درخواست انتخاب یا تغییر شاخه‌های باز را در برنامه اعمال کنید.",descriptionEn:"Apply selection and expansion requests in the host."}]},Angular:{component:"BaftTreeViewComponent",selector:"baft-tree-view",members:[{name:"label / nodes",values:"string / readonly BaftTreeNode[]",description:"نام درخت و گره‌ها را بدهید. هر گره شناسه، برچسب و در صورت نیاز فرزند یا وضعیت غیرفعال دارد.",descriptionEn:"Provide a tree name and nodes. Each node has an ID, label and optional children or disabled state."},{name:"selectedId / selectedChange / expandedIds / expandedChange",values:"inputs / outputs",description:"شناسهٔ انتخاب و شاخه‌های باز را کنترل کنید.",descriptionEn:"Control the selected ID and expanded branches through inputs and outputs."}]},Vue:{component:"BaftTreeView",members:[{name:"label / nodes",values:"string / readonly BaftTreeNode[]",description:"نام درخت و گره‌ها را بدهید. هر گره شناسه، برچسب و در صورت نیاز فرزند یا وضعیت غیرفعال دارد.",descriptionEn:"Provide a tree name and nodes. Each node has an ID, label and optional children or disabled state."},{name:"selectedId / expandedIds",values:"v-model:selectedId / v-model:expandedIds",description:"انتخاب و شاخه‌های باز را با مدل‌های نام‌دار کنترل کنید.",descriptionEn:"Control selection and expanded branches with named v-model bindings."}]}}}},g=[{id:"docs-outline-fa-0",label:"نمای کلی",depth:0},{id:"docs-outline-fa-1",label:"راه‌اندازی",depth:0},{id:"docs-outline-fa-2",label:"پیکربندی",depth:1},{id:"docs-outline-fa-3",label:"مثال‌ها",depth:0}];function X(){const[a,n]=o.useState(g[0].id);function l({id:t,event:s}){s.preventDefault(),n(t),document.getElementById(t)?.focus()}return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx(S,{label:"در این صفحه",locale:"fa",items:g,activeId:a,onNavigate:l}),g.map(t=>e.jsxs("section",{children:[e.jsx("h3",{id:t.id,tabIndex:-1,children:t.label}),e.jsx("p",{children:"محتوای بخش انتخاب‌شده."})]},t.id))]})}const Y=`import {useState} from 'react';
import {BaftPageOutline, type BaftOutlineItem, type BaftOutlineNavigation} from '../../react';

const items: readonly BaftOutlineItem[] = [
  {
    "id": "docs-outline-fa-0",
    "label": "نمای کلی",
    "depth": 0
  },
  {
    "id": "docs-outline-fa-1",
    "label": "راه‌اندازی",
    "depth": 0
  },
  {
    "id": "docs-outline-fa-2",
    "label": "پیکربندی",
    "depth": 1
  },
  {
    "id": "docs-outline-fa-3",
    "label": "مثال‌ها",
    "depth": 0
  }
];

export function PageOutlineDemo() {
  const [activeId, setActiveId] = useState(items[0].id);
  function follow({id, event}: BaftOutlineNavigation) {
    event.preventDefault();
    setActiveId(id);
    document.getElementById(id)?.focus();
  }
  return <div lang="fa" dir="rtl">
    <BaftPageOutline label="در این صفحه" locale="fa" items={items} activeId={activeId} onNavigate={follow}/>
    {items.map(item => <section key={item.id}><h3 id={item.id} tabIndex={-1}>{item.label}</h3><p>محتوای بخش انتخاب‌شده.</p></section>)}
  </div>;
}
`,Z=`import {Component} from '@angular/core';
import {BaftPageOutlineComponent, type BaftOutlineItem, type BaftOutlineNavigation} from '../../angular';

@Component({selector: 'app-docs-page-outline-fa', standalone: true, imports: [BaftPageOutlineComponent],
  template: \`<div lang="fa" dir="rtl">
    <baft-page-outline label="در این صفحه" locale="fa" [items]="items" [activeId]="activeId" (navigate)="follow($event)"/>
    @for (item of items; track item.id) {<section><h3 [id]="item.id" tabindex="-1">{{item.label}}</h3><p>محتوای بخش انتخاب‌شده.</p></section>}
  </div>\`})
export class PageOutlineDemoComponent {
  readonly items: readonly BaftOutlineItem[] = [
  {
    "id": "docs-outline-fa-0",
    "label": "نمای کلی",
    "depth": 0
  },
  {
    "id": "docs-outline-fa-1",
    "label": "راه‌اندازی",
    "depth": 0
  },
  {
    "id": "docs-outline-fa-2",
    "label": "پیکربندی",
    "depth": 1
  },
  {
    "id": "docs-outline-fa-3",
    "label": "مثال‌ها",
    "depth": 0
  }
];
  activeId = this.items[0].id;
  follow({id, event}: BaftOutlineNavigation) {
    event.preventDefault();
    this.activeId = id;
    document.getElementById(id)?.focus();
  }
}
`,h=[{id:"docs-outline-en-0",label:"Overview",depth:0},{id:"docs-outline-en-1",label:"Setup",depth:0},{id:"docs-outline-en-2",label:"Configuration",depth:1},{id:"docs-outline-en-3",label:"Examples",depth:0}];function _(){const[a,n]=o.useState(h[0].id);function l({id:t,event:s}){s.preventDefault(),n(t),document.getElementById(t)?.focus()}return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx(S,{label:"On this page",locale:"en",items:h,activeId:a,onNavigate:l}),h.map(t=>e.jsxs("section",{children:[e.jsx("h3",{id:t.id,tabIndex:-1,children:t.label}),e.jsx("p",{children:"Selected section content."})]},t.id))]})}const ee=`import {useState} from 'react';
import {BaftPageOutline, type BaftOutlineItem, type BaftOutlineNavigation} from '../../react';

const items: readonly BaftOutlineItem[] = [
  {
    "id": "docs-outline-en-0",
    "label": "Overview",
    "depth": 0
  },
  {
    "id": "docs-outline-en-1",
    "label": "Setup",
    "depth": 0
  },
  {
    "id": "docs-outline-en-2",
    "label": "Configuration",
    "depth": 1
  },
  {
    "id": "docs-outline-en-3",
    "label": "Examples",
    "depth": 0
  }
];

export function PageOutlineDemo() {
  const [activeId, setActiveId] = useState(items[0].id);
  function follow({id, event}: BaftOutlineNavigation) {
    event.preventDefault();
    setActiveId(id);
    document.getElementById(id)?.focus();
  }
  return <div lang="en" dir="ltr">
    <BaftPageOutline label="On this page" locale="en" items={items} activeId={activeId} onNavigate={follow}/>
    {items.map(item => <section key={item.id}><h3 id={item.id} tabIndex={-1}>{item.label}</h3><p>Selected section content.</p></section>)}
  </div>;
}
`,te=`import {Component} from '@angular/core';
import {BaftPageOutlineComponent, type BaftOutlineItem, type BaftOutlineNavigation} from '../../angular';

@Component({selector: 'app-docs-page-outline-en', standalone: true, imports: [BaftPageOutlineComponent],
  template: \`<div lang="en" dir="ltr">
    <baft-page-outline label="On this page" locale="en" [items]="items" [activeId]="activeId" (navigate)="follow($event)"/>
    @for (item of items; track item.id) {<section><h3 [id]="item.id" tabindex="-1">{{item.label}}</h3><p>Selected section content.</p></section>}
  </div>\`})
export class PageOutlineDemoComponent {
  readonly items: readonly BaftOutlineItem[] = [
  {
    "id": "docs-outline-en-0",
    "label": "Overview",
    "depth": 0
  },
  {
    "id": "docs-outline-en-1",
    "label": "Setup",
    "depth": 0
  },
  {
    "id": "docs-outline-en-2",
    "label": "Configuration",
    "depth": 1
  },
  {
    "id": "docs-outline-en-3",
    "label": "Examples",
    "depth": 0
  }
];
  activeId = this.items[0].id;
  follow({id, event}: BaftOutlineNavigation) {
    event.preventDefault();
    this.activeId = id;
    document.getElementById(id)?.focus();
  }
}
`,ae=[{label:"شنبه",low:20,high:30,value:25},{label:"یکشنبه",low:24,high:38,value:31},{label:"دوشنبه",low:null,high:null,value:null},{label:"سه‌شنبه",low:28,high:42,value:35},{label:"چهارشنبه",low:32,high:46,value:40}];function ne(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(w,{label:"پیش‌بینی تقاضا",locale:"fa",points:ae})})}const le=`import {BaftRangeBandChart, type BaftRangeBandPoint} from '../../react';

const points: readonly BaftRangeBandPoint[] = [
  {
    "label": "شنبه",
    "low": 20,
    "high": 30,
    "value": 25
  },
  {
    "label": "یکشنبه",
    "low": 24,
    "high": 38,
    "value": 31
  },
  {
    "label": "دوشنبه",
    "low": null,
    "high": null,
    "value": null
  },
  {
    "label": "سه‌شنبه",
    "low": 28,
    "high": 42,
    "value": 35
  },
  {
    "label": "چهارشنبه",
    "low": 32,
    "high": 46,
    "value": 40
  }
];

export function RangeBandChartDemo() {
  return <div lang="fa" dir="rtl"><BaftRangeBandChart label="پیش‌بینی تقاضا" locale="fa" points={points}/></div>;
}
`,oe=`import {Component} from '@angular/core';
import {BaftRangeBandChartComponent, type BaftRangeBandPoint} from '../../angular';

@Component({selector: 'app-docs-range-band-chart-fa', standalone: true, imports: [BaftRangeBandChartComponent],
  template: \`<div lang="fa" dir="rtl"><baft-range-band-chart label="پیش‌بینی تقاضا" locale="fa" [points]="points"/></div>\`})
export class RangeBandChartDemoComponent {
  readonly points: readonly BaftRangeBandPoint[] = [
  {
    "label": "شنبه",
    "low": 20,
    "high": 30,
    "value": 25
  },
  {
    "label": "یکشنبه",
    "low": 24,
    "high": 38,
    "value": 31
  },
  {
    "label": "دوشنبه",
    "low": null,
    "high": null,
    "value": null
  },
  {
    "label": "سه‌شنبه",
    "low": 28,
    "high": 42,
    "value": 35
  },
  {
    "label": "چهارشنبه",
    "low": 32,
    "high": 46,
    "value": 40
  }
];
}
`,se=[{label:"Mon",low:20,high:30,value:25},{label:"Tue",low:24,high:38,value:31},{label:"Wed",low:null,high:null,value:null},{label:"Thu",low:28,high:42,value:35},{label:"Fri",low:32,high:46,value:40}];function de(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(w,{label:"Demand forecast",locale:"en",points:se})})}const re=`import {BaftRangeBandChart, type BaftRangeBandPoint} from '../../react';

const points: readonly BaftRangeBandPoint[] = [
  {
    "label": "Mon",
    "low": 20,
    "high": 30,
    "value": 25
  },
  {
    "label": "Tue",
    "low": 24,
    "high": 38,
    "value": 31
  },
  {
    "label": "Wed",
    "low": null,
    "high": null,
    "value": null
  },
  {
    "label": "Thu",
    "low": 28,
    "high": 42,
    "value": 35
  },
  {
    "label": "Fri",
    "low": 32,
    "high": 46,
    "value": 40
  }
];

export function RangeBandChartDemo() {
  return <div lang="en" dir="ltr"><BaftRangeBandChart label="Demand forecast" locale="en" points={points}/></div>;
}
`,ie=`import {Component} from '@angular/core';
import {BaftRangeBandChartComponent, type BaftRangeBandPoint} from '../../angular';

@Component({selector: 'app-docs-range-band-chart-en', standalone: true, imports: [BaftRangeBandChartComponent],
  template: \`<div lang="en" dir="ltr"><baft-range-band-chart label="Demand forecast" locale="en" [points]="points"/></div>\`})
export class RangeBandChartDemoComponent {
  readonly points: readonly BaftRangeBandPoint[] = [
  {
    "label": "Mon",
    "low": 20,
    "high": 30,
    "value": 25
  },
  {
    "label": "Tue",
    "low": 24,
    "high": 38,
    "value": 31
  },
  {
    "label": "Wed",
    "low": null,
    "high": null,
    "value": null
  },
  {
    "label": "Thu",
    "low": 28,
    "high": 42,
    "value": 35
  },
  {
    "label": "Fri",
    "low": 32,
    "high": 46,
    "value": 40
  }
];
}
`,r=(a,n,l,t)=>({name:a,values:n,description:l,descriptionEn:t}),p=(a,n,l,t,s=!1)=>({preview:e.jsx("div",{className:`ref-docs-${t}-example`,lang:s?"en":"fa",dir:s?"ltr":"rtl",children:e.jsx(a,{})}),snippets:[{framework:"React",code:n},{framework:"Angular",code:l}]}),k=[r("label","string","عنوان قابل فهم برای فهرست یا نمودار.","A descriptive name for the outline or chart."),r("locale / dir","string / 'rtl' | 'ltr'","زبان و جهت خواندن اختیاری را تنظیم کنید.","Set the locale and optional reading direction.")],f=[...k,r("items","readonly BaftOutlineItem[]","هر عنوان شناسهٔ یکتا، برچسب و عمق اختیاری از صفر تا پنج دارد. عمق نباید از یک سطح بیشتر بپرد.","Each heading has a unique ID, label and optional depth from 0 to 5. Depth may increase by one level at a time."),r("activeId","string","شناسهٔ بخش جاری را از برنامه بدهید.","Supply the ID of the current section from your application.")],b=[...k,r("points","readonly BaftRangeBandPoint[]","هر دوره label، low، high و value اختیاری دارد. مقدار باید در بازه باشد و هر دو حد می‌توانند null باشند.","Each period has label, low, high and an optional value. The value must lie within the range. Both bounds may be null.")],Ae={usage:"پیوندهای عنوان‌ها را به شناسهٔ بخش‌های صفحه وصل کنید. برای نمایش بخش جاری، activeId را با پیمایش برنامه هماهنگ کنید.",accessibility:e.jsxs(e.Fragment,{children:["با ",e.jsx("code",{dir:"ltr",children:"Tab"})," بین پیوندها حرکت کنید و با ",e.jsx("code",{dir:"ltr",children:"Enter"})," مقصد را باز کنید. بخش جاری با ",e.jsx("code",{dir:"ltr",children:"aria-current"})," مشخص می‌شود و ساختار فهرست عمق عنوان‌ها را حفظ می‌کند."]}),example:{...p(X,Y,Z,"navigation"),english:p(_,ee,te,"navigation",!0)},frameworkApi:{React:{component:"BaftPageOutline",members:f.concat([r("onNavigate","(navigation) => void","شناسه و رویداد پیوند عادی را دریافت کنید.","Receive the ID and native event for an unmodified link activation.")])},Angular:{component:"BaftPageOutlineComponent",selector:"baft-page-outline",members:[...f,r("navigate","output","رویداد پیوند را مدیریت کنید.","Handle link activation.")]},Vue:{component:"BaftPageOutline",members:[...f,r("navigate","emit","رویداد پیوند را مدیریت کنید.","Handle link activation.")]}}},Ve={usage:"حد پایین و بالا و مقدار اختیاری هر دوره را بدهید. برای دورهٔ بدون داده، هر دو حد را null قرار دهید.",accessibility:"جدول بازشونده مقدارهای دقیق را نمایش می‌دهد. فاصله‌های بدون داده به هم متصل نمی‌شوند.",example:{...p(ne,le,oe,"display"),english:p(de,re,ie,"display",!0)},frameworkApi:{React:{component:"BaftRangeBandChart",members:b},Angular:{component:"BaftRangeBandChartComponent",selector:"baft-range-band-chart",members:b},Vue:{component:"BaftRangeBandChart",members:b}}},ce=[{id:"review",date:"2026-05-18",start:"09:00",end:"10:00",title:"بازبینی طراحی"},{id:"plan",date:"2026-05-19",start:"11:00",title:"برنامه‌ریزی"}];function pe(){const[a,n]=o.useState("2026-05-18"),[l,t]=o.useState("2026-05-18"),[s,u]=o.useState("review");return e.jsx(P,{label:"برنامهٔ تیم",locale:"fa",dir:"rtl",calendar:"jalali",month:a,selectedDate:l,events:ce,selectableEvents:!0,selectedId:s,onMonthChange:c=>{n(c),t(c)},onDateSelect:t,onEventSelect:u})}const me=`import {useState} from 'react';
import {BaftScheduleCalendar, type BaftAgendaEvent} from '../../react';
import '../../styles/tokens.css';
import '../../styles/schedule-calendar.css';

const events: readonly BaftAgendaEvent[] = [
  {
    "id": "review",
    "date": "2026-05-18",
    "start": "09:00",
    "end": "10:00",
    "title": "بازبینی طراحی"
  },
  {
    "id": "plan",
    "date": "2026-05-19",
    "start": "11:00",
    "title": "برنامه‌ریزی"
  }
];
export default function ScheduleCalendarExample() {
  const [month, setMonth] = useState('2026-05-18'), [date, setDate] = useState('2026-05-18');
  const [selected, setSelected] = useState('review');
  return <BaftScheduleCalendar label="برنامهٔ تیم" locale="fa" dir="rtl" calendar="jalali"
    month={month} selectedDate={date} events={events} selectableEvents selectedId={selected}
    onMonthChange={next => {setMonth(next); setDate(next);}} onDateSelect={setDate} onEventSelect={setSelected}/>;
}
`,ue=`import {Component, signal} from '@angular/core';
import {BaftScheduleCalendarComponent, type BaftAgendaEvent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-schedule-calendar-example', standalone: true, imports: [BaftScheduleCalendarComponent],
  template: \`<baft-schedule-calendar label="برنامهٔ تیم" locale="fa" dir="rtl" calendar="jalali"
    [month]="month()" [selectedDate]="date()" [events]="events" [selectableEvents]="true" [selectedId]="selected()"
    (monthChange)="changeMonth($event)" (dateSelect)="date.set($event)" (eventSelect)="selected.set($event)" />\`})
export class ScheduleCalendarExampleComponent {
  readonly month = signal('2026-05-18'); readonly date = signal('2026-05-18'); readonly selected = signal('review');
  readonly events: readonly BaftAgendaEvent[] = [
    {
      "id": "review",
      "date": "2026-05-18",
      "start": "09:00",
      "end": "10:00",
      "title": "بازبینی طراحی"
    },
    {
      "id": "plan",
      "date": "2026-05-19",
      "start": "11:00",
      "title": "برنامه‌ریزی"
    }
  ];
  changeMonth(next: string) {this.month.set(next); this.date.set(next);}
}
`,ge=[{id:"review",date:"2026-05-18",start:"09:00",end:"10:00",title:"Design review"},{id:"plan",date:"2026-05-19",start:"11:00",title:"Planning"}];function he(){const[a,n]=o.useState("2026-05-18"),[l,t]=o.useState("2026-05-18"),[s,u]=o.useState("review");return e.jsx(P,{label:"Team schedule",locale:"en",dir:"ltr",calendar:"gregorian",month:a,selectedDate:l,events:ge,selectableEvents:!0,selectedId:s,onMonthChange:c=>{n(c),t(c)},onDateSelect:t,onEventSelect:u})}const fe=`import {useState} from 'react';
import {BaftScheduleCalendar, type BaftAgendaEvent} from '../../react';
import '../../styles/tokens.css';
import '../../styles/schedule-calendar.css';

const events: readonly BaftAgendaEvent[] = [
  {
    "id": "review",
    "date": "2026-05-18",
    "start": "09:00",
    "end": "10:00",
    "title": "Design review"
  },
  {
    "id": "plan",
    "date": "2026-05-19",
    "start": "11:00",
    "title": "Planning"
  }
];
export default function ScheduleCalendarExample() {
  const [month, setMonth] = useState('2026-05-18'), [date, setDate] = useState('2026-05-18');
  const [selected, setSelected] = useState('review');
  return <BaftScheduleCalendar label="Team schedule" locale="en" dir="ltr" calendar="gregorian"
    month={month} selectedDate={date} events={events} selectableEvents selectedId={selected}
    onMonthChange={next => {setMonth(next); setDate(next);}} onDateSelect={setDate} onEventSelect={setSelected}/>;
}
`,be=`import {Component, signal} from '@angular/core';
import {BaftScheduleCalendarComponent, type BaftAgendaEvent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-schedule-calendar-example', standalone: true, imports: [BaftScheduleCalendarComponent],
  template: \`<baft-schedule-calendar label="Team schedule" locale="en" dir="ltr" calendar="gregorian"
    [month]="month()" [selectedDate]="date()" [events]="events" [selectableEvents]="true" [selectedId]="selected()"
    (monthChange)="changeMonth($event)" (dateSelect)="date.set($event)" (eventSelect)="selected.set($event)" />\`})
export class ScheduleCalendarExampleComponent {
  readonly month = signal('2026-05-18'); readonly date = signal('2026-05-18'); readonly selected = signal('review');
  readonly events: readonly BaftAgendaEvent[] = [
    {
      "id": "review",
      "date": "2026-05-18",
      "start": "09:00",
      "end": "10:00",
      "title": "Design review"
    },
    {
      "id": "plan",
      "date": "2026-05-19",
      "start": "11:00",
      "title": "Planning"
    }
  ];
  changeMonth(next: string) {this.month.set(next); this.date.set(next);}
}
`,ve=[{id:"new",label:"سفارش جدید",group:"سفارش‌ها"},{id:"history",label:"سابقه سفارش",group:"سفارش‌ها"}];function ye(){const[a,n]=o.useState(!1),[l,t]=o.useState("");return e.jsxs("div",{children:[e.jsx(C,{"aria-haspopup":"dialog","aria-expanded":a,onClick:()=>n(!0),children:"باز کردن فرمان‌ها"}),e.jsx(E,{label:"فرمان‌ها",locale:"fa",dir:"rtl",commands:ve,open:a,onOpenChange:n,onCommandSelect:t}),l&&e.jsx("p",{role:"status",children:l})]})}const Ce=`import {useState} from 'react';
import {BaftCommandPalette, Button, type BaftCommand} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/command-palette.css';

const commands: readonly BaftCommand[] = [
  {
    "id": "new",
    "label": "سفارش جدید",
    "group": "سفارش‌ها"
  },
  {
    "id": "history",
    "label": "سابقه سفارش",
    "group": "سفارش‌ها"
  }
];
export default function CommandPaletteExample() {
  const [open, setOpen] = useState(false), [last, setLast] = useState('');
  return <div><Button aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>باز کردن فرمان‌ها</Button>
    <BaftCommandPalette label="فرمان‌ها" locale="fa" dir="rtl" commands={commands} open={open}
      onOpenChange={setOpen} onCommandSelect={setLast}/>{last && <p role="status">{last}</p>}</div>;
}
`,Be=`import {Component, signal} from '@angular/core';
import {BaftCommandPaletteComponent, UiButtonComponent, type BaftCommand} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-command-palette-example', standalone: true, imports: [BaftCommandPaletteComponent, UiButtonComponent],
  template: \`<button app-button aria-haspopup="dialog" [attr.aria-expanded]="open()" (click)="open.set(true)">باز کردن فرمان‌ها</button>
    <baft-command-palette label="فرمان‌ها" locale="fa" dir="rtl" [commands]="commands" [open]="open()"
      (openChange)="open.set($event)" (commandSelect)="last.set($event)" />
    @if (last()) {<p role="status">{{last()}}</p>}\`})
export class CommandPaletteExampleComponent {
  readonly open = signal(false); readonly last = signal('');
  readonly commands: readonly BaftCommand[] = [
    {
      "id": "new",
      "label": "سفارش جدید",
      "group": "سفارش‌ها"
    },
    {
      "id": "history",
      "label": "سابقه سفارش",
      "group": "سفارش‌ها"
    }
  ];
}
`,xe=[{id:"new",label:"New order",group:"Orders"},{id:"history",label:"Order history",group:"Orders"}];function Se(){const[a,n]=o.useState(!1),[l,t]=o.useState("");return e.jsxs("div",{children:[e.jsx(C,{"aria-haspopup":"dialog","aria-expanded":a,onClick:()=>n(!0),children:"Open commands"}),e.jsx(E,{label:"Commands",locale:"en",dir:"ltr",commands:xe,open:a,onOpenChange:n,onCommandSelect:t}),l&&e.jsx("p",{role:"status",children:l})]})}const we=`import {useState} from 'react';
import {BaftCommandPalette, Button, type BaftCommand} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/command-palette.css';

const commands: readonly BaftCommand[] = [
  {
    "id": "new",
    "label": "New order",
    "group": "Orders"
  },
  {
    "id": "history",
    "label": "Order history",
    "group": "Orders"
  }
];
export default function CommandPaletteExample() {
  const [open, setOpen] = useState(false), [last, setLast] = useState('');
  return <div><Button aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>Open commands</Button>
    <BaftCommandPalette label="Commands" locale="en" dir="ltr" commands={commands} open={open}
      onOpenChange={setOpen} onCommandSelect={setLast}/>{last && <p role="status">{last}</p>}</div>;
}
`,Pe=`import {Component, signal} from '@angular/core';
import {BaftCommandPaletteComponent, UiButtonComponent, type BaftCommand} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-command-palette-example', standalone: true, imports: [BaftCommandPaletteComponent, UiButtonComponent],
  template: \`<button app-button aria-haspopup="dialog" [attr.aria-expanded]="open()" (click)="open.set(true)">Open commands</button>
    <baft-command-palette label="Commands" locale="en" dir="ltr" [commands]="commands" [open]="open()"
      (openChange)="open.set($event)" (commandSelect)="last.set($event)" />
    @if (last()) {<p role="status">{{last()}}</p>}\`})
export class CommandPaletteExampleComponent {
  readonly open = signal(false); readonly last = signal('');
  readonly commands: readonly BaftCommand[] = [
    {
      "id": "new",
      "label": "New order",
      "group": "Orders"
    },
    {
      "id": "history",
      "label": "Order history",
      "group": "Orders"
    }
  ];
}
`,m=(a,n,l,t="display")=>({preview:e.jsx("div",{className:`ref-docs-${t}-example`,children:e.jsx(a,{})}),snippets:[{framework:"React",code:n},{framework:"Angular",code:l}]}),d=(a,n,l,t)=>({name:a,values:n,description:l,descriptionEn:t}),j=d("label / locale / dir","string / string / rtl | ltr","عنوان، زبان و جهت را مشخص کنید.","Set the title, locale and direction."),v=[d("month / selectedDate","string","تاریخ ISO میلادی را برای ماه و روز انتخابی بدهید.","Provide Gregorian ISO dates for the month anchor and selected day."),d("calendar","jalali | gregorian | islamic-civil","نوع تقویم نمایشی را تعیین کنید. پیش‌فرض جلالی است.","Choose the display calendar. The default is Jalali."),d("events","readonly BaftAgendaEvent[]","رویدادها باید شناسهٔ یکتا داشته باشند. چند رویداد می‌توانند در یک روز باشند.","Provide events with unique IDs. Multiple events may share a date."),d("onMonthChange / monthChange · onDateSelect / dateSelect","(date: string) => void","تغییر ماه و انتخاب روز را در برنامه مدیریت کنید.","Handle month navigation and date selection in your app."),d("selectableEvents / selectedId / onEventSelect","boolean / string / callback","انتخاب رویداد را فعال و شناسه را مدیریت کنید.","Enable event selection and manage the selected ID."),j],y=[d("commands","readonly BaftCommand[]","فرمان‌ها را با شناسهٔ یکتا، عنوان و گروه یا کلیدواژهٔ اختیاری بدهید.","Provide unique IDs, labels and optional groups or keywords."),d("open","boolean","باز بودن پنجره را در برنامه کنترل کنید.","Control whether the modal is open."),d("onOpenChange / openChange · onCommandSelect / commandSelect","callbacks / outputs","درخواست بستن و شناسهٔ فرمان را مدیریت کنید.","Handle close requests and selected command IDs."),j],$e={usage:"ماه را با تاریخ ISO مشخص کنید. انتخاب روز، برنامهٔ همان روز را نشان می‌دهد.",accessibility:"با Tab به کنترل‌های ماه و تقویم بروید. کلیدهای جهت‌دار بین روزها حرکت می‌کنند و رویدادها با صفحه‌کلید انتخاب می‌شوند.",example:{...m(pe,me,ue),english:m(he,fe,be)},frameworkApi:{React:{component:"BaftScheduleCalendar",members:v},Angular:{component:"BaftScheduleCalendarComponent",selector:"baft-schedule-calendar",members:v},Vue:{component:"BaftScheduleCalendar",members:v}}},Ne={usage:"پنجرهٔ فرمان‌ها را با وضعیت open باز کنید و شناسهٔ فرمان انتخاب‌شده را در برنامه مدیریت کنید.",accessibility:"با Tab به دکمهٔ بازکردن بروید. پنجرهٔ بومی فوکوس را نگه می‌دارد. کلیدهای جهت‌دار بین نتایج حرکت می‌کنند و Escape درخواست بستن می‌دهد.",example:{...m(ye,Ce,Be,"navigation"),english:m(Se,we,Pe,"navigation")},frameworkApi:{React:{component:"BaftCommandPalette",members:y},Angular:{component:"BaftCommandPaletteComponent",selector:"baft-command-palette",members:y},Vue:{component:"BaftCommandPalette",members:y}}};export{Re as a,Ne as c,Te as n,Ae as p,Ve as r,$e as s};
