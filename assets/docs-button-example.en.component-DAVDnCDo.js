import{k as i}from"./exact-amount.directive-By-NOZIr.js";import{s as r,f as p,h as o,B as u,A as s,k as l,O as m,n as c,M as d,a as f,r as _,t as g}from"./_dom_renderer-chunk-CbJWs_D5.js";class e{count=r(0,...ngDevMode?[{debugName:"count"}]:[]);increment(){this.count.update(n=>n+1)}formatCount(){return this.count().toLocaleString("en-US")}static ɵfac=function(t){return new(t||e)};static ɵcmp=p({type:e,selectors:[["app-button-example-en"]],hostAttrs:["lang","en","dir","ltr"],decls:4,vars:4,consts:[["app-button","","variant","primary","size","md",3,"click","disabled","loading","fullWidth"],["role","status"]],template:function(t,a){t&1&&(o(0,"button",0),u("click",function(){return a.increment()}),s(1,"Increment counter"),l(),o(2,"span",1),s(3),l()),t&2&&(m("disabled",!1)("loading",!1)("fullWidth",!1),c(3),d("Count: ",a.formatCount()))},dependencies:[i],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&f(e,[{type:_,args:[{selector:"app-button-example-en",standalone:!0,imports:[i],host:{lang:"en",dir:"ltr"},template:`
    <button app-button
      variant="primary"
      size="md"
      [disabled]="false"
      [loading]="false"
      [fullWidth]="false"
      (click)="increment()">Increment counter</button>
    <span role="status">Count: {{ formatCount() }}</span>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&g(e,{className:"ButtonEnglishExampleComponent",filePath:"examples/docs-button-example.en.component.ts",lineNumber:21});export{e as ButtonEnglishExampleComponent};
