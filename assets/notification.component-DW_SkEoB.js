import{b as h,s as d,e as w,f as C,c as N,h as r,o as z,k as p,m as f,p as m,u as D,t as k,a as R,V as j,y as M,z as T,O as _,n as b,F as s,H as q,P as l,Q as u,$ as x}from"./_dom_renderer-chunk-Xs1qB9r1.js";import{aa as v,U as g}from"./exact-amount.directive-C3dV1G-S.js";function V(o,e){if(o&1){const t=_();r(0,"baft-notification",5),b("actionRequested",function(){l(t);const n=s();return u(n.item.action==null?null:n.item.action.run())})("dismissed",function(){l(t);const n=s(),c=x(1);return u(n.dismiss(c))}),f()}if(o&2){const t=s();q("item",t.item)}}function E(o,e){if(o&1){const t=_();r(0,"button",6),b("click",function(n){l(t);const c=s(),y=x(1);return u(c.restore(y,n))}),p(1,"نمایش دوبارهٔ اعلان"),f()}}class a{injector=h(N);visible=d(!0,...ngDevMode?[{debugName:"visible"}]:[]);result=d("",...ngDevMode?[{debugName:"result"}]:[]);item={id:1,variant:"info",title:"پیش‌نویس سفارش ذخیره شد",message:"هنوز برای انبار فرستاده نشده است.",action:{label:"مشاهدهٔ جزئیات",run:()=>this.result.set("پیش‌نویس را می‌توانید پیش از ارسال ویرایش کنید.")}};dismiss(e){const t=e.getRootNode();e.querySelector(".bf-notice")?.contains(t.activeElement)&&this.focusAfterRender(e,"[data-notification-restore]"),this.visible.set(!1),this.result.set("اعلان بسته شد.")}restore(e,t){const i=e.getRootNode();t.currentTarget===i.activeElement&&this.focusAfterRender(e,".bf-notice button"),this.visible.set(!0),this.result.set("اعلان پیش‌نویس دوباره نمایش داده شد.")}focusAfterRender(e,t){w({write:()=>e.querySelector(t)?.focus()},{injector:this.injector})}static ɵfac=function(t){return new(t||a)};static ɵcmp=C({type:a,selectors:[["app-docs-notification-demo"]],decls:6,vars:2,consts:[["example",""],["lang","fa","dir","rtl","data-example","notification"],[3,"item"],["app-button","","type","button","size","lg","variant","secondary","data-notification-restore",""],["role","status","data-notification-result",""],[3,"actionRequested","dismissed","item"],["app-button","","type","button","size","lg","variant","secondary","data-notification-restore","",3,"click"]],template:function(t,i){t&1&&(r(0,"div",1,0),z(2,V,1,1,"baft-notification",2)(3,E,2,0,"button",3),r(4,"p",4),p(5),f()()),t&2&&(m(2),D(i.visible()?2:3),m(3),k(i.result()))},dependencies:[v,g],styles:[`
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
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&R(a,[{type:M,args:[{selector:"app-docs-notification-demo",standalone:!0,imports:[v,g],encapsulation:j.None,template:`
    <div #example lang="fa" dir="rtl" data-example="notification">
      @if (visible()) {
        <baft-notification [item]="item" (actionRequested)="item.action?.run()" (dismissed)="dismiss(example)" />
      } @else {
        <button app-button type="button" size="lg" variant="secondary" data-notification-restore
          (click)="restore(example, $event)">نمایش دوبارهٔ اعلان</button>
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
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&T(a,{className:"NotificationDemo",filePath:"examples/docs-feedback/notification.component.ts",lineNumber:39});export{a as NotificationDemo};
