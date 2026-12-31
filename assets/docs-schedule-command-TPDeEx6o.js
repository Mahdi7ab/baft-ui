import{j as e,r as o}from"./index-CiUkMM5x.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{c as g,b,B as f,d as h}from"./split-pane-CaVuJEIU.js";import{B as y}from"./tree-view-bv1lQniQ.js";function C(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"code-block",children:e.jsx(g,{label:"نمونهٔ پاسخ",language:"TypeScript",locale:"fa",code:`const shipment = {
  id: 1042,
  status: "ready"
};`})})}const S=`import {BaftCodeBlock} from '../../react';
import '../../styles/tokens.css';
import '../../styles/code-block.css';

export function CodeBlockDemo() {
  return <div lang="fa" dir="rtl" data-example="code-block">
    <BaftCodeBlock label="نمونهٔ پاسخ" language="TypeScript" locale="fa" code={"const shipment = {\\n  id: 1042,\\n  status: \\"ready\\"\\n};"}/>
  </div>;
}
`,x=`import {Component} from '@angular/core';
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
`;function B(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"code-block",children:e.jsx(g,{label:"Sample response",language:"TypeScript",locale:"en",code:`const shipment = {
  id: 1042,
  status: "ready"
};`})})}const E=`import {BaftCodeBlock} from '../../react';
import '../../styles/tokens.css';
import '../../styles/code-block.css';

export function CodeBlockDemo() {
  return <div lang="en" dir="ltr" data-example="code-block">
    <BaftCodeBlock label="Sample response" language="TypeScript" locale="en" code={"const shipment = {\\n  id: 1042,\\n  status: \\"ready\\"\\n};"}/>
  </div>;
}
`,w=`import {Component} from '@angular/core';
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
`;function k(){const[a,t]=o.useState(40);return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"split-pane",children:e.jsx(b,{label:"تغییر اندازهٔ بخش‌ها",value:a,onValueChange:t,primary:e.jsx("p",{style:{padding:"1rem"},children:"فهرست سفارش‌ها"}),secondary:e.jsx("p",{style:{padding:"1rem"},children:"جزئیات سفارش ۱۰۴۲"})})})}const P=`import {useState} from 'react';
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
`,j=`import {Component, signal} from '@angular/core';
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
`;function D(){const[a,t]=o.useState(40);return e.jsx("div",{lang:"en",dir:"ltr","data-example":"split-pane",children:e.jsx(b,{label:"Resize panels",value:a,onValueChange:t,primary:e.jsx("p",{style:{padding:"1rem"},children:"Order list"}),secondary:e.jsx("p",{style:{padding:"1rem"},children:"Order 1042 details"})})})}const T=`import {useState} from 'react';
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
`,I=`import {Component, signal} from '@angular/core';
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
`,O=[{id:"projects",label:"پروژه‌ها",children:[{id:"orders",label:"سفارش‌ها"},{id:"reports",label:"گزارش‌ها"}]},{id:"settings",label:"تنظیمات"}];function A(){const a={projects:"پروژه‌ها",orders:"سفارش‌ها",reports:"گزارش‌ها",settings:"تنظیمات"},[t,s]=o.useState(["projects"]),[n,r]=o.useState("orders");return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"tree-view",children:[e.jsx(y,{label:"پروژه‌ها",nodes:O,selectedId:n,expandedIds:t,onSelectedChange:r,onExpandedChange:s}),e.jsxs("p",{role:"status",children:["انتخاب: ",a[n]]})]})}const V=`import {useState} from 'react';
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
`,R=`import {Component, signal} from '@angular/core';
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
`,L=[{id:"projects",label:"Projects",children:[{id:"orders",label:"Orders"},{id:"reports",label:"Reports"}]},{id:"settings",label:"Settings"}];function $(){const a={projects:"Projects",orders:"Orders",reports:"Reports",settings:"Settings"},[t,s]=o.useState(["projects"]),[n,r]=o.useState("orders");return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"tree-view",children:[e.jsx(y,{label:"Projects",nodes:L,selectedId:n,expandedIds:t,onSelectedChange:r,onExpandedChange:s}),e.jsxs("p",{role:"status",children:["Selected: ",a[n]]})]})}const z=`import {useState} from 'react';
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
`,N=`import {Component, signal} from '@angular/core';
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
`;function d(a,t,s,n){return{preview:e.jsx("div",{className:n,children:e.jsx(a,{})}),snippets:[{framework:"React",code:t},{framework:"Angular",code:s}]}}const re={"code-block":{usage:"برای نمایش قطعه‌کد خوانا با امکان کپی و شکستن خط‌ها از نمایش کد استفاده کنید.",accessibility:"دکمه‌ها نام قابل خواندن دارند و نتیجهٔ کپی اعلام می‌شود. محتوای کد از صفحه‌کلید قابل پیمایش است.",example:{...d(C,S,x,"ref-docs-display-example"),english:d(B,E,w,"ref-docs-display-example")},frameworkApi:{React:{component:"BaftCodeBlock",members:[{name:"code / language / label",values:"string / string / string",description:"متن اصلی، نام زبان و عنوان نمایش را بدهید.",descriptionEn:"Provide the source text, language name and display label."},{name:"lineNumbers / copyable / locale",values:"boolean / boolean / string",description:"شمارهٔ خط و دکمهٔ کپی به‌طور پیش‌فرض فعال‌اند. زبان رابط پیش‌فرض فارسی است.",descriptionEn:"Line numbers and copying are enabled by default. UI labels default to Persian."}]},Angular:{component:"BaftCodeBlockComponent",selector:"baft-code-block",members:[{name:"code / language / label",values:"string / string / string",description:"متن اصلی، نام زبان و عنوان نمایش را بدهید.",descriptionEn:"Provide the source text, language name and display label."},{name:"lineNumbers / copyable / locale",values:"boolean / boolean / string",description:"شمارهٔ خط و دکمهٔ کپی به‌طور پیش‌فرض فعال‌اند. زبان رابط پیش‌فرض فارسی است.",descriptionEn:"Line numbers and copying are enabled by default. UI labels default to Persian."}]},Vue:{component:"BaftCodeBlock",members:[{name:"code / language / label",values:"string / string / string",description:"متن اصلی، نام زبان و عنوان نمایش را بدهید.",descriptionEn:"Provide the source text, language name and display label."},{name:"lineNumbers / copyable / locale",values:"boolean / boolean / string",description:"شمارهٔ خط و دکمهٔ کپی به‌طور پیش‌فرض فعال‌اند. زبان رابط پیش‌فرض فارسی است.",descriptionEn:"Line numbers and copying are enabled by default. UI labels default to Persian."}]}}},"split-pane":{usage:"برای دو ناحیهٔ کنار هم که کاربر می‌تواند اندازه‌شان را تغییر دهد از پنل‌های قابل تنظیم استفاده کنید.",accessibility:"جداکننده فوکوس می‌گیرد و با کلیدهای جهت، Home و End اندازه را تغییر می‌دهد. با نگه داشتن Shift گام بزرگ‌تر می‌شود.",example:{...d(k,P,j,"ref-docs-display-example"),english:d(D,T,I,"ref-docs-display-example")},frameworkApi:{React:{component:"BaftSplitPane",members:[{name:"value / onValueChange",values:"number / (number) => void",description:"درصد پنل نخست و تابع دریافت مقدار جدید را بدهید.",descriptionEn:"Provide the first panel percentage and a callback for changes."},{name:"min / max / label / locale",values:"number / number / string / string",description:"حدود درصد و نام جداکننده را تعیین کنید. حدود پیش‌فرض ۲۰ و ۸۰ هستند.",descriptionEn:"Set percentage bounds and the separator name. The default bounds are 20 and 80."},{name:"primary / secondary",values:"ReactNode / ReactNode",description:"محتوای هر دو پنل را مشخص کنید.",descriptionEn:"Provide content for both panels."}]},Angular:{component:"BaftSplitPaneComponent",selector:"baft-split-pane",members:[{name:"value / valueChange",values:"number / output<number>",description:"درصد پنل نخست را کنترل کنید و رویداد تغییر را دریافت کنید.",descriptionEn:"Control the first panel percentage and handle value changes."},{name:"min / max / label / locale",values:"number / number / string / string",description:"حدود درصد و نام جداکننده را تعیین کنید. حدود پیش‌فرض ۲۰ و ۸۰ هستند.",descriptionEn:"Set percentage bounds and the separator name. The default bounds are 20 and 80."},{name:"splitPrimary / splitSecondary",values:"content selectors",description:"محتوا را با نشانگرهای splitPrimary و splitSecondary به مؤلفه بدهید.",descriptionEn:"Project content using the splitPrimary and splitSecondary attributes."}]},Vue:{component:"BaftSplitPane",members:[{name:"min / max / label / locale",values:"number / number / string / string",description:"حدود درصد و نام جداکننده را تعیین کنید. حدود پیش‌فرض ۲۰ و ۸۰ هستند.",descriptionEn:"Set percentage bounds and the separator name. The default bounds are 20 and 80."},{name:"modelValue / update:modelValue",values:"number / event",description:"درصد پنل نخست را با v-model کنترل کنید.",descriptionEn:"Control the first panel percentage with v-model."},{name:"primary / secondary",values:"named slots",description:"محتوای هر پنل را در اسلات نام‌دار آن بگذارید.",descriptionEn:"Provide each panel’s content in its named slot."}]}}}},de={"tree-view":{usage:"برای مرور ساختارهای سلسله‌مراتبی مانند پوشه‌ها از نمای درختی استفاده کنید. شناسهٔ هر گره باید در کل درخت یکتا باشد. غیرفعال کردن شاخه فرزندان آن را هم غیرفعال می‌کند.",accessibility:"با Tab وارد درخت شوید. با کلیدهای جهت بین گره‌ها حرکت کنید و شاخه‌ها را باز یا بسته کنید. Enter یا Space گره را انتخاب می‌کند. جهت باز شدن در رابط راست‌به‌چپ هماهنگ می‌شود.",example:{...d(A,V,R,"ref-docs-navigation-example"),english:d($,z,N,"ref-docs-navigation-example")},frameworkApi:{React:{component:"BaftTreeView",members:[{name:"label / nodes",values:"string / readonly BaftTreeNode[]",description:"نام درخت و گره‌ها را بدهید. هر گره شناسه، برچسب و در صورت نیاز فرزند یا وضعیت غیرفعال دارد.",descriptionEn:"Provide a tree name and nodes. Each node has an ID, label and optional children or disabled state."},{name:"selectedId / expandedIds",values:"string / readonly string[]",description:"شناسهٔ انتخاب‌شده و فهرست شاخه‌های باز را در برنامه نگه دارید.",descriptionEn:"Keep the selected ID and expanded branch IDs in the host."},{name:"onSelectedChange / onExpandedChange",values:"(string) => void / (string[]) => void",description:"درخواست انتخاب یا تغییر شاخه‌های باز را در برنامه اعمال کنید.",descriptionEn:"Apply selection and expansion requests in the host."}]},Angular:{component:"BaftTreeViewComponent",selector:"baft-tree-view",members:[{name:"label / nodes",values:"string / readonly BaftTreeNode[]",description:"نام درخت و گره‌ها را بدهید. هر گره شناسه، برچسب و در صورت نیاز فرزند یا وضعیت غیرفعال دارد.",descriptionEn:"Provide a tree name and nodes. Each node has an ID, label and optional children or disabled state."},{name:"selectedId / selectedChange / expandedIds / expandedChange",values:"inputs / outputs",description:"شناسهٔ انتخاب و شاخه‌های باز را کنترل کنید.",descriptionEn:"Control the selected ID and expanded branches through inputs and outputs."}]},Vue:{component:"BaftTreeView",members:[{name:"label / nodes",values:"string / readonly BaftTreeNode[]",description:"نام درخت و گره‌ها را بدهید. هر گره شناسه، برچسب و در صورت نیاز فرزند یا وضعیت غیرفعال دارد.",descriptionEn:"Provide a tree name and nodes. Each node has an ID, label and optional children or disabled state."},{name:"selectedId / expandedIds",values:"v-model:selectedId / v-model:expandedIds",description:"انتخاب و شاخه‌های باز را با مدل‌های نام‌دار کنترل کنید.",descriptionEn:"Control selection and expanded branches with named v-model bindings."}]}}}},M=[{id:"review",date:"2026-05-18",start:"09:00",end:"10:00",title:"بازبینی طراحی"},{id:"plan",date:"2026-05-19",start:"11:00",title:"برنامه‌ریزی"}];function G(){const[a,t]=o.useState("2026-05-18"),[s,n]=o.useState("2026-05-18"),[r,p]=o.useState("review");return e.jsx(f,{label:"برنامهٔ تیم",locale:"fa",dir:"rtl",calendar:"jalali",month:a,selectedDate:s,events:M,selectableEvents:!0,selectedId:r,onMonthChange:i=>{t(i),n(i)},onDateSelect:n,onEventSelect:p})}const q=`import {useState} from 'react';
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
`,H=`import {Component, signal} from '@angular/core';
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
`,U=[{id:"review",date:"2026-05-18",start:"09:00",end:"10:00",title:"Design review"},{id:"plan",date:"2026-05-19",start:"11:00",title:"Planning"}];function J(){const[a,t]=o.useState("2026-05-18"),[s,n]=o.useState("2026-05-18"),[r,p]=o.useState("review");return e.jsx(f,{label:"Team schedule",locale:"en",dir:"ltr",calendar:"gregorian",month:a,selectedDate:s,events:U,selectableEvents:!0,selectedId:r,onMonthChange:i=>{t(i),n(i)},onDateSelect:n,onEventSelect:p})}const K=`import {useState} from 'react';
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
`,F=`import {Component, signal} from '@angular/core';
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
`,Q=[{id:"new",label:"سفارش جدید",group:"سفارش‌ها"},{id:"history",label:"سابقه سفارش",group:"سفارش‌ها"}];function W(){const[a,t]=o.useState(!1),[s,n]=o.useState("");return e.jsxs("div",{children:[e.jsx("button",{type:"button",onClick:()=>t(!0),children:"باز کردن فرمان‌ها"}),e.jsx(h,{label:"فرمان‌ها",locale:"fa",dir:"rtl",commands:Q,open:a,onOpenChange:t,onCommandSelect:n}),s&&e.jsx("p",{role:"status",children:s})]})}const X=`import {useState} from 'react';
import {BaftCommandPalette, type BaftCommand} from '../../react';
import '../../styles/tokens.css';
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
  return <div><button type="button" onClick={() => setOpen(true)}>باز کردن فرمان‌ها</button>
    <BaftCommandPalette label="فرمان‌ها" locale="fa" dir="rtl" commands={commands} open={open}
      onOpenChange={setOpen} onCommandSelect={setLast}/>{last && <p role="status">{last}</p>}</div>;
}
`,Y=`import {Component, signal} from '@angular/core';
import {BaftCommandPaletteComponent, type BaftCommand} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-command-palette-example', standalone: true, imports: [BaftCommandPaletteComponent],
  template: \`<button type="button" (click)="open.set(true)">باز کردن فرمان‌ها</button>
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
`,Z=[{id:"new",label:"New order",group:"Orders"},{id:"history",label:"Order history",group:"Orders"}];function _(){const[a,t]=o.useState(!1),[s,n]=o.useState("");return e.jsxs("div",{children:[e.jsx("button",{type:"button",onClick:()=>t(!0),children:"Open commands"}),e.jsx(h,{label:"Commands",locale:"en",dir:"ltr",commands:Z,open:a,onOpenChange:t,onCommandSelect:n}),s&&e.jsx("p",{role:"status",children:s})]})}const ee=`import {useState} from 'react';
import {BaftCommandPalette, type BaftCommand} from '../../react';
import '../../styles/tokens.css';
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
  return <div><button type="button" onClick={() => setOpen(true)}>Open commands</button>
    <BaftCommandPalette label="Commands" locale="en" dir="ltr" commands={commands} open={open}
      onOpenChange={setOpen} onCommandSelect={setLast}/>{last && <p role="status">{last}</p>}</div>;
}
`,te=`import {Component, signal} from '@angular/core';
import {BaftCommandPaletteComponent, type BaftCommand} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-command-palette-example', standalone: true, imports: [BaftCommandPaletteComponent],
  template: \`<button type="button" (click)="open.set(true)">Open commands</button>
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
`,c=(a,t,s,n="display")=>({preview:e.jsx("div",{className:`ref-docs-${n}-example`,children:e.jsx(a,{})}),snippets:[{framework:"React",code:t},{framework:"Angular",code:s}]}),l=(a,t,s,n)=>({name:a,values:t,description:s,descriptionEn:n}),v=l("label / locale / dir","string / string / rtl | ltr","عنوان، زبان و جهت را مشخص کنید.","Set the title, locale and direction."),m=[l("month / selectedDate","string","تاریخ ISO میلادی را برای ماه و روز انتخابی بدهید.","Provide Gregorian ISO dates for the month anchor and selected day."),l("calendar","jalali | gregorian | islamic-civil","نوع تقویم نمایشی را تعیین کنید. پیش‌فرض جلالی است.","Choose the display calendar. The default is Jalali."),l("events","readonly BaftAgendaEvent[]","رویدادها باید شناسهٔ یکتا داشته باشند. چند رویداد می‌توانند در یک روز باشند.","Provide events with unique IDs. Multiple events may share a date."),l("onMonthChange / monthChange · onDateSelect / dateSelect","(date: string) => void","تغییر ماه و انتخاب روز را در برنامه مدیریت کنید.","Handle month navigation and date selection in your app."),l("selectableEvents / selectedId / onEventSelect","boolean / string / callback","انتخاب رویداد را فعال و شناسه را مدیریت کنید.","Enable event selection and manage the selected ID."),v],u=[l("commands","readonly BaftCommand[]","فرمان‌ها را با شناسهٔ یکتا، عنوان و گروه یا کلیدواژهٔ اختیاری بدهید.","Provide unique IDs, labels and optional groups or keywords."),l("open","boolean","باز بودن پنجره را در برنامه کنترل کنید.","Control whether the modal is open."),l("onOpenChange / openChange · onCommandSelect / commandSelect","callbacks / outputs","درخواست بستن و شناسهٔ فرمان را مدیریت کنید.","Handle close requests and selected command IDs."),v],ie={usage:"ماه را با تاریخ ISO مشخص کنید. انتخاب روز، برنامهٔ همان روز را نشان می‌دهد.",accessibility:"با Tab به کنترل‌های ماه و تقویم بروید. کلیدهای جهت‌دار بین روزها حرکت می‌کنند و رویدادها با صفحه‌کلید انتخاب می‌شوند.",example:{...c(G,q,H),english:c(J,K,F)},frameworkApi:{React:{component:"BaftScheduleCalendar",members:m},Angular:{component:"BaftScheduleCalendarComponent",selector:"baft-schedule-calendar",members:m},Vue:{component:"BaftScheduleCalendar",members:m}}},ce={usage:"پنجرهٔ فرمان‌ها را با وضعیت open باز کنید و شناسهٔ فرمان انتخاب‌شده را در برنامه مدیریت کنید.",accessibility:"با Tab به دکمهٔ بازکردن بروید. پنجرهٔ بومی فوکوس را نگه می‌دارد. کلیدهای جهت‌دار بین نتایج حرکت می‌کنند و Escape درخواست بستن می‌دهد.",example:{...c(W,X,Y,"navigation"),english:c(_,ee,te,"navigation")},frameworkApi:{React:{component:"BaftCommandPalette",members:u},Angular:{component:"BaftCommandPaletteComponent",selector:"baft-command-palette",members:u},Vue:{component:"BaftCommandPalette",members:u}}};export{re as a,ce as c,de as n,ie as s};
