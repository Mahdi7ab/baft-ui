import{s as c,f as m,h as a,B as g,A as s,k as u,j as h,m as d,n as i,M as b,o as f,P as v,a as C,cy as _,r as k,t as y}from"./_dom_renderer-chunk-CbJWs_D5.js";import{ae as r,k as p}from"./exact-amount.directive-By-NOZIr.js";function w(l,n){l&1&&(a(0,"baft-splash")(1,"strong"),s(2,"میز ارسال بافت"),u(),a(3,"span"),s(4,"در حال خواندن تنظیمات انبار…"),u()())}function x(l,n){l&1&&(a(0,"div",3)(1,"strong"),s(2,"میز ارسال بافت"),u(),a(3,"span"),s(4,"انبار تهران · نوبت بعدازظهر"),u()())}class t{loading=c(!1,...ngDevMode?[{debugName:"loading"}]:[]);toggle(){this.loading.update(n=>!n)}static ɵfac=function(o){return new(o||t)};static ɵcmp=m({type:t,selectors:[["app-docs-splash-demo"]],decls:8,vars:5,consts:[["lang","fa","dir","rtl","data-example","splash","data-demo","splash"],["app-button","","variant","secondary","size","lg",3,"click"],["data-panel",""],[1,"workspace"],["role","status",1,"startup-status"]],template:function(o,e){o&1&&(a(0,"div",0)(1,"button",1),g("click",function(){return e.toggle()}),s(2),u(),a(3,"div",2),h(4,w,5,0,"baft-splash")(5,x,5,0,"div",3),u(),a(6,"p",4),s(7),u()()),o&2&&(d("data-state",e.loading()?"loading":"ready"),i(),d("data-action",e.loading()?"hide":"show"),i(),b(" ",e.loading()?"پایان راه‌اندازی نمونه":"نمایش صفحهٔ آغازین"," "),i(2),f(e.loading()?4:5),i(3),v(e.loading()?"راه‌اندازی میز ارسال آغاز شد.":"میز ارسال آماده است."))},dependencies:[r,p],styles:[`
    [data-demo="splash"] .bf-shell-splash { min-block-size: 7rem; }
    [data-demo="splash"] [data-panel] {
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface); text-align: center;
    }
    [data-demo="splash"] .workspace {
      box-sizing: border-box; min-block-size: 7rem; display: grid; place-content: center;
      padding: var(--ui-space-3) var(--ui-space-4);
    }
    [data-demo="splash"] .startup-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&C(t,[{type:k,args:[{selector:"app-docs-splash-demo",standalone:!0,imports:[r,p],encapsulation:_.None,template:`
    <div lang="fa" dir="rtl" data-example="splash" data-demo="splash" [attr.data-state]="loading() ? 'loading' : 'ready'">
      <button app-button variant="secondary" size="lg" [attr.data-action]="loading() ? 'hide' : 'show'"
        (click)="toggle()">
        {{ loading() ? 'پایان راه‌اندازی نمونه' : 'نمایش صفحهٔ آغازین' }}
      </button>
      <div data-panel>
        @if (loading()) {
          <baft-splash><strong>میز ارسال بافت</strong><span>در حال خواندن تنظیمات انبار…</span></baft-splash>
        } @else {
          <div class="workspace">
            <strong>میز ارسال بافت</strong>
            <span>انبار تهران · نوبت بعدازظهر</span>
          </div>
        }
      </div>
      <p class="startup-status" role="status">{{ loading() ? 'راه‌اندازی میز ارسال آغاز شد.' : 'میز ارسال آماده است.' }}</p>
    </div>
  `,styles:[`
    [data-demo="splash"] .bf-shell-splash { min-block-size: 7rem; }
    [data-demo="splash"] [data-panel] {
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface); text-align: center;
    }
    [data-demo="splash"] .workspace {
      box-sizing: border-box; min-block-size: 7rem; display: grid; place-content: center;
      padding: var(--ui-space-3) var(--ui-space-4);
    }
    [data-demo="splash"] .startup-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&y(t,{className:"SplashDemoComponent",filePath:"examples/docs-feedback/splash.component.ts",lineNumber:44});export{t as SplashDemoComponent};
