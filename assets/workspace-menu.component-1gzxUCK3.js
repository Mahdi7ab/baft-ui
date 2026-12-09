import{aB as d}from"./exact-amount.directive-By-NOZIr.js";import{s as v,f as k,z as b,h as t,A as n,k as u,B as i,n as a,O as m,m as l,P as p,M as w,a as g,C as h,r as f,t as M,F as y,X as D,G as A}from"./_dom_renderer-chunk-CbJWs_D5.js";const P={orders:{label:"سفارش‌ها",summary:"سفارش‌های منتظر هماهنگی ارسال را مرور کنید."},shipments:{label:"برنامهٔ ارسال",summary:"بازه‌های تحویل ثبت‌شده برای انبارها را مرور کنید."},access:{label:"مدیریت دسترسی‌ها",summary:"این نمای نمونه فقط برای نقش مدیر فضای کاری نمایش داده می‌شود."}};class r{views=P;canManage=v(!1,...ngDevMode?[{debugName:"canManage"}]:[]);view=v("orders",...ngDevMode?[{debugName:"view"}]:[]);changeRole(s){this.canManage.set(s),!s&&this.view()==="access"&&this.view.set("orders")}static ɵfac=function(o){return new(o||r)};static ɵcmp=k({type:r,selectors:[["app-workspace-menu-demo"]],decls:19,vars:10,consts:[["role",""],["lang","fa","dir","rtl","data-example","workspace-menu"],[1,"ui-nav"],[1,"workspace-role"],["type","checkbox",3,"change","checked"],["aria-label","گزینه‌های فضای کاری عملیات ارسال",1,"ui-nav-row"],["type","button","data-workspace-view","orders",3,"click"],["type","button","data-workspace-view","shipments",3,"click"],["type","button","data-workspace-view","access",3,"click","appWorkspaceMenu"],["role","status","data-example-status","workspace-view"]],template:function(o,e){if(o&1){const C=b();t(0,"div",1)(1,"p"),n(2,"در فضای کاری «عملیات ارسال»، نقش مدیر فقط در همین نمونه تغییر می‌کند. این نمایش جایگزین کنترل دسترسی نیست."),u(),t(3,"div",2)(4,"label",3)(5,"input",4,0),i("change",function(){y(C);const _=D(6);return A(e.changeRole(_.checked))}),u(),n(7," نقش مدیر فضای کاری "),u(),t(8,"nav",5)(9,"button",6),i("click",function(){return e.view.set("orders")}),n(10),u(),t(11,"button",7),i("click",function(){return e.view.set("shipments")}),n(12),u(),t(13,"button",8),i("click",function(){return e.view.set("access")}),n(14),u()(),t(15,"p",9)(16,"strong"),n(17),u(),n(18),u()()()}o&2&&(a(5),m("checked",e.canManage()),a(4),l("aria-current",e.view()==="orders"?"true":null),a(),p(e.views.orders.label),a(),l("aria-current",e.view()==="shipments"?"true":null),a(),p(e.views.shipments.label),a(),m("appWorkspaceMenu",e.canManage()),l("aria-current",e.view()==="access"?"true":null),a(),p(e.views.access.label),a(3),w("",e.views[e.view()].label,":"),a(),w(" ",e.views[e.view()].summary))},dependencies:[d],styles:[`.ui-nav[_ngcontent-%COMP%] { max-inline-size: 26rem; }
    .workspace-role[_ngcontent-%COMP%] {
      display: flex; align-items: center; gap: var(--ui-space-2);
      min-block-size: var(--ui-control-touch); cursor: pointer;
    }
    .workspace-role[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { margin: 0; accent-color: var(--ui-primary); }
    nav[_ngcontent-%COMP%] { justify-content: flex-start; }
    nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-block-size: var(--ui-control-touch); }
    button[aria-current="true"][_ngcontent-%COMP%] {
      border-color: var(--ui-primary); background: var(--ui-surface-muted); font-weight: 600;
    }`],changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&g(r,[{type:f,args:[{selector:"app-workspace-menu-demo",standalone:!0,imports:[d],changeDetection:h.OnPush,template:`
    <div lang="fa" dir="rtl" data-example="workspace-menu">
      <p>در فضای کاری «عملیات ارسال»، نقش مدیر فقط در همین نمونه تغییر می‌کند. این نمایش جایگزین کنترل دسترسی نیست.</p>
      <div class="ui-nav">
        <label class="workspace-role">
          <input #role type="checkbox" [checked]="canManage()" (change)="changeRole(role.checked)" />
          نقش مدیر فضای کاری
        </label>
        <nav class="ui-nav-row" aria-label="گزینه‌های فضای کاری عملیات ارسال">
          <button type="button" data-workspace-view="orders" [attr.aria-current]="view() === 'orders' ? 'true' : null"
            (click)="view.set('orders')">{{ views.orders.label }}</button>
          <button type="button" data-workspace-view="shipments" [attr.aria-current]="view() === 'shipments' ? 'true' : null"
            (click)="view.set('shipments')">{{ views.shipments.label }}</button>
          <button type="button" data-workspace-view="access" [appWorkspaceMenu]="canManage()"
            [attr.aria-current]="view() === 'access' ? 'true' : null" (click)="view.set('access')">{{ views.access.label }}</button>
        </nav>
        <p role="status" data-example-status="workspace-view"><strong>{{ views[view()].label }}:</strong> {{ views[view()].summary }}</p>
      </div>
    </div>
  `,styles:[`
    .ui-nav { max-inline-size: 26rem; }
    .workspace-role {
      display: flex; align-items: center; gap: var(--ui-space-2);
      min-block-size: var(--ui-control-touch); cursor: pointer;
    }
    .workspace-role input { margin: 0; accent-color: var(--ui-primary); }
    nav { justify-content: flex-start; }
    nav button { min-block-size: var(--ui-control-touch); }
    button[aria-current="true"] {
      border-color: var(--ui-primary); background: var(--ui-surface-muted); font-weight: 600;
    }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&M(r,{className:"WorkspaceMenuDemo",filePath:"examples/docs-navigation/workspace-menu.component.ts",lineNumber:51});export{r as WorkspaceMenuDemo};
