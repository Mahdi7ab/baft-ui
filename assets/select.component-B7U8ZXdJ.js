import{o as l}from"./exact-amount.directive-C3dV1G-S.js";import{s as c,f as m,O as _,h as e,k as u,n as d,m as n,p as o,H as g,q as h,a as f,y as v,z as C,P as x,$ as y,Q as D}from"./_dom_renderer-chunk-Xs1qB9r1.js";class t{method=c("normal",...ngDevMode?[{debugName:"method"}]:[]);static ɵfac=function(s){return new(s||t)};static ɵcmp=m({type:t,selectors:[["app-docs-select-example"]],hostAttrs:["lang","fa","dir","rtl"],decls:10,vars:2,consts:[["shipping",""],["app-select","",3,"change","value"],["value","normal"],["value","express"],["role","status"]],template:function(s,a){if(s&1){const r=_();e(0,"label"),u(1," روش ارسال "),e(2,"select",1,0),d("change",function(){x(r);const i=y(3);return D(a.method.set(i.value))}),e(4,"option",2),u(5,"ارسال عادی"),n(),e(6,"option",3),u(7,"ارسال سریع"),n()()(),e(8,"p",4),u(9),n()}s&2&&(o(2),g("value",a.method()),o(7),h("روش انتخاب‌شده: ",a.method()==="express"?"ارسال سریع":"ارسال عادی"))},dependencies:[l],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&f(t,[{type:v,args:[{selector:"app-docs-select-example",standalone:!0,imports:[l],host:{lang:"fa",dir:"rtl"},template:`
    <label>
      روش ارسال
      <select #shipping app-select [value]="method()" (change)="method.set(shipping.value)">
        <option value="normal">ارسال عادی</option>
        <option value="express">ارسال سریع</option>
      </select>
    </label>
    <p role="status">روش انتخاب‌شده: {{ method() === 'express' ? 'ارسال سریع' : 'ارسال عادی' }}</p>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&C(t,{className:"SelectExampleComponent",filePath:"examples/docs-forms/select.component.ts",lineNumber:22});export{t as SelectExampleComponent};
