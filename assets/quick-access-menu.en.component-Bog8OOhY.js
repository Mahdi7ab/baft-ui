import{s as b,f as v,z as w,h as i,B as p,k as c,A as o,j as y,n as l,O as k,o as q,a as C,cy as M,r as S,t as x,F as _,X as f,G as h}from"./_dom_renderer-chunk-CbJWs_D5.js";import{av as g}from"./exact-amount.directive-By-NOZIr.js";function D(r,e){r&1&&(o(0," Sample tracking code: "),i(1,"bdi",5),o(2,"BFT-1028"),c())}function T(r,e){r&1&&o(0," Find the tracking code in Quick access. ")}class t{static nextId=0;targetId=`quick-access-order-${t.nextId++}`;href=`#${this.targetId}`;shortcuts=[{id:"order",label:"Order summary",href:this.href},{id:"tracking",label:"Show tracking code"},{id:"report",label:"Financial report (unavailable)",disabled:!0}];showTracking=b(!1,...ngDevMode?[{debugName:"showTracking"}]:[]);followShortcut(e,n){e.type==="auxclick"&&e.button!==1||!(e.target instanceof Element)||e.target.closest("a")?.getAttribute("href")!==this.href||(e.preventDefault(),e.type==="click"&&n.focus())}runShortcut(e){e.id==="tracking"&&this.showTracking.set(!0)}static ɵfac=function(n){return new(n||t)};static ɵcmp=v({type:t,selectors:[["app-quick-access-menu-demo"]],hostAttrs:["lang","en","dir","ltr"],decls:10,vars:3,consts:[["heading",""],[3,"click","auxclick"],["title","Quick access","emptyLabel","No shortcuts",3,"action","items"],["tabindex","-1",3,"id"],["role","status"],["dir","ltr"]],template:function(n,a){if(n&1){const m=w();i(0,"div",1),p("click",function(s){_(m);const u=f(3);return h(a.followShortcut(s,u))})("auxclick",function(s){_(m);const u=f(3);return h(a.followShortcut(s,u))}),i(1,"app-quick-access-menu",2),p("action",function(s){return a.runShortcut(s)}),c()(),i(2,"h3",3,0),o(4,"Sample order summary"),c(),i(5,"p"),o(6,"Order 1028 for Maryam Kiani is on its way to Karaj."),c(),i(7,"p",4),y(8,D,3,0)(9,T,1,0),c()}n&2&&(l(),k("items",a.shortcuts),l(),k("id",a.targetId),l(6),q(a.showTracking()?8:9))},dependencies:[g],styles:[`
    app-quick-access-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-quick-access-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-quick-access-menu-demo .ui-nav :is(summary, button, a) { min-block-size: var(--ui-control-touch); }
    app-quick-access-menu-demo .ui-nav :is(summary, a) { align-content: center; }
    app-quick-access-menu-demo .ui-nav button:disabled { cursor: default; }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&C(t,[{type:S,args:[{selector:"app-quick-access-menu-demo",standalone:!0,imports:[g],host:{lang:"en",dir:"ltr"},encapsulation:M.None,template:`
    <div (click)="followShortcut($event, heading)" (auxclick)="followShortcut($event, heading)">
      <app-quick-access-menu title="Quick access" emptyLabel="No shortcuts" [items]="shortcuts" (action)="runShortcut($event)" />
    </div>
    <h3 #heading [id]="targetId" tabindex="-1">Sample order summary</h3>
    <p>Order 1028 for Maryam Kiani is on its way to Karaj.</p>
    <p role="status">
      @if (showTracking()) {
        Sample tracking code: <bdi dir="ltr">BFT-1028</bdi>
      } @else {
        Find the tracking code in Quick access.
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
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&x(t,{className:"QuickAccessMenuDemoComponent",filePath:"examples/docs-navigation/quick-access-menu.en.component.ts",lineNumber:36});export{t as QuickAccessMenuDemoComponent};
