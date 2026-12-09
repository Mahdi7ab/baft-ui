import{U as l}from"./exact-amount.directive-DsiAmuzb.js";import{s as i,ɵ as p,a as o,b as m,c as s,d as u,e as r,f as c,g as d,h as f,C as _,i as b}from"./_dom_renderer-chunk-D3pxycAf.js";class e{count=i(0,...ngDevMode?[{debugName:"count"}]:[]);increment(){this.count.update(n=>n+1)}formatCount(){return this.count().toLocaleString("fa")}static ɵfac=function(t){return new(t||e)};static ɵcmp=p({type:e,selectors:[["app-button-example"]],decls:4,vars:4,consts:[["app-button","","variant","primary","size","md",3,"click","disabled","loading","fullWidth"],["role","status"]],template:function(t,a){t&1&&(o(0,"button",0),m("click",function(){return a.increment()}),s(1,"افزایش شمارنده"),u(),o(2,"span",1),s(3),u()),t&2&&(r("disabled",!1)("loading",!1)("fullWidth",!1),c(3),d("تعداد: ",a.formatCount()))},dependencies:[l],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&f(e,[{type:_,args:[{selector:"app-button-example",standalone:!0,imports:[l],template:`
    <button app-button
      variant="primary"
      size="md"
      [disabled]="false"
      [loading]="false"
      [fullWidth]="false"
      (click)="increment()">افزایش شمارنده</button>
    <span role="status">تعداد: {{ formatCount() }}</span>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&b(e,{className:"ButtonExampleComponent",filePath:"examples/docs-button-example.component.ts",lineNumber:20});export{e as ButtonExampleComponent};
