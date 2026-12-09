import{o as l}from"./exact-amount.directive-By-NOZIr.js";import{s as m,f as c,z as h,h as e,A as n,B as g,k as p,n as o,O as _,M as u,a as f,r as v,t as x,F as S,X as E,G as C}from"./_dom_renderer-chunk-CbJWs_D5.js";class t{method=m("normal",...ngDevMode?[{debugName:"method"}]:[]);static ɵfac=function(s){return new(s||t)};static ɵcmp=c({type:t,selectors:[["app-docs-select-example-en"]],hostAttrs:["lang","en","dir","ltr"],decls:10,vars:2,consts:[["shipping",""],["app-select","",3,"change","value"],["value","normal"],["value","express"],["role","status"]],template:function(s,a){if(s&1){const r=h();e(0,"label"),n(1," Shipping method "),e(2,"select",1,0),g("change",function(){S(r);const d=E(3);return C(a.method.set(d.value))}),e(4,"option",2),n(5,"Standard shipping"),p(),e(6,"option",3),n(7,"Express shipping"),p()()(),e(8,"p",4),n(9),p()}s&2&&(o(2),_("value",a.method()),o(7),u("Selected method: ",a.method()==="express"?"Express shipping":"Standard shipping"))},dependencies:[l],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&f(t,[{type:v,args:[{selector:"app-docs-select-example-en",standalone:!0,imports:[l],host:{lang:"en",dir:"ltr"},template:`
    <label>
      Shipping method
      <select #shipping app-select [value]="method()" (change)="method.set(shipping.value)">
        <option value="normal">Standard shipping</option>
        <option value="express">Express shipping</option>
      </select>
    </label>
    <p role="status">Selected method: {{ method() === 'express' ? 'Express shipping' : 'Standard shipping' }}</p>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&x(t,{className:"SelectEnglishExampleComponent",filePath:"examples/docs-forms/select.en.component.ts",lineNumber:22});export{t as SelectEnglishExampleComponent};
