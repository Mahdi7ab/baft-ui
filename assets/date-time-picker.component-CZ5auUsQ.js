import{F as _,w as d,R as p,N as f,ɵ as v,t as g,u as b,j as m}from"./exact-amount.directive-DsiAmuzb.js";import{s as D,ɵ as T,j as k,a as t,c as a,b as y,d as l,k as A,r as E,f as s,e as c,u as F,h as x,C as M,i as h,m as N,n as P,o as j,t as w}from"./_dom_renderer-chunk-D3pxycAf.js";function S(n,e){n&1&&(a(0," مقدار مدل: "),t(1,"bdi",9),a(2),l()),n&2&&(s(2),w(e))}function V(n,e){n&1&&(a(0," تاریخ و ساعتی انتخاب نشده است ("),t(1,"code",9),a(2,"null"),l(),a(3,"). "))}class i{calendar=D("jalali",...ngDevMode?[{debugName:"calendar"}]:[]);dateTime=new _("2025-03-21T09:30");setCalendar(e){(e==="jalali"||e==="gregorian"||e==="islamic-civil")&&this.calendar.set(e)}static ɵfac=function(o){return new(o||i)};static ɵcmp=T({type:i,selectors:[["app-date-time-picker-example"]],decls:16,vars:5,consts:[["display",""],["lang","fa","dir","rtl"],[1,"ref-docs-calendar-setting"],["app-select","",3,"change","value"],["value","jalali"],["value","gregorian"],["value","islamic-civil"],["label","تاریخ و ساعت تحویل",3,"clearable","calendar","formControl"],["role","status"],["dir","ltr"]],template:function(o,u){if(o&1){const r=k();t(0,"div",1)(1,"div",2)(2,"label"),a(3,"تقویم نمایشی "),t(4,"select",3,0),y("change",function(){N(r);const C=P(5);return j(u.setCalendar(C.value))}),t(6,"option",4),a(7,"هجری شمسی"),l(),t(8,"option",5),a(9,"میلادی"),l(),t(10,"option",6),a(11,"هجری قمری (محاسباتی)"),l()()()(),A(12,"baft-date-time-picker",7),t(13,"p",8),E(14,S,3,1)(15,V,4,0),l()()}if(o&2){let r;s(4),c("value",u.calendar()),s(8),c("clearable",!0)("calendar",u.calendar())("formControl",u.dateTime),s(2),F((r=u.dateTime.value)?14:15,r)}},dependencies:[d,p,f,v,g,b,m],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&x(i,[{type:M,args:[{selector:"app-date-time-picker-example",standalone:!0,imports:[d,p,m],template:`
    <div lang="fa" dir="rtl">
      <div class="ref-docs-calendar-setting">
        <label>تقویم نمایشی
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">
            <option value="jalali">هجری شمسی</option>
            <option value="gregorian">میلادی</option>
            <option value="islamic-civil">هجری قمری (محاسباتی)</option>
          </select>
        </label>
      </div>
      <baft-date-time-picker [clearable]="true" label="تاریخ و ساعت تحویل" [calendar]="calendar()" [formControl]="dateTime" />
      <p role="status">
        @if (dateTime.value; as value) {
          مقدار مدل: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          تاریخ و ساعتی انتخاب نشده است (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&h(i,{className:"DateTimePickerExampleComponent",filePath:"examples/docs-editing/date-time-picker.component.ts",lineNumber:32});export{i as DateTimePickerExampleComponent};
