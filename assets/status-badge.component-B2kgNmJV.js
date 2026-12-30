import{a4 as o}from"./exact-amount.directive-DOyq8uQ9.js";import{f as i,h as n,k as r,m as d,Z as p,p as l,_ as m,a as c,y as b,z as g,G as _,t as f,H as v}from"./_dom_renderer-chunk-BDgSXz_Y.js";const x=(s,a)=>a.number;function C(s,a){if(s&1&&(n(0,"div")(1,"dt"),r(2,"سفارش "),n(3,"bdi"),r(4),d()(),n(5,"dd"),_(6,"app-status-badge",1),d()()),s&2){const e=a.$implicit;l(4),f(e.number),l(2),v("label",e.label)("tone",e.tone)}}class t{orders=[{number:"۱۰۴۲",label:"تحویل شد",tone:"success"},{number:"۱۰۴۳",label:"آمادهٔ ارسال",tone:"info"},{number:"۱۰۴۴",label:"در انتظار تأیید نشانی",tone:"warning"},{number:"۱۰۴۵",label:"ارسال ناموفق",tone:"danger"},{number:"۱۰۴۶",label:"هنوز برنامه‌ریزی نشده",tone:"neutral"}];static ɵfac=function(e){return new(e||t)};static ɵcmp=i({type:t,selectors:[["app-docs-status-badge-demo"]],decls:6,vars:0,consts:[["lang","fa","dir","rtl","data-example","status-badge"],[3,"label","tone"]],template:function(e,u){e&1&&(n(0,"div",0)(1,"p"),r(2,"وضعیت ارسال سفارش‌های امروز"),d(),n(3,"dl"),p(4,C,7,3,"div",null,x),d()()),e&2&&(l(4),m(u.orders))},dependencies:[o],styles:[`dl[_ngcontent-%COMP%] { margin: 0; max-inline-size: 25rem; }
    dl[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;
      gap: var(--ui-space-1) var(--ui-space-3); padding-block: var(--ui-space-2);
      border-block-end: 1px solid var(--ui-border);
    }
    dd[_ngcontent-%COMP%] { margin: 0; }`]})}(typeof ngDevMode>"u"||ngDevMode)&&c(t,[{type:b,args:[{selector:"app-docs-status-badge-demo",standalone:!0,imports:[o],template:`
    <div lang="fa" dir="rtl" data-example="status-badge">
      <p>وضعیت ارسال سفارش‌های امروز</p>
      <dl>
        @for (order of orders; track order.number) {
          <div>
            <dt>سفارش <bdi>{{ order.number }}</bdi></dt>
            <dd><app-status-badge [label]="order.label" [tone]="order.tone" /></dd>
          </div>
        }
      </dl>
    </div>
  `,styles:[`
    dl { margin: 0; max-inline-size: 25rem; }
    dl > div {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;
      gap: var(--ui-space-1) var(--ui-space-3); padding-block: var(--ui-space-2);
      border-block-end: 1px solid var(--ui-border);
    }
    dd { margin: 0; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&g(t,{className:"StatusBadgeDemo",filePath:"examples/docs-display/status-badge.component.ts",lineNumber:32});export{t as StatusBadgeDemo};
