import{a5 as _,U as f}from"./exact-amount.directive-C3dV1G-S.js";import{s as c,f as C,h as i,n as m,k as l,m as o,o as d,r as u,p as s,q as b,u as p,t as k,a as M,y as D,z as x,G as v,F as g,H as h,a2 as L}from"./_dom_renderer-chunk-Xs1qB9r1.js";function B(n,t){if(n&1&&v(0,"baft-loading-bar",5),n&2){const a=g();h("label",a.label)}}function O(n,t){if(n&1&&v(0,"baft-loading-bar",9),n&2){const a=g();h("value",a.completed())("max",a.total)}}function w(n,t){n&1&&l(0,"Registration has not started yet.")}function z(n,t){if(n&1&&l(0),n&2){let a;const e=g();L(" ",(a=e.completed())==null?null:a.toLocaleString("en")," of ",e.total.toLocaleString("en")," shipments registered. ")}}class r{loading=c(!1,...ngDevMode?[{debugName:"loading"}]:[]);label="Refreshing shipments";completed=c(null,...ngDevMode?[{debugName:"completed"}]:[]);total=3;advance(){this.completed.update(t=>t===null||t===this.total?0:t+1)}toggle(){this.loading.update(t=>!t)}static ɵfac=function(a){return new(a||r)};static ɵcmp=C({type:r,selectors:[["app-docs-loading-bar-demo"]],decls:25,vars:8,consts:[["lang","en","dir","ltr","data-example","loading-bar","data-demo","loading-bar"],["app-button","","variant","secondary","size","lg","data-action","toggle",3,"click"],["data-panel",""],[1,"shipment-label"],[1,"progress-slot"],[3,"label"],[1,"shipment-row"],["role","status",1,"loading-status"],["type","button","app-button","","variant","secondary","data-action","advance",3,"click"],["label","Shipment registration progress",3,"value","max"]],template:function(a,e){a&1&&(i(0,"div",0)(1,"button",1),m("click",function(){return e.toggle()}),l(2),o(),i(3,"div",2)(4,"strong",3),l(5,"Afternoon shipments"),o(),i(6,"div",4),d(7,B,1,1,"baft-loading-bar",5),o(),i(8,"p",6),l(9,"Order "),i(10,"bdi"),l(11,"1042"),o(),l(12," · three packages ready to ship"),o()(),i(13,"p",7),l(14),o(),i(15,"fieldset",2)(16,"legend"),l(17,"Register three shipments and track progress"),o(),i(18,"button",8),m("click",function(){return e.advance()}),l(19),o(),i(20,"div",4),d(21,O,1,2,"baft-loading-bar",9),o(),i(22,"p",7),d(23,w,1,0)(24,z,1,2),o()()()),a&2&&(u("data-state",e.loading()?"loading":"idle"),s(2),b(" ",e.loading()?"Finish sample refresh":"Refresh sample list"," "),s(5),p(e.loading()?7:-1),s(),u("aria-busy",e.loading()),s(6),k(e.loading()?e.label+"…":"The shipment list is ready."),s(5),b(" ",e.completed()===null?"Start registering shipments":e.completed()===e.total?"Restart registration":"Register one shipment"," "),s(2),p(e.completed()!==null?21:-1),s(2),p(e.completed()===null?23:24))},dependencies:[_,f],styles:[`[data-panel][_ngcontent-%COMP%] {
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
    .loading-status[_ngcontent-%COMP%] { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }`]})}(typeof ngDevMode>"u"||ngDevMode)&&M(r,[{type:D,args:[{selector:"app-docs-loading-bar-demo",standalone:!0,imports:[_,f],template:`
    <div lang="en" dir="ltr" data-example="loading-bar" data-demo="loading-bar" [attr.data-state]="loading() ? 'loading' : 'idle'">
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle()">
        {{ loading() ? 'Finish sample refresh' : 'Refresh sample list' }}
      </button>
      <div data-panel>
        <strong class="shipment-label">Afternoon shipments</strong>
        <div class="progress-slot">@if (loading()) { <baft-loading-bar [label]="label" /> }</div>
        <p class="shipment-row" [attr.aria-busy]="loading()">Order <bdi>1042</bdi> · three packages ready to ship</p>
      </div>
      <p class="loading-status" role="status">{{ loading() ? label + '…' : 'The shipment list is ready.' }}</p>
      <fieldset data-panel>
        <legend>Register three shipments and track progress</legend>
        <button type="button" app-button variant="secondary" data-action="advance" (click)="advance()">
          {{ completed() === null ? 'Start registering shipments' : completed() === total ? 'Restart registration' : 'Register one shipment' }}
        </button>
        <div class="progress-slot">@if (completed() !== null) {
          <baft-loading-bar label="Shipment registration progress" [value]="completed()" [max]="total" />
        }</div>
        <p class="loading-status" role="status">@if (completed() === null) {Registration has not started yet.} @else {
          {{ completed()?.toLocaleString('en') }} of {{ total.toLocaleString('en') }} shipments registered.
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
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&x(r,{className:"LoadingBarDemoComponent",filePath:"examples/docs-feedback/loading-bar.en.component.ts",lineNumber:50});export{r as LoadingBarDemoComponent};
