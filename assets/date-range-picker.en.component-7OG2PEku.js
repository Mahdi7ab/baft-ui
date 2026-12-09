import{F as _,v as g,R as m,t as f,u as v,U as u}from"./exact-amount.directive-DsiAmuzb.js";import{ɵ as b,a as t,c as e,d as n,b as p,k as h,r as C,f as d,e as k,u as E,h as R,C as x,i as y,t as c}from"./_dom_renderer-chunk-D3pxycAf.js";function D(o,l){o&1&&e(0," An invalid range was loaded. ")}function T(o,l){if(o&1&&(e(0," Model value: From "),t(1,"bdi",5),e(2),n(),e(3," to "),t(4,"bdi",5),e(5),n()),o&2){const a=l;d(2),c(a.from),d(3),c(a.to)}}function w(o,l){o&1&&(e(0," No complete range selected ("),t(1,"code",5),e(2,"null"),n(),e(3,"). "))}class i{range=new _({from:"2025-03-21",to:"2025-03-25"});loadInvalidRange(){this.range.setValue({from:"2025-03-25",to:"2025-03-21"})}static ɵfac=function(a){return new(a||i)};static ɵcmp=b({type:i,selectors:[["app-date-range-picker-example-en"]],decls:13,vars:3,consts:[["lang","en","dir","ltr"],[1,"range-example-actions"],["app-button","","type","button","variant","secondary","size","lg",3,"click"],["locale","en","label","Report date range",3,"formControl","error"],["role","status"],["dir","ltr"]],template:function(a,r){if(a&1&&(t(0,"div",0)(1,"p"),e(2,"Choose a report start and end date in the Solar Hijri calendar. The model updates once both dates are complete. To clear the range, select the blank option in any list."),n(),t(3,"div",1)(4,"button",2),p("click",function(){return r.loadInvalidRange()}),e(5,"Load invalid example"),n(),t(6,"button",2),p("click",function(){return r.range.reset()}),e(7,"Reset range"),n()(),h(8,"baft-date-range-picker",3),t(9,"p",4),C(10,D,1,0)(11,T,6,2)(12,w,4,0),n()()),a&2){let s;d(8),k("formControl",r.range)("error",r.range.hasError("dateRange")?"Enter two valid dates. The start date must be on or before the end date.":void 0),d(2),E(r.range.hasError("dateRange")?10:(s=r.range.value)?11:12,s)}},dependencies:[g,m,f,v,u],styles:[".range-example-actions[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }"]})}(typeof ngDevMode>"u"||ngDevMode)&&R(i,[{type:x,args:[{selector:"app-date-range-picker-example-en",standalone:!0,imports:[g,m,u],template:`
    <div lang="en" dir="ltr">
      <p>Choose a report start and end date in the Solar Hijri calendar. The model updates once both dates are complete. To clear the range, select the blank option in any list.</p>
      <div class="range-example-actions">
        <button app-button type="button" variant="secondary" size="lg" (click)="loadInvalidRange()">Load invalid example</button>
        <button app-button type="button" variant="secondary" size="lg" (click)="range.reset()">Reset range</button>
      </div>
      <baft-date-range-picker locale="en" label="Report date range" [formControl]="range"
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
  `,styles:[".range-example-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }"]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&y(i,{className:"DateRangePickerEnglishExampleComponent",filePath:"examples/docs-editing/date-range-picker.en.component.ts",lineNumber:32});export{i as DateRangePickerEnglishExampleComponent};
