import{a as b,B as f,R as C,N as y,e as k,f as w,X as E,o as h}from"./exact-amount.directive-By-NOZIr.js";import{s as m,f as M,z as P,h as a,A as n,k as t,B as v,U as N,j as S,n as i,O as c,o as j,a as x,r as I,t as F,F as _,X as u,G as g,P as G}from"./_dom_renderer-chunk-CbJWs_D5.js";function T(r,e){r&1&&(n(0," Model value: "),a(1,"bdi",14),n(2),t()),r&2&&(i(2),G(e))}function R(r,e){r&1&&(n(0," No complete date selected ("),a(1,"code",14),n(2,"null"),t(),n(3,"). "))}class s{presentation=m("responsive",...ngDevMode?[{debugName:"presentation"}]:[]);setPresentation(e){(e==="responsive"||e==="dropdown"||e==="modal"||e==="inline")&&this.presentation.set(e)}calendar=m("jalali",...ngDevMode?[{debugName:"calendar"}]:[]);setCalendar(e){(e==="jalali"||e==="gregorian"||e==="islamic-civil")&&this.calendar.set(e)}date=new b("2025-03-21");static ɵfac=function(p){return new(p||s)};static ɵcmp=M({type:s,selectors:[["app-date-picker-example-en"]],decls:30,vars:6,consts:[["display",""],["mode",""],["lang","en","dir","ltr"],[1,"ref-docs-calendar-setting"],["app-select","",3,"change","value"],["value","jalali"],["value","gregorian"],["value","islamic-civil"],["value","responsive"],["value","dropdown"],["value","modal"],["value","inline"],["label","Delivery date","locale","en","clearable","",3,"presentation","calendar","formControl"],["role","status"],["dir","ltr"]],template:function(p,l){if(p&1){const o=P();a(0,"div",2)(1,"p"),n(2,"Choose a delivery date. Switching the display calendar keeps the selected Gregorian date."),t(),a(3,"div",3)(4,"label"),n(5,"Display calendar "),a(6,"select",4,0),v("change",function(){_(o);const d=u(7);return g(l.setCalendar(d.value))}),a(8,"option",5),n(9,"Solar Hijri"),t(),a(10,"option",6),n(11,"Gregorian"),t(),a(12,"option",7),n(13,"Islamic (civil)"),t()()(),a(14,"label"),n(15,"Calendar presentation "),a(16,"select",4,1),v("change",function(){_(o);const d=u(17);return g(l.setPresentation(d.value))}),a(18,"option",8),n(19,"Responsive (modal on narrow screens)"),t(),a(20,"option",9),n(21,"Dropdown"),t(),a(22,"option",10),n(23,"Modal"),t(),a(24,"option",11),n(25,"Inline"),t()()()(),N(26,"baft-date-picker",12),a(27,"p",13),S(28,T,3,1)(29,R,4,0),t()()}if(p&2){let o;i(6),c("value",l.calendar()),i(10),c("value",l.presentation()),i(10),c("presentation",l.presentation())("calendar",l.calendar())("formControl",l.date),i(2),j((o=l.date.value)?28:29,o)}},dependencies:[f,C,y,k,w,E,h],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&x(s,[{type:I,args:[{selector:"app-date-picker-example-en",standalone:!0,imports:[f,C,h],template:`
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
        <label>Calendar presentation
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">
            <option value="responsive">Responsive (modal on narrow screens)</option>
            <option value="dropdown">Dropdown</option>
            <option value="modal">Modal</option>
            <option value="inline">Inline</option>
          </select>
        </label>
      </div>
      <baft-date-picker [presentation]="presentation()" label="Delivery date" locale="en" clearable [calendar]="calendar()" [formControl]="date" />
      <p role="status">
        @if (date.value; as value) {
          Model value: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          No complete date selected (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&F(s,{className:"DatePickerEnglishExampleComponent",filePath:"examples/docs-editing/date-picker.en.component.ts",lineNumber:41});export{s as DatePickerEnglishExampleComponent};
