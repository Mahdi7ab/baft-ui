import{F as m,s as c,R as d,N as f,ɵ as v,t as g,u as A,j as p}from"./exact-amount.directive-DsiAmuzb.js";import{s as D,ɵ as b,j as F,a,c as e,d as t,b as k,k as E,r as y,f as r,e as C,u as x,h as M,C as h,i as N,m as P,n as j,o as w,t as S}from"./_dom_renderer-chunk-D3pxycAf.js";function T(i,u){i&1&&(e(0," مقدار مدل: "),a(1,"bdi",9),e(2),t()),i&2&&(r(2),S(u))}function B(i,u){i&1&&(e(0," تاریخ کاملی ثبت نشده است ("),a(1,"code",9),e(2,"null"),t(),e(3,"). "))}class n{calendar=D("jalali",...ngDevMode?[{debugName:"calendar"}]:[]);setCalendar(u){(u==="jalali"||u==="gregorian"||u==="islamic-civil")&&this.calendar.set(u)}date=new m("2025-03-21");static ɵfac=function(o){return new(o||n)};static ɵcmp=b({type:n,selectors:[["app-date-picker-example"]],decls:18,vars:4,consts:[["display",""],["lang","fa","dir","rtl"],[1,"ref-docs-calendar-setting"],["app-select","",3,"change","value"],["value","jalali"],["value","gregorian"],["value","islamic-civil"],["label","تاریخ تحویل","clearable","",3,"calendar","formControl"],["role","status"],["dir","ltr"]],template:function(o,l){if(o&1){const s=F();a(0,"div",1)(1,"p"),e(2,"تاریخ تحویل را انتخاب کنید. تغییر تقویم نمایشی، تاریخ میلادی ثبت‌شده را عوض نمی‌کند."),t(),a(3,"div",2)(4,"label"),e(5,"تقویم نمایشی "),a(6,"select",3,0),k("change",function(){P(s);const _=j(7);return w(l.setCalendar(_.value))}),a(8,"option",4),e(9,"هجری شمسی"),t(),a(10,"option",5),e(11,"میلادی"),t(),a(12,"option",6),e(13,"هجری قمری (محاسباتی)"),t()()()(),E(14,"baft-date-picker",7),a(15,"p",8),y(16,T,3,1)(17,B,4,0),t()()}if(o&2){let s;r(6),C("value",l.calendar()),r(8),C("calendar",l.calendar())("formControl",l.date),r(2),x((s=l.date.value)?16:17,s)}},dependencies:[c,d,f,v,g,A,p],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&M(n,[{type:h,args:[{selector:"app-date-picker-example",standalone:!0,imports:[c,d,p],template:`
    <div lang="fa" dir="rtl">
      <p>تاریخ تحویل را انتخاب کنید. تغییر تقویم نمایشی، تاریخ میلادی ثبت‌شده را عوض نمی‌کند.</p>
      <div class="ref-docs-calendar-setting">
        <label>تقویم نمایشی
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">
            <option value="jalali">هجری شمسی</option>
            <option value="gregorian">میلادی</option>
            <option value="islamic-civil">هجری قمری (محاسباتی)</option>
          </select>
        </label>
      </div>
      <baft-date-picker label="تاریخ تحویل" clearable [calendar]="calendar()" [formControl]="date" />
      <p role="status">
        @if (date.value; as value) {
          مقدار مدل: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          تاریخ کاملی ثبت نشده است (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&N(n,{className:"DatePickerExampleComponent",filePath:"examples/docs-editing/date-picker.component.ts",lineNumber:33});export{n as DatePickerExampleComponent};
