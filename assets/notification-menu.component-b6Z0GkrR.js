import{s as u,ɵ as v,j as b,a as o,b as l,d as s,c as r,f as p,e as g,t as k,h as y,V as w,C as h,i as C,m as N,n as M,o as D}from"./_dom_renderer-chunk-D3pxycAf.js";import{U as d,af as f}from"./exact-amount.directive-DsiAmuzb.js";const c=[{id:"shipment",title:"آمادهٔ تحویل به پیک",message:"سفارش ۱۰۲۸ تا ساعت ۱۴ در انبار کرج آمادهٔ تحویل است.",workspaceName:"ارسال",time:"۱۰:۳۰",isRead:!1},{id:"inventory",title:"موجودی چسب بسته‌بندی کم است",message:"تنها ۸ حلقه در انبار مرکزی باقی مانده است.",workspaceName:"انبار",time:"۰۹:۱۵",isRead:!1},{id:"payment",title:"پرداخت سفارش تأیید شد",message:"پرداخت سفارش ۱۰۳۴ ثبت شد و سفارش به صف بسته‌بندی رفت.",workspaceName:"فروش",time:"دیروز",isRead:!0}];class i{items=u(c,...ngDevMode?[{debugName:"items"}]:[]);status=u("انتخاب هر اعلان، همان اعلان را در این نمونه خوانده‌شده می‌کند.",...ngDevMode?[{debugName:"status"}]:[]);select(n){this.items.update(t=>t.map(e=>e.id===n.id?{...e,isRead:!0}:e)),this.status.set(`اعلان «${n.title}» خوانده شد.`)}markAllRead(n){n.querySelector("summary")?.focus(),this.items.update(t=>t.map(e=>({...e,isRead:!0}))),this.status.set("همهٔ اعلان‌های نمونه خوانده شدند.")}reset(){this.items.set(c),this.status.set("وضعیت اولیهٔ اعلان‌های نمونه برگشت.")}static ɵfac=function(t){return new(t||i)};static ɵcmp=v({type:i,selectors:[["app-notification-menu-demo"]],hostAttrs:["lang","fa","dir","rtl"],decls:7,vars:2,consts:[["menu",""],[3,"selectItem","markAllRead","items"],["role","status"],["app-button","","variant","secondary",3,"click"]],template:function(t,e){if(t&1){const _=b();o(0,"div",null,0)(2,"app-notification-menu",1),l("selectItem",function(a){return e.select(a)})("markAllRead",function(){N(_);const a=M(1);return D(e.markAllRead(a))}),s()(),o(3,"p",2),r(4),s(),o(5,"button",3),l("click",function(){return e.reset()}),r(6,"بازنشانی اعلان‌ها"),s()}t&2&&(p(2),g("items",e.items()),p(2),k(e.status()))},dependencies:[d,f],styles:[`
    app-notification-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-notification-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-notification-menu-demo .ui-nav :is(summary, button) { min-block-size: var(--ui-control-touch); }
    app-notification-menu-demo .ui-nav summary { align-content: center; }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&y(i,[{type:h,args:[{selector:"app-notification-menu-demo",standalone:!0,imports:[d,f],host:{lang:"fa",dir:"rtl"},encapsulation:w.None,template:`
    <div #menu>
      <app-notification-menu [items]="items()" (selectItem)="select($event)" (markAllRead)="markAllRead(menu)" />
    </div>
    <p role="status">{{ status() }}</p>
    <button app-button variant="secondary" (click)="reset()">بازنشانی اعلان‌ها</button>
  `,styles:[`
    app-notification-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-notification-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-notification-menu-demo .ui-nav :is(summary, button) { min-block-size: var(--ui-control-touch); }
    app-notification-menu-demo .ui-nav summary { align-content: center; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&C(i,{className:"NotificationMenuDemoComponent",filePath:"examples/docs-navigation/notification-menu.component.ts",lineNumber:34});export{i as NotificationMenuDemoComponent};
