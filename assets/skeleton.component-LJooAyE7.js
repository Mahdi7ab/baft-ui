import{ad as p,k as c}from"./exact-amount.directive-By-NOZIr.js";import{s as v,f as _,h as e,B as f,A as n,k as a,j as r,m as l,n as o,M as b,o as m,P as C,a as k,r as y,t as h,U as g,O as A}from"./_dom_renderer-chunk-CbJWs_D5.js";function F(t,u){t&1&&g(0,"baft-skeleton",9)(1,"baft-skeleton",10),t&2&&(o(),A("lines",3))}function x(t,u){t&1&&(e(0,"span",11),n(1,"ت"),a(),e(2,"dl")(3,"div")(4,"dt"),n(5,"مبدأ:"),a(),e(6,"dd"),n(7,"انبار تهران"),a()(),e(8,"div")(9,"dt"),n(10,"بسته‌ها:"),a(),e(11,"dd"),n(12,"۳ بسته کاغذ"),a()(),e(13,"div")(14,"dt"),n(15,"زمان تحویل:"),a(),e(16,"dd"),n(17,"۱۴ تا ۱۶"),a()()())}function M(t,u){t&1&&g(0,"baft-skeleton",6)}function D(t,u){t&1&&(e(0,"div",7)(1,"span"),n(2,"برچسب مقصد"),a(),e(3,"strong"),n(4,"تهران، ونک"),a()())}class d{loading=v(!0,...ngDevMode?[{debugName:"loading"}]:[]);toggle(){this.loading.update(u=>!u)}static ɵfac=function(s){return new(s||d)};static ɵcmp=_({type:d,selectors:[["app-docs-skeleton-demo"]],decls:17,vars:6,consts:[["lang","fa","dir","rtl","data-example","skeleton","data-demo","skeleton"],["app-button","","variant","secondary","size","lg","data-action","toggle",3,"click"],["data-panel",""],[1,"shipment-content"],[1,"shipment-summary"],[1,"shipment-media"],["variant","media"],[1,"shipment-label"],["role","status",1,"loading-status"],["variant","avatar"],["variant","text",3,"lines"],["role","img","aria-label","گروه ارسال تهران",1,"shipment-avatar"]],template:function(s,i){s&1&&(e(0,"div",0)(1,"button",1),f("click",function(){return i.toggle()}),n(2),a(),e(3,"div",2)(4,"strong"),n(5,"اطلاعات ارسال سفارش "),e(6,"bdi"),n(7,"۱۰۴۲"),a()(),e(8,"div",3)(9,"div",4),r(10,F,2,1)(11,x,18,0),a(),e(12,"div",5),r(13,M,1,0,"baft-skeleton",6)(14,D,5,0,"div",7),a()()(),e(15,"p",8),n(16),a()()),s&2&&(l("data-state",i.loading()?"loading":"ready"),o(2),b(" ",i.loading()?"نمایش اطلاعات دریافت‌شده":"بارگیری دوبارهٔ نمونه"," "),o(6),l("aria-busy",i.loading()),o(2),m(i.loading()?10:11),o(3),m(i.loading()?13:14),o(3),C(i.loading()?"در حال دریافت اطلاعات ارسال…":"اطلاعات ارسال آماده است."))},dependencies:[p,c],styles:[`[data-panel][_ngcontent-%COMP%] {
      min-inline-size: 0; margin-block: var(--ui-space-3); padding: var(--ui-space-3);
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface); overflow-wrap: anywhere;
    }
    .shipment-content[_ngcontent-%COMP%] { display: grid; gap: var(--ui-space-3); margin-block-start: var(--ui-space-2); }
    .shipment-summary[_ngcontent-%COMP%] { display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: start; gap: var(--ui-space-2); min-block-size: 5rem; }
    .shipment-avatar[_ngcontent-%COMP%] { display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted); }
    .shipment-media[_ngcontent-%COMP%] { inline-size: min(100%, 16rem); }
    .shipment-label[_ngcontent-%COMP%] { display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }
    dl[_ngcontent-%COMP%] { margin: 0; }
    dl[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-2); }
    dd[_ngcontent-%COMP%] { margin: 0; font-weight: 600; }
    .loading-status[_ngcontent-%COMP%] { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }`]})}(typeof ngDevMode>"u"||ngDevMode)&&k(d,[{type:y,args:[{selector:"app-docs-skeleton-demo",standalone:!0,imports:[p,c],template:`
    <div lang="fa" dir="rtl" data-example="skeleton" data-demo="skeleton" [attr.data-state]="loading() ? 'loading' : 'ready'">
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle()">
        {{ loading() ? 'نمایش اطلاعات دریافت‌شده' : 'بارگیری دوبارهٔ نمونه' }}
      </button>
      <div data-panel>
        <strong>اطلاعات ارسال سفارش <bdi>۱۰۴۲</bdi></strong>
        <div class="shipment-content" [attr.aria-busy]="loading()">
          <div class="shipment-summary">
            @if (loading()) {
              <baft-skeleton variant="avatar" />
              <baft-skeleton variant="text" [lines]="3" />
            } @else {
              <span class="shipment-avatar" role="img" aria-label="گروه ارسال تهران">ت</span>
              <dl>
                <div><dt>مبدأ:</dt><dd>انبار تهران</dd></div>
                <div><dt>بسته‌ها:</dt><dd>۳ بسته کاغذ</dd></div>
                <div><dt>زمان تحویل:</dt><dd>۱۴ تا ۱۶</dd></div>
              </dl>
            }
          </div>
          <div class="shipment-media">
            @if (loading()) {
              <baft-skeleton variant="media" />
            } @else {
              <div class="shipment-label"><span>برچسب مقصد</span><strong>تهران، ونک</strong></div>
            }
          </div>
        </div>
      </div>
      <p class="loading-status" role="status">{{ loading() ? 'در حال دریافت اطلاعات ارسال…' : 'اطلاعات ارسال آماده است.' }}</p>
    </div>
  `,styles:[`
    [data-panel] {
      min-inline-size: 0; margin-block: var(--ui-space-3); padding: var(--ui-space-3);
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface); overflow-wrap: anywhere;
    }
    .shipment-content { display: grid; gap: var(--ui-space-3); margin-block-start: var(--ui-space-2); }
    .shipment-summary { display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: start; gap: var(--ui-space-2); min-block-size: 5rem; }
    .shipment-avatar { display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted); }
    .shipment-media { inline-size: min(100%, 16rem); }
    .shipment-label { display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }
    dl { margin: 0; }
    dl > div { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-2); }
    dd { margin: 0; font-weight: 600; }
    .loading-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&h(d,{className:"SkeletonDemoComponent",filePath:"examples/docs-feedback/skeleton.component.ts",lineNumber:59});export{d as SkeletonDemoComponent};
