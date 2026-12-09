import{M as l}from"./exact-amount.directive-By-NOZIr.js";import{f as r,h as s,A as p,k as n,T as c,n as i,W as d,a as m,r as C,t as y,U as f,O as _}from"./_dom_renderer-chunk-CbJWs_D5.js";const h=(a,u)=>u.label;function k(a,u){if(a&1&&(s(0,"li"),f(1,"baft-key-hint",2),n()),a&2){const e=u.$implicit;i(),_("label",e.label)("keys",e.keys)}}class t{shortcuts=[{label:"ذخیرهٔ پیش‌نویس سفارش",keys:["Ctrl","S"]},{label:"جست‌وجو در سفارش‌ها و محموله‌های بایگانی‌شده",keys:["Ctrl","Shift","F"]},{label:"بستن پنجرهٔ جست‌وجو",keys:["Esc"]}];static ɵfac=function(e){return new(e||t)};static ɵcmp=r({type:t,selectors:[["app-docs-key-hint-demo"]],decls:6,vars:0,consts:[["lang","fa","dir","rtl","data-example","key-hint"],[2,"display","grid","gap","var(--ui-space-2)","padding-inline-start","var(--ui-space-6)"],[3,"label","keys"]],template:function(e,o){e&1&&(s(0,"div",0)(1,"p"),p(2,"این راهنما کلیدهای کار با سفارش‌ها را نشان می‌دهد. فشردن آن‌ها در این نمونه فرمانی اجرا نمی‌کند."),n(),s(3,"ul",1),c(4,k,2,2,"li",null,h),n()()),e&2&&(i(4),d(o.shortcuts))},dependencies:[l],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&m(t,[{type:C,args:[{selector:"app-docs-key-hint-demo",standalone:!0,imports:[l],template:`
    <div lang="fa" dir="rtl" data-example="key-hint">
      <p>این راهنما کلیدهای کار با سفارش‌ها را نشان می‌دهد. فشردن آن‌ها در این نمونه فرمانی اجرا نمی‌کند.</p>
      <ul style="display: grid; gap: var(--ui-space-2); padding-inline-start: var(--ui-space-6)">
        @for (shortcut of shortcuts; track shortcut.label) {
          <li><baft-key-hint [label]="shortcut.label" [keys]="shortcut.keys" /></li>
        }
      </ul>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&y(t,{className:"KeyHintDemoComponent",filePath:"examples/docs-display/key-hint.component.ts",lineNumber:20});export{t as KeyHintDemoComponent};
