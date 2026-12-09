import{a0 as l,k as p}from"./exact-amount.directive-By-NOZIr.js";import{s as c,f as g,h as t,B as d,A as n,k as i,m as y,n as o,M as u,O as v,a as f,r as k,t as _}from"./_dom_renderer-chunk-CbJWs_D5.js";class s{busy=c(!1,...ngDevMode?[{debugName:"busy"}]:[]);checked=c(!1,...ngDevMode?[{debugName:"checked"}]:[]);toggle(r){r.currentTarget instanceof HTMLButtonElement&&r.currentTarget.focus(),this.busy.update(e=>!e)}static ɵfac=function(e){return new(e||s)};static ɵcmp=g({type:s,selectors:[["app-docs-busy-indicator-demo"]],decls:14,vars:4,consts:[["lang","en","dir","ltr","data-example","busy-indicator","data-demo","busy-indicator"],["app-button","","variant","secondary","size","lg","data-action","toggle",3,"click"],["data-panel",""],["label","Preparing labels…",3,"busy"],[1,"shipment-actions"],["app-button","","variant","secondary","size","lg","data-action","check",3,"click"],["role","status",1,"review-result"]],template:function(e,a){e&1&&(t(0,"div",0)(1,"button",1),d("click",function(b){return a.toggle(b)}),n(2),i(),t(3,"div",2)(4,"baft-busy-indicator",3)(5,"div",4)(6,"p"),n(7,"Packages for order "),t(8,"bdi"),n(9,"1042"),i()(),t(10,"button",5),d("click",function(){return a.checked.set(!0)}),n(11," Check packages "),i()()()(),t(12,"p",6),n(13),i()()),e&2&&(y("data-state",a.busy()?"busy":"idle"),o(2),u(" ",a.busy()?"Finish sample processing":"Start sample processing"," "),o(2),v("busy",a.busy()),o(9),u(" ",a.checked()?"All three packages are ready for courier pickup.":"This check only runs on the sample order."," "))},dependencies:[l,p],styles:[`[data-panel][_ngcontent-%COMP%] {
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface);
    }
    .shipment-actions[_ngcontent-%COMP%] { padding: var(--ui-space-3) var(--ui-space-4); }
    .shipment-actions[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0 0 var(--ui-space-2); }
    .review-result[_ngcontent-%COMP%] { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }`]})}(typeof ngDevMode>"u"||ngDevMode)&&f(s,[{type:k,args:[{selector:"app-docs-busy-indicator-demo",standalone:!0,imports:[l,p],template:`
    <div lang="en" dir="ltr" data-example="busy-indicator" data-demo="busy-indicator" [attr.data-state]="busy() ? 'busy' : 'idle'">
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle($event)">
        {{ busy() ? 'Finish sample processing' : 'Start sample processing' }}
      </button>
      <div data-panel>
        <baft-busy-indicator [busy]="busy()" label="Preparing labels…">
          <div class="shipment-actions">
            <p>Packages for order <bdi>1042</bdi></p>
            <button app-button variant="secondary" size="lg" data-action="check" (click)="checked.set(true)">
              Check packages
            </button>
          </div>
        </baft-busy-indicator>
      </div>
      <p class="review-result" role="status">
        {{ checked() ? 'All three packages are ready for courier pickup.' : 'This check only runs on the sample order.' }}
      </p>
    </div>
  `,styles:[`
    [data-panel] {
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface);
    }
    .shipment-actions { padding: var(--ui-space-3) var(--ui-space-4); }
    .shipment-actions p { margin: 0 0 var(--ui-space-2); }
    .review-result { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&_(s,{className:"BusyIndicatorDemoComponent",filePath:"examples/docs-feedback/busy-indicator.en.component.ts",lineNumber:40});export{s as BusyIndicatorDemoComponent};
