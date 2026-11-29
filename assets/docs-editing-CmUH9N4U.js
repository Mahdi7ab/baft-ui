import{x as l,j as e,u as n,t as s,s as o,r as c}from"./index-bDX4mtkg.js";import{D as d}from"./docs-component-guide-BUXIrfyJ.js";import"./toolbar-DfyMbQAm.js";import"./tabs-DKvvYGFC.js";function m(){const[r,t]=l.useState("2025-03-21");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("p",{children:"تاریخ تحویل را به شمسی انتخاب کنید. مدل، تاریخ کامل را به میلادی نگه می‌دارد. برای پاک‌کردن تاریخ، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید."}),e.jsx(n,{label:"تاریخ تحویل",value:r,onChange:t}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["تاریخ کاملی ثبت نشده است (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["مقدار مدل: ",e.jsx("bdi",{dir:"ltr",children:r})]})})]})}const p=`import {useState} from 'react';\r
import {BaftDatePicker} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/calendar.css';\r
\r
export default function DatePickerExample() {\r
  const [date, setDate] = useState<string | null>('2025-03-21');\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <p>تاریخ تحویل را به شمسی انتخاب کنید. مدل، تاریخ کامل را به میلادی نگه می‌دارد. برای پاک‌کردن تاریخ، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>\r
      <BaftDatePicker label="تاریخ تحویل" value={date} onChange={setDate} />\r
      <p role="status">\r
        {date === null ? <>تاریخ کاملی ثبت نشده است (<code dir="ltr">null</code>).</> : (\r
          <>مقدار مدل: <bdi dir="ltr">{date}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,u=`import {Component} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftDatePicker} from '../../angular';\r
\r
// Load styles/tokens.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-date-picker-example',\r
  standalone: true,\r
  imports: [BaftDatePicker, ReactiveFormsModule],\r
  template: \`\r
    <div lang="fa" dir="rtl">\r
      <p>تاریخ تحویل را به شمسی انتخاب کنید. مدل، تاریخ کامل را به میلادی نگه می‌دارد. برای پاک‌کردن تاریخ، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>\r
      <baft-date-picker label="تاریخ تحویل" [formControl]="date" />\r
      <p role="status">\r
        @if (date.value; as value) {\r
          مقدار مدل: <bdi dir="ltr">{{ value }}</bdi>\r
        } @else {\r
          تاریخ کاملی ثبت نشده است (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class DatePickerExampleComponent {\r
  readonly date = new FormControl<string | null>('2025-03-21');\r
}\r
`;function g(){const[r,t]=l.useState("09:30");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("p",{children:"ساعت و دقیقهٔ تحویل را در قالب ۲۴ ساعته انتخاب کنید. برای پاک‌کردن، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید."}),e.jsx(s,{label:"ساعت تحویل",value:r,onChange:t}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["ساعتی انتخاب نشده است (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["مقدار مدل: ",e.jsx("bdi",{dir:"ltr",children:r})]})})]})}const f=`import {useState} from 'react';\r
import {BaftTimePicker} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/calendar.css';\r
\r
export default function TimePickerExample() {\r
  const [time, setTime] = useState<string | null>('09:30');\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <p>ساعت و دقیقهٔ تحویل را در قالب ۲۴ ساعته انتخاب کنید. برای پاک‌کردن، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>\r
      <BaftTimePicker label="ساعت تحویل" value={time} onChange={setTime} />\r
      <p role="status">\r
        {time === null ? <>ساعتی انتخاب نشده است (<code dir="ltr">null</code>).</> : (\r
          <>مقدار مدل: <bdi dir="ltr">{time}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,x=`import {Component} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftTimePicker} from '../../angular';\r
\r
// Load styles/tokens.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-time-picker-example',\r
  standalone: true,\r
  imports: [BaftTimePicker, ReactiveFormsModule],\r
  template: \`\r
    <div lang="fa" dir="rtl">\r
      <p>ساعت و دقیقهٔ تحویل را در قالب ۲۴ ساعته انتخاب کنید. برای پاک‌کردن، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>\r
      <baft-time-picker label="ساعت تحویل" [formControl]="time" />\r
      <p role="status">\r
        @if (time.value; as value) {\r
          مقدار مدل: <bdi dir="ltr">{{ value }}</bdi>\r
        } @else {\r
          ساعتی انتخاب نشده است (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class TimePickerExampleComponent {\r
  readonly time = new FormControl<string | null>('09:30');\r
}\r
`;function k(){const[r,t]=l.useState("2025-03-21T09:30");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("p",{children:"تاریخ شمسی و ساعت تحویل را انتخاب کنید. مدل، تاریخ میلادی و ساعت را بدون منطقهٔ زمانی نگه می‌دارد. برای پاک‌کردن، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید."}),e.jsx(o,{label:"تاریخ و ساعت تحویل",value:r,onChange:t}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["تاریخ و ساعتی انتخاب نشده است (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["مقدار مدل: ",e.jsx("bdi",{dir:"ltr",children:r})]})})]})}const v=`import {useState} from 'react';\r
import {BaftDateTimePicker} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/calendar.css';\r
\r
export default function DateTimePickerExample() {\r
  const [dateTime, setDateTime] = useState<string | null>('2025-03-21T09:30');\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <p>تاریخ شمسی و ساعت تحویل را انتخاب کنید. مدل، تاریخ میلادی و ساعت را بدون منطقهٔ زمانی نگه می‌دارد. برای پاک‌کردن، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>\r
      <BaftDateTimePicker label="تاریخ و ساعت تحویل" value={dateTime} onChange={setDateTime} />\r
      <p role="status">\r
        {dateTime === null ? <>تاریخ و ساعتی انتخاب نشده است (<code dir="ltr">null</code>).</> : (\r
          <>مقدار مدل: <bdi dir="ltr">{dateTime}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,h=`import {Component} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftDateTimePicker} from '../../angular';\r
\r
// Load styles/tokens.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-date-time-picker-example',\r
  standalone: true,\r
  imports: [BaftDateTimePicker, ReactiveFormsModule],\r
  template: \`\r
    <div lang="fa" dir="rtl">\r
      <p>تاریخ شمسی و ساعت تحویل را انتخاب کنید. مدل، تاریخ میلادی و ساعت را بدون منطقهٔ زمانی نگه می‌دارد. برای پاک‌کردن، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>\r
      <baft-date-time-picker label="تاریخ و ساعت تحویل" [formControl]="dateTime" />\r
      <p role="status">\r
        @if (dateTime.value; as value) {\r
          مقدار مدل: <bdi dir="ltr">{{ value }}</bdi>\r
        } @else {\r
          تاریخ و ساعتی انتخاب نشده است (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class DateTimePickerExampleComponent {\r
  readonly dateTime = new FormControl<string | null>('2025-03-21T09:30');\r
}\r
`;function D(){const[r,t]=l.useState({from:"2025-03-21",to:"2025-03-25"});return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("p",{children:"تاریخ آغاز و پایان گزارش را به شمسی انتخاب کنید. تا هر دو تاریخ کامل نشوند، مدل تغییر نمی‌کند. برای پاک‌کردن بازه، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید."}),e.jsx(c,{label:"بازهٔ تاریخ گزارش",value:r,onChange:t}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["بازهٔ کاملی ثبت نشده است (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["مقدار مدل: آغاز ",e.jsx("bdi",{dir:"ltr",children:r.from}),"؛ پایان ",e.jsx("bdi",{dir:"ltr",children:r.to})]})})]})}const b=`import {useState} from 'react';\r
import {BaftDateRangePicker, type BaftDateRange} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/calendar.css';\r
\r
export default function DateRangePickerExample() {\r
  const [range, setRange] = useState<BaftDateRange | null>({from: '2025-03-21', to: '2025-03-25'});\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <p>تاریخ آغاز و پایان گزارش را به شمسی انتخاب کنید. تا هر دو تاریخ کامل نشوند، مدل تغییر نمی‌کند. برای پاک‌کردن بازه، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>\r
      <BaftDateRangePicker label="بازهٔ تاریخ گزارش" value={range} onChange={setRange} />\r
      <p role="status">\r
        {range === null ? <>بازهٔ کاملی ثبت نشده است (<code dir="ltr">null</code>).</> : (\r
          <>مقدار مدل: آغاز <bdi dir="ltr">{range.from}</bdi>؛ پایان <bdi dir="ltr">{range.to}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,j=`import {Component} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftDateRangePicker, type BaftDateRange} from '../../angular';\r
\r
// Load styles/tokens.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-date-range-picker-example',\r
  standalone: true,\r
  imports: [BaftDateRangePicker, ReactiveFormsModule],\r
  template: \`\r
    <div lang="fa" dir="rtl">\r
      <p>تاریخ آغاز و پایان گزارش را به شمسی انتخاب کنید. تا هر دو تاریخ کامل نشوند، مدل تغییر نمی‌کند. برای پاک‌کردن بازه، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>\r
      <baft-date-range-picker label="بازهٔ تاریخ گزارش" [formControl]="range" />\r
      <p role="status">\r
        @if (range.value; as value) {\r
          مقدار مدل: آغاز <bdi dir="ltr">{{ value.from }}</bdi>؛ پایان <bdi dir="ltr">{{ value.to }}</bdi>\r
        } @else {\r
          بازهٔ کاملی ثبت نشده است (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class DateRangePickerExampleComponent {\r
  readonly range = new FormControl<BaftDateRange | null>({from: '2025-03-21', to: '2025-03-25'});\r
}\r
`;function a(r,t,i){return{preview:e.jsx("div",{className:"ref-docs-editing-example",children:e.jsx(r,{})}),snippets:[{framework:"React",code:t},{framework:"Angular",code:i}]}}const P={"date-picker":{usage:e.jsxs(e.Fragment,{children:["تاریخ را در تقویم شمسی انتخاب کنید. نمونه، تاریخ میلادی متناظر را به شکل"," ",e.jsx("code",{dir:"ltr",children:"YYYY-MM-DD"})," نشان می‌دهد؛ این مقدار یک تاریخ است، نه یک زمان."]}),example:a(m,p,u),api:[{name:"value / onChange",values:"string | null / callback",description:"با کامل شدن انتخاب، تاریخ میلادی را دریافت می‌کنید. پاک کردن انتخاب مقدار null می‌دهد."},{name:"min / max",values:"YYYY-MM-DD",description:"ابتدا و انتهای مجاز را با قالب میلادی مدل تعیین کنید، نه با رقمی که در فهرست شمسی نشان داده می‌شود."}],accessibility:"برای گروه سال، ماه و روز، برچسبی بنویسید که هدف انتخاب را مشخص کند. فهرست‌ها مستقل و با صفحه‌کلید قابل استفاده‌اند؛ گزینه‌های روز پس از انتخاب سال و ماه در دسترس قرار می‌گیرند."},"time-picker":{usage:e.jsxs(e.Fragment,{children:["برای ساعتی که به تاریخ وابسته نیست، مثل ساعت آغاز کار، از انتخاب ساعت استفاده کنید. نمونه ساعت و دقیقهٔ انتخابی را در قالب ۲۴ساعتهٔ ",e.jsx("code",{dir:"ltr",children:"HH:mm"})," نمایش می‌دهد."]}),example:a(g,f,x),api:[{name:"value / onChange",values:"string | null / callback",description:"ساعت کامل را بدون ثانیه و منطقهٔ زمانی می‌دهد. با پاک کردن یکی از بخش‌ها، مقدار null است."},{name:"min / max",values:"HH:mm",description:"در صورت نیاز، بازهٔ ساعت مجاز را با همین قالب ۲۴ساعته محدود کنید."}],accessibility:"در برچسب گروه بگویید این ساعت مربوط به چه کاری است. ساعت و دقیقه دو فهرست برچسب‌دار هستند و با Tab می‌توان بین آن‌ها حرکت کرد."},"date-time-picker":{usage:e.jsxs(e.Fragment,{children:["برای زمان‌بندی کاری مثل تحویل سفارش، تاریخ شمسی و ساعت را با هم انتخاب کنید. خروجی نمونه یک رشتهٔ محلی با قالب"," ",e.jsx("code",{dir:"ltr",children:"YYYY-MM-DDTHH:mm"})," است؛ ساعت به UTC تبدیل نمی‌شود و رشته منطقهٔ زمانی ندارد."]}),example:a(k,v,h),api:[{name:"value / onChange",values:"string | null / callback",description:"پس از انتخاب کامل، تاریخ میلادی و ساعت ۲۴ساعته را در یک رشته می‌دهد. انتخاب ناقص مقدار تازه‌ای منتشر نمی‌کند."},{name:"min / max",values:"YYYY-MM-DD | YYYY-MM-DDTHH:mm",description:"مرز را با تاریخ میلادی یا تاریخ و ساعت محلی مشخص کنید. مرزِ فقط تاریخ، کل آن روز را در بازه نگه می‌دارد."}],accessibility:"در عنوان گروه، هدف تاریخ و ساعت را مشخص کنید. اگر برنامه برای ثبت زمان به منطقهٔ زمانی نیاز دارد، آن را در راهنمای کنار فیلد بنویسید."},"date-range-picker":{usage:e.jsxs(e.Fragment,{children:["برای فیلتر کردن گزارش‌ها بر اساس تاریخ، آغاز و پایان بازه را جداگانه انتخاب کنید. نمونه هر دو تاریخ را از فیلدهای"," ",e.jsx("code",{dir:"ltr",children:"from"})," و ",e.jsx("code",{dir:"ltr",children:"to"})," می‌خواند."]}),example:a(D,b,j),api:[{name:"value / onChange",values:"BaftDateRange | null / callback",description:"هر دو سر بازه رشتهٔ میلادی YYYY-MM-DD هستند. با انتخاب یک سر، هنوز بازه‌ای منتشر نمی‌شود؛ پاک کردن انتخاب مقدار null می‌دهد."},{name:"min / max",values:"YYYY-MM-DD",description:"حدود کل بازه را تعیین می‌کند. تاریخ پایان نمی‌تواند قبل از تاریخ آغاز باشد."}],accessibility:"برچسب‌های فهرست‌ها مشخص می‌کنند هر گزینه مربوط به آغاز است یا پایان. کنار کنترل توضیح دهید که برای ساختن بازه، هر دو تاریخ لازم‌اند."}};function F({id:r}){return e.jsx(d,{guide:P[r]})}export{F as default};
