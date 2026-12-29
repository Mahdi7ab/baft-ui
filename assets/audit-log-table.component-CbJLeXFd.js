import{s as d,f as h,O as f,h as t,k as s,m as a,n as c,G as _,p as u,H as l,r as w,a as y,V as x,y as M,z as k,P as m,$ as p,Q as C}from"./_dom_renderer-chunk-B3N5YBgk.js";import{A as g}from"./exact-amount.directive-c7NhbtHQ.js";class n{showLevel=d(!1,...ngDevMode?[{debugName:"showLevel"}]:[]);managementMode=d(!1,...ngDevMode?[{debugName:"managementMode"}]:[]);entries=[{id:3,actorDisplayName:"",action:"همگام‌سازی وضعیت ارسال",httpMethod:"POST",route:"/shipments/sync",occurredAt:"2025-04-09T07:25:00Z",level:"error",workspaceName:"عملیات ارسال",statusCode:503,durationMilliseconds:1240},{id:2,actorDisplayName:"نرگس احمدی",action:"درخواست لغو ارسال",httpMethod:"PATCH",route:"/shipments/1028",occurredAt:"2025-04-09T07:05:00Z",level:"warning",workshopName:"نخ و نقش",statusCode:409,durationMilliseconds:180},{id:1,actorDisplayName:"سامان کریمی",action:"ثبت سفارش",httpMethod:"POST",route:"/orders",occurredAt:"2025-04-09T06:40:00Z",level:"info",storeName:"خانهٔ بافت",statusCode:201,durationMilliseconds:240}];static ɵfac=function(i){return new(i||n)};static ɵcmp=h({type:n,selectors:[["app-audit-log-table-example"]],hostAttrs:[2,"display","block","min-inline-size","0"],decls:14,vars:6,consts:[["level",""],["management",""],["lang","fa","dir","rtl",2,"min-inline-size","0"],[1,"docs-audit-options"],["type","checkbox",3,"change","checked"],["role","region","aria-label","ناحیهٔ پیمایش سوابق تغییرات","tabindex","0",1,"docs-audit-scroll"],[3,"entries","showLevel","managementMode"]],template:function(i,e){if(i&1){const r=f();t(0,"div",2)(1,"p"),s(2,"با گزینه‌های زیر، سطح رویداد یا فضای کاری، نتیجه و مدت اجرای هر درخواست را در جدول ببینید."),a(),t(3,"div",3)(4,"label")(5,"input",4,0),c("change",function(){m(r);const o=p(6);return C(e.showLevel.set(o.checked))}),a(),s(7,"نمایش سطح رویداد"),a(),t(8,"label")(9,"input",4,1),c("change",function(){m(r);const o=p(10);return C(e.managementMode.set(o.checked))}),a(),s(11,"نمایش جزئیات مدیریتی"),a()(),t(12,"div",5),_(13,"app-audit-log-table",6),a()()}i&2&&(u(5),l("checked",e.showLevel()),u(4),l("checked",e.managementMode()),u(3),w("data-management",e.managementMode()),u(),l("entries",e.entries)("showLevel",e.showLevel())("managementMode",e.managementMode()))},dependencies:[g],styles:[`
    .docs-audit-options { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-4); margin-block-end: var(--ui-space-3); }
    .docs-audit-options label { display: inline-flex; align-items: center; gap: var(--ui-space-2); min-inline-size: 0; max-inline-size: 100%; overflow-wrap: anywhere; min-block-size: var(--ui-control-touch); cursor: pointer; }
    .docs-audit-options input { margin: 0; accent-color: var(--ui-primary); }
    .docs-audit-options input:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
    .docs-audit-scroll { max-inline-size: 100%; max-block-size: min(32rem, 65vh); overflow: auto; }
    .docs-audit-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
    .docs-audit-scroll .baft-pattern-audit { overflow: visible; max-block-size: none; }
    .docs-audit-scroll table { min-inline-size: 23rem; }
    .docs-audit-scroll[data-management='true'] table { min-inline-size: 38rem; }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&y(n,[{type:M,args:[{selector:"app-audit-log-table-example",standalone:!0,imports:[g],host:{style:"display: block; min-inline-size: 0"},encapsulation:x.None,template:`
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
    .docs-audit-options label { display: inline-flex; align-items: center; gap: var(--ui-space-2); min-inline-size: 0; max-inline-size: 100%; overflow-wrap: anywhere; min-block-size: var(--ui-control-touch); cursor: pointer; }
    .docs-audit-options input { margin: 0; accent-color: var(--ui-primary); }
    .docs-audit-options input:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
    .docs-audit-scroll { max-inline-size: 100%; max-block-size: min(32rem, 65vh); overflow: auto; }
    .docs-audit-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
    .docs-audit-scroll .baft-pattern-audit { overflow: visible; max-block-size: none; }
    .docs-audit-scroll table { min-inline-size: 23rem; }
    .docs-audit-scroll[data-management='true'] table { min-inline-size: 38rem; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&k(n,{className:"AuditLogTableExampleComponent",filePath:"examples/docs-data/audit-log-table.component.ts",lineNumber:36});export{n as AuditLogTableExampleComponent};
