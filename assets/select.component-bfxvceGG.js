import{o as l}from"./exact-amount.directive-By-NOZIr.js";import{s as c,f as m,z as _,h as e,A as u,B as d,k as n,n as o,O as g,M as h,a as f,r as v,t as C,F as x,X as D,G as M}from"./_dom_renderer-chunk-CbJWs_D5.js";class t{method=c("normal",...ngDevMode?[{debugName:"method"}]:[]);static ɵfac=function(s){return new(s||t)};static ɵcmp=m({type:t,selectors:[["app-docs-select-example"]],hostAttrs:["lang","fa","dir","rtl"],decls:10,vars:2,consts:[["shipping",""],["app-select","",3,"change","value"],["value","normal"],["value","express"],["role","status"]],template:function(s,a){if(s&1){const r=_();e(0,"label"),u(1," روش ارسال "),e(2,"select",1,0),d("change",function(){x(r);const i=D(3);return M(a.method.set(i.value))}),e(4,"option",2),u(5,"ارسال عادی"),n(),e(6,"option",3),u(7,"ارسال سریع"),n()()(),e(8,"p",4),u(9),n()}s&2&&(o(2),g("value",a.method()),o(7),h("روش انتخاب‌شده: ",a.method()==="express"?"ارسال سریع":"ارسال عادی"))},dependencies:[l],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&f(t,[{type:v,args:[{selector:"app-docs-select-example",standalone:!0,imports:[l],host:{lang:"fa",dir:"rtl"},template:`
    <label>
      روش ارسال
      <select #shipping app-select [value]="method()" (change)="method.set(shipping.value)">
        <option value="normal">ارسال عادی</option>
        <option value="express">ارسال سریع</option>
      </select>
    </label>
    <p role="status">روش انتخاب‌شده: {{ method() === 'express' ? 'ارسال سریع' : 'ارسال عادی' }}</p>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&C(t,{className:"SelectExampleComponent",filePath:"examples/docs-forms/select.component.ts",lineNumber:22});export{t as SelectExampleComponent};
