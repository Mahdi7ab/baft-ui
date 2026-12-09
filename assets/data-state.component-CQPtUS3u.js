import{p as g,s as x,q as F,ɵ as D,I as w,a as s,bF as k,d as o,bN as A,r as h,c as i,l as c,f as r,bG as S,bO as T,u as z,t as j,h as M,V as N,C as I,i as V,j as m,b as _,y as d,e as v,g as E,bP as B,m as b,o as y,n as L}from"./_dom_renderer-chunk-D3pxycAf.js";import{U as f,E as C}from"./exact-amount.directive-DsiAmuzb.js";const U=(n,e)=>e.value;function $(n,e){if(n&1){const t=m();s(0,"button",8),_("click",function(){const u=b(t).$implicit,p=d();return y(p.state.set(u.value))}),i(1),o()}if(n&2){const t=e.$implicit,a=d();v("variant",a.state()===t.value?"primary":"secondary"),c("aria-pressed",a.state()===t.value)("data-action",t.value),r(),E(" ",t.label," ")}}function q(n,e){n&1&&(s(0,"ul",5)(1,"li"),i(2,"سفارش "),s(3,"bdi"),i(4,"۱۰۴۲"),o(),i(5," · ۳ بسته، تحویل ۱۴ تا ۱۶"),o(),s(6,"li"),i(7,"سفارش "),s(8,"bdi"),i(9,"۱۰۴۳"),o(),i(10," · ۱ بسته، در انتظار تأیید نشانی"),o()())}function P(n,e){if(n&1){const t=m();s(0,"app-data-state",9),_("retry",function(){b(t);const u=d(),p=L(2);return y(u.retry(p))}),o()}if(n&2){const t=d(),a=B(6);v("state",a)("title",t.messages[a].title)("description",t.messages[a].description)("retryable",a==="error")}}class l{injector=g(w);state=x("ready",...ngDevMode?[{debugName:"state"}]:[]);states=[{value:"ready",label:"آماده"},{value:"loading",label:"در حال دریافت"},{value:"empty",label:"بدون نتیجه"},{value:"error",label:"خطا"}];messages={loading:{title:"در حال دریافت گزارش ارسال",description:"زمان تحویل و تعداد بسته‌ها از انبار دریافت می‌شود."},empty:{title:"مرسوله‌ای برای این نوبت ثبت نشده است",description:"در گزارش اصلی می‌توانید روز یا نوبت دیگری را بررسی کنید."},error:{title:"گزارش ارسال در دسترس نیست",description:"ارتباط با انبار قطع شده است. برای دریافت دوباره، تلاش مجدد را انتخاب کنید."}};retry(e){this.state.set("ready"),F(()=>e.querySelector('[data-action="ready"]')?.focus(),{injector:this.injector})}static ɵfac=function(t){return new(t||l)};static ɵcmp=D({type:l,selectors:[["app-docs-data-state-demo"]],decls:11,vars:4,consts:[["options",""],["lang","fa","dir","rtl","data-example","data-state","data-demo","data-state"],["role","group","aria-label","وضعیت گزارش نمونه",1,"state-options"],["app-button","","size","lg",3,"variant"],["data-panel",""],["role","list","aria-label","مرسوله‌های نوبت بعدازظهر"],[3,"state","title","description","retryable"],["role","status",1,"report-status"],["app-button","","size","lg",3,"click","variant"],[3,"retry","state","title","description","retryable"]],template:function(t,a){if(t&1&&(s(0,"div",1)(1,"div",2,0),k(3,$,2,4,"button",3,U),o(),s(5,"div",4),A(6),h(7,q,11,0,"ul",5)(8,P,1,4,"app-data-state",6),o(),s(9,"p",7),i(10),o()()),t&2){c("data-state",a.state()),r(3),S(a.states),r(3);const u=T(a.state());r(),z(u==="ready"?7:8),r(3),j(a.state()==="ready"?"گزارش نمونه آماده است.":a.state()==="loading"?"درخواست گزارش نمونه در جریان است.":"")}},dependencies:[f,C],styles:[`
    [data-demo="data-state"] .state-options { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
    [data-demo="data-state"] [data-panel] { min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere; }
    [data-demo="data-state"] ul {
      list-style: none; margin: 0; padding: 0;
    }
    [data-demo="data-state"] li { padding-block: var(--ui-space-2); text-wrap: pretty; }
    [data-demo="data-state"] li + li { border-block-start: 1px solid var(--ui-border); }
    /* The public component's icon is decorative; keep this standalone example text-only. */
    [data-demo="data-state"] app-data-state .material-icons { display: none; }
    [data-demo="data-state"] .report-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&M(l,[{type:I,args:[{selector:"app-docs-data-state-demo",standalone:!0,imports:[f,C],encapsulation:N.None,template:`
    <div lang="fa" dir="rtl" data-example="data-state" data-demo="data-state" [attr.data-state]="state()">
      <div #options class="state-options" role="group" aria-label="وضعیت گزارش نمونه">
        @for (option of states; track option.value) {
          <button app-button size="lg" [variant]="state() === option.value ? 'primary' : 'secondary'"
            [attr.aria-pressed]="state() === option.value" [attr.data-action]="option.value" (click)="state.set(option.value)">
            {{ option.label }}
          </button>
        }
      </div>
      <div data-panel>
        @let active = state();
        @if (active === 'ready') {
          <ul role="list" aria-label="مرسوله‌های نوبت بعدازظهر">
            <li>سفارش <bdi>۱۰۴۲</bdi> · ۳ بسته، تحویل ۱۴ تا ۱۶</li>
            <li>سفارش <bdi>۱۰۴۳</bdi> · ۱ بسته، در انتظار تأیید نشانی</li>
          </ul>
        } @else {
          <app-data-state [state]="active" [title]="messages[active].title" [description]="messages[active].description"
            [retryable]="active === 'error'" (retry)="retry(options)" />
        }
      </div>
      <p class="report-status" role="status">{{ state() === 'ready' ? 'گزارش نمونه آماده است.' :
        state() === 'loading' ? 'درخواست گزارش نمونه در جریان است.' : '' }}</p>
    </div>
  `,styles:[`
    [data-demo="data-state"] .state-options { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
    [data-demo="data-state"] [data-panel] { min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere; }
    [data-demo="data-state"] ul {
      list-style: none; margin: 0; padding: 0;
    }
    [data-demo="data-state"] li { padding-block: var(--ui-space-2); text-wrap: pretty; }
    [data-demo="data-state"] li + li { border-block-start: 1px solid var(--ui-border); }
    /* The public component's icon is decorative; keep this standalone example text-only. */
    [data-demo="data-state"] app-data-state .material-icons { display: none; }
    [data-demo="data-state"] .report-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&V(l,{className:"DataStateDemoComponent",filePath:"examples/docs-feedback/data-state.component.ts",lineNumber:49});export{l as DataStateDemoComponent};
