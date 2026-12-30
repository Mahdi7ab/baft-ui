import{e as T,a9 as f,R as g,N as k,g as F,h,a7 as A,o as b}from"./exact-amount.directive-D7gEIk5a.js";import{s as c,f as P,O as y,h as a,k as t,n as m,m as u,G as E,o as M,p as o,H as d,u as w,a as N,y as x,z as S,P as C,$ as _,Q as v,t as j}from"./_dom_renderer-chunk-BDgSXz_Y.js";function O(s,e){s&1&&(t(0," مقدار مدل: "),a(1,"bdi",14),t(2),u()),s&2&&(o(2),j(e))}function V(s,e){s&1&&(t(0," تاریخ و ساعتی انتخاب نشده است ("),a(1,"code",14),t(2,"null"),u(),t(3,"). "))}class l{presentation=c("responsive",...ngDevMode?[{debugName:"presentation"}]:[]);setPresentation(e){(e==="responsive"||e==="dropdown"||e==="modal"||e==="inline")&&this.presentation.set(e)}calendar=c("jalali",...ngDevMode?[{debugName:"calendar"}]:[]);dateTime=new T("2025-03-21T09:30");setCalendar(e){(e==="jalali"||e==="gregorian"||e==="islamic-civil")&&this.calendar.set(e)}static ɵfac=function(r){return new(r||l)};static ɵcmp=P({type:l,selectors:[["app-date-time-picker-example"]],decls:28,vars:7,consts:[["display",""],["mode",""],["lang","fa","dir","rtl"],[1,"ref-docs-calendar-setting"],["app-select","",3,"change","value"],["value","jalali"],["value","gregorian"],["value","islamic-civil"],["value","responsive"],["value","dropdown"],["value","modal"],["value","inline"],["label","تاریخ و ساعت تحویل",3,"presentation","clearable","calendar","formControl"],["role","status"],["dir","ltr"]],template:function(r,n){if(r&1){const i=y();a(0,"div",2)(1,"div",3)(2,"label"),t(3,"تقویم نمایشی "),a(4,"select",4,0),m("change",function(){C(i);const p=_(5);return v(n.setCalendar(p.value))}),a(6,"option",5),t(7,"هجری شمسی"),u(),a(8,"option",6),t(9,"میلادی"),u(),a(10,"option",7),t(11,"هجری قمری (محاسباتی)"),u()()(),a(12,"label"),t(13,"نحوهٔ باز شدن "),a(14,"select",4,1),m("change",function(){C(i);const p=_(15);return v(n.setPresentation(p.value))}),a(16,"option",8),t(17,"واکنش‌گرا"),u(),a(18,"option",9),t(19,"بازشو کنار فیلد"),u(),a(20,"option",10),t(21,"مودال"),u(),a(22,"option",11),t(23,"داخل صفحه"),u()()()(),E(24,"baft-date-time-picker",12),a(25,"p",13),M(26,O,3,1)(27,V,4,0),u()()}if(r&2){let i;o(4),d("value",n.calendar()),o(10),d("value",n.presentation()),o(10),d("presentation",n.presentation())("clearable",!0)("calendar",n.calendar())("formControl",n.dateTime),o(2),w((i=n.dateTime.value)?26:27,i)}},dependencies:[f,g,k,F,h,A,b],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&N(l,[{type:x,args:[{selector:"app-date-time-picker-example",standalone:!0,imports:[f,g,b],template:`
    <div lang="fa" dir="rtl">
      <div class="ref-docs-calendar-setting">
        <label>تقویم نمایشی
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">
            <option value="jalali">هجری شمسی</option>
            <option value="gregorian">میلادی</option>
            <option value="islamic-civil">هجری قمری (محاسباتی)</option>
          </select>
        </label>
        <label>نحوهٔ باز شدن
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">
            <option value="responsive">واکنش‌گرا</option>
            <option value="dropdown">بازشو کنار فیلد</option>
            <option value="modal">مودال</option>
            <option value="inline">داخل صفحه</option>
          </select>
        </label>
      </div>
      <baft-date-time-picker [presentation]="presentation()" [clearable]="true" label="تاریخ و ساعت تحویل" [calendar]="calendar()" [formControl]="dateTime" />
      <p role="status">
        @if (dateTime.value; as value) {
          مقدار مدل: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          تاریخ و ساعتی انتخاب نشده است (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&S(l,{className:"DateTimePickerExampleComponent",filePath:"examples/docs-editing/date-time-picker.component.ts",lineNumber:40});export{l as DateTimePickerExampleComponent};
