import{F as v,w as p,R as m,N as g,ɵ as f,t as C,u as D,j as _}from"./exact-amount.directive-DsiAmuzb.js";import{s as b,ɵ as T,j as y,a as l,c as a,b as h,d as t,k,r as E,f as c,e as d,u as M,h as N,C as j,i as x,m as P,n as S,o as w,t as F}from"./_dom_renderer-chunk-D3pxycAf.js";function I(o,e){o&1&&(a(0," Model value: "),l(1,"bdi",9),a(2),t()),o&2&&(c(2),F(e))}function V(o,e){o&1&&(a(0," No date and time selected ("),l(1,"code",9),a(2,"null"),t(),a(3,"). "))}class n{calendar=b("jalali",...ngDevMode?[{debugName:"calendar"}]:[]);dateTime=new v("2025-03-21T09:30");setCalendar(e){(e==="jalali"||e==="gregorian"||e==="islamic-civil")&&this.calendar.set(e)}static ɵfac=function(r){return new(r||n)};static ɵcmp=T({type:n,selectors:[["app-date-time-picker-example-en"]],decls:16,vars:5,consts:[["display",""],["lang","en","dir","ltr"],[1,"ref-docs-calendar-setting"],["app-select","",3,"change","value"],["value","jalali"],["value","gregorian"],["value","islamic-civil"],["locale","en","label","Delivery date and time",3,"clearable","calendar","formControl"],["role","status"],["dir","ltr"]],template:function(r,i){if(r&1){const s=y();l(0,"div",1)(1,"div",2)(2,"label"),a(3,"Display calendar "),l(4,"select",3,0),h("change",function(){P(s);const u=S(5);return w(i.setCalendar(u.value))}),l(6,"option",4),a(7,"Solar Hijri"),t(),l(8,"option",5),a(9,"Gregorian"),t(),l(10,"option",6),a(11,"Islamic (civil)"),t()()()(),k(12,"baft-date-time-picker",7),l(13,"p",8),E(14,I,3,1)(15,V,4,0),t()()}if(r&2){let s;c(4),d("value",i.calendar()),c(8),d("clearable",!0)("calendar",i.calendar())("formControl",i.dateTime),c(2),M((s=i.dateTime.value)?14:15,s)}},dependencies:[p,m,g,f,C,D,_],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&N(n,[{type:j,args:[{selector:"app-date-time-picker-example-en",standalone:!0,imports:[p,m,_],template:`
    <div lang="en" dir="ltr">
      <div class="ref-docs-calendar-setting">
        <label>Display calendar
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">
            <option value="jalali">Solar Hijri</option>
            <option value="gregorian">Gregorian</option>
            <option value="islamic-civil">Islamic (civil)</option>
          </select>
        </label>
      </div>
      <baft-date-time-picker locale="en" [clearable]="true" label="Delivery date and time" [calendar]="calendar()" [formControl]="dateTime" />
      <p role="status">
        @if (dateTime.value; as value) {
          Model value: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          No date and time selected (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&x(n,{className:"DateTimePickerEnglishExampleComponent",filePath:"examples/docs-editing/date-time-picker.en.component.ts",lineNumber:32});export{n as DateTimePickerEnglishExampleComponent};
