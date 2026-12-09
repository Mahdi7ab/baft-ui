import{a0 as l,k as p}from"./exact-amount.directive-By-NOZIr.js";import{s as r,f as g,h as t,B as d,A as a,k as i,m as v,n as o,M as c,O as y,a as C,r as _,t as f}from"./_dom_renderer-chunk-CbJWs_D5.js";class n{busy=r(!1,...ngDevMode?[{debugName:"busy"}]:[]);checked=r(!1,...ngDevMode?[{debugName:"checked"}]:[]);toggle(s){s.currentTarget instanceof HTMLButtonElement&&s.currentTarget.focus(),this.busy.update(u=>!u)}static ɵfac=function(u){return new(u||n)};static ɵcmp=g({type:n,selectors:[["app-docs-busy-indicator-demo"]],decls:14,vars:4,consts:[["lang","fa","dir","rtl","data-example","busy-indicator","data-demo","busy-indicator"],["app-button","","variant","secondary","size","lg","data-action","toggle",3,"click"],["data-panel",""],["label","در حال آماده‌سازی برچسب‌ها…",3,"busy"],[1,"shipment-actions"],["app-button","","variant","secondary","size","lg","data-action","check",3,"click"],["role","status",1,"review-result"]],template:function(u,e){u&1&&(t(0,"div",0)(1,"button",1),d("click",function(m){return e.toggle(m)}),a(2),i(),t(3,"div",2)(4,"baft-busy-indicator",3)(5,"div",4)(6,"p"),a(7,"بسته‌های سفارش "),t(8,"bdi"),a(9,"۱۰۴۲"),i()(),t(10,"button",5),d("click",function(){return e.checked.set(!0)}),a(11," بررسی بسته‌ها "),i()()()(),t(12,"p",6),a(13),i()()),u&2&&(v("data-state",e.busy()?"busy":"idle"),o(2),c(" ",e.busy()?"پایان پردازش نمونه":"شروع پردازش نمونه"," "),o(2),y("busy",e.busy()),o(9),c(" ",e.checked()?"هر سه بسته آمادهٔ تحویل به پیک‌اند.":"این بررسی فقط روی سفارش نمونه انجام می‌شود."," "))},dependencies:[l,p],styles:[`[data-panel][_ngcontent-%COMP%] {
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface);
    }
    .shipment-actions[_ngcontent-%COMP%] { padding: var(--ui-space-3) var(--ui-space-4); }
    .shipment-actions[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0 0 var(--ui-space-2); }
    .review-result[_ngcontent-%COMP%] { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }`]})}(typeof ngDevMode>"u"||ngDevMode)&&C(n,[{type:_,args:[{selector:"app-docs-busy-indicator-demo",standalone:!0,imports:[l,p],template:`
    <div lang="fa" dir="rtl" data-example="busy-indicator" data-demo="busy-indicator" [attr.data-state]="busy() ? 'busy' : 'idle'">
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle($event)">
        {{ busy() ? 'پایان پردازش نمونه' : 'شروع پردازش نمونه' }}
      </button>
      <div data-panel>
        <baft-busy-indicator [busy]="busy()" label="در حال آماده‌سازی برچسب‌ها…">
          <div class="shipment-actions">
            <p>بسته‌های سفارش <bdi>۱۰۴۲</bdi></p>
            <button app-button variant="secondary" size="lg" data-action="check" (click)="checked.set(true)">
              بررسی بسته‌ها
            </button>
          </div>
        </baft-busy-indicator>
      </div>
      <p class="review-result" role="status">
        {{ checked() ? 'هر سه بسته آمادهٔ تحویل به پیک‌اند.' : 'این بررسی فقط روی سفارش نمونه انجام می‌شود.' }}
      </p>
    </div>
  `,styles:[`
    [data-panel] {
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface);
    }
    .shipment-actions { padding: var(--ui-space-3) var(--ui-space-4); }
    .shipment-actions p { margin: 0 0 var(--ui-space-2); }
    .review-result { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&f(n,{className:"BusyIndicatorDemoComponent",filePath:"examples/docs-feedback/busy-indicator.component.ts",lineNumber:40});export{n as BusyIndicatorDemoComponent};
