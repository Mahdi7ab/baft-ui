import{e as E,a5 as h,R as C,N as R,g as w,h as D,a4 as x,U as y,o as k}from"./exact-amount.directive-Bs1x72lJ.js";import{s as u,f as P,O as M,h as a,k as e,m as t,n as p,G as T,o as I,p as i,H as m,u as N,a as S,y as j,z as F,P as v,$ as _,Q as f,t as b}from"./_dom_renderer-chunk-BDgSXz_Y.js";function O(r,n){r&1&&e(0," An invalid range was loaded. ")}function U(r,n){if(r&1&&(e(0," Model value: From "),a(1,"bdi",16),e(2),t(),e(3," to "),a(4,"bdi",16),e(5),t()),r&2){const l=n;i(2),b(l.from),i(3),b(l.to)}}function z(r,n){r&1&&(e(0," No complete range selected ("),a(1,"code",16),e(2,"null"),t(),e(3,"). "))}class d{range=new E({from:"2025-03-21",to:"2025-03-25"});calendar=u("jalali",...ngDevMode?[{debugName:"calendar"}]:[]);presentation=u("responsive",...ngDevMode?[{debugName:"presentation"}]:[]);setCalendar(n){(n==="jalali"||n==="gregorian"||n==="islamic-civil")&&this.calendar.set(n)}setPresentation(n){(n==="responsive"||n==="dropdown"||n==="modal"||n==="inline")&&this.presentation.set(n)}loadInvalidRange(){this.range.setValue({from:"2025-03-25",to:"2025-03-21"})}static ɵfac=function(l){return new(l||d)};static ɵcmp=P({type:d,selectors:[["app-date-range-picker-example-en"]],decls:36,vars:7,consts:[["display",""],["mode",""],["lang","en","dir","ltr"],[1,"ref-docs-calendar-setting"],["app-select","",3,"change","value"],["value","jalali"],["value","gregorian"],["value","islamic-civil"],["value","responsive"],["value","dropdown"],["value","modal"],["value","inline"],[1,"range-example-actions"],["app-button","","type","button","variant","secondary","size","lg",3,"click"],["locale","en","label","Report date range","firstControlId","report-range-start","showCalendar","","clearable","",3,"formControl","calendar","presentation","error"],["role","status"],["dir","ltr"]],template:function(l,o){if(l&1){const s=M();a(0,"div",2)(1,"p"),e(2,"Open the start or end calendar. Use the arrow keys to move between days and Enter to select a day. The model updates once both dates are complete."),t(),a(3,"div",3)(4,"label"),e(5,"Display calendar "),a(6,"select",4,0),p("change",function(){v(s);const g=_(7);return f(o.setCalendar(g.value))}),a(8,"option",5),e(9,"Solar Hijri"),t(),a(10,"option",6),e(11,"Gregorian"),t(),a(12,"option",7),e(13,"Islamic (civil)"),t()()(),a(14,"label"),e(15,"Calendar presentation "),a(16,"select",4,1),p("change",function(){v(s);const g=_(17);return f(o.setPresentation(g.value))}),a(18,"option",8),e(19,"Responsive"),t(),a(20,"option",9),e(21,"Dropdown"),t(),a(22,"option",10),e(23,"Modal"),t(),a(24,"option",11),e(25,"Inline"),t()()()(),a(26,"div",12)(27,"button",13),p("click",function(){return o.loadInvalidRange()}),e(28,"Load invalid example"),t(),a(29,"button",13),p("click",function(){return o.range.reset()}),e(30,"Reset range"),t()(),T(31,"baft-date-range-picker",14),a(32,"p",15),I(33,O,1,0)(34,U,6,2)(35,z,4,0),t()()}if(l&2){let s;i(6),m("value",o.calendar()),i(10),m("value",o.presentation()),i(15),m("formControl",o.range)("calendar",o.calendar())("presentation",o.presentation())("error",o.range.hasError("dateRange")?"Enter two valid dates. The start date must be on or before the end date.":void 0),i(2),N(o.range.hasError("dateRange")?33:(s=o.range.value)?34:35,s)}},dependencies:[h,C,R,w,D,x,y,k],styles:[".range-example-actions[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }"]})}(typeof ngDevMode>"u"||ngDevMode)&&S(d,[{type:j,args:[{selector:"app-date-range-picker-example-en",standalone:!0,imports:[h,C,y,k],template:`
    <div lang="en" dir="ltr">
      <p>Open the start or end calendar. Use the arrow keys to move between days and Enter to select a day. The model updates once both dates are complete.</p>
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
      <div class="range-example-actions">
        <button app-button type="button" variant="secondary" size="lg" (click)="loadInvalidRange()">Load invalid example</button>
        <button app-button type="button" variant="secondary" size="lg" (click)="range.reset()">Reset range</button>
      </div>
      <baft-date-range-picker locale="en" label="Report date range" firstControlId="report-range-start" showCalendar clearable [formControl]="range"
        [calendar]="calendar()" [presentation]="presentation()"
        [error]="range.hasError('dateRange') ? 'Enter two valid dates. The start date must be on or before the end date.' : undefined" />
      <p role="status">
        @if (range.hasError('dateRange')) {
          An invalid range was loaded.
        } @else if (range.value; as value) {
          Model value: From <bdi dir="ltr">{{ value.from }}</bdi> to <bdi dir="ltr">{{ value.to }}</bdi>
        } @else {
          No complete range selected (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `,styles:[".range-example-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }"]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&F(d,{className:"DateRangePickerEnglishExampleComponent",filePath:"examples/docs-editing/date-range-picker.en.component.ts",lineNumber:50});export{d as DateRangePickerEnglishExampleComponent};
