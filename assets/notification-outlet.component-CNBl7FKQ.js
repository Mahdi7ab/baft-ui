import{b as c,v as r,E as i,s as x,e as y,f as w,b3 as _,a0 as C,h as a,A as l,k as o,B as m,U as h,n as z,P as B,a3 as k,p as D,q as E,a as N,cy as F,r as q,t as M,V as p}from"./_dom_renderer-chunk-CbJWs_D5.js";import{a8 as d,a9 as v,k as b}from"./exact-amount.directive-By-NOZIr.js";const O=["outlet"],S=["successButton"],A=["warningButton"];class u{queue=c(d);outlet=r.required("outlet");successButton=r.required("successButton",{read:i});warningButton=r.required("warningButton",{read:i});result=x("",...ngDevMode?[{debugName:"result"}]:[]);constructor(){const n=c(_),e=c(C);y(()=>{const t=this.outlet().nativeElement;e.onDestroy(n.listen(t,"click",s=>{const f=(s.target instanceof Element?s.target.closest("button"):null)?.closest(".bf-notice"),g=t.getRootNode();f?.contains(g.activeElement)&&(f.dataset.variant==="warning"?this.warningButton:this.successButton)().nativeElement.focus()},{capture:!0}))})}push(n){this.result.set(""),n==="success"?this.queue.notify("نشانی تحویل در سفارش به‌روز شد.",{variant:n,title:"تغییرات ذخیره شد",duration:0}):this.queue.notify("برای فرستادن تغییرات به انبار دوباره تلاش کنید.",{variant:n,title:"همگام‌سازی انجام نشد",duration:0,action:{label:"تلاش دوباره",run:()=>this.result.set("همگام‌سازی سفارش در تلاش دوم انجام شد.")}})}static ɵfac=function(e){return new(e||u)};static ɵcmp=w({type:u,selectors:[["app-docs-notification-outlet-demo"]],viewQuery:function(e,t){e&1&&D(t.outlet,O,5)(t.successButton,S,5,i)(t.warningButton,A,5,i),e&2&&E(3)},features:[k([d])],decls:15,vars:1,consts:[["successButton",""],["warningButton",""],["outlet",""],["lang","fa","dir","rtl","data-example","notification-outlet"],[1,"demo-notification-actions"],["app-button","","type","button","variant","secondary","size","lg","data-notification-push","success",3,"click"],["app-button","","type","button","variant","secondary","size","lg","data-notification-push","warning",3,"click"],["role","status","data-notification-result",""]],template:function(e,t){e&1&&(a(0,"div",3)(1,"p"),l(2,"پیام‌های ذخیره و همگام‌سازی فقط در این جایگاه نمایش داده می‌شوند."),o(),a(3,"div",4)(4,"button",5,0),m("click",function(){return t.push("success")}),l(6,"افزودن پیام موفقیت"),o(),a(7,"button",6,1),m("click",function(){return t.push("warning")}),l(9,"افزودن پیام هشدار"),o()(),a(10,"div",null,2),h(12,"baft-notification-outlet"),o(),a(13,"p",7),l(14),o()()),e&2&&(z(14),B(t.result()))},dependencies:[v,b],styles:[`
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
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&N(u,[{type:q,args:[{selector:"app-docs-notification-outlet-demo",standalone:!0,imports:[v,b],providers:[d],encapsulation:F.None,template:`
    <div lang="fa" dir="rtl" data-example="notification-outlet">
      <p>پیام‌های ذخیره و همگام‌سازی فقط در این جایگاه نمایش داده می‌شوند.</p>
      <div class="demo-notification-actions">
        <button #successButton app-button type="button" variant="secondary" size="lg" data-notification-push="success"
          (click)="push('success')">افزودن پیام موفقیت</button>
        <button #warningButton app-button type="button" variant="secondary" size="lg" data-notification-push="warning"
          (click)="push('warning')">افزودن پیام هشدار</button>
      </div>
      <div #outlet>
        <baft-notification-outlet />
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
  `]}]}],()=>[],{outlet:[{type:p,args:["outlet",{isSignal:!0}]}],successButton:[{type:p,args:["successButton",{read:i,isSignal:!0}]}],warningButton:[{type:p,args:["warningButton",{read:i,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&M(u,{className:"NotificationOutletDemo",filePath:"examples/docs-feedback/notification-outlet.component.ts",lineNumber:51});export{u as NotificationOutletDemo};
