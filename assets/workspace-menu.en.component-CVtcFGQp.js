import{an as d}from"./exact-amount.directive-DsiAmuzb.js";import{s as v,ɵ as _,j as h,a as s,c as t,d as n,b as c,f as a,e as m,l as p,t as u,g as w,h as b,a3 as f,C as y,i as M,m as D,n as C,o as O}from"./_dom_renderer-chunk-D3pxycAf.js";const W={orders:{label:"Orders",summary:"Review orders awaiting dispatch planning."},shipments:{label:"Dispatch schedule",summary:"Review the delivery windows scheduled for the warehouses."},access:{label:"Manage access",summary:"Only users in the workspace manager role can see this sample view."}};class r{views=W;canManage=v(!1,...ngDevMode?[{debugName:"canManage"}]:[]);view=v("orders",...ngDevMode?[{debugName:"view"}]:[]);changeRole(o){this.canManage.set(o),!o&&this.view()==="access"&&this.view.set("orders")}static ɵfac=function(i){return new(i||r)};static ɵcmp=_({type:r,selectors:[["app-workspace-menu-demo"]],decls:19,vars:10,consts:[["role",""],["lang","en","dir","ltr","data-example","workspace-menu"],[1,"ui-nav"],[1,"workspace-role"],["type","checkbox",3,"change","checked"],["aria-label","Shipping Operations workspace options",1,"ui-nav-row"],["type","button","data-workspace-view","orders",3,"click"],["type","button","data-workspace-view","shipments",3,"click"],["type","button","data-workspace-view","access",3,"click","appWorkspaceMenu"],["role","status","data-example-status","workspace-view"]],template:function(i,e){if(i&1){const g=h();s(0,"div",1)(1,"p"),t(2,"Switching roles in the Shipping Operations workspace affects this example only. It does not enforce access control."),n(),s(3,"div",2)(4,"label",3)(5,"input",4,0),c("change",function(){D(g);const k=C(6);return O(e.changeRole(k.checked))}),n(),t(7," Workspace manager role "),n(),s(8,"nav",5)(9,"button",6),c("click",function(){return e.view.set("orders")}),t(10),n(),s(11,"button",7),c("click",function(){return e.view.set("shipments")}),t(12),n(),s(13,"button",8),c("click",function(){return e.view.set("access")}),t(14),n()(),s(15,"p",9)(16,"strong"),t(17),n(),t(18),n()()()}i&2&&(a(5),m("checked",e.canManage()),a(4),p("aria-current",e.view()==="orders"?"true":null),a(),u(e.views.orders.label),a(),p("aria-current",e.view()==="shipments"?"true":null),a(),u(e.views.shipments.label),a(),m("appWorkspaceMenu",e.canManage()),p("aria-current",e.view()==="access"?"true":null),a(),u(e.views.access.label),a(3),w("",e.views[e.view()].label,":"),a(),w(" ",e.views[e.view()].summary))},dependencies:[d],styles:[`.ui-nav[_ngcontent-%COMP%] { max-inline-size: 26rem; }
    .workspace-role[_ngcontent-%COMP%] {
      display: flex; align-items: center; gap: var(--ui-space-2);
      min-block-size: var(--ui-control-touch); cursor: pointer;
    }
    .workspace-role[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { margin: 0; accent-color: var(--ui-primary); }
    nav[_ngcontent-%COMP%] { justify-content: flex-start; }
    nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-block-size: var(--ui-control-touch); }
    button[aria-current="true"][_ngcontent-%COMP%] {
      border-color: var(--ui-primary); background: var(--ui-surface-muted); font-weight: 600;
    }`],changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&b(r,[{type:y,args:[{selector:"app-workspace-menu-demo",standalone:!0,imports:[d],changeDetection:f.OnPush,template:`
    <div lang="en" dir="ltr" data-example="workspace-menu">
      <p>Switching roles in the Shipping Operations workspace affects this example only. It does not enforce access control.</p>
      <div class="ui-nav">
        <label class="workspace-role">
          <input #role type="checkbox" [checked]="canManage()" (change)="changeRole(role.checked)" />
          Workspace manager role
        </label>
        <nav class="ui-nav-row" aria-label="Shipping Operations workspace options">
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
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&M(r,{className:"WorkspaceMenuDemo",filePath:"examples/docs-navigation/workspace-menu.en.component.ts",lineNumber:51});export{r as WorkspaceMenuDemo};
