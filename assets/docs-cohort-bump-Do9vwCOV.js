import{r as B,j as a}from"./index-CiUkMM5x.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{b as C,c as y,a as x,e as k,B as w,d as D}from"./bump-chart-Cq4vRJHb.js";const M=[{id:"todo",label:"در انتظار"},{id:"doing",label:"در حال انجام"},{id:"done",label:"انجام‌شده"}],P=[{id:"1",columnId:"todo",title:"بررسی سفارش"},{id:"2",columnId:"doing",title:"بسته‌بندی مرسوله"}];function T(){const[t,e]=B.useState(P);function r(o){e(p=>p.map(l=>l.id===o.cardId?{...l,columnId:o.toColumnId}:l))}return a.jsx("div",{lang:"fa",dir:"rtl",children:a.jsx(C,{label:"روند سفارش",locale:"fa",columns:M,cards:t,movable:!0,onCardMove:r})})}const A=`import {useState} from 'react';
import {BaftKanbanBoard, type BaftBoardCard, type BaftBoardMove} from '../../react';
import '../../styles/tokens.css';
import '../../styles/kanban-board.css';

const columns = [
  {
    "id": "todo",
    "label": "در انتظار"
  },
  {
    "id": "doing",
    "label": "در حال انجام"
  },
  {
    "id": "done",
    "label": "انجام‌شده"
  }
];
const initialCards: readonly BaftBoardCard[] = [
  {
    "id": "1",
    "columnId": "todo",
    "title": "بررسی سفارش"
  },
  {
    "id": "2",
    "columnId": "doing",
    "title": "بسته‌بندی مرسوله"
  }
];

export default function KanbanBoardExample() {
  const [cards, setCards] = useState(initialCards);
  function move(request: BaftBoardMove) {
    setCards(current => current.map(card => card.id === request.cardId ? {...card, columnId: request.toColumnId} : card));
  }
  return <div lang="fa" dir="rtl"><BaftKanbanBoard label="روند سفارش" locale="fa" columns={columns} cards={cards} movable onCardMove={move}/></div>;
}
`,j=`import {Component, signal} from '@angular/core';
import {BaftKanbanBoardComponent, type BaftBoardCard, type BaftBoardMove} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-kanban-board-example', standalone: true, imports: [BaftKanbanBoardComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: '<baft-kanban-board label="روند سفارش" locale="fa" [columns]="columns" [cards]="cards()" movable (cardMove)="move($event)" />'})
export default class KanbanBoardExampleComponent {
  readonly columns = [
    {
      "id": "todo",
      "label": "در انتظار"
    },
    {
      "id": "doing",
      "label": "در حال انجام"
    },
    {
      "id": "done",
      "label": "انجام‌شده"
    }
  ];
  readonly cardsInitial: readonly BaftBoardCard[] = [
    {
      "id": "1",
      "columnId": "todo",
      "title": "بررسی سفارش"
    },
    {
      "id": "2",
      "columnId": "doing",
      "title": "بسته‌بندی مرسوله"
    }
  ];
  private readonly state = signal(this.cardsInitial);
  readonly cards = this.state.asReadonly();
  move(request: BaftBoardMove) {
    this.state.update(current => current.map(card => card.id === request.cardId ? {...card, columnId: request.toColumnId} : card));
  }
}
`,H=[{id:"todo",label:"To do"},{id:"doing",label:"In progress"},{id:"done",label:"Done"}],$=[{id:"1",columnId:"todo",title:"Review order"},{id:"2",columnId:"doing",title:"Pack shipment"}];function z(){const[t,e]=B.useState($);function r(o){e(p=>p.map(l=>l.id===o.cardId?{...l,columnId:o.toColumnId}:l))}return a.jsx("div",{lang:"en",dir:"ltr",children:a.jsx(C,{label:"Order workflow",locale:"en",columns:H,cards:t,movable:!0,onCardMove:r})})}const K=`import {useState} from 'react';
import {BaftKanbanBoard, type BaftBoardCard, type BaftBoardMove} from '../../react';
import '../../styles/tokens.css';
import '../../styles/kanban-board.css';

const columns = [
  {
    "id": "todo",
    "label": "To do"
  },
  {
    "id": "doing",
    "label": "In progress"
  },
  {
    "id": "done",
    "label": "Done"
  }
];
const initialCards: readonly BaftBoardCard[] = [
  {
    "id": "1",
    "columnId": "todo",
    "title": "Review order"
  },
  {
    "id": "2",
    "columnId": "doing",
    "title": "Pack shipment"
  }
];

export default function KanbanBoardEnglishExample() {
  const [cards, setCards] = useState(initialCards);
  function move(request: BaftBoardMove) {
    setCards(current => current.map(card => card.id === request.cardId ? {...card, columnId: request.toColumnId} : card));
  }
  return <div lang="en" dir="ltr"><BaftKanbanBoard label="Order workflow" locale="en" columns={columns} cards={cards} movable onCardMove={move}/></div>;
}
`,V=`import {Component, signal} from '@angular/core';
import {BaftKanbanBoardComponent, type BaftBoardCard, type BaftBoardMove} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-kanban-board-example-en', standalone: true, imports: [BaftKanbanBoardComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: '<baft-kanban-board label="Order workflow" locale="en" [columns]="columns" [cards]="cards()" movable (cardMove)="move($event)" />'})
export default class KanbanBoardEnglishExampleComponent {
  readonly columns = [
    {
      "id": "todo",
      "label": "To do"
    },
    {
      "id": "doing",
      "label": "In progress"
    },
    {
      "id": "done",
      "label": "Done"
    }
  ];
  readonly cardsInitial: readonly BaftBoardCard[] = [
    {
      "id": "1",
      "columnId": "todo",
      "title": "Review order"
    },
    {
      "id": "2",
      "columnId": "doing",
      "title": "Pack shipment"
    }
  ];
  private readonly state = signal(this.cardsInitial);
  readonly cards = this.state.asReadonly();
  move(request: BaftBoardMove) {
    this.state.update(current => current.map(card => card.id === request.cardId ? {...card, columnId: request.toColumnId} : card));
  }
}
`,W=Array.from({length:365},(t,e)=>({date:new Date(Date.UTC(2026,0,e+1)).toISOString().slice(0,10),value:(e*17+Math.floor(e/7)*3)%25})).filter((t,e)=>e%11!==0);function q(){return a.jsx("div",{lang:"fa",dir:"rtl",children:a.jsx(y,{label:"فعالیت روزانهٔ سفارش‌ها",locale:"fa",year:2026,values:W})})}const O=`import {BaftCalendarHeatmap, type BaftCalendarHeatmapValue} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar-heatmap.css';

const values: readonly BaftCalendarHeatmapValue[] = Array.from({length: 365}, (_, i) => ({
  date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10),
  value: (i * 17 + Math.floor(i / 7) * 3) % 25,
})).filter((_, i) => i % 11 !== 0);

export default function CalendarHeatmapExample() {
  return <div lang="fa" dir="rtl"><BaftCalendarHeatmap label="فعالیت روزانهٔ سفارش‌ها" locale="fa" year={2026} values={values}/></div>;
}
`,L=`import {Component} from '@angular/core';
import {BaftCalendarHeatmapComponent, type BaftCalendarHeatmapValue} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-calendar-heatmap-example', standalone: true, imports: [BaftCalendarHeatmapComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: '<baft-calendar-heatmap label="فعالیت روزانهٔ سفارش‌ها" locale="fa" [year]="2026" [values]="values" />'})
export default class CalendarHeatmapExampleComponent {
  readonly values: readonly BaftCalendarHeatmapValue[] = Array.from({length: 365}, (_, i) => ({
    date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10),
    value: (i * 17 + Math.floor(i / 7) * 3) % 25,
  })).filter((_, i) => i % 11 !== 0);
}
`,Q=Array.from({length:365},(t,e)=>({date:new Date(Date.UTC(2026,0,e+1)).toISOString().slice(0,10),value:(e*17+Math.floor(e/7)*3)%25})).filter((t,e)=>e%11!==0);function _(){return a.jsx("div",{lang:"en",dir:"ltr",children:a.jsx(y,{label:"Daily order activity",locale:"en",year:2026,values:Q})})}const N=`import {BaftCalendarHeatmap, type BaftCalendarHeatmapValue} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar-heatmap.css';

const values: readonly BaftCalendarHeatmapValue[] = Array.from({length: 365}, (_, i) => ({
  date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10),
  value: (i * 17 + Math.floor(i / 7) * 3) % 25,
})).filter((_, i) => i % 11 !== 0);

export default function CalendarHeatmapEnglishExample() {
  return <div lang="en" dir="ltr"><BaftCalendarHeatmap label="Daily order activity" locale="en" year={2026} values={values}/></div>;
}
`,U=`import {Component} from '@angular/core';
import {BaftCalendarHeatmapComponent, type BaftCalendarHeatmapValue} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-calendar-heatmap-example-en', standalone: true, imports: [BaftCalendarHeatmapComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: '<baft-calendar-heatmap label="Daily order activity" locale="en" [year]="2026" [values]="values" />'})
export default class CalendarHeatmapEnglishExampleComponent {
  readonly values: readonly BaftCalendarHeatmapValue[] = Array.from({length: 365}, (_, i) => ({
    date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10),
    value: (i * 17 + Math.floor(i / 7) * 3) % 25,
  })).filter((_, i) => i % 11 !== 0);
}
`,d=(t,e,r,o="ref-docs-display-example")=>({preview:a.jsx("div",{className:o,children:a.jsx(t,{})}),snippets:[{framework:"React",code:e},{framework:"Angular",code:r}]}),n=(t,e,r,o)=>({name:t,values:e,description:r,descriptionEn:o}),E=[n("label / locale / dir","string / string / rtl | ltr","عنوان، زبان و جهت را تعیین کنید.","Set the title, locale and direction.")],u=[n("columns / cards","readonly BaftBoardColumn[] / readonly BaftBoardCard[]","ستون‌ها و کارت‌ها باید شناسهٔ یکتا داشته باشند. هر کارت به یک ستون موجود اشاره می‌کند.","Provide unique column and card IDs. Each card must reference an existing column."),n("movable / disabled","boolean","امکان انتقال کارت را فعال یا غیرفعال کنید.","Enable card movement or disable the controls."),n("onCardMove / cardMove","BaftBoardMove","درخواست انتقال را دریافت و آرایهٔ کارت‌ها را در برنامه به‌روز کنید.","Handle the move request and update the cards in your app."),...E],f=[n("year / values","number / readonly BaftCalendarHeatmapValue[]","سال میلادی و مقدار نامنفی هر تاریخ یکتای YYYY-MM-DD را بدهید.","Provide a Gregorian year and a non-negative value for each unique YYYY-MM-DD date."),n("weekStartsOn","0 | 1 | 2 | 3 | 4 | 5 | 6","روز آغاز هفته از یکشنبه برابر صفر است. پیش‌فرض با زبان هماهنگ است.","Set the first weekday, with Sunday as zero. The default follows the locale."),...E],ja={usage:"کارت‌ها را در ستون‌های روند کار نمایش دهید. پس از دریافت درخواست انتقال، داده‌های کارت را در برنامه به‌روز کنید.",accessibility:"هر کارت یک فهرست انتخاب برای انتقال با صفحه‌کلید دارد. درخواست انتقال برای فناوری‌های کمکی اعلام می‌شود.",example:{...d(T,A,j,"ref-docs-data-example"),english:d(z,K,V,"ref-docs-data-example")},frameworkApi:{React:{component:"BaftKanbanBoard",members:u},Angular:{component:"BaftKanbanBoardComponent",selector:"baft-kanban-board",members:u},Vue:{component:"BaftKanbanBoard",members:u}}},Ha={usage:"فعالیت روزانه را در یک سال میلادی نمایش دهید. روزهای بدون داده از روزهای دارای مقدار صفر جدا می‌شوند.",accessibility:"ناحیهٔ تقویم با صفحه‌کلید پیمایش می‌شود. جزئیات روزانه در جدول بازشونده قابل خواندن است.",example:{...d(q,O,L),english:d(_,N,U)},frameworkApi:{React:{component:"BaftCalendarHeatmap",members:f},Angular:{component:"BaftCalendarHeatmapComponent",selector:"baft-calendar-heatmap",members:f},Vue:{component:"BaftCalendarHeatmap",members:f}}},Y=[{row:"شمال",column:"وب",value:24},{row:"شمال",column:"فروشگاه",value:12},{row:"جنوب",column:"وب",value:18},{row:"جنوب",column:"وب",value:4}];function G(){return a.jsx("div",{lang:"fa",dir:"rtl",children:a.jsx(x,{label:"سفارش‌ها بر اساس کانال",locale:"fa",dir:"rtl",records:Y})})}const F=`import {BaftPivotTable, type BaftPivotRecord} from '../../react';
import '../../styles/tokens.css';
import '../../styles/pivot-table.css';
const data: BaftPivotRecord[] = [
  {
    "row": "شمال",
    "column": "وب",
    "value": 24
  },
  {
    "row": "شمال",
    "column": "فروشگاه",
    "value": 12
  },
  {
    "row": "جنوب",
    "column": "وب",
    "value": 18
  },
  {
    "row": "جنوب",
    "column": "وب",
    "value": 4
  }
];
export default function Example() {
  return <div lang="fa" dir="rtl"><BaftPivotTable label="سفارش‌ها بر اساس کانال" locale="fa" dir="rtl" records={data}/></div>;
}
`,J=`import {Component} from '@angular/core';
import {BaftPivotTableComponent, type BaftPivotRecord} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-pivot-table-example', standalone: true, imports: [BaftPivotTableComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-pivot-table label="سفارش‌ها بر اساس کانال" locale="fa" dir="rtl" [records]="data"/>\`})
export class PivotTableDemoComponent {
  readonly data: BaftPivotRecord[] = [
  {
    "row": "شمال",
    "column": "وب",
    "value": 24
  },
  {
    "row": "شمال",
    "column": "فروشگاه",
    "value": 12
  },
  {
    "row": "جنوب",
    "column": "وب",
    "value": 18
  },
  {
    "row": "جنوب",
    "column": "وب",
    "value": 4
  }
];
}
`,X=[{row:"North",column:"Web",value:24},{row:"North",column:"Store",value:12},{row:"South",column:"Web",value:18},{row:"South",column:"Web",value:4}];function Z(){return a.jsx("div",{lang:"en",dir:"ltr",children:a.jsx(x,{label:"Orders by channel",locale:"en",dir:"ltr",records:X})})}const aa=`import {BaftPivotTable, type BaftPivotRecord} from '../../react';
import '../../styles/tokens.css';
import '../../styles/pivot-table.css';
const data: BaftPivotRecord[] = [
  {
    "row": "North",
    "column": "Web",
    "value": 24
  },
  {
    "row": "North",
    "column": "Store",
    "value": 12
  },
  {
    "row": "South",
    "column": "Web",
    "value": 18
  },
  {
    "row": "South",
    "column": "Web",
    "value": 4
  }
];
export default function Example() {
  return <div lang="en" dir="ltr"><BaftPivotTable label="Orders by channel" locale="en" dir="ltr" records={data}/></div>;
}
`,ea=`import {Component} from '@angular/core';
import {BaftPivotTableComponent, type BaftPivotRecord} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-pivot-table-example', standalone: true, imports: [BaftPivotTableComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-pivot-table label="Orders by channel" locale="en" dir="ltr" [records]="data"/>\`})
export class PivotTableDemoComponent {
  readonly data: BaftPivotRecord[] = [
  {
    "row": "North",
    "column": "Web",
    "value": 24
  },
  {
    "row": "North",
    "column": "Store",
    "value": 12
  },
  {
    "row": "South",
    "column": "Web",
    "value": 18
  },
  {
    "row": "South",
    "column": "Web",
    "value": 4
  }
];
}
`,ta=[{label:"وب",value:24},{label:"فروشگاه",value:-12},{label:"تلفن",value:0}];function oa(){return a.jsx("div",{lang:"fa",dir:"rtl",children:a.jsx(k,{label:"تغییر سفارش‌ها",locale:"fa",dir:"rtl",values:ta})})}const ra=`import {BaftDivergingBarChart, type BaftDivergingBar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/diverging-bar-chart.css';
const data: BaftDivergingBar[] = [
  {
    "label": "وب",
    "value": 24
  },
  {
    "label": "فروشگاه",
    "value": -12
  },
  {
    "label": "تلفن",
    "value": 0
  }
];
export default function Example() {
  return <div lang="fa" dir="rtl"><BaftDivergingBarChart label="تغییر سفارش‌ها" locale="fa" dir="rtl" values={data}/></div>;
}
`,la=`import {Component} from '@angular/core';
import {BaftDivergingBarChartComponent, type BaftDivergingBar} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-diverging-bar-chart-example', standalone: true, imports: [BaftDivergingBarChartComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-diverging-bar-chart label="تغییر سفارش‌ها" locale="fa" dir="rtl" [values]="data"/>\`})
export class DivergingBarChartDemoComponent {
  readonly data: BaftDivergingBar[] = [
  {
    "label": "وب",
    "value": 24
  },
  {
    "label": "فروشگاه",
    "value": -12
  },
  {
    "label": "تلفن",
    "value": 0
  }
];
}
`,na=[{label:"Web",value:24},{label:"Store",value:-12},{label:"Phone",value:0}];function sa(){return a.jsx("div",{lang:"en",dir:"ltr",children:a.jsx(k,{label:"Change in orders",locale:"en",dir:"ltr",values:na})})}const ia=`import {BaftDivergingBarChart, type BaftDivergingBar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/diverging-bar-chart.css';
const data: BaftDivergingBar[] = [
  {
    "label": "Web",
    "value": 24
  },
  {
    "label": "Store",
    "value": -12
  },
  {
    "label": "Phone",
    "value": 0
  }
];
export default function Example() {
  return <div lang="en" dir="ltr"><BaftDivergingBarChart label="Change in orders" locale="en" dir="ltr" values={data}/></div>;
}
`,da=`import {Component} from '@angular/core';
import {BaftDivergingBarChartComponent, type BaftDivergingBar} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-diverging-bar-chart-example', standalone: true, imports: [BaftDivergingBarChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-diverging-bar-chart label="Change in orders" locale="en" dir="ltr" [values]="data"/>\`})
export class DivergingBarChartDemoComponent {
  readonly data: BaftDivergingBar[] = [
  {
    "label": "Web",
    "value": 24
  },
  {
    "label": "Store",
    "value": -12
  },
  {
    "label": "Phone",
    "value": 0
  }
];
}
`,c=(t,e,r,o)=>({preview:a.jsx("div",{className:`ref-docs-${o}-example`,children:a.jsx(t,{})}),snippets:[{framework:"React",code:e},{framework:"Angular",code:r}]}),s=(t,e,r,o)=>({name:t,values:e,description:r,descriptionEn:o}),S=s("label / locale / dir","string / string / rtl | ltr","عنوان، زبان و جهت نمایش را تعیین کنید.","Set the title, locale and direction."),b=[s("records","readonly BaftPivotRecord[]","هر رکورد شامل row، column و value است. مقدار null خانهٔ بدون داده را نشان می‌دهد.","Each record has a row, column and value. Null represents missing data."),s("aggregation","sum | average | count","روش تجمیع را تعیین کنید. تعداد فقط مقادیر عددی را می‌شمارد و میانگین از رکوردهای اصلی محاسبه می‌شود.","Choose aggregation. Count includes numeric values only, and averages use the original records."),s("showTotals","boolean · default true","جمع‌بندی سطرها و ستون‌ها را نمایش دهید. جدول تا ۱۰٬۰۰۰ خانهٔ داده پشتیبانی می‌کند.","Show row and column totals. The table supports up to 10,000 data cells."),S],g=[s("values","readonly BaftDivergingBar[]","برای هر ردیف عنوان و مقدار عددی بدهید. مقدار null با متن بدون داده نمایش داده می‌شود.","Provide a label and numeric value for each row. Null is shown as missing data."),s("description","string","توضیح کوتاه اختیاری برای نمودار بنویسید.","Provide an optional short chart description."),S],$a={usage:"رکوردهای طولی را بر اساس سطر و ستون گروه‌بندی کنید. ترتیب سطر و ستون از نخستین حضور در داده‌ها پیروی می‌کند.",accessibility:"سرستون‌ها و عنوان سطرها در جدول مشخص‌اند. در عرض کم، ناحیهٔ جدول با صفحه‌کلید پیمایش می‌شود.",example:{...c(G,F,J,"data"),english:c(Z,aa,ea,"data")},frameworkApi:{React:{component:"BaftPivotTable",members:b},Angular:{component:"BaftPivotTableComponent",selector:"baft-pivot-table",members:b},Vue:{component:"BaftPivotTable",members:b}}},za={usage:"مقدارهای مثبت و منفی را پیرامون صفر با مقیاس متقارن مقایسه کنید.",accessibility:"عنوان و مقدار علامت‌دار هر ردیف به‌صورت متن ارائه می‌شود. مقیاس و راهنمای علامت‌ها نیز قابل خواندن‌اند.",example:{...c(oa,ra,la,"display"),english:c(sa,ia,da,"display")},frameworkApi:{React:{component:"BaftDivergingBarChart",members:g},Angular:{component:"BaftDivergingBarChartComponent",selector:"baft-diverging-bar-chart",members:g},Vue:{component:"BaftDivergingBarChart",members:g}}},ca=["ماه ۰","ماه ۱","ماه ۲","ماه ۳"],ma=[{label:"فروردین",size:120,retained:[120,88,65,52]},{label:"اردیبهشت",size:104,retained:[104,74,58,null]},{label:"خرداد",size:96,retained:[96,66,null,null]}];function pa(){return a.jsx("div",{lang:"fa",dir:"rtl",children:a.jsx(w,{label:"نگهداشت بر اساس ماه ثبت‌نام",locale:"fa",dir:"rtl",periods:ca,cohorts:ma})})}const ua=`import {BaftCohortTable, type BaftCohort} from '../../react';
import '../../styles/tokens.css';
import '../../styles/cohort-table.css';
const periods = [
  "ماه ۰",
  "ماه ۱",
  "ماه ۲",
  "ماه ۳"
];
const cohorts: BaftCohort[] = [
  {
    "label": "فروردین",
    "size": 120,
    "retained": [
      120,
      88,
      65,
      52
    ]
  },
  {
    "label": "اردیبهشت",
    "size": 104,
    "retained": [
      104,
      74,
      58,
      null
    ]
  },
  {
    "label": "خرداد",
    "size": 96,
    "retained": [
      96,
      66,
      null,
      null
    ]
  }
];
export default function Example() {
  return <div lang="fa" dir="rtl"><BaftCohortTable label="نگهداشت بر اساس ماه ثبت‌نام" locale="fa" dir="rtl" periods={periods} cohorts={cohorts}/></div>;
}
`,fa=`import {Component} from '@angular/core';
import {BaftCohortTableComponent, type BaftCohort} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-cohort-table-example', standalone: true, imports: [BaftCohortTableComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-cohort-table label="نگهداشت بر اساس ماه ثبت‌نام" locale="fa" dir="rtl" [periods]="periods" [cohorts]="cohorts"/>\`})
export class CohortTableDemoComponent {
  readonly periods = [
  "ماه ۰",
  "ماه ۱",
  "ماه ۲",
  "ماه ۳"
];
  readonly cohorts: BaftCohort[] = [
  {
    "label": "فروردین",
    "size": 120,
    "retained": [
      120,
      88,
      65,
      52
    ]
  },
  {
    "label": "اردیبهشت",
    "size": 104,
    "retained": [
      104,
      74,
      58,
      null
    ]
  },
  {
    "label": "خرداد",
    "size": 96,
    "retained": [
      96,
      66,
      null,
      null
    ]
  }
];
}
`,ba=["Month 0","Month 1","Month 2","Month 3"],ga=[{label:"January",size:120,retained:[120,88,65,52]},{label:"February",size:104,retained:[104,74,58,null]},{label:"March",size:96,retained:[96,66,null,null]}];function va(){return a.jsx("div",{lang:"en",dir:"ltr",children:a.jsx(w,{label:"Retention by signup month",locale:"en",dir:"ltr",periods:ba,cohorts:ga})})}const ha=`import {BaftCohortTable, type BaftCohort} from '../../react';
import '../../styles/tokens.css';
import '../../styles/cohort-table.css';
const periods = [
  "Month 0",
  "Month 1",
  "Month 2",
  "Month 3"
];
const cohorts: BaftCohort[] = [
  {
    "label": "January",
    "size": 120,
    "retained": [
      120,
      88,
      65,
      52
    ]
  },
  {
    "label": "February",
    "size": 104,
    "retained": [
      104,
      74,
      58,
      null
    ]
  },
  {
    "label": "March",
    "size": 96,
    "retained": [
      96,
      66,
      null,
      null
    ]
  }
];
export default function Example() {
  return <div lang="en" dir="ltr"><BaftCohortTable label="Retention by signup month" locale="en" dir="ltr" periods={periods} cohorts={cohorts}/></div>;
}
`,Ba=`import {Component} from '@angular/core';
import {BaftCohortTableComponent, type BaftCohort} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-cohort-table-example', standalone: true, imports: [BaftCohortTableComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-cohort-table label="Retention by signup month" locale="en" dir="ltr" [periods]="periods" [cohorts]="cohorts"/>\`})
export class CohortTableDemoComponent {
  readonly periods = [
  "Month 0",
  "Month 1",
  "Month 2",
  "Month 3"
];
  readonly cohorts: BaftCohort[] = [
  {
    "label": "January",
    "size": 120,
    "retained": [
      120,
      88,
      65,
      52
    ]
  },
  {
    "label": "February",
    "size": 104,
    "retained": [
      104,
      74,
      58,
      null
    ]
  },
  {
    "label": "March",
    "size": 96,
    "retained": [
      96,
      66,
      null,
      null
    ]
  }
];
}
`,Ca=["فصل ۱","فصل ۲","فصل ۳","فصل ۴"],ya=[{label:"وب",ranks:[2,1,3,2]},{label:"فروشگاه",ranks:[1,2,1,1]},{label:"تلفن",ranks:[3,3,null,3]}];function xa(){return a.jsx("div",{lang:"fa",dir:"rtl",children:a.jsx(D,{label:"تغییر رتبهٔ کانال‌ها",locale:"fa",dir:"rtl",periods:Ca,series:ya})})}const ka=`import {BaftBumpChart, type BaftRankSeries} from '../../react';
import '../../styles/tokens.css';
import '../../styles/bump-chart.css';
const periods = [
  "فصل ۱",
  "فصل ۲",
  "فصل ۳",
  "فصل ۴"
];
const series: BaftRankSeries[] = [
  {
    "label": "وب",
    "ranks": [
      2,
      1,
      3,
      2
    ]
  },
  {
    "label": "فروشگاه",
    "ranks": [
      1,
      2,
      1,
      1
    ]
  },
  {
    "label": "تلفن",
    "ranks": [
      3,
      3,
      null,
      3
    ]
  }
];
export default function Example() {
  return <div lang="fa" dir="rtl"><BaftBumpChart label="تغییر رتبهٔ کانال‌ها" locale="fa" dir="rtl" periods={periods} series={series}/></div>;
}
`,wa=`import {Component} from '@angular/core';
import {BaftBumpChartComponent, type BaftRankSeries} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-bump-chart-example', standalone: true, imports: [BaftBumpChartComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: \`<baft-bump-chart label="تغییر رتبهٔ کانال‌ها" locale="fa" dir="rtl" [periods]="periods" [series]="series"/>\`})
export class BumpChartDemoComponent {
  readonly periods = [
  "فصل ۱",
  "فصل ۲",
  "فصل ۳",
  "فصل ۴"
];
  readonly series: BaftRankSeries[] = [
  {
    "label": "وب",
    "ranks": [
      2,
      1,
      3,
      2
    ]
  },
  {
    "label": "فروشگاه",
    "ranks": [
      1,
      2,
      1,
      1
    ]
  },
  {
    "label": "تلفن",
    "ranks": [
      3,
      3,
      null,
      3
    ]
  }
];
}
`,Da=["Q1","Q2","Q3","Q4"],Ea=[{label:"Web",ranks:[2,1,3,2]},{label:"Store",ranks:[1,2,1,1]},{label:"Phone",ranks:[3,3,null,3]}];function Sa(){return a.jsx("div",{lang:"en",dir:"ltr",children:a.jsx(D,{label:"Channel rankings over time",locale:"en",dir:"ltr",periods:Da,series:Ea})})}const Ra=`import {BaftBumpChart, type BaftRankSeries} from '../../react';
import '../../styles/tokens.css';
import '../../styles/bump-chart.css';
const periods = [
  "Q1",
  "Q2",
  "Q3",
  "Q4"
];
const series: BaftRankSeries[] = [
  {
    "label": "Web",
    "ranks": [
      2,
      1,
      3,
      2
    ]
  },
  {
    "label": "Store",
    "ranks": [
      1,
      2,
      1,
      1
    ]
  },
  {
    "label": "Phone",
    "ranks": [
      3,
      3,
      null,
      3
    ]
  }
];
export default function Example() {
  return <div lang="en" dir="ltr"><BaftBumpChart label="Channel rankings over time" locale="en" dir="ltr" periods={periods} series={series}/></div>;
}
`,Ia=`import {Component} from '@angular/core';
import {BaftBumpChartComponent, type BaftRankSeries} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-bump-chart-example', standalone: true, imports: [BaftBumpChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: \`<baft-bump-chart label="Channel rankings over time" locale="en" dir="ltr" [periods]="periods" [series]="series"/>\`})
export class BumpChartDemoComponent {
  readonly periods = [
  "Q1",
  "Q2",
  "Q3",
  "Q4"
];
  readonly series: BaftRankSeries[] = [
  {
    "label": "Web",
    "ranks": [
      2,
      1,
      3,
      2
    ]
  },
  {
    "label": "Store",
    "ranks": [
      1,
      2,
      1,
      1
    ]
  },
  {
    "label": "Phone",
    "ranks": [
      3,
      3,
      null,
      3
    ]
  }
];
}
`,m=(t,e,r,o)=>({preview:a.jsx("div",{className:`ref-docs-${o}-example`,children:a.jsx(t,{})}),snippets:[{framework:"React",code:e},{framework:"Angular",code:r}]}),i=(t,e,r,o)=>({name:t,values:e,description:r,descriptionEn:o}),R=i("label / locale / dir","string / string / rtl | ltr","عنوان، زبان و جهت نمایش را تعیین کنید.","Set the title, locale and direction."),I=i("periods","readonly string[]","عنوان دوره‌ها را به ترتیب زمانی وارد کنید.","Provide period labels in chronological order."),v=[I,i("cohorts","readonly BaftCohort[]","هر گروه شامل label، size و retained است. تعداد باقی‌مانده باید بین صفر و اندازهٔ گروه باشد. مقدار null یعنی هنوز مشاهده نشده.","Each cohort has a label, positive integer size and retained counts between zero and size. Null means not observed."),i("showCounts","boolean · default true","تعداد باقی‌مانده را کنار درصد نگهداشت نمایش دهید. حداکثر ۵۰ گروه و ۲۴ دوره پشتیبانی می‌شود.","Show retained counts alongside percentages. Up to 50 cohorts and 24 periods are supported."),R],h=[I,i("series","readonly BaftRankSeries[]","هر مجموعه یک label و آرایهٔ ranks به طول دوره‌ها دارد. رتبه‌ها از ۱ تا ۱۰ هستند و null اتصال خط را قطع می‌کند. حداکثر ۴ مجموعه و ۸ دوره پشتیبانی می‌شود.","Each series has a label and ranks matching the periods. Ranks range from 1 to 10 and null breaks the line. Up to 4 series and 8 periods are supported."),R],Ka={usage:"درصد نگهداشت هر گروه را نسبت به اندازهٔ اولیهٔ آن در دوره‌های بعدی مقایسه کنید.",accessibility:"هر خانه درصد و تعداد را به‌صورت متن نشان می‌دهد. جدول سرسطر و سرستون دارد و در عرض کم با صفحه‌کلید پیمایش می‌شود.",example:{...m(pa,ua,fa,"data"),english:m(va,ha,Ba,"data")},frameworkApi:{React:{component:"BaftCohortTable",members:v},Angular:{component:"BaftCohortTableComponent",selector:"baft-cohort-table",members:v},Vue:{component:"BaftCohortTable",members:v}}},Va={usage:"تغییر رتبهٔ مجموعه‌ها را در چند دوره دنبال کنید. رتبهٔ ۱ در بالای نمودار قرار می‌گیرد.",accessibility:"الگوی خط و عنوان، مجموعه‌ها را مشخص می‌کنند. جدول رتبه‌ها از طریق کنترل بازشونده در دسترس است.",example:{...m(xa,ka,wa,"display"),english:m(Sa,Ra,Ia,"display")},frameworkApi:{React:{component:"BaftBumpChart",members:h},Angular:{component:"BaftBumpChartComponent",selector:"baft-bump-chart",members:h},Vue:{component:"BaftBumpChart",members:h}}};export{Ha as a,Va as b,Ka as c,za as d,ja as k,$a as p};
