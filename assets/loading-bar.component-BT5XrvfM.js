import{a5 as _,U as f}from"./exact-amount.directive-C3dV1G-S.js";import{s as g,f as k,h as t,n as c,k as l,m as o,o as s,r as m,p as i,q as b,u as r,t as B,a as A,y as M,z as h,G as v,F as p,H as C,a2 as D}from"./_dom_renderer-chunk-Xs1qB9r1.js";function x(n,u){if(n&1&&v(0,"baft-loading-bar",5),n&2){const e=p();C("label",e.label)}}function F(n,u){if(n&1&&v(0,"baft-loading-bar",9),n&2){const e=p();C("value",e.completed())("max",e.total)}}function L(n,u){n&1&&l(0,"ثبت هنوز شروع نشده است.")}function w(n,u){if(n&1&&l(0),n&2){let e;const a=p();D(" ",(e=a.completed())==null?null:e.toLocaleString("fa")," از ",a.total.toLocaleString("fa")," مرسوله ثبت شد. ")}}class d{loading=g(!1,...ngDevMode?[{debugName:"loading"}]:[]);label="در حال تازه‌سازی فهرست مرسوله‌ها";completed=g(null,...ngDevMode?[{debugName:"completed"}]:[]);total=3;advance(){this.completed.update(u=>u===null||u===this.total?0:u+1)}toggle(){this.loading.update(u=>!u)}static ɵfac=function(e){return new(e||d)};static ɵcmp=k({type:d,selectors:[["app-docs-loading-bar-demo"]],decls:25,vars:8,consts:[["lang","fa","dir","rtl","data-example","loading-bar","data-demo","loading-bar"],["app-button","","variant","secondary","size","lg","data-action","toggle",3,"click"],["data-panel",""],[1,"shipment-label"],[1,"progress-slot"],[3,"label"],[1,"shipment-row"],["role","status",1,"loading-status"],["type","button","app-button","","variant","secondary","data-action","advance",3,"click"],["label","پیشرفت ثبت مرسوله‌ها",3,"value","max"]],template:function(e,a){e&1&&(t(0,"div",0)(1,"button",1),c("click",function(){return a.toggle()}),l(2),o(),t(3,"div",2)(4,"strong",3),l(5,"مرسوله‌های نوبت بعدازظهر"),o(),t(6,"div",4),s(7,x,1,1,"baft-loading-bar",5),o(),t(8,"p",6),l(9,"سفارش "),t(10,"bdi"),l(11,"۱۰۴۲"),o(),l(12," · سه بسته آمادهٔ ارسال"),o()(),t(13,"p",7),l(14),o(),t(15,"fieldset",2)(16,"legend"),l(17,"ثبت سه مرسوله با تعداد مشخص"),o(),t(18,"button",8),c("click",function(){return a.advance()}),l(19),o(),t(20,"div",4),s(21,F,1,2,"baft-loading-bar",9),o(),t(22,"p",7),s(23,L,1,0)(24,w,1,2),o()()()),e&2&&(m("data-state",a.loading()?"loading":"idle"),i(2),b(" ",a.loading()?"پایان تازه‌سازی نمونه":"تازه‌سازی فهرست نمونه"," "),i(5),r(a.loading()?7:-1),i(),m("aria-busy",a.loading()),i(6),B(a.loading()?a.label+"…":"فهرست مرسوله‌ها آماده است."),i(5),b(" ",a.completed()===null?"شروع ثبت مرسوله‌ها":a.completed()===a.total?"شروع دوبارهٔ ثبت":"ثبت یک مرسوله"," "),i(2),r(a.completed()!==null?21:-1),i(2),r(a.completed()===null?23:24))},dependencies:[_,f],styles:[`[data-panel][_ngcontent-%COMP%] {
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface);
    }
    fieldset[data-panel][_ngcontent-%COMP%] {
      display: grid; gap: var(--ui-space-3); padding: var(--ui-space-4); margin-inline: 0;
    }
    fieldset[data-panel][_ngcontent-%COMP%]   legend[_ngcontent-%COMP%] { padding-inline: var(--ui-space-2); }
    fieldset[data-panel][_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { justify-self: start; max-inline-size: 100%; }
    .shipment-label[_ngcontent-%COMP%], .shipment-row[_ngcontent-%COMP%] { display: block; margin: 0; padding: var(--ui-space-2) var(--ui-space-3); }
    .progress-slot[_ngcontent-%COMP%] { min-block-size: .25rem; background: var(--ui-surface-muted); }
    .loading-status[_ngcontent-%COMP%] { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }`]})}(typeof ngDevMode>"u"||ngDevMode)&&A(d,[{type:M,args:[{selector:"app-docs-loading-bar-demo",standalone:!0,imports:[_,f],template:`
    <div lang="fa" dir="rtl" data-example="loading-bar" data-demo="loading-bar" [attr.data-state]="loading() ? 'loading' : 'idle'">
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle()">
        {{ loading() ? 'پایان تازه‌سازی نمونه' : 'تازه‌سازی فهرست نمونه' }}
      </button>
      <div data-panel>
        <strong class="shipment-label">مرسوله‌های نوبت بعدازظهر</strong>
        <div class="progress-slot">@if (loading()) { <baft-loading-bar [label]="label" /> }</div>
        <p class="shipment-row" [attr.aria-busy]="loading()">سفارش <bdi>۱۰۴۲</bdi> · سه بسته آمادهٔ ارسال</p>
      </div>
      <p class="loading-status" role="status">{{ loading() ? label + '…' : 'فهرست مرسوله‌ها آماده است.' }}</p>
      <fieldset data-panel>
        <legend>ثبت سه مرسوله با تعداد مشخص</legend>
        <button type="button" app-button variant="secondary" data-action="advance" (click)="advance()">
          {{ completed() === null ? 'شروع ثبت مرسوله‌ها' : completed() === total ? 'شروع دوبارهٔ ثبت' : 'ثبت یک مرسوله' }}
        </button>
        <div class="progress-slot">@if (completed() !== null) {
          <baft-loading-bar label="پیشرفت ثبت مرسوله‌ها" [value]="completed()" [max]="total" />
        }</div>
        <p class="loading-status" role="status">@if (completed() === null) {ثبت هنوز شروع نشده است.} @else {
          {{ completed()?.toLocaleString('fa') }} از {{ total.toLocaleString('fa') }} مرسوله ثبت شد.
        }</p>
      </fieldset>
    </div>
  `,styles:[`
    [data-panel] {
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface);
    }
    fieldset[data-panel] {
      display: grid; gap: var(--ui-space-3); padding: var(--ui-space-4); margin-inline: 0;
    }
    fieldset[data-panel] legend { padding-inline: var(--ui-space-2); }
    fieldset[data-panel] button { justify-self: start; max-inline-size: 100%; }
    .shipment-label, .shipment-row { display: block; margin: 0; padding: var(--ui-space-2) var(--ui-space-3); }
    .progress-slot { min-block-size: .25rem; background: var(--ui-surface-muted); }
    .loading-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&h(d,{className:"LoadingBarDemoComponent",filePath:"examples/docs-feedback/loading-bar.component.ts",lineNumber:50});export{d as LoadingBarDemoComponent};
