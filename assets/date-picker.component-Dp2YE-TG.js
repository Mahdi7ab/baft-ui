import{e as b,B as f,R as g,N as F,g as k,h as E,aw as h,o as A}from"./exact-amount.directive-CvmfXmQG.js";import{s as C,f as P,O as y,h as u,k as a,m as t,n as c,G as w,o as M,p as l,H as d,u as N,a as x,y as S,z as T,P as m,$ as _,Q as v,t as j}from"./_dom_renderer-chunk-B9S79-rk.js";function B(s,e){s&1&&(a(0," مقدار مدل: "),u(1,"bdi",14),a(2),t()),s&2&&(l(2),j(e))}function O(s,e){s&1&&(a(0," تاریخ کاملی ثبت نشده است ("),u(1,"code",14),a(2,"null"),t(),a(3,"). "))}class i{presentation=C("responsive",...ngDevMode?[{debugName:"presentation"}]:[]);setPresentation(e){(e==="responsive"||e==="dropdown"||e==="modal"||e==="inline")&&this.presentation.set(e)}calendar=C("jalali",...ngDevMode?[{debugName:"calendar"}]:[]);setCalendar(e){(e==="jalali"||e==="gregorian"||e==="islamic-civil")&&this.calendar.set(e)}date=new b("2025-03-21");static ɵfac=function(r){return new(r||i)};static ɵcmp=P({type:i,selectors:[["app-date-picker-example"]],decls:30,vars:6,consts:[["display",""],["mode",""],["lang","fa","dir","rtl"],[1,"ref-docs-calendar-setting"],["app-select","",3,"change","value"],["value","jalali"],["value","gregorian"],["value","islamic-civil"],["value","responsive"],["value","dropdown"],["value","modal"],["value","inline"],["label","تاریخ تحویل","clearable","",3,"presentation","calendar","formControl"],["role","status"],["dir","ltr"]],template:function(r,n){if(r&1){const o=y();u(0,"div",2)(1,"p"),a(2,"تاریخ تحویل را انتخاب کنید. تغییر تقویم نمایشی، تاریخ میلادی ثبت‌شده را عوض نمی‌کند."),t(),u(3,"div",3)(4,"label"),a(5,"تقویم نمایشی "),u(6,"select",4,0),c("change",function(){m(o);const p=_(7);return v(n.setCalendar(p.value))}),u(8,"option",5),a(9,"هجری شمسی"),t(),u(10,"option",6),a(11,"میلادی"),t(),u(12,"option",7),a(13,"هجری قمری (محاسباتی)"),t()()(),u(14,"label"),a(15,"نحوهٔ باز شدن تقویم "),u(16,"select",4,1),c("change",function(){m(o);const p=_(17);return v(n.setPresentation(p.value))}),u(18,"option",8),a(19,"واکنش‌گرا"),t(),u(20,"option",9),a(21,"بازشو کنار فیلد"),t(),u(22,"option",10),a(23,"مودال"),t(),u(24,"option",11),a(25,"داخل صفحه"),t()()()(),w(26,"baft-date-picker",12),u(27,"p",13),M(28,B,3,1)(29,O,4,0),t()()}if(r&2){let o;l(6),d("value",n.calendar()),l(10),d("value",n.presentation()),l(10),d("presentation",n.presentation())("calendar",n.calendar())("formControl",n.date),l(2),N((o=n.date.value)?28:29,o)}},dependencies:[f,g,F,k,E,h,A],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&x(i,[{type:S,args:[{selector:"app-date-picker-example",standalone:!0,imports:[f,g,A],template:`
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
        <label>نحوهٔ باز شدن تقویم
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">
            <option value="responsive">واکنش‌گرا</option>
            <option value="dropdown">بازشو کنار فیلد</option>
            <option value="modal">مودال</option>
            <option value="inline">داخل صفحه</option>
          </select>
        </label>
      </div>
      <baft-date-picker [presentation]="presentation()" label="تاریخ تحویل" clearable [calendar]="calendar()" [formControl]="date" />
      <p role="status">
        @if (date.value; as value) {
          مقدار مدل: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          تاریخ کاملی ثبت نشده است (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&T(i,{className:"DatePickerExampleComponent",filePath:"examples/docs-editing/date-picker.component.ts",lineNumber:41});export{i as DatePickerExampleComponent};
