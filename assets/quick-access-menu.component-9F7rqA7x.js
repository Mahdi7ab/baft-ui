import{s as g,f as v,z as b,h as t,B as d,k as s,A as c,j as w,n as l,O as C,o as y,a as A,cy as q,r as F,t as D,F as _,X as k,G as f}from"./_dom_renderer-chunk-CbJWs_D5.js";import{av as h}from"./exact-amount.directive-By-NOZIr.js";function x(o,e){o&1&&(c(0," کد رهگیری آزمایشی: "),t(1,"bdi",5),c(2,"BFT-1028"),s())}function M(o,e){o&1&&c(0," کد رهگیری را از منوی دسترسی سریع ببینید. ")}class i{static nextId=0;targetId=`quick-access-order-${i.nextId++}`;href=`#${this.targetId}`;shortcuts=[{id:"order",label:"خلاصهٔ سفارش",href:this.href},{id:"tracking",label:"نمایش کد رهگیری"},{id:"report",label:"گزارش مالی (در دسترس نیست)",disabled:!0}];showTracking=g(!1,...ngDevMode?[{debugName:"showTracking"}]:[]);followShortcut(e,u){e.type==="auxclick"&&e.button!==1||!(e.target instanceof Element)||e.target.closest("a")?.getAttribute("href")!==this.href||(e.preventDefault(),e.type==="click"&&u.focus())}runShortcut(e){e.id==="tracking"&&this.showTracking.set(!0)}static ɵfac=function(u){return new(u||i)};static ɵcmp=v({type:i,selectors:[["app-quick-access-menu-demo"]],hostAttrs:["lang","fa","dir","rtl"],decls:10,vars:3,consts:[["heading",""],[3,"click","auxclick"],[3,"action","items"],["tabindex","-1",3,"id"],["role","status"],["dir","ltr"]],template:function(u,n){if(u&1){const m=b();t(0,"div",1),d("click",function(a){_(m);const r=k(3);return f(n.followShortcut(a,r))})("auxclick",function(a){_(m);const r=k(3);return f(n.followShortcut(a,r))}),t(1,"app-quick-access-menu",2),d("action",function(a){return n.runShortcut(a)}),s()(),t(2,"h3",3,0),c(4,"خلاصهٔ سفارش آزمایشی"),s(),t(5,"p"),c(6,"سفارش ۱۰۲۸ برای مریم کیانی؛ در مسیر تحویل به کرج."),s(),t(7,"p",4),w(8,x,3,0)(9,M,1,0),s()}u&2&&(l(),C("items",n.shortcuts),l(),C("id",n.targetId),l(6),y(n.showTracking()?8:9))},dependencies:[h],styles:[`
    app-quick-access-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-quick-access-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-quick-access-menu-demo .ui-nav :is(summary, button, a) { min-block-size: var(--ui-control-touch); }
    app-quick-access-menu-demo .ui-nav :is(summary, a) { align-content: center; }
    app-quick-access-menu-demo .ui-nav button:disabled { cursor: default; }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&A(i,[{type:F,args:[{selector:"app-quick-access-menu-demo",standalone:!0,imports:[h],host:{lang:"fa",dir:"rtl"},encapsulation:q.None,template:`
    <div (click)="followShortcut($event, heading)" (auxclick)="followShortcut($event, heading)">
      <app-quick-access-menu [items]="shortcuts" (action)="runShortcut($event)" />
    </div>
    <h3 #heading [id]="targetId" tabindex="-1">خلاصهٔ سفارش آزمایشی</h3>
    <p>سفارش ۱۰۲۸ برای مریم کیانی؛ در مسیر تحویل به کرج.</p>
    <p role="status">
      @if (showTracking()) {
        کد رهگیری آزمایشی: <bdi dir="ltr">BFT-1028</bdi>
      } @else {
        کد رهگیری را از منوی دسترسی سریع ببینید.
      }
    </p>
  `,styles:[`
    app-quick-access-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-quick-access-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-quick-access-menu-demo .ui-nav :is(summary, button, a) { min-block-size: var(--ui-control-touch); }
    app-quick-access-menu-demo .ui-nav :is(summary, a) { align-content: center; }
    app-quick-access-menu-demo .ui-nav button:disabled { cursor: default; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&D(i,{className:"QuickAccessMenuDemoComponent",filePath:"examples/docs-navigation/quick-access-menu.component.ts",lineNumber:36});export{i as QuickAccessMenuDemoComponent};
