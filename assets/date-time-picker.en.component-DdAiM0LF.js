import{e as h,ac as f,R as C,N as T,g as y,h as k,aa as E,o as D}from"./exact-amount.directive-DOyq8uQ9.js";import{s as m,f as M,O as P,h as a,k as n,n as _,m as t,G as w,o as N,p as o,H as c,u as S,a as j,y as x,z as I,P as u,$ as v,Q as g,t as F}from"./_dom_renderer-chunk-BDgSXz_Y.js";function R(r,e){r&1&&(n(0," Model value: "),a(1,"bdi",14),n(2),t()),r&2&&(o(2),F(e))}function G(r,e){r&1&&(n(0," No date and time selected ("),a(1,"code",14),n(2,"null"),t(),n(3,"). "))}class s{presentation=m("responsive",...ngDevMode?[{debugName:"presentation"}]:[]);setPresentation(e){(e==="responsive"||e==="dropdown"||e==="modal"||e==="inline")&&this.presentation.set(e)}calendar=m("jalali",...ngDevMode?[{debugName:"calendar"}]:[]);dateTime=new h("2025-03-21T09:30");setCalendar(e){(e==="jalali"||e==="gregorian"||e==="islamic-civil")&&this.calendar.set(e)}static ɵfac=function(p){return new(p||s)};static ɵcmp=M({type:s,selectors:[["app-date-time-picker-example-en"]],decls:28,vars:7,consts:[["display",""],["mode",""],["lang","en","dir","ltr"],[1,"ref-docs-calendar-setting"],["app-select","",3,"change","value"],["value","jalali"],["value","gregorian"],["value","islamic-civil"],["value","responsive"],["value","dropdown"],["value","modal"],["value","inline"],["locale","en","label","Delivery date and time",3,"presentation","clearable","calendar","formControl"],["role","status"],["dir","ltr"]],template:function(p,i){if(p&1){const l=P();a(0,"div",2)(1,"div",3)(2,"label"),n(3,"Display calendar "),a(4,"select",4,0),_("change",function(){u(l);const d=v(5);return g(i.setCalendar(d.value))}),a(6,"option",5),n(7,"Solar Hijri"),t(),a(8,"option",6),n(9,"Gregorian"),t(),a(10,"option",7),n(11,"Islamic (civil)"),t()()(),a(12,"label"),n(13,"Calendar presentation "),a(14,"select",4,1),_("change",function(){u(l);const d=v(15);return g(i.setPresentation(d.value))}),a(16,"option",8),n(17,"Responsive"),t(),a(18,"option",9),n(19,"Dropdown"),t(),a(20,"option",10),n(21,"Modal"),t(),a(22,"option",11),n(23,"Inline"),t()()()(),w(24,"baft-date-time-picker",12),a(25,"p",13),N(26,R,3,1)(27,G,4,0),t()()}if(p&2){let l;o(4),c("value",i.calendar()),o(10),c("value",i.presentation()),o(10),c("presentation",i.presentation())("clearable",!0)("calendar",i.calendar())("formControl",i.dateTime),o(2),S((l=i.dateTime.value)?26:27,l)}},dependencies:[f,C,T,y,k,E,D],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&j(s,[{type:x,args:[{selector:"app-date-time-picker-example-en",standalone:!0,imports:[f,C,D],template:`
    <div lang="en" dir="ltr">
      <div class="ref-docs-calendar-setting">
        <label>Display calendar
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">
            <option value="jalali">Solar Hijri</option>
            <option value="gregorian">Gregorian</option>
            <option value="islamic-civil">Islamic (civil)</option>
          </select>
        </label>
        <label>Calendar presentation
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">
            <option value="responsive">Responsive</option>
            <option value="dropdown">Dropdown</option>
            <option value="modal">Modal</option>
            <option value="inline">Inline</option>
          </select>
        </label>
      </div>
      <baft-date-time-picker [presentation]="presentation()" locale="en" [clearable]="true" label="Delivery date and time" [calendar]="calendar()" [formControl]="dateTime" />
      <p role="status">
        @if (dateTime.value; as value) {
          Model value: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          No date and time selected (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&I(s,{className:"DateTimePickerEnglishExampleComponent",filePath:"examples/docs-editing/date-time-picker.en.component.ts",lineNumber:40});export{s as DateTimePickerEnglishExampleComponent};
