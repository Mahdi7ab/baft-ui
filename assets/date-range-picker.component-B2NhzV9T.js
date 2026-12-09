import{a as g,Y as d,R as c,f as _,X as f,k as m}from"./exact-amount.directive-By-NOZIr.js";import{f as A,h as a,A as u,k as t,B as p,U as v,j as b,n as s,O as F,o as E,a as k,r as x,t as R,P as C}from"./_dom_renderer-chunk-CbJWs_D5.js";function y(n,o){n&1&&u(0," بازهٔ نامعتبری بارگذاری شد. ")}function D(n,o){if(n&1&&(u(0," مقدار مدل: آغاز "),a(1,"bdi",5),u(2),t(),u(3,"؛ پایان "),a(4,"bdi",5),u(5),t()),n&2){const e=o;s(2),C(e.from),s(3),C(e.to)}}function P(n,o){n&1&&(u(0," بازهٔ کاملی ثبت نشده است ("),a(1,"code",5),u(2,"null"),t(),u(3,"). "))}class l{range=new g({from:"2025-03-21",to:"2025-03-25"});loadInvalidRange(){this.range.setValue({from:"2025-03-25",to:"2025-03-21"})}static ɵfac=function(e){return new(e||l)};static ɵcmp=A({type:l,selectors:[["app-date-range-picker-example"]],decls:13,vars:3,consts:[["lang","fa","dir","rtl"],[1,"range-example-actions"],["app-button","","type","button","variant","secondary","size","lg",3,"click"],["label","بازهٔ تاریخ گزارش",3,"formControl","error"],["role","status"],["dir","ltr"]],template:function(e,r){if(e&1&&(a(0,"div",0)(1,"p"),u(2,"تاریخ آغاز و پایان گزارش را به شمسی انتخاب کنید. تا هر دو تاریخ کامل نشوند، مدل تغییر نمی‌کند. برای پاک‌کردن بازه، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید."),t(),a(3,"div",1)(4,"button",2),p("click",function(){return r.loadInvalidRange()}),u(5,"بارگذاری نمونهٔ نامعتبر"),t(),a(6,"button",2),p("click",function(){return r.range.reset()}),u(7,"بازنشانی بازه"),t()(),v(8,"baft-date-range-picker",3),a(9,"p",4),b(10,y,1,0)(11,D,6,2)(12,P,4,0),t()()),e&2){let i;s(8),F("formControl",r.range)("error",r.range.hasError("dateRange")?"هر دو تاریخ باید معتبر باشند و تاریخ آغاز نباید بعد از تاریخ پایان باشد.":void 0),s(2),E(r.range.hasError("dateRange")?10:(i=r.range.value)?11:12,i)}},dependencies:[d,c,_,f,m],styles:[".range-example-actions[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }"]})}(typeof ngDevMode>"u"||ngDevMode)&&k(l,[{type:x,args:[{selector:"app-date-range-picker-example",standalone:!0,imports:[d,c,m],template:`
    <div lang="fa" dir="rtl">
      <p>تاریخ آغاز و پایان گزارش را به شمسی انتخاب کنید. تا هر دو تاریخ کامل نشوند، مدل تغییر نمی‌کند. برای پاک‌کردن بازه، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>
      <div class="range-example-actions">
        <button app-button type="button" variant="secondary" size="lg" (click)="loadInvalidRange()">بارگذاری نمونهٔ نامعتبر</button>
        <button app-button type="button" variant="secondary" size="lg" (click)="range.reset()">بازنشانی بازه</button>
      </div>
      <baft-date-range-picker label="بازهٔ تاریخ گزارش" [formControl]="range"
        [error]="range.hasError('dateRange') ? 'هر دو تاریخ باید معتبر باشند و تاریخ آغاز نباید بعد از تاریخ پایان باشد.' : undefined" />
      <p role="status">
        @if (range.hasError('dateRange')) {
          بازهٔ نامعتبری بارگذاری شد.
        } @else if (range.value; as value) {
          مقدار مدل: آغاز <bdi dir="ltr">{{ value.from }}</bdi>؛ پایان <bdi dir="ltr">{{ value.to }}</bdi>
        } @else {
          بازهٔ کاملی ثبت نشده است (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `,styles:[".range-example-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }"]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&R(l,{className:"DateRangePickerExampleComponent",filePath:"examples/docs-editing/date-range-picker.component.ts",lineNumber:32});export{l as DateRangePickerExampleComponent};
