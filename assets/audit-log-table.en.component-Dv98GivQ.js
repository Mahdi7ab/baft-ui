import{s as c,f,O as w,h as o,k as s,m as a,n as m,G as _,p as i,H as r,r as y,a as x,V as k,y as M,z,P as p,$ as u,Q as g}from"./_dom_renderer-chunk-BDgSXz_Y.js";import{A as v}from"./exact-amount.directive-DOyq8uQ9.js";class n{showLevel=c(!1,...ngDevMode?[{debugName:"showLevel"}]:[]);managementMode=c(!1,...ngDevMode?[{debugName:"managementMode"}]:[]);entries=[{id:3,actorDisplayName:"",action:"Sync shipment status",httpMethod:"POST",route:"/shipments/sync",occurredAt:"2025-04-09T07:25:00Z",level:"error",workspaceName:"Shipping operations",statusCode:503,durationMilliseconds:1240},{id:2,actorDisplayName:"Narges Ahmadi",action:"Request shipment cancellation",httpMethod:"PATCH",route:"/shipments/1028",occurredAt:"2025-04-09T07:05:00Z",level:"warning",workshopName:"Thread and Pattern",statusCode:409,durationMilliseconds:180},{id:1,actorDisplayName:"Saman Karimi",action:"Create order",httpMethod:"POST",route:"/orders",occurredAt:"2025-04-09T06:40:00Z",level:"info",storeName:"Baft House",statusCode:201,durationMilliseconds:240}];static ɵfac=function(t){return new(t||n)};static ɵcmp=f({type:n,selectors:[["app-audit-log-table-example"]],hostAttrs:[2,"display","block","min-inline-size","0"],decls:14,vars:6,consts:[["level",""],["management",""],["lang","en","dir","ltr",2,"min-inline-size","0"],[1,"docs-audit-options"],["type","checkbox",3,"change","checked"],["role","region","aria-label","Scrollable audit log","tabindex","0",1,"docs-audit-scroll"],["locale","en",3,"entries","showLevel","managementMode"]],template:function(t,e){if(t&1){const d=w();o(0,"div",2)(1,"p"),s(2,"Use the options below to show the event level or the workspace, outcome, and duration of each request."),a(),o(3,"div",3)(4,"label")(5,"input",4,0),m("change",function(){p(d);const l=u(6);return g(e.showLevel.set(l.checked))}),a(),s(7,"Show event level"),a(),o(8,"label")(9,"input",4,1),m("change",function(){p(d);const l=u(10);return g(e.managementMode.set(l.checked))}),a(),s(11,"Show management details"),a()(),o(12,"div",5),_(13,"app-audit-log-table",6),a()()}t&2&&(i(5),r("checked",e.showLevel()),i(4),r("checked",e.managementMode()),i(3),y("data-management",e.managementMode()),i(),r("entries",e.entries)("showLevel",e.showLevel())("managementMode",e.managementMode()))},dependencies:[v],styles:[`
    .docs-audit-options { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-4); margin-block-end: var(--ui-space-3); }
    .docs-audit-options label { display: inline-flex; align-items: center; gap: var(--ui-space-2); min-inline-size: 0; max-inline-size: 100%; overflow-wrap: anywhere; min-block-size: var(--ui-control-touch); cursor: pointer; }
    .docs-audit-options input { margin: 0; accent-color: var(--ui-primary); }
    .docs-audit-options input:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
    .docs-audit-scroll { max-inline-size: 100%; max-block-size: min(32rem, 65vh); overflow: auto; }
    .docs-audit-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
    .docs-audit-scroll .baft-pattern-audit { overflow: visible; max-block-size: none; }
    .docs-audit-scroll table { min-inline-size: 23rem; }
    .docs-audit-scroll[data-management='true'] table { min-inline-size: 38rem; }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&x(n,[{type:M,args:[{selector:"app-audit-log-table-example",standalone:!0,imports:[v],host:{style:"display: block; min-inline-size: 0"},encapsulation:k.None,template:`
    <div lang="en" dir="ltr" style="min-inline-size: 0">
      <p>Use the options below to show the event level or the workspace, outcome, and duration of each request.</p>
      <div class="docs-audit-options">
        <label><input type="checkbox" #level [checked]="showLevel()" (change)="showLevel.set(level.checked)" />Show event level</label>
        <label><input type="checkbox" #management [checked]="managementMode()" (change)="managementMode.set(management.checked)" />Show management details</label>
      </div>
      <div class="docs-audit-scroll" role="region" aria-label="Scrollable audit log" tabindex="0" [attr.data-management]="managementMode()">
        <app-audit-log-table locale="en" [entries]="entries" [showLevel]="showLevel()" [managementMode]="managementMode()" />
      </div>
    </div>
  `,styles:[`
    .docs-audit-options { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-4); margin-block-end: var(--ui-space-3); }
    .docs-audit-options label { display: inline-flex; align-items: center; gap: var(--ui-space-2); min-inline-size: 0; max-inline-size: 100%; overflow-wrap: anywhere; min-block-size: var(--ui-control-touch); cursor: pointer; }
    .docs-audit-options input { margin: 0; accent-color: var(--ui-primary); }
    .docs-audit-options input:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
    .docs-audit-scroll { max-inline-size: 100%; max-block-size: min(32rem, 65vh); overflow: auto; }
    .docs-audit-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
    .docs-audit-scroll .baft-pattern-audit { overflow: visible; max-block-size: none; }
    .docs-audit-scroll table { min-inline-size: 23rem; }
    .docs-audit-scroll[data-management='true'] table { min-inline-size: 38rem; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&z(n,{className:"AuditLogTableExampleComponent",filePath:"examples/docs-data/audit-log-table.en.component.ts",lineNumber:36});export{n as AuditLogTableExampleComponent};
