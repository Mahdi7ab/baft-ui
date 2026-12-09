import{b as h,s as m,e as w,f as D,c as N,h as r,j as z,A as p,k as d,n as u,o as C,P as R,a as k,cy as j,r as M,t as T,z as _,B as b,y as s,O as q,F as l,G as f,X as x}from"./_dom_renderer-chunk-CbJWs_D5.js";import{aa as v,k as g}from"./exact-amount.directive-By-NOZIr.js";function V(o,e){if(o&1){const t=_();r(0,"baft-notification",5),b("actionRequested",function(){l(t);const n=s();return f(n.item.action==null?null:n.item.action.run())})("dismissed",function(){l(t);const n=s(),c=x(1);return f(n.dismiss(c))}),d()}if(o&2){const t=s();q("item",t.item)}}function A(o,e){if(o&1){const t=_();r(0,"button",6),b("click",function(n){l(t);const c=s(),y=x(1);return f(c.restore(y,n))}),p(1,"Restore notification"),d()}}class a{injector=h(N);visible=m(!0,...ngDevMode?[{debugName:"visible"}]:[]);result=m("",...ngDevMode?[{debugName:"result"}]:[]);item={id:1,variant:"info",title:"Order draft saved",message:"It has not been sent to the warehouse yet.",action:{label:"View details",run:()=>this.result.set("You can edit the draft before sending it.")}};dismiss(e){const t=e.getRootNode();e.querySelector(".bf-notice")?.contains(t.activeElement)&&this.focusAfterRender(e,"[data-notification-restore]"),this.visible.set(!1),this.result.set("Notification dismissed.")}restore(e,t){const i=e.getRootNode();t.currentTarget===i.activeElement&&this.focusAfterRender(e,".bf-notice button"),this.visible.set(!0),this.result.set("Draft notification restored.")}focusAfterRender(e,t){w({write:()=>e.querySelector(t)?.focus()},{injector:this.injector})}static ɵfac=function(t){return new(t||a)};static ɵcmp=D({type:a,selectors:[["app-docs-notification-demo"]],decls:6,vars:2,consts:[["example",""],["lang","en","dir","ltr","data-example","notification"],["dismissLabel","Dismiss",3,"item"],["app-button","","type","button","size","lg","variant","secondary","data-notification-restore",""],["role","status","data-notification-result",""],["dismissLabel","Dismiss",3,"actionRequested","dismissed","item"],["app-button","","type","button","size","lg","variant","secondary","data-notification-restore","",3,"click"]],template:function(t,i){t&1&&(r(0,"div",1,0),z(2,V,1,1,"baft-notification",2)(3,A,2,0,"button",3),r(4,"p",4),p(5),d()()),t&2&&(u(2),C(i.visible()?2:3),u(3),R(i.result()))},dependencies:[v,g],styles:[`
    [data-example="notification"] {
      display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;
    }
    [data-example="notification"] p { margin: 0; }
    [data-example="notification"] .bf-notice { flex-wrap: wrap; }
    [data-example="notification"] .bf-notice > div { flex: 1 1 13rem; }
    [data-example="notification"] .bf-notice button {
      min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);
      max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;
    }
    [data-example="notification"] .bf-notice button:last-child { margin-inline-start: auto; }
    [data-example="notification"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
    [data-example="notification"] [data-notification-restore] { justify-self: start; }
    [data-example="notification"] [role="status"] { color: var(--ui-text-muted); }
    [data-example="notification"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&k(a,[{type:M,args:[{selector:"app-docs-notification-demo",standalone:!0,imports:[v,g],encapsulation:j.None,template:`
    <div #example lang="en" dir="ltr" data-example="notification">
      @if (visible()) {
        <baft-notification dismissLabel="Dismiss" [item]="item" (actionRequested)="item.action?.run()" (dismissed)="dismiss(example)" />
      } @else {
        <button app-button type="button" size="lg" variant="secondary" data-notification-restore
          (click)="restore(example, $event)">Restore notification</button>
      }
      <p role="status" data-notification-result>{{ result() }}</p>
    </div>
  `,styles:[`
    [data-example="notification"] {
      display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;
    }
    [data-example="notification"] p { margin: 0; }
    [data-example="notification"] .bf-notice { flex-wrap: wrap; }
    [data-example="notification"] .bf-notice > div { flex: 1 1 13rem; }
    [data-example="notification"] .bf-notice button {
      min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);
      max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;
    }
    [data-example="notification"] .bf-notice button:last-child { margin-inline-start: auto; }
    [data-example="notification"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
    [data-example="notification"] [data-notification-restore] { justify-self: start; }
    [data-example="notification"] [role="status"] { color: var(--ui-text-muted); }
    [data-example="notification"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&T(a,{className:"NotificationDemo",filePath:"examples/docs-feedback/notification.en.component.ts",lineNumber:39});export{a as NotificationDemo};
