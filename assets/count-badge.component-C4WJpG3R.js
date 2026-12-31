import{a7 as u}from"./exact-amount.directive-B-xzPC1-.js";import{f as r,h as o,k as s,m as d,Z as c,p as n,_ as p,a as m,y as g,z as _,G as f,t as b,H as x,q as v}from"./_dom_renderer-chunk-CD_ZKNXk.js";const C=(l,t)=>t.label;function y(l,t){if(l&1&&(o(0,"div")(1,"dt"),s(2),d(),o(3,"dd"),f(4,"baft-count-badge",1),s(5),d()()),l&2){const e=t.$implicit;n(2),b(e.label),n(2),x("count",e.count)("max",e.max??99)("showZero",e.showZero??!1),n(),v(" ",e.empty," ")}}class a{counts=[{label:"سفارش‌های آمادهٔ ارسال",count:12},{label:"اعلان‌های خوانده‌نشده",count:132,max:99},{label:"مرجوعی‌های در انتظار بررسی",count:0,empty:"موردی نیست"},{label:"ارسال‌های ناموفق امروز",count:0,showZero:!0}];static ɵfac=function(e){return new(e||a)};static ɵcmp=r({type:a,selectors:[["app-docs-count-badge-demo"]],decls:6,vars:0,consts:[["lang","fa","dir","rtl","data-example","count-badge"],[3,"count","max","showZero"]],template:function(e,i){e&1&&(o(0,"div",0)(1,"p"),s(2,"شمار سفارش‌ها و اعلان‌ها در پنل عملیات"),d(),o(3,"dl"),c(4,y,6,5,"div",null,C),d()()),e&2&&(n(4),p(i.counts))},dependencies:[u],styles:[`dl[_ngcontent-%COMP%] { margin: 0; max-inline-size: 25rem; }
    dl[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;
      gap: 0 var(--ui-space-3); padding-block: var(--ui-space-2); border-block-end: 1px solid var(--ui-border);
    }
    dd[_ngcontent-%COMP%] { margin: 0; }`]})}(typeof ngDevMode>"u"||ngDevMode)&&m(a,[{type:g,args:[{selector:"app-docs-count-badge-demo",standalone:!0,imports:[u],template:`
    <div lang="fa" dir="rtl" data-example="count-badge">
      <p>شمار سفارش‌ها و اعلان‌ها در پنل عملیات</p>
      <dl>
        @for (item of counts; track item.label) {
          <div>
            <dt>{{ item.label }}</dt>
            <dd>
              <baft-count-badge [count]="item.count" [max]="item.max ?? 99" [showZero]="item.showZero ?? false" />
              {{ item.empty }}
            </dd>
          </div>
        }
      </dl>
    </div>
  `,styles:[`
    dl { margin: 0; max-inline-size: 25rem; }
    dl > div {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;
      gap: 0 var(--ui-space-3); padding-block: var(--ui-space-2); border-block-end: 1px solid var(--ui-border);
    }
    dd { margin: 0; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&_(a,{className:"CountBadgeDemo",filePath:"examples/docs-display/count-badge.component.ts",lineNumber:34});export{a as CountBadgeDemo};
