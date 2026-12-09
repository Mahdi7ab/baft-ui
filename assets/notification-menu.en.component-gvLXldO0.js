import{s as l,f as k,z as v,h as o,B as m,k as s,A as u,n as c,O as b,P as y,a as g,cy as h,r as w,t as N,F as M,X as R,G as A}from"./_dom_renderer-chunk-CbJWs_D5.js";import{k as d,at as f}from"./exact-amount.directive-By-NOZIr.js";const p=[{id:"shipment",title:"Ready for courier pickup",message:"Order 1028 is ready for pickup at the Karaj warehouse until 14:00.",workspaceName:"Shipping",time:"10:30",isRead:!1},{id:"inventory",title:"Packing tape is running low",message:"Only 8 rolls remain in the central warehouse.",workspaceName:"Warehouse",time:"09:15",isRead:!1},{id:"payment",title:"Order payment confirmed",message:"Payment for order 1034 was recorded and the order moved to the packing queue.",workspaceName:"Sales",time:"Yesterday",isRead:!0}];class a{items=l(p,...ngDevMode?[{debugName:"items"}]:[]);status=l("Select a notification to mark it as read in this example.",...ngDevMode?[{debugName:"status"}]:[]);select(n){this.items.update(t=>t.map(e=>e.id===n.id?{...e,isRead:!0}:e)),this.status.set(`Marked as read: ${n.title}.`)}markAllRead(n){n.querySelector("summary")?.focus(),this.items.update(t=>t.map(e=>({...e,isRead:!0}))),this.status.set("All sample notifications are marked as read.")}reset(){this.items.set(p),this.status.set("Sample notifications were reset.")}static ɵfac=function(t){return new(t||a)};static ɵcmp=k({type:a,selectors:[["app-notification-menu-demo"]],hostAttrs:["lang","en","dir","ltr"],decls:7,vars:2,consts:[["menu",""],["title","Notifications","markAllLabel","Mark all as read","unreadLabel","Unread","emptyLabel","No notifications","loadingLabel","Loading…",3,"selectItem","markAllRead","items"],["role","status"],["app-button","","variant","secondary",3,"click"]],template:function(t,e){if(t&1){const _=v();o(0,"div",null,0)(2,"app-notification-menu",1),m("selectItem",function(i){return e.select(i)})("markAllRead",function(){M(_);const i=R(1);return A(e.markAllRead(i))}),s()(),o(3,"p",2),u(4),s(),o(5,"button",3),m("click",function(){return e.reset()}),u(6,"Reset notifications"),s()}t&2&&(c(2),b("items",e.items()),c(2),y(e.status()))},dependencies:[d,f],styles:[`
    app-notification-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-notification-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-notification-menu-demo .ui-nav :is(summary, button) { min-block-size: var(--ui-control-touch); }
    app-notification-menu-demo .ui-nav summary { align-content: center; }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&g(a,[{type:w,args:[{selector:"app-notification-menu-demo",standalone:!0,imports:[d,f],host:{lang:"en",dir:"ltr"},encapsulation:h.None,template:`
    <div #menu>
      <app-notification-menu title="Notifications" markAllLabel="Mark all as read" unreadLabel="Unread"
        emptyLabel="No notifications" loadingLabel="Loading…" [items]="items()" (selectItem)="select($event)" (markAllRead)="markAllRead(menu)" />
    </div>
    <p role="status">{{ status() }}</p>
    <button app-button variant="secondary" (click)="reset()">Reset notifications</button>
  `,styles:[`
    app-notification-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-notification-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-notification-menu-demo .ui-nav :is(summary, button) { min-block-size: var(--ui-control-touch); }
    app-notification-menu-demo .ui-nav summary { align-content: center; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&N(a,{className:"NotificationMenuDemoComponent",filePath:"examples/docs-navigation/notification-menu.en.component.ts",lineNumber:35});export{a as NotificationMenuDemoComponent};
