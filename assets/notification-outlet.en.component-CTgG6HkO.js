import{b as c,v as r,E as i,s as y,e as x,f as h,b3 as w,a0 as _,h as a,A as u,k as o,B as m,U as z,n as B,P as k,a3 as D,p as N,q as C,a as S,cy as q,r as E,t as T,V as p}from"./_dom_renderer-chunk-CbJWs_D5.js";import{a8 as d,a9 as g,k as v}from"./exact-amount.directive-By-NOZIr.js";const A=["outlet"],M=["successButton"],O=["warningButton"];class s{queue=c(d);outlet=r.required("outlet");successButton=r.required("successButton",{read:i});warningButton=r.required("warningButton",{read:i});result=y("",...ngDevMode?[{debugName:"result"}]:[]);constructor(){const n=c(w),e=c(_);x(()=>{const t=this.outlet().nativeElement;e.onDestroy(n.listen(t,"click",l=>{const f=(l.target instanceof Element?l.target.closest("button"):null)?.closest(".bf-notice"),b=t.getRootNode();f?.contains(b.activeElement)&&(f.dataset.variant==="warning"?this.warningButton:this.successButton)().nativeElement.focus()},{capture:!0}))})}push(n){this.result.set(""),n==="success"?this.queue.notify("The delivery address on the order was updated.",{variant:n,title:"Changes saved",duration:0}):this.queue.notify("Try again to send the changes to the warehouse.",{variant:n,title:"Sync failed",duration:0,action:{label:"Retry",run:()=>this.result.set("The order synced on the second attempt.")}})}static ɵfac=function(e){return new(e||s)};static ɵcmp=h({type:s,selectors:[["app-docs-notification-outlet-demo"]],viewQuery:function(e,t){e&1&&N(t.outlet,A,5)(t.successButton,M,5,i)(t.warningButton,O,5,i),e&2&&C(3)},features:[D([d])],decls:15,vars:1,consts:[["successButton",""],["warningButton",""],["outlet",""],["lang","en","dir","ltr","data-example","notification-outlet"],[1,"demo-notification-actions"],["app-button","","type","button","variant","secondary","size","lg","data-notification-push","success",3,"click"],["app-button","","type","button","variant","secondary","size","lg","data-notification-push","warning",3,"click"],["dismissLabel","Dismiss"],["role","status","data-notification-result",""]],template:function(e,t){e&1&&(a(0,"div",3)(1,"p"),u(2,"Save and sync messages appear only in this outlet."),o(),a(3,"div",4)(4,"button",5,0),m("click",function(){return t.push("success")}),u(6,"Add success message"),o(),a(7,"button",6,1),m("click",function(){return t.push("warning")}),u(9,"Add warning message"),o()(),a(10,"div",null,2),z(12,"baft-notification-outlet",7),o(),a(13,"p",8),u(14),o()()),e&2&&(B(14),k(t.result()))},dependencies:[g,v],styles:[`
    [data-example="notification-outlet"] {
      display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;
    }
    [data-example="notification-outlet"] p { margin: 0; }
    [data-example="notification-outlet"] .demo-notification-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
    /* Keep the demo outlet in flow instead of overlaying its host page. */
    [data-example="notification-outlet"] .bf-notice-outlet {
      position: static; z-index: auto; inline-size: 100%; max-block-size: none; overflow: visible; pointer-events: auto;
    }
    [data-example="notification-outlet"] .bf-notice-outlet:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
    [data-example="notification-outlet"] .bf-notice { flex-wrap: wrap; }
    [data-example="notification-outlet"] .bf-notice > div { flex: 1 1 13rem; }
    [data-example="notification-outlet"] .bf-notice button {
      min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);
      max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;
    }
    [data-example="notification-outlet"] .bf-notice button:last-child { margin-inline-start: auto; }
    [data-example="notification-outlet"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
    [data-example="notification-outlet"] [role="status"] { color: var(--ui-text-muted); }
    [data-example="notification-outlet"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&S(s,[{type:E,args:[{selector:"app-docs-notification-outlet-demo",standalone:!0,imports:[g,v],providers:[d],encapsulation:q.None,template:`
    <div lang="en" dir="ltr" data-example="notification-outlet">
      <p>Save and sync messages appear only in this outlet.</p>
      <div class="demo-notification-actions">
        <button #successButton app-button type="button" variant="secondary" size="lg" data-notification-push="success"
          (click)="push('success')">Add success message</button>
        <button #warningButton app-button type="button" variant="secondary" size="lg" data-notification-push="warning"
          (click)="push('warning')">Add warning message</button>
      </div>
      <div #outlet>
        <baft-notification-outlet dismissLabel="Dismiss" />
      </div>
      <p role="status" data-notification-result>{{ result() }}</p>
    </div>
  `,styles:[`
    [data-example="notification-outlet"] {
      display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;
    }
    [data-example="notification-outlet"] p { margin: 0; }
    [data-example="notification-outlet"] .demo-notification-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
    /* Keep the demo outlet in flow instead of overlaying its host page. */
    [data-example="notification-outlet"] .bf-notice-outlet {
      position: static; z-index: auto; inline-size: 100%; max-block-size: none; overflow: visible; pointer-events: auto;
    }
    [data-example="notification-outlet"] .bf-notice-outlet:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
    [data-example="notification-outlet"] .bf-notice { flex-wrap: wrap; }
    [data-example="notification-outlet"] .bf-notice > div { flex: 1 1 13rem; }
    [data-example="notification-outlet"] .bf-notice button {
      min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);
      max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;
    }
    [data-example="notification-outlet"] .bf-notice button:last-child { margin-inline-start: auto; }
    [data-example="notification-outlet"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
    [data-example="notification-outlet"] [role="status"] { color: var(--ui-text-muted); }
    [data-example="notification-outlet"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
  `]}]}],()=>[],{outlet:[{type:p,args:["outlet",{isSignal:!0}]}],successButton:[{type:p,args:["successButton",{read:i,isSignal:!0}]}],warningButton:[{type:p,args:["warningButton",{read:i,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&T(s,{className:"NotificationOutletDemo",filePath:"examples/docs-feedback/notification-outlet.en.component.ts",lineNumber:51});export{s as NotificationOutletDemo};
