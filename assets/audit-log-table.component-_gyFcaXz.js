import{s as d,f as h,z as f,h as i,A as s,k as a,B as c,U as _,n as u,O as l,m as y,a as w,cy as x,r as M,t as k,F as m,X as p,G as C}from"./_dom_renderer-chunk-CbJWs_D5.js";import{A as g}from"./exact-amount.directive-By-NOZIr.js";class n{showLevel=d(!1,...ngDevMode?[{debugName:"showLevel"}]:[]);managementMode=d(!1,...ngDevMode?[{debugName:"managementMode"}]:[]);entries=[{id:3,actorDisplayName:"",action:"همگام‌سازی وضعیت ارسال",httpMethod:"POST",route:"/shipments/sync",occurredAt:"2025-04-09T07:25:00Z",level:"error",workspaceName:"عملیات ارسال",statusCode:503,durationMilliseconds:1240},{id:2,actorDisplayName:"نرگس احمدی",action:"درخواست لغو ارسال",httpMethod:"PATCH",route:"/shipments/1028",occurredAt:"2025-04-09T07:05:00Z",level:"warning",workshopName:"نخ و نقش",statusCode:409,durationMilliseconds:180},{id:1,actorDisplayName:"سامان کریمی",action:"ثبت سفارش",httpMethod:"POST",route:"/orders",occurredAt:"2025-04-09T06:40:00Z",level:"info",storeName:"خانهٔ بافت",statusCode:201,durationMilliseconds:240}];static ɵfac=function(t){return new(t||n)};static ɵcmp=h({type:n,selectors:[["app-audit-log-table-example"]],hostAttrs:[2,"display","block","min-inline-size","0"],decls:14,vars:6,consts:[["level",""],["management",""],["lang","fa","dir","rtl",2,"min-inline-size","0"],[1,"docs-audit-options"],["type","checkbox",3,"change","checked"],["role","region","aria-label","ناحیهٔ پیمایش سوابق تغییرات","tabindex","0",1,"docs-audit-scroll"],[3,"entries","showLevel","managementMode"]],template:function(t,e){if(t&1){const r=f();i(0,"div",2)(1,"p"),s(2,"با گزینه‌های زیر، سطح رویداد یا فضای کاری، نتیجه و مدت اجرای هر درخواست را در جدول ببینید."),a(),i(3,"div",3)(4,"label")(5,"input",4,0),c("change",function(){m(r);const o=p(6);return C(e.showLevel.set(o.checked))}),a(),s(7,"نمایش سطح رویداد"),a(),i(8,"label")(9,"input",4,1),c("change",function(){m(r);const o=p(10);return C(e.managementMode.set(o.checked))}),a(),s(11,"نمایش جزئیات مدیریتی"),a()(),i(12,"div",5),_(13,"app-audit-log-table",6),a()()}t&2&&(u(5),l("checked",e.showLevel()),u(4),l("checked",e.managementMode()),u(3),y("data-management",e.managementMode()),u(),l("entries",e.entries)("showLevel",e.showLevel())("managementMode",e.managementMode()))},dependencies:[g],styles:[`
    .docs-audit-options { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-4); margin-block-end: var(--ui-space-3); }
    .docs-audit-options label { display: inline-flex; align-items: center; gap: var(--ui-space-2); min-block-size: var(--ui-control-touch); cursor: pointer; }
    .docs-audit-options input { margin: 0; accent-color: var(--ui-primary); }
    .docs-audit-options input:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
    .docs-audit-scroll { max-inline-size: 100%; max-block-size: min(32rem, 65vh); overflow: auto; }
    .docs-audit-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
    .docs-audit-scroll .baft-pattern-audit { overflow: visible; max-block-size: none; }
    .docs-audit-scroll table { min-inline-size: 23rem; }
    .docs-audit-scroll[data-management='true'] table { min-inline-size: 38rem; }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&w(n,[{type:M,args:[{selector:"app-audit-log-table-example",standalone:!0,imports:[g],host:{style:"display: block; min-inline-size: 0"},encapsulation:x.None,template:`
    <div lang="fa" dir="rtl" style="min-inline-size: 0">
      <p>با گزینه‌های زیر، سطح رویداد یا فضای کاری، نتیجه و مدت اجرای هر درخواست را در جدول ببینید.</p>
      <div class="docs-audit-options">
        <label><input type="checkbox" #level [checked]="showLevel()" (change)="showLevel.set(level.checked)" />نمایش سطح رویداد</label>
        <label><input type="checkbox" #management [checked]="managementMode()" (change)="managementMode.set(management.checked)" />نمایش جزئیات مدیریتی</label>
      </div>
      <div class="docs-audit-scroll" role="region" aria-label="ناحیهٔ پیمایش سوابق تغییرات" tabindex="0" [attr.data-management]="managementMode()">
        <app-audit-log-table [entries]="entries" [showLevel]="showLevel()" [managementMode]="managementMode()" />
      </div>
    </div>
  `,styles:[`
    .docs-audit-options { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-4); margin-block-end: var(--ui-space-3); }
    .docs-audit-options label { display: inline-flex; align-items: center; gap: var(--ui-space-2); min-block-size: var(--ui-control-touch); cursor: pointer; }
    .docs-audit-options input { margin: 0; accent-color: var(--ui-primary); }
    .docs-audit-options input:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
    .docs-audit-scroll { max-inline-size: 100%; max-block-size: min(32rem, 65vh); overflow: auto; }
    .docs-audit-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
    .docs-audit-scroll .baft-pattern-audit { overflow: visible; max-block-size: none; }
    .docs-audit-scroll table { min-inline-size: 23rem; }
    .docs-audit-scroll[data-management='true'] table { min-inline-size: 38rem; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&k(n,{className:"AuditLogTableExampleComponent",filePath:"examples/docs-data/audit-log-table.component.ts",lineNumber:36});export{n as AuditLogTableExampleComponent};
