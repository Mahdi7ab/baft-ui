import{r as c,j as e}from"./index-DVBAIjbM.js";import"./report-locales-CEI7TTaw.js";import"./toolbar-DfyMbQAm.js";import{b as w,e as A,a as D,g as S,B as R,f as T,d as E,c as H}from"./bump-chart-DqYJ8DW7.js";import"./index-wueXaWri.js";const $=[{id:"todo",label:"در انتظار"},{id:"doing",label:"در حال انجام"},{id:"done",label:"انجام‌شده"}],q=[{id:"1",columnId:"todo",title:"بررسی سفارش"},{id:"2",columnId:"doing",title:"بسته‌بندی مرسوله"}];function z(){const[t,a]=c.useState(q);function r(o){a(f=>f.map(l=>l.id===o.cardId?{...l,columnId:o.toColumnId}:l))}return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(w,{label:"روند سفارش",locale:"fa",columns:$,cards:t,movable:!0,onCardMove:r})})}const K=`import {useState} from 'react';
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
`,V=`import {Component, signal} from '@angular/core';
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
`,L=[{id:"todo",label:"To do"},{id:"doing",label:"In progress"},{id:"done",label:"Done"}],O=[{id:"1",columnId:"todo",title:"Review order"},{id:"2",columnId:"doing",title:"Pack shipment"}];function W(){const[t,a]=c.useState(O);function r(o){a(f=>f.map(l=>l.id===o.cardId?{...l,columnId:o.toColumnId}:l))}return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(w,{label:"Order workflow",locale:"en",columns:L,cards:t,movable:!0,onCardMove:r})})}const Q=`import {useState} from 'react';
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
`,_=`import {Component, signal} from '@angular/core';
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
`,N=Array.from({length:365},(t,a)=>({date:new Date(Date.UTC(2026,0,a+1)).toISOString().slice(0,10),value:(a*17+Math.floor(a/7)*3)%25})).filter((t,a)=>a%11!==0);function G(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(A,{label:"فعالیت روزانهٔ سفارش‌ها",locale:"fa",year:2026,values:N})})}const U=`import {BaftCalendarHeatmap, type BaftCalendarHeatmapValue} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar-heatmap.css';

const values: readonly BaftCalendarHeatmapValue[] = Array.from({length: 365}, (_, i) => ({
  date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10),
  value: (i * 17 + Math.floor(i / 7) * 3) % 25,
})).filter((_, i) => i % 11 !== 0);

export default function CalendarHeatmapExample() {
  return <div lang="fa" dir="rtl"><BaftCalendarHeatmap label="فعالیت روزانهٔ سفارش‌ها" locale="fa" year={2026} values={values}/></div>;
}
`,Y=`import {Component} from '@angular/core';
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
`,F=Array.from({length:365},(t,a)=>({date:new Date(Date.UTC(2026,0,a+1)).toISOString().slice(0,10),value:(a*17+Math.floor(a/7)*3)%25})).filter((t,a)=>a%11!==0);function J(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(A,{label:"Daily order activity",locale:"en",year:2026,values:F})})}const X=`import {BaftCalendarHeatmap, type BaftCalendarHeatmapValue} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar-heatmap.css';

const values: readonly BaftCalendarHeatmapValue[] = Array.from({length: 365}, (_, i) => ({
  date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10),
  value: (i * 17 + Math.floor(i / 7) * 3) % 25,
})).filter((_, i) => i % 11 !== 0);

export default function CalendarHeatmapEnglishExample() {
  return <div lang="en" dir="ltr"><BaftCalendarHeatmap label="Daily order activity" locale="en" year={2026} values={values}/></div>;
}
`,Z=`import {Component} from '@angular/core';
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
`,m=(t,a,r,o="ref-docs-display-example")=>({preview:e.jsx("div",{className:o,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}),s=(t,a,r,o)=>({name:t,values:a,description:r,descriptionEn:o}),M=[s("label / locale / dir","string / string / rtl | ltr","عنوان، زبان و جهت را تعیین کنید.","Set the title, locale and direction.")],h=[s("columns / cards","readonly BaftBoardColumn[] / readonly BaftBoardCard[]","ستون‌ها و کارت‌ها باید شناسهٔ یکتا داشته باشند. هر کارت به یک ستون موجود اشاره می‌کند.","Provide unique column and card IDs. Each card must reference an existing column."),s("movable / disabled","boolean","امکان انتقال کارت را فعال یا غیرفعال کنید.","Enable card movement or disable the controls."),s("onCardMove / cardMove","BaftBoardMove","درخواست انتقال را دریافت و آرایهٔ کارت‌ها را در برنامه به‌روز کنید.","Handle the move request and update the cards in your app."),...M],b=[s("year / values","number / readonly BaftCalendarHeatmapValue[]","سال میلادی و مقدار نامنفی هر تاریخ یکتای YYYY-MM-DD را بدهید.","Provide a Gregorian year and a non-negative value for each unique YYYY-MM-DD date."),s("weekStartsOn","0 | 1 | 2 | 3 | 4 | 5 | 6","روز آغاز هفته از یکشنبه برابر صفر است. پیش‌فرض با زبان هماهنگ است.","Set the first weekday, with Sunday as zero. The default follows the locale."),...M],Ze={usage:"کارت‌ها را در ستون‌های روند کار نمایش دهید. پس از دریافت درخواست انتقال، داده‌های کارت را در برنامه به‌روز کنید.",accessibility:"هر کارت یک فهرست انتخاب برای انتقال با صفحه‌کلید دارد. درخواست انتقال برای فناوری‌های کمکی اعلام می‌شود.",example:{...m(z,K,V,"ref-docs-data-example"),english:m(W,Q,_,"ref-docs-data-example")},frameworkApi:{React:{component:"BaftKanbanBoard",members:h},Angular:{component:"BaftKanbanBoardComponent",selector:"baft-kanban-board",members:h},Vue:{component:"BaftKanbanBoard",members:h}}},ea={usage:"فعالیت روزانه را در یک سال میلادی نمایش دهید. روزهای بدون داده از روزهای دارای مقدار صفر جدا می‌شوند.",accessibility:"ناحیهٔ تقویم با صفحه‌کلید پیمایش می‌شود. جزئیات روزانه در جدول بازشونده قابل خواندن است.",example:{...m(G,U,Y),english:m(J,X,Z)},frameworkApi:{React:{component:"BaftCalendarHeatmap",members:b},Angular:{component:"BaftCalendarHeatmapComponent",selector:"baft-calendar-heatmap",members:b},Vue:{component:"BaftCalendarHeatmap",members:b}}},ee=[{row:"شمال",column:"وب",value:24},{row:"شمال",column:"فروشگاه",value:12},{row:"جنوب",column:"وب",value:18},{row:"جنوب",column:"وب",value:4}];function ae(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(D,{label:"سفارش‌ها بر اساس کانال",locale:"fa",dir:"rtl",records:ee})})}const te=`import {BaftPivotTable, type BaftPivotRecord} from '../../react';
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
`,oe=`import {Component} from '@angular/core';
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
`,re=[{row:"North",column:"Web",value:24},{row:"North",column:"Store",value:12},{row:"South",column:"Web",value:18},{row:"South",column:"Web",value:4}];function le(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(D,{label:"Orders by channel",locale:"en",dir:"ltr",records:re})})}const ne=`import {BaftPivotTable, type BaftPivotRecord} from '../../react';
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
`,se=`import {Component} from '@angular/core';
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
`,ie=[{label:"وب",value:24},{label:"فروشگاه",value:-12},{label:"تلفن",value:0}];function ce(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(S,{label:"تغییر سفارش‌ها",locale:"fa",dir:"rtl",values:ie})})}const de=`import {BaftDivergingBarChart, type BaftDivergingBar} from '../../react';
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
`,me=`import {Component} from '@angular/core';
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
`,pe=[{label:"Web",value:24},{label:"Store",value:-12},{label:"Phone",value:0}];function ue(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(S,{label:"Change in orders",locale:"en",dir:"ltr",values:pe})})}const ge=`import {BaftDivergingBarChart, type BaftDivergingBar} from '../../react';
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
`,fe=`import {Component} from '@angular/core';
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
`,p=(t,a,r,o)=>({preview:e.jsx("div",{className:`ref-docs-${o}-example`,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}),i=(t,a,r,o)=>({name:t,values:a,description:r,descriptionEn:o}),I=i("label / locale / dir","string / string / rtl | ltr","عنوان، زبان و جهت نمایش را تعیین کنید.","Set the title, locale and direction."),v=[i("records","readonly BaftPivotRecord[]","هر رکورد شامل row، column و value است. مقدار null خانهٔ بدون داده را نشان می‌دهد.","Each record has a row, column and value. Null represents missing data."),i("aggregation","sum | average | count","روش تجمیع را تعیین کنید. تعداد فقط مقادیر عددی را می‌شمارد و میانگین از رکوردهای اصلی محاسبه می‌شود.","Choose aggregation. Count includes numeric values only, and averages use the original records."),i("showTotals","boolean · default true","جمع‌بندی سطرها و ستون‌ها را نمایش دهید. جدول تا ۱۰٬۰۰۰ خانهٔ داده پشتیبانی می‌کند.","Show row and column totals. The table supports up to 10,000 data cells."),I],B=[i("values","readonly BaftDivergingBar[]","برای هر ردیف عنوان و مقدار عددی بدهید. مقدار null با متن بدون داده نمایش داده می‌شود.","Provide a label and numeric value for each row. Null is shown as missing data."),i("description","string","توضیح کوتاه اختیاری برای نمودار بنویسید.","Provide an optional short chart description."),I],aa={usage:"رکوردهای طولی را بر اساس سطر و ستون گروه‌بندی کنید. ترتیب سطر و ستون از نخستین حضور در داده‌ها پیروی می‌کند.",accessibility:"سرستون‌ها و عنوان سطرها در جدول مشخص‌اند. در عرض کم، ناحیهٔ جدول با صفحه‌کلید پیمایش می‌شود.",example:{...p(ae,te,oe,"data"),english:p(le,ne,se,"data")},frameworkApi:{React:{component:"BaftPivotTable",members:v},Angular:{component:"BaftPivotTableComponent",selector:"baft-pivot-table",members:v},Vue:{component:"BaftPivotTable",members:v}}},ta={usage:"مقدارهای مثبت و منفی را پیرامون صفر با مقیاس متقارن مقایسه کنید.",accessibility:"عنوان و مقدار علامت‌دار هر ردیف به‌صورت متن ارائه می‌شود. مقیاس و راهنمای علامت‌ها نیز قابل خواندن‌اند.",example:{...p(ce,de,me,"display"),english:p(ue,ge,fe,"display")},frameworkApi:{React:{component:"BaftDivergingBarChart",members:B},Angular:{component:"BaftDivergingBarChartComponent",selector:"baft-diverging-bar-chart",members:B},Vue:{component:"BaftDivergingBarChart",members:B}}},he=["ماه ۰","ماه ۱","ماه ۲","ماه ۳"],be=[{label:"فروردین",size:120,retained:[120,88,65,52]},{label:"اردیبهشت",size:104,retained:[104,74,58,null]},{label:"خرداد",size:96,retained:[96,66,null,null]}];function ve(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(R,{label:"نگهداشت بر اساس ماه ثبت‌نام",locale:"fa",dir:"rtl",periods:he,cohorts:be})})}const Be=`import {BaftCohortTable, type BaftCohort} from '../../react';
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
`,Ce=`import {Component} from '@angular/core';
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
`,ye=["Month 0","Month 1","Month 2","Month 3"],xe=[{label:"January",size:120,retained:[120,88,65,52]},{label:"February",size:104,retained:[104,74,58,null]},{label:"March",size:96,retained:[96,66,null,null]}];function ke(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(R,{label:"Retention by signup month",locale:"en",dir:"ltr",periods:ye,cohorts:xe})})}const we=`import {BaftCohortTable, type BaftCohort} from '../../react';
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
`,Ae=`import {Component} from '@angular/core';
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
`,De=["فصل ۱","فصل ۲","فصل ۳","فصل ۴"],Se=[{label:"وب",ranks:[2,1,3,2]},{label:"فروشگاه",ranks:[1,2,1,1]},{label:"تلفن",ranks:[3,3,null,3]}];function Re(){return e.jsx("div",{lang:"fa",dir:"rtl",children:e.jsx(T,{label:"تغییر رتبهٔ کانال‌ها",locale:"fa",dir:"rtl",periods:De,series:Se})})}const Te=`import {BaftBumpChart, type BaftRankSeries} from '../../react';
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
`,Ee=`import {Component} from '@angular/core';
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
`,He=["Q1","Q2","Q3","Q4"],Me=[{label:"Web",ranks:[2,1,3,2]},{label:"Store",ranks:[1,2,1,1]},{label:"Phone",ranks:[3,3,null,3]}];function Ie(){return e.jsx("div",{lang:"en",dir:"ltr",children:e.jsx(T,{label:"Channel rankings over time",locale:"en",dir:"ltr",periods:He,series:Me})})}const Pe=`import {BaftBumpChart, type BaftRankSeries} from '../../react';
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
`,je=`import {Component} from '@angular/core';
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
`,u=(t,a,r,o)=>({preview:e.jsx("div",{className:`ref-docs-${o}-example`,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}),d=(t,a,r,o)=>({name:t,values:a,description:r,descriptionEn:o}),P=d("label / locale / dir","string / string / rtl | ltr","عنوان، زبان و جهت نمایش را تعیین کنید.","Set the title, locale and direction."),j=d("periods","readonly string[]","عنوان دوره‌ها را به ترتیب زمانی وارد کنید.","Provide period labels in chronological order."),C=[j,d("cohorts","readonly BaftCohort[]","هر گروه شامل label، size و retained است. تعداد باقی‌مانده باید بین صفر و اندازهٔ گروه باشد. مقدار null یعنی هنوز مشاهده نشده.","Each cohort has a label, positive integer size and retained counts between zero and size. Null means not observed."),d("showCounts","boolean · default true","تعداد باقی‌مانده را کنار درصد نگهداشت نمایش دهید. حداکثر ۵۰ گروه و ۲۴ دوره پشتیبانی می‌شود.","Show retained counts alongside percentages. Up to 50 cohorts and 24 periods are supported."),P],y=[j,d("series","readonly BaftRankSeries[]","هر مجموعه یک label و آرایهٔ ranks به طول دوره‌ها دارد. رتبه‌ها از ۱ تا ۱۰ هستند و null اتصال خط را قطع می‌کند. حداکثر ۴ مجموعه و ۸ دوره پشتیبانی می‌شود.","Each series has a label and ranks matching the periods. Ranks range from 1 to 10 and null breaks the line. Up to 4 series and 8 periods are supported."),P],oa={usage:"درصد نگهداشت هر گروه را نسبت به اندازهٔ اولیهٔ آن در دوره‌های بعدی مقایسه کنید.",accessibility:"هر خانه درصد و تعداد را به‌صورت متن نشان می‌دهد. جدول سرسطر و سرستون دارد و در عرض کم با صفحه‌کلید پیمایش می‌شود.",example:{...u(ve,Be,Ce,"data"),english:u(ke,we,Ae,"data")},frameworkApi:{React:{component:"BaftCohortTable",members:C},Angular:{component:"BaftCohortTableComponent",selector:"baft-cohort-table",members:C},Vue:{component:"BaftCohortTable",members:C}}},ra={usage:"تغییر رتبهٔ مجموعه‌ها را در چند دوره دنبال کنید. رتبهٔ ۱ در بالای نمودار قرار می‌گیرد.",accessibility:"الگوی خط و عنوان، مجموعه‌ها را مشخص می‌کنند. جدول رتبه‌ها از طریق کنترل بازشونده در دسترس است.",example:{...u(Re,Te,Ee,"display"),english:u(Ie,Pe,je,"display")},frameworkApi:{React:{component:"BaftBumpChart",members:y},Angular:{component:"BaftBumpChartComponent",selector:"baft-bump-chart",members:y},Vue:{component:"BaftBumpChart",members:y}}};function $e(){return e.jsx("div",{lang:"fa",dir:"rtl","data-example":"text-highlight",children:e.jsx(E,{text:"وضعیت ارسال سفارش",query:"ارسال"})})}const qe=`import {BaftTextHighlight} from '../../react';
import '../../styles/tokens.css';
import '../../styles/selection-highlights.css';

export function TextHighlightDemo() {
  return <div lang="fa" dir="rtl" data-example="text-highlight">
    <BaftTextHighlight text="وضعیت ارسال سفارش" query="ارسال"/>
  </div>;
}
`,ze=`import {Component} from '@angular/core';
import {BaftTextHighlightComponent} from '../../angular';

// Load styles/tokens.css and styles/selection-highlights.css globally.
@Component({selector: 'app-docs-text-highlight-fa', standalone: true, imports: [BaftTextHighlightComponent],
  template: \`<div lang="fa" dir="rtl" data-example="text-highlight">
    <baft-text-highlight text="وضعیت ارسال سفارش" query="ارسال"/>
  </div>\`})
export class TextHighlightDemo {}
`;function Ke(){return e.jsx("div",{lang:"en",dir:"ltr","data-example":"text-highlight",children:e.jsx(E,{text:"Order shipping status",query:"shipping"})})}const Ve=`import {BaftTextHighlight} from '../../react';
import '../../styles/tokens.css';
import '../../styles/selection-highlights.css';

export function TextHighlightDemo() {
  return <div lang="en" dir="ltr" data-example="text-highlight">
    <BaftTextHighlight text="Order shipping status" query="shipping"/>
  </div>;
}
`,Le=`import {Component} from '@angular/core';
import {BaftTextHighlightComponent} from '../../angular';

// Load styles/tokens.css and styles/selection-highlights.css globally.
@Component({selector: 'app-docs-text-highlight-en', standalone: true, imports: [BaftTextHighlightComponent],
  template: \`<div lang="en" dir="ltr" data-example="text-highlight">
    <baft-text-highlight text="Order shipping status" query="shipping"/>
  </div>\`})
export class TextHighlightDemo {}
`;function Oe(){const[t,a]=c.useState(2),[r,o]=c.useState("");return e.jsxs("div",{lang:"fa",dir:"rtl","data-example":"bulk-action-bar",children:[e.jsx(H,{selectedCount:t,totalCount:5,locale:"fa",actions:[{id:"archive",label:"بایگانی",tone:"primary"}],onAction:()=>o("درخواست بایگانی ثبت شد"),onClear:()=>{a(0),o("")}}),r&&e.jsx("p",{role:"status",children:r})]})}const We=`import {useState} from 'react';
import {BaftBulkActionBar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/action-bar.css';
import '../../styles/selection-highlights.css';

export function BulkActionBarDemo() {
  const [count, setCount] = useState(2);
  const [message, setMessage] = useState('');
  return <div lang="fa" dir="rtl" data-example="bulk-action-bar">
    <BaftBulkActionBar selectedCount={count} totalCount={5} locale="fa"
      actions={[{id: 'archive', label: 'بایگانی', tone: 'primary'}]}
      onAction={() => setMessage('درخواست بایگانی ثبت شد')} onClear={() => {setCount(0); setMessage('');}}/>
    {message && <p role="status">{message}</p>}
  </div>;
}
`,Qe=`import {Component, signal} from '@angular/core';
import {BaftBulkActionBarComponent} from '../../angular';

// Load styles/tokens.css, styles/action-bar.css and styles/selection-highlights.css globally.
@Component({selector: 'app-docs-bulk-action-bar-fa', standalone: true, imports: [BaftBulkActionBarComponent],
  template: \`<div lang="fa" dir="rtl" data-example="bulk-action-bar">
    <baft-bulk-action-bar [selectedCount]="count()" [totalCount]="5" locale="fa" [actions]="actions"
      (action)="message.set('درخواست بایگانی ثبت شد')" (clear)="count.set(0); message.set('')"/>
    @if (message()) {<p role="status">{{message()}}</p>}
  </div>\`})
export class BulkActionBarDemo {
  readonly count = signal(2);
  readonly message = signal('');
  readonly actions = [{id: 'archive', label: 'بایگانی', tone: 'primary' as const}];
}
`;function _e(){const[t,a]=c.useState(2),[r,o]=c.useState("");return e.jsxs("div",{lang:"en",dir:"ltr","data-example":"bulk-action-bar",children:[e.jsx(H,{selectedCount:t,totalCount:5,locale:"en",actions:[{id:"archive",label:"Archive",tone:"primary"}],onAction:()=>o("Archive requested"),onClear:()=>{a(0),o("")}}),r&&e.jsx("p",{role:"status",children:r})]})}const Ne=`import {useState} from 'react';
import {BaftBulkActionBar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/action-bar.css';
import '../../styles/selection-highlights.css';

export function BulkActionBarDemo() {
  const [count, setCount] = useState(2);
  const [message, setMessage] = useState('');
  return <div lang="en" dir="ltr" data-example="bulk-action-bar">
    <BaftBulkActionBar selectedCount={count} totalCount={5} locale="en"
      actions={[{id: 'archive', label: 'Archive', tone: 'primary'}]}
      onAction={() => setMessage('Archive requested')} onClear={() => {setCount(0); setMessage('');}}/>
    {message && <p role="status">{message}</p>}
  </div>;
}
`,Ge=`import {Component, signal} from '@angular/core';
import {BaftBulkActionBarComponent} from '../../angular';

// Load styles/tokens.css, styles/action-bar.css and styles/selection-highlights.css globally.
@Component({selector: 'app-docs-bulk-action-bar-en', standalone: true, imports: [BaftBulkActionBarComponent],
  template: \`<div lang="en" dir="ltr" data-example="bulk-action-bar">
    <baft-bulk-action-bar [selectedCount]="count()" [totalCount]="5" locale="en" [actions]="actions"
      (action)="message.set('Archive requested')" (clear)="count.set(0); message.set('')"/>
    @if (message()) {<p role="status">{{message()}}</p>}
  </div>\`})
export class BulkActionBarDemo {
  readonly count = signal(2);
  readonly message = signal('');
  readonly actions = [{id: 'archive', label: 'Archive', tone: 'primary' as const}];
}
`,g=(t,a,r,o)=>({preview:e.jsx("div",{className:o,children:e.jsx(t,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:r}]}),n=(t,a,r,o)=>({name:t,values:a,description:r,descriptionEn:o}),x=[n("text / query","string / string","متن و عبارت جست‌وجو را بدهید. شکل‌های رایج حروف و ارقام فارسی و عربی همسان می‌شوند.","Provide the text and search query. Common Persian and Arabic letter and digit variants are matched.")],k=[n("selectedCount / totalCount","number / number?","تعداد انتخاب‌ها و در صورت نیاز تعداد کل را بدهید. تعداد نامعتبر صفر در نظر گرفته می‌شود.","Provide the selected count and optionally the total. Invalid counts are treated as zero."),n("actions / disabled","readonly BaftActionBarItem[] / boolean","عملیات را با شناسه و برچسب بدهید. در نبود انتخاب، عملیات غیرفعال است.","Provide actions with IDs and labels. Actions are disabled when nothing is selected."),n("locale / label","string / string","زبان و نام دسترس‌پذیر نوار را تنظیم کنید.","Set the language and accessible name of the bar.")],la={usage:"عبارت جست‌وجو را در متن نتیجه برجسته کنید. متن اصلی حفظ می‌شود و تطبیق فارسی فاصله و نیم‌فاصله را هم در نظر می‌گیرد.",accessibility:"نشانهٔ معنایی mark محدودهٔ تطبیق را مشخص می‌کند. متن برای صفحه‌خوان در ترتیب اصلی باقی می‌ماند.",example:{...g($e,qe,ze,"ref-docs-display-example"),english:g(Ke,Ve,Le,"ref-docs-display-example")},frameworkApi:{React:{component:"BaftTextHighlight",members:x},Angular:{component:"BaftTextHighlightComponent",selector:"baft-text-highlight",members:x},Vue:{component:"BaftTextHighlight",members:x}}},na={usage:"تعداد رکوردهای انتخاب‌شده و عملیات گروهی را نمایش دهید. وضعیت انتخاب و اجرای عملیات را برنامه مدیریت می‌کند.",accessibility:"تعداد انتخاب‌ها در ناحیهٔ وضعیت اعلام می‌شود. پس از پاک شدن انتخاب، فوکوس دکمهٔ فعال حفظ می‌شود.",example:{...g(Oe,We,Qe,"ref-docs-data-example"),english:g(_e,Ne,Ge,"ref-docs-data-example")},frameworkApi:{React:{component:"BaftBulkActionBar",members:[...k,n("onAction / onClear","callbacks","درخواست عملیات و پاک کردن انتخاب را دریافت کنید.","Handle action and clear requests.")]},Angular:{component:"BaftBulkActionBarComponent",selector:"baft-bulk-action-bar",members:[...k,n("action / clear","outputs","درخواست عملیات و پاک کردن انتخاب را دریافت کنید.","Handle action and clear requests.")]},Vue:{component:"BaftBulkActionBar",members:[...k,n("@action / @clear","events","درخواست عملیات و پاک کردن انتخاب را دریافت کنید.","Handle action and clear requests.")]}}};export{ea as a,na as b,oa as c,ra as d,ta as e,Ze as k,aa as p,la as t};
