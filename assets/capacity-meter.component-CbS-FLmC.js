import{I as i}from"./exact-amount.directive-By-NOZIr.js";import{f as s,h as a,A as C,k as t,U as m,n as p,O as n,a as c,r as o,t as r}from"./_dom_renderer-chunk-CbJWs_D5.js";class u{static ɵfac=function(e){return new(e||u)};static ɵcmp=s({type:u,selectors:[["app-docs-capacity-meter-demo"]],decls:8,vars:4,consts:[["lang","fa","dir","rtl","data-example","capacity-meter"],[2,"display","grid","gap","var(--ui-space-4)","max-inline-size","28rem"],["label","قفسه‌های نگهداری سفارش‌های آمادهٔ ارسال (بسته)",3,"value","max"],["label","جایگاه تحویل به پیک (بسته)",3,"value","max"]],template:function(e,d){e&1&&(a(0,"div",0)(1,"p"),C(2,"پیش از تحویل به پیک، تعداد بسته‌های موجود را با ظرفیت هر بخش انبار مقایسه کنید."),t(),a(3,"div",1),m(4,"baft-capacity-meter",2)(5,"baft-capacity-meter",3),t(),a(6,"p"),C(7,"جایگاه تحویل به پیک پر است؛ بسته‌های بعدی در قفسه می‌مانند."),t()()),e&2&&(p(4),n("value",72)("max",120),p(),n("value",48)("max",48))},dependencies:[i],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&c(u,[{type:o,args:[{selector:"app-docs-capacity-meter-demo",standalone:!0,imports:[i],template:`
    <div lang="fa" dir="rtl" data-example="capacity-meter">
      <p>پیش از تحویل به پیک، تعداد بسته‌های موجود را با ظرفیت هر بخش انبار مقایسه کنید.</p>
      <div style="display: grid; gap: var(--ui-space-4); max-inline-size: 28rem">
        <baft-capacity-meter label="قفسه‌های نگهداری سفارش‌های آمادهٔ ارسال (بسته)" [value]="72" [max]="120" />
        <baft-capacity-meter label="جایگاه تحویل به پیک (بسته)" [value]="48" [max]="48" />
      </div>
      <p>جایگاه تحویل به پیک پر است؛ بسته‌های بعدی در قفسه می‌مانند.</p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&r(u,{className:"CapacityMeterDemoComponent",filePath:"examples/docs-display/capacity-meter.component.ts",lineNumber:20});export{u as CapacityMeterDemoComponent};
