import{o as t}from"./exact-amount.directive-DsiAmuzb.js";import{ɵ as s,a as o,k as d,d as i,f as l,e as p,h as c,C as m,i as u}from"./_dom_renderer-chunk-D3pxycAf.js";class e{readyOrders=new Intl.NumberFormat("en-US").format(24);static ɵfac=function(a){return new(a||e)};static ɵcmp=s({type:e,selectors:[["app-docs-stat-card-demo"]],decls:2,vars:1,consts:[["lang","en","dir","ltr","data-example","stat-card",2,"min-inline-size","0","overflow-wrap","anywhere","line-height","1.65"],["title","Orders ready for afternoon pickup at the central Tehran warehouse","unit","orders","description","This sample report counts only packed orders with a destination label. It excludes orders awaiting packing or already handed to the courier.",3,"value"]],template:function(a,n){a&1&&(o(0,"div",0),d(1,"app-stat-card",1),i()),a&2&&(l(),p("value",n.readyOrders))},dependencies:[t],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&c(e,[{type:m,args:[{selector:"app-docs-stat-card-demo",standalone:!0,imports:[t],template:`
    <div lang="en" dir="ltr" data-example="stat-card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <app-stat-card
        title="Orders ready for afternoon pickup at the central Tehran warehouse"
        [value]="readyOrders"
        unit="orders"
        description="This sample report counts only packed orders with a destination label. It excludes orders awaiting packing or already handed to the courier."
      />
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&u(e,{className:"StatCardDemo",filePath:"examples/docs-display/stat-card.en.component.ts",lineNumber:20});export{e as StatCardDemo};
