import{F as g,s as p,R as m,N as v,ɵ as f,t as C,u as h,j as _}from"./exact-amount.directive-DsiAmuzb.js";import{s as y,ɵ as D,j as b,a as l,c as e,d as t,b as k,k as E,r as M,f as d,e as c,u as N,h as S,C as j,i as x,m as w,n as P,o as F,t as G}from"./_dom_renderer-chunk-D3pxycAf.js";function I(o,a){o&1&&(e(0," Model value: "),l(1,"bdi",9),e(2),t()),o&2&&(d(2),G(a))}function T(o,a){o&1&&(e(0," No complete date selected ("),l(1,"code",9),e(2,"null"),t(),e(3,"). "))}class n{calendar=y("jalali",...ngDevMode?[{debugName:"calendar"}]:[]);setCalendar(a){(a==="jalali"||a==="gregorian"||a==="islamic-civil")&&this.calendar.set(a)}date=new g("2025-03-21");static ɵfac=function(r){return new(r||n)};static ɵcmp=D({type:n,selectors:[["app-date-picker-example-en"]],decls:18,vars:4,consts:[["display",""],["lang","en","dir","ltr"],[1,"ref-docs-calendar-setting"],["app-select","",3,"change","value"],["value","jalali"],["value","gregorian"],["value","islamic-civil"],["label","Delivery date","locale","en","clearable","",3,"calendar","formControl"],["role","status"],["dir","ltr"]],template:function(r,i){if(r&1){const s=b();l(0,"div",1)(1,"p"),e(2,"Choose a delivery date. Switching the display calendar keeps the selected Gregorian date."),t(),l(3,"div",2)(4,"label"),e(5,"Display calendar "),l(6,"select",3,0),k("change",function(){w(s);const u=P(7);return F(i.setCalendar(u.value))}),l(8,"option",4),e(9,"Solar Hijri"),t(),l(10,"option",5),e(11,"Gregorian"),t(),l(12,"option",6),e(13,"Islamic (civil)"),t()()()(),E(14,"baft-date-picker",7),l(15,"p",8),M(16,I,3,1)(17,T,4,0),t()()}if(r&2){let s;d(6),c("value",i.calendar()),d(8),c("calendar",i.calendar())("formControl",i.date),d(2),N((s=i.date.value)?16:17,s)}},dependencies:[p,m,v,f,C,h,_],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&S(n,[{type:j,args:[{selector:"app-date-picker-example-en",standalone:!0,imports:[p,m,_],template:`
    <div lang="en" dir="ltr">
      <p>Choose a delivery date. Switching the display calendar keeps the selected Gregorian date.</p>
      <div class="ref-docs-calendar-setting">
        <label>Display calendar
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">
            <option value="jalali">Solar Hijri</option>
            <option value="gregorian">Gregorian</option>
            <option value="islamic-civil">Islamic (civil)</option>
          </select>
        </label>
      </div>
      <baft-date-picker label="Delivery date" locale="en" clearable [calendar]="calendar()" [formControl]="date" />
      <p role="status">
        @if (date.value; as value) {
          Model value: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          No complete date selected (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&x(n,{className:"DatePickerEnglishExampleComponent",filePath:"examples/docs-editing/date-picker.en.component.ts",lineNumber:33});export{n as DatePickerEnglishExampleComponent};
