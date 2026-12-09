import{g as n}from"./exact-amount.directive-DsiAmuzb.js";import{ɵ as s,a,c as C,d as t,k as m,f as p,e as i,h as c,C as o,i as r}from"./_dom_renderer-chunk-D3pxycAf.js";class u{static ɵfac=function(e){return new(e||u)};static ɵcmp=s({type:u,selectors:[["app-docs-capacity-meter-demo"]],decls:8,vars:4,consts:[["lang","fa","dir","rtl","data-example","capacity-meter"],[2,"display","grid","gap","var(--ui-space-4)","max-inline-size","28rem"],["label","قفسه‌های نگهداری سفارش‌های آمادهٔ ارسال (بسته)",3,"value","max"],["label","جایگاه تحویل به پیک (بسته)",3,"value","max"]],template:function(e,d){e&1&&(a(0,"div",0)(1,"p"),C(2,"پیش از تحویل به پیک، تعداد بسته‌های موجود را با ظرفیت هر بخش انبار مقایسه کنید."),t(),a(3,"div",1),m(4,"baft-capacity-meter",2)(5,"baft-capacity-meter",3),t(),a(6,"p"),C(7,"جایگاه تحویل به پیک پر است؛ بسته‌های بعدی در قفسه می‌مانند."),t()()),e&2&&(p(4),i("value",72)("max",120),p(),i("value",48)("max",48))},dependencies:[n],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&c(u,[{type:o,args:[{selector:"app-docs-capacity-meter-demo",standalone:!0,imports:[n],template:`
    <div lang="fa" dir="rtl" data-example="capacity-meter">
      <p>پیش از تحویل به پیک، تعداد بسته‌های موجود را با ظرفیت هر بخش انبار مقایسه کنید.</p>
      <div style="display: grid; gap: var(--ui-space-4); max-inline-size: 28rem">
        <baft-capacity-meter label="قفسه‌های نگهداری سفارش‌های آمادهٔ ارسال (بسته)" [value]="72" [max]="120" />
        <baft-capacity-meter label="جایگاه تحویل به پیک (بسته)" [value]="48" [max]="48" />
      </div>
      <p>جایگاه تحویل به پیک پر است؛ بسته‌های بعدی در قفسه می‌مانند.</p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&r(u,{className:"CapacityMeterDemoComponent",filePath:"examples/docs-display/capacity-meter.component.ts",lineNumber:20});export{u as CapacityMeterDemoComponent};
