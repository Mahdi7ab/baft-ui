import{r as n,j as e,P as m,O as u,F as v,S as g,N as f,L as h,U as b,V as d}from"./index-PhTTJ1Sp.js";import{D as x}from"./docs-component-guide-BGjPLvrX.js";import"./toolbar-DfyMbQAm.js";import"./tabs-BN2ErKUm.js";function k(){const[r,a]=n.useState("2025-03-21");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("p",{children:"تاریخ تحویل را به شمسی انتخاب کنید. مدل، تاریخ کامل را به میلادی نگه می‌دارد. برای پاک‌کردن تاریخ، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید."}),e.jsx(m,{label:"تاریخ تحویل",value:r,onChange:a}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["تاریخ کاملی ثبت نشده است (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["مقدار مدل: ",e.jsx("bdi",{dir:"ltr",children:r})]})})]})}const y=`import {useState} from 'react';\r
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
`,D=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftDatePicker, UiSelectDirective, type BaftCalendar, type BaftDatePickerPresentation} from '../../angular';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-date-picker-example',\r
  standalone: true,\r
  imports: [BaftDatePicker, ReactiveFormsModule, UiSelectDirective],\r
  template: \`\r
    <div lang="fa" dir="rtl">\r
      <p>تاریخ تحویل را انتخاب کنید. تغییر تقویم نمایشی، تاریخ میلادی ثبت‌شده را عوض نمی‌کند.</p>\r
      <div class="ref-docs-calendar-setting">\r
        <label>تقویم نمایشی\r
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">\r
            <option value="jalali">هجری شمسی</option>\r
            <option value="gregorian">میلادی</option>\r
            <option value="islamic-civil">هجری قمری (محاسباتی)</option>\r
          </select>\r
        </label>\r
        <label>نحوهٔ باز شدن تقویم\r
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">\r
            <option value="responsive">واکنش‌گرا (مودال در عرض کم)</option>\r
            <option value="dropdown">بازشو کنار فیلد</option>\r
            <option value="modal">مودال</option>\r
            <option value="inline">داخل صفحه</option>\r
          </select>\r
        </label>\r
      </div>\r
      <baft-date-picker [presentation]="presentation()" label="تاریخ تحویل" clearable [calendar]="calendar()" [formControl]="date" />\r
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
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');\r
\r
  setPresentation(value: string) {\r
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);\r
  }\r
\r
  readonly calendar = signal<BaftCalendar>('jalali');\r
\r
  setCalendar(value: string) {\r
    if (value === 'jalali' || value === 'gregorian' || value === 'islamic-civil') this.calendar.set(value);\r
  }\r
\r
  readonly date = new FormControl<string | null>('2025-03-21');\r
}\r
`;function j(){const[r,a]=n.useState("2025-03-21");return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("p",{children:"Choose a delivery date in the Solar Hijri calendar. The model stores the complete date in Gregorian format. To clear it, select the blank option in any list."}),e.jsx(m,{label:"Delivery date",value:r,onChange:a}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["No complete date selected (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["Model value: ",e.jsx("bdi",{dir:"ltr",children:r})]})})]})}const C=`import {useState} from 'react';\r
import {BaftDatePicker} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/calendar.css';\r
\r
export default function DatePickerExample() {\r
  const [date, setDate] = useState<string | null>('2025-03-21');\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <p>Choose a delivery date in the Solar Hijri calendar. The model stores the complete date in Gregorian format. To clear it, select the blank option in any list.</p>\r
      <BaftDatePicker label="Delivery date" value={date} onChange={setDate} />\r
      <p role="status">\r
        {date === null ? <>No complete date selected (<code dir="ltr">null</code>).</> : (\r
          <>Model value: <bdi dir="ltr">{date}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,P=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftDatePicker, UiSelectDirective, type BaftCalendar, type BaftDatePickerPresentation} from '../../angular';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-date-picker-example-en',\r
  standalone: true,\r
  imports: [BaftDatePicker, ReactiveFormsModule, UiSelectDirective],\r
  template: \`\r
    <div lang="en" dir="ltr">\r
      <p>Choose a delivery date. Switching the display calendar keeps the selected Gregorian date.</p>\r
      <div class="ref-docs-calendar-setting">\r
        <label>Display calendar\r
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">\r
            <option value="jalali">Solar Hijri</option>\r
            <option value="gregorian">Gregorian</option>\r
            <option value="islamic-civil">Islamic (civil)</option>\r
          </select>\r
        </label>\r
        <label>Calendar presentation\r
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">\r
            <option value="responsive">Responsive (modal on narrow screens)</option>\r
            <option value="dropdown">Dropdown</option>\r
            <option value="modal">Modal</option>\r
            <option value="inline">Inline</option>\r
          </select>\r
        </label>\r
      </div>\r
      <baft-date-picker [presentation]="presentation()" label="Delivery date" locale="en" clearable [calendar]="calendar()" [formControl]="date" />\r
      <p role="status">\r
        @if (date.value; as value) {\r
          Model value: <bdi dir="ltr">{{ value }}</bdi>\r
        } @else {\r
          No complete date selected (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class DatePickerEnglishExampleComponent {\r
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');\r
\r
  setPresentation(value: string) {\r
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);\r
  }\r
\r
  readonly calendar = signal<BaftCalendar>('jalali');\r
\r
  setCalendar(value: string) {\r
    if (value === 'jalali' || value === 'gregorian' || value === 'islamic-civil') this.calendar.set(value);\r
  }\r
\r
  readonly date = new FormControl<string | null>('2025-03-21');\r
}\r
`;function T(){const[r,a]=n.useState("09:30");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("p",{children:"ساعت و دقیقهٔ تحویل را در قالب ۲۴ ساعته انتخاب کنید. برای پاک‌کردن، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید."}),e.jsx(u,{label:"ساعت تحویل",value:r,onChange:a}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["ساعتی انتخاب نشده است (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["مقدار مدل: ",e.jsx("bdi",{dir:"ltr",children:r})]})})]})}const R=`import {useState} from 'react';\r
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
`,B=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftTimePicker, UiSelectDirective, type BaftDatePickerPresentation} from '../../angular';\r
\r
// Load styles/tokens.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-time-picker-example',\r
  standalone: true,\r
  imports: [BaftTimePicker, ReactiveFormsModule, UiSelectDirective],\r
  template: \`\r
    <div lang="fa" dir="rtl">\r
      <p>ساعت و دقیقه را انتخاب کنید و تأیید را بزنید.</p>\r
      <div class="ref-docs-calendar-setting">\r
        <label>نحوهٔ باز شدن\r
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">\r
            <option value="responsive">واکنش‌گرا</option>\r
            <option value="dropdown">بازشو کنار فیلد</option>\r
            <option value="modal">مودال</option>\r
            <option value="inline">داخل صفحه</option>\r
          </select>\r
        </label>\r
      </div>\r
      <baft-time-picker clearable [presentation]="presentation()" label="ساعت تحویل" [formControl]="time" />\r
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
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');\r
\r
  setPresentation(value: string) {\r
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);\r
  }\r
\r
  readonly time = new FormControl<string | null>('09:30');\r
}\r
`;function F(){const[r,a]=n.useState("09:30");return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("p",{children:"Choose the delivery hour and minute in 24-hour format. To clear the time, select the blank option in either list."}),e.jsx(u,{label:"Delivery time",value:r,onChange:a}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["No time selected (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["Model value: ",e.jsx("bdi",{dir:"ltr",children:r})]})})]})}const S=`import {useState} from 'react';\r
import {BaftTimePicker} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/calendar.css';\r
\r
export default function TimePickerExample() {\r
  const [time, setTime] = useState<string | null>('09:30');\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <p>Choose the delivery hour and minute in 24-hour format. To clear the time, select the blank option in either list.</p>\r
      <BaftTimePicker label="Delivery time" value={time} onChange={setTime} />\r
      <p role="status">\r
        {time === null ? <>No time selected (<code dir="ltr">null</code>).</> : (\r
          <>Model value: <bdi dir="ltr">{time}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,E=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftTimePicker, UiSelectDirective, type BaftDatePickerPresentation} from '../../angular';\r
\r
// Load styles/tokens.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-time-picker-example-en',\r
  standalone: true,\r
  imports: [BaftTimePicker, ReactiveFormsModule, UiSelectDirective],\r
  template: \`\r
    <div lang="en" dir="ltr">\r
      <p>Choose the hour and minute, then select Apply.</p>\r
      <div class="ref-docs-calendar-setting">\r
        <label>Calendar presentation\r
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">\r
            <option value="responsive">Responsive</option>\r
            <option value="dropdown">Dropdown</option>\r
            <option value="modal">Modal</option>\r
            <option value="inline">Inline</option>\r
          </select>\r
        </label>\r
      </div>\r
      <baft-time-picker clearable [presentation]="presentation()" locale="en" label="Delivery time" [formControl]="time" />\r
      <p role="status">\r
        @if (time.value; as value) {\r
          Model value: <bdi dir="ltr">{{ value }}</bdi>\r
        } @else {\r
          No time selected (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class TimePickerEnglishExampleComponent {\r
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');\r
\r
  setPresentation(value: string) {\r
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);\r
  }\r
\r
  readonly time = new FormControl<string | null>('09:30');\r
}\r
`;function w(){const[r,a]=n.useState("jalali"),[t,i]=n.useState("2025-03-21T09:30");return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("div",{className:"ref-docs-calendar-setting",children:e.jsx(v,{label:"تقویم نمایشی",children:({id:l})=>e.jsxs(g,{id:l,value:r,onChange:s=>a(s.target.value),children:[e.jsx("option",{value:"jalali",children:"هجری شمسی"}),e.jsx("option",{value:"gregorian",children:"میلادی"}),e.jsx("option",{value:"islamic-civil",children:"هجری قمری (محاسباتی)"})]})})}),e.jsx(f,{clearable:!0,label:"تاریخ و ساعت تحویل",calendar:r,value:t,onChange:i}),e.jsx("p",{role:"status",children:t===null?e.jsxs(e.Fragment,{children:["تاریخ و ساعتی انتخاب نشده است (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["مقدار مدل: ",e.jsx("bdi",{dir:"ltr",children:t})]})})]})}const M=`import {useState} from 'react';\r
import {BaftDateTimePicker, FormField, Select, type BaftCalendar} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/calendar.css';\r
\r
export default function DateTimePickerExample() {\r
  const [calendar, setCalendar] = useState<BaftCalendar>('jalali');\r
  const [dateTime, setDateTime] = useState<string | null>('2025-03-21T09:30');\r
\r
  return (\r
    <div lang="fa" dir="rtl">\r
      <div className="ref-docs-calendar-setting">\r
        <FormField label="تقویم نمایشی">\r
          {({id}) => <Select id={id} value={calendar} onChange={event => setCalendar(event.target.value as BaftCalendar)}>\r
            <option value="jalali">هجری شمسی</option>\r
            <option value="gregorian">میلادی</option>\r
            <option value="islamic-civil">هجری قمری (محاسباتی)</option>\r
          </Select>}\r
        </FormField>\r
      </div>\r
      <BaftDateTimePicker clearable label="تاریخ و ساعت تحویل" calendar={calendar} value={dateTime} onChange={setDateTime} />\r
      <p role="status">\r
        {dateTime === null ? <>تاریخ و ساعتی انتخاب نشده است (<code dir="ltr">null</code>).</> : (\r
          <>مقدار مدل: <bdi dir="ltr">{dateTime}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,Y=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftDateTimePicker, UiSelectDirective, type BaftCalendar, type BaftDatePickerPresentation} from '../../angular';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally.\r
@Component({\r
  selector: 'app-date-time-picker-example',\r
  standalone: true,\r
  imports: [BaftDateTimePicker, ReactiveFormsModule, UiSelectDirective],\r
  template: \`\r
    <div lang="fa" dir="rtl">\r
      <div class="ref-docs-calendar-setting">\r
        <label>تقویم نمایشی\r
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">\r
            <option value="jalali">هجری شمسی</option>\r
            <option value="gregorian">میلادی</option>\r
            <option value="islamic-civil">هجری قمری (محاسباتی)</option>\r
          </select>\r
        </label>\r
        <label>نحوهٔ باز شدن\r
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">\r
            <option value="responsive">واکنش‌گرا</option>\r
            <option value="dropdown">بازشو کنار فیلد</option>\r
            <option value="modal">مودال</option>\r
            <option value="inline">داخل صفحه</option>\r
          </select>\r
        </label>\r
      </div>\r
      <baft-date-time-picker [presentation]="presentation()" [clearable]="true" label="تاریخ و ساعت تحویل" [calendar]="calendar()" [formControl]="dateTime" />\r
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
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');\r
\r
  setPresentation(value: string) {\r
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);\r
  }\r
\r
  readonly calendar = signal<BaftCalendar>('jalali');\r
  readonly dateTime = new FormControl<string | null>('2025-03-21T09:30');\r
\r
  setCalendar(value: string) {\r
    if (value === 'jalali' || value === 'gregorian' || value === 'islamic-civil') this.calendar.set(value);\r
  }\r
}\r
`;function A(){const[r,a]=n.useState("jalali"),[t,i]=n.useState("2025-03-21T09:30");return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("div",{className:"ref-docs-calendar-setting",children:e.jsx(v,{label:"Display calendar",children:({id:l})=>e.jsxs(g,{id:l,value:r,onChange:s=>a(s.target.value),children:[e.jsx("option",{value:"jalali",children:"Solar Hijri"}),e.jsx("option",{value:"gregorian",children:"Gregorian"}),e.jsx("option",{value:"islamic-civil",children:"Islamic (civil)"})]})})}),e.jsx(f,{locale:"en",clearable:!0,label:"Delivery date and time",calendar:r,value:t,onChange:i}),e.jsx("p",{role:"status",children:t===null?e.jsxs(e.Fragment,{children:["No date and time selected (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["Model value: ",e.jsx("bdi",{dir:"ltr",children:t})]})})]})}const N=`import {useState} from 'react';\r
import {BaftDateTimePicker, FormField, Select, type BaftCalendar} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/react.css';\r
import '../../styles/calendar.css';\r
\r
export default function DateTimePickerExample() {\r
  const [calendar, setCalendar] = useState<BaftCalendar>('jalali');\r
  const [dateTime, setDateTime] = useState<string | null>('2025-03-21T09:30');\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <div className="ref-docs-calendar-setting">\r
        <FormField label="Display calendar">\r
          {({id}) => <Select id={id} value={calendar} onChange={event => setCalendar(event.target.value as BaftCalendar)}>\r
            <option value="jalali">Solar Hijri</option>\r
            <option value="gregorian">Gregorian</option>\r
            <option value="islamic-civil">Islamic (civil)</option>\r
          </Select>}\r
        </FormField>\r
      </div>\r
      <BaftDateTimePicker locale="en" clearable label="Delivery date and time" calendar={calendar} value={dateTime} onChange={setDateTime} />\r
      <p role="status">\r
        {dateTime === null ? <>No date and time selected (<code dir="ltr">null</code>).</> : (\r
          <>Model value: <bdi dir="ltr">{dateTime}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,U=`import {Component, signal} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftDateTimePicker, UiSelectDirective, type BaftCalendar, type BaftDatePickerPresentation} from '../../angular';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally.\r
@Component({\r
  selector: 'app-date-time-picker-example-en',\r
  standalone: true,\r
  imports: [BaftDateTimePicker, ReactiveFormsModule, UiSelectDirective],\r
  template: \`\r
    <div lang="en" dir="ltr">\r
      <div class="ref-docs-calendar-setting">\r
        <label>Display calendar\r
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">\r
            <option value="jalali">Solar Hijri</option>\r
            <option value="gregorian">Gregorian</option>\r
            <option value="islamic-civil">Islamic (civil)</option>\r
          </select>\r
        </label>\r
        <label>Calendar presentation\r
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">\r
            <option value="responsive">Responsive</option>\r
            <option value="dropdown">Dropdown</option>\r
            <option value="modal">Modal</option>\r
            <option value="inline">Inline</option>\r
          </select>\r
        </label>\r
      </div>\r
      <baft-date-time-picker [presentation]="presentation()" locale="en" [clearable]="true" label="Delivery date and time" [calendar]="calendar()" [formControl]="dateTime" />\r
      <p role="status">\r
        @if (dateTime.value; as value) {\r
          Model value: <bdi dir="ltr">{{ value }}</bdi>\r
        } @else {\r
          No date and time selected (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class DateTimePickerEnglishExampleComponent {\r
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');\r
\r
  setPresentation(value: string) {\r
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);\r
  }\r
\r
  readonly calendar = signal<BaftCalendar>('jalali');\r
  readonly dateTime = new FormControl<string | null>('2025-03-21T09:30');\r
\r
  setCalendar(value: string) {\r
    if (value === 'jalali' || value === 'gregorian' || value === 'islamic-civil') this.calendar.set(value);\r
  }\r
}\r
`;function H(){const[r,a]=n.useState({from:"2025-03-21",to:"2025-03-25"});return e.jsxs("div",{lang:"fa",dir:"rtl",children:[e.jsx("p",{children:"تاریخ آغاز و پایان گزارش را به شمسی انتخاب کنید. تا هر دو تاریخ کامل نشوند، مدل تغییر نمی‌کند. برای پاک‌کردن بازه، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید."}),e.jsx(h,{label:"بازهٔ تاریخ گزارش",value:r,onChange:a}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["بازهٔ کاملی ثبت نشده است (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["مقدار مدل: آغاز ",e.jsx("bdi",{dir:"ltr",children:r.from}),"؛ پایان ",e.jsx("bdi",{dir:"ltr",children:r.to})]})})]})}const L=`import {useState} from 'react';\r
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
`,I=`import {Component} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftDateRangePicker, UiButtonComponent, type BaftDateRange} from '../../angular';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-date-range-picker-example',\r
  standalone: true,\r
  imports: [BaftDateRangePicker, ReactiveFormsModule, UiButtonComponent],\r
  styles: \`.range-example-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }\`,\r
  template: \`\r
    <div lang="fa" dir="rtl">\r
      <p>تاریخ آغاز و پایان گزارش را به شمسی انتخاب کنید. تا هر دو تاریخ کامل نشوند، مدل تغییر نمی‌کند. برای پاک‌کردن بازه، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>\r
      <div class="range-example-actions">\r
        <button app-button type="button" variant="secondary" size="lg" (click)="loadInvalidRange()">بارگذاری نمونهٔ نامعتبر</button>\r
        <button app-button type="button" variant="secondary" size="lg" (click)="range.reset()">بازنشانی بازه</button>\r
      </div>\r
      <baft-date-range-picker label="بازهٔ تاریخ گزارش" [formControl]="range"\r
        [error]="range.hasError('dateRange') ? 'هر دو تاریخ باید معتبر باشند و تاریخ آغاز نباید بعد از تاریخ پایان باشد.' : undefined" />\r
      <p role="status">\r
        @if (range.hasError('dateRange')) {\r
          بازهٔ نامعتبری بارگذاری شد.\r
        } @else if (range.value; as value) {\r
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
\r
  loadInvalidRange() {\r
    this.range.setValue({from: '2025-03-25', to: '2025-03-21'});\r
  }\r
}\r
`;function G(){const[r,a]=n.useState({from:"2025-03-21",to:"2025-03-25"});return e.jsxs("div",{lang:"en",dir:"ltr",children:[e.jsx("p",{children:"Choose a report start and end date in the Solar Hijri calendar. The model updates once both dates are complete. To clear the range, select the blank option in any list."}),e.jsx(h,{label:"Report date range",value:r,onChange:a}),e.jsx("p",{role:"status",children:r===null?e.jsxs(e.Fragment,{children:["No complete range selected (",e.jsx("code",{dir:"ltr",children:"null"}),")."]}):e.jsxs(e.Fragment,{children:["Model value: From ",e.jsx("bdi",{dir:"ltr",children:r.from})," to ",e.jsx("bdi",{dir:"ltr",children:r.to})]})})]})}const V=`import {useState} from 'react';\r
import {BaftDateRangePicker, type BaftDateRange} from '../../react';\r
import '../../styles/tokens.css';\r
import '../../styles/calendar.css';\r
\r
export default function DateRangePickerExample() {\r
  const [range, setRange] = useState<BaftDateRange | null>({from: '2025-03-21', to: '2025-03-25'});\r
\r
  return (\r
    <div lang="en" dir="ltr">\r
      <p>Choose a report start and end date in the Solar Hijri calendar. The model updates once both dates are complete. To clear the range, select the blank option in any list.</p>\r
      <BaftDateRangePicker label="Report date range" value={range} onChange={setRange} />\r
      <p role="status">\r
        {range === null ? <>No complete range selected (<code dir="ltr">null</code>).</> : (\r
          <>Model value: From <bdi dir="ltr">{range.from}</bdi> to <bdi dir="ltr">{range.to}</bdi></>\r
        )}\r
      </p>\r
    </div>\r
  );\r
}\r
`,$=`import {Component} from '@angular/core';\r
import {FormControl, ReactiveFormsModule} from '@angular/forms';\r
import {BaftDateRangePicker, UiButtonComponent, type BaftDateRange} from '../../angular';\r
\r
// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally in the host application.\r
@Component({\r
  selector: 'app-date-range-picker-example-en',\r
  standalone: true,\r
  imports: [BaftDateRangePicker, ReactiveFormsModule, UiButtonComponent],\r
  styles: \`.range-example-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }\`,\r
  template: \`\r
    <div lang="en" dir="ltr">\r
      <p>Choose a report start and end date in the Solar Hijri calendar. The model updates once both dates are complete. To clear the range, select the blank option in any list.</p>\r
      <div class="range-example-actions">\r
        <button app-button type="button" variant="secondary" size="lg" (click)="loadInvalidRange()">Load invalid example</button>\r
        <button app-button type="button" variant="secondary" size="lg" (click)="range.reset()">Reset range</button>\r
      </div>\r
      <baft-date-range-picker locale="en" label="Report date range" [formControl]="range"\r
        [error]="range.hasError('dateRange') ? 'Enter two valid dates. The start date must be on or before the end date.' : undefined" />\r
      <p role="status">\r
        @if (range.hasError('dateRange')) {\r
          An invalid range was loaded.\r
        } @else if (range.value; as value) {\r
          Model value: From <bdi dir="ltr">{{ value.from }}</bdi> to <bdi dir="ltr">{{ value.to }}</bdi>\r
        } @else {\r
          No complete range selected (<code dir="ltr">null</code>).\r
        }\r
      </p>\r
    </div>\r
  \`,\r
})\r
export class DateRangePickerEnglishExampleComponent {\r
  readonly range = new FormControl<BaftDateRange | null>({from: '2025-03-21', to: '2025-03-25'});\r
\r
  loadInvalidRange() {\r
    this.range.setValue({from: '2025-03-25', to: '2025-03-21'});\r
  }\r
}\r
`;function c([r,a,t]){return{preview:e.jsx("div",{className:"ref-docs-editing-example",children:e.jsx(r,{})}),snippets:[{framework:"React",code:a},{framework:"Angular",code:t}]}}function o(r,a){return{...c(r),english:c(a)}}function z(){const{framework:r}=b(),a=d();return r==="Angular"?a?"Label the field by purpose. Open the calendar with Enter or Space, move between days with the arrow keys, and press Escape to return to the date button without changing the value.":"برچسب فیلد را بر اساس کاربرد تاریخ انتخاب کنید. با Enter یا Space تقویم را باز کنید، با کلیدهای جهت بین روزها حرکت کنید و با Escape بدون تغییر مقدار به دکمهٔ تاریخ برگردید.":a?"Label the group by purpose. Use Tab to move between the year, month and day fields; day options appear after selecting a year and month.":"برچسب گروه را بر اساس کاربرد تاریخ انتخاب کنید. با Tab بین سال، ماه و روز حرکت کنید؛ گزینه‌های روز پس از انتخاب سال و ماه در دسترس‌اند."}function p({combined:r=!1}){const{framework:a}=b(),t=d();return a==="Angular"?t?r?"Choose a day and enter the time, then select Apply. Escape discards unapplied changes.":"Enter an hour and minute, then select Apply. Escape discards unapplied changes.":r?"روز و ساعت را انتخاب کنید و تأیید را بزنید. Escape تغییرات تأییدنشده را کنار می‌گذارد.":"ساعت و دقیقه را انتخاب کنید و تأیید را بزنید. Escape تغییرات تأییدنشده را کنار می‌گذارد.":t?"Give the group a label that explains what the field is for. Move between fields with Tab.":"هدف فیلد را در برچسب گروه مشخص کنید و با Tab بین فیلدها حرکت کنید."}const O={"date-picker":{usage:e.jsxs(e.Fragment,{children:["تاریخ را در تقویم شمسی یا تقویم نمایشی دلخواه انتخاب کنید. نمونه، تاریخ میلادی متناظر را به شکل"," ",e.jsx("code",{dir:"ltr",children:"YYYY-MM-DD"})," نشان می‌دهد؛ این مقدار یک تاریخ است، نه یک زمان."]}),example:o([k,y,D],[j,C,P]),api:[{name:"value / onChange",values:"string | null / callback",description:"با کامل شدن انتخاب، تاریخ میلادی را دریافت می‌کنید. پاک کردن انتخاب مقدار null می‌دهد."},{name:"calendar",values:"'jalali' | 'gregorian' | 'islamic-civil'",description:"تقویم نمایشی؛ پیش‌فرض شمسی است. قالب مقدار و مرزها همیشه میلادی می‌ماند."},{name:"min / max",values:"YYYY-MM-DD",description:"ابتدا و انتهای مجاز را با قالب میلادی مدل تعیین کنید، نه با تاریخی که در تقویم نمایشی نشان داده می‌شود."}],accessibility:e.jsx(z,{})},"time-picker":{usage:e.jsxs(e.Fragment,{children:["برای ساعتی که به تاریخ وابسته نیست، مثل ساعت آغاز کار، از انتخاب ساعت استفاده کنید. نمونه ساعت و دقیقهٔ انتخابی را در قالب ۲۴ساعتهٔ ",e.jsx("code",{dir:"ltr",children:"HH:mm"})," نمایش می‌دهد."]}),example:o([T,R,B],[F,S,E]),api:[{name:"value / onChange",values:"string | null / callback",description:"ساعت کامل را بدون ثانیه و منطقهٔ زمانی می‌دهد. با پاک کردن یکی از بخش‌ها، مقدار null است."},{name:"min / max",values:"HH:mm",description:"در صورت نیاز، بازهٔ ساعت مجاز را با همین قالب ۲۴ساعته محدود کنید."}],accessibility:e.jsx(p,{})},"date-time-picker":{usage:e.jsxs(e.Fragment,{children:["تاریخ و ساعت را با تقویم شمسی، میلادی یا قمری محاسباتی انتخاب کنید. با عوض کردن تقویم، تاریخِ انتخاب‌شده و ساعت ثابت می‌مانند؛ فقط نمایش عوض می‌شود. مقدار مدل همیشه میلادی و در قالب ",e.jsx("bdi",{dir:"ltr",children:e.jsx("code",{className:"ref-docs-calendar-format",children:"YYYY-MM-DDTHH:mm"})})," است، بدون ثانیه یا منطقهٔ زمانی. برای پاک کردن تاریخ و ساعت با هم، دکمهٔ پاک‌کردن را امتحان کنید."]}),example:o([w,M,Y],[A,N,U]),api:[{name:"calendar",values:"'jalali' | 'gregorian' | 'islamic-civil'",description:"تقویم نمایشی؛ پیش‌فرض شمسی است. تغییر تقویم رویداد تغییر مقدار نمی‌دهد و انتخاب ناقص را کنار می‌گذارد. هر سه حالت بازهٔ سال‌های ۱۲۰۰ تا ۱۵۹۹ شمسی را نمایش می‌دهند. حالت قمری محاسباتی است، نه ام‌القری یا رؤیت هلال."},{name:"locale",values:"'fa' | 'en'",description:'زبان برچسب‌ها و گزینه‌های داخلی در React، Angular و Vue؛ پیش‌فرض فارسی است. انگلیسی را با locale="en" فعال کنید. زبان، تقویم نمایشی یا قالب مقدار را تغییر نمی‌دهد.'},{name:"clearable",values:"boolean (default: false)",description:"در React، Angular و Vue دکمه‌ای با برچسب محلی برای پاک کردن تاریخ و ساعت فعال می‌کند. این دکمه انتخاب را پاک می‌کند و مقدار null می‌دهد."},{name:"value / onChange",values:"string | null / callback",description:"پس از انتخاب کامل، تاریخ میلادی و ساعت ۲۴ساعته را در یک رشته می‌دهد. انتخاب ناقص مقدار تازه‌ای منتشر نمی‌کند و ارسال بومی فرم فقط از مقدار ثبت‌شده استفاده می‌کند."},{name:"min / max",values:"YYYY-MM-DD | YYYY-MM-DDTHH:mm",description:"مرز را با تاریخ میلادی یا تاریخ و ساعت محلی مشخص کنید. مرزِ فقط تاریخ، کل آن روز را در بازه نگه می‌دارد."}],accessibility:e.jsx(p,{combined:!0})},"date-range-picker":{usage:e.jsxs(e.Fragment,{children:["برای فیلتر کردن گزارش‌ها بر اساس تاریخ، آغاز و پایان بازه را جداگانه انتخاب کنید. نمونه هر دو تاریخ را از فیلدهای"," ",e.jsx("code",{dir:"ltr",children:"from"})," و ",e.jsx("code",{dir:"ltr",children:"to"})," می‌خواند."]}),example:o([H,L,I],[G,V,$]),api:[{name:"value / onChange",values:"BaftDateRange | null / callback",description:"هر دو سر بازه رشتهٔ میلادی YYYY-MM-DD هستند. با انتخاب یک سر، هنوز بازه‌ای منتشر نمی‌شود؛ پاک کردن انتخاب مقدار null می‌دهد."},{name:"calendar",values:"'jalali' | 'gregorian' | 'islamic-civil'",description:"تقویم نمایشی هر دو سر بازه؛ پیش‌فرض شمسی است. قالب خروجی میلادی می‌ماند."},{name:"min / max",values:"YYYY-MM-DD",description:"حدود کل بازه را تعیین می‌کند. تاریخ پایان نمی‌تواند قبل از تاریخ آغاز باشد."}],accessibility:"برچسب‌های فهرست‌ها مشخص می‌کنند هر گزینه مربوط به آغاز است یا پایان. کنار کنترل توضیح دهید که برای ساختن بازه، هر دو تاریخ لازم‌اند."}},q={"date-picker":"BaftDatePicker","time-picker":"BaftTimePicker","date-time-picker":"BaftDateTimePicker","date-range-picker":"BaftDateRangePicker"},J={name:"presentation",values:"'responsive' | 'dropdown' | 'modal' | 'inline'",description:e.jsx(K,{})};function K(){return d()?"Responsive (default) opens a modal at 600 CSS pixels or less and a dropdown on wider viewports. Set dropdown, modal, or inline to pin the behavior.":"حالت پیش‌فرض واکنش‌گراست: تا عرض ۶۰۰ پیکسل CSS به‌صورت مودال و در عرض بیشتر کنار فیلد باز می‌شود. برای رفتار ثابت از dropdown، modal یا inline استفاده کنید."}function Q(r,a){const t=q[r],i=r==="date-range-picker"?"BaftDateRange | null":"string | null";return{React:{component:t,members:a},Angular:{component:t,selector:`baft-${r}`,members:[...a.map(l=>l.name==="value / onChange"?{...l,name:"[formControl]",values:`FormControl<${i}>`}:l),...r==="date-range-picker"?[]:[J]]},Vue:{component:t,members:a.map(l=>l.name==="value / onChange"?{...l,name:"v-model",values:i}:l)}}}function ee({id:r}){const{api:a,...t}=O[r];return e.jsx(x,{guide:{...t,frameworkApi:Q(r,a)}})}export{ee as default};
