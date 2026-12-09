import{I as s}from"./exact-amount.directive-By-NOZIr.js";import{f as o,h as t,A as r,k as p,U as n,n as i,O as c,a as m,r as d,t as u}from"./_dom_renderer-chunk-CbJWs_D5.js";class e{static ɵfac=function(a){return new(a||e)};static ɵcmp=o({type:e,selectors:[["app-docs-capacity-meter-demo"]],decls:8,vars:4,consts:[["lang","en","dir","ltr","data-example","capacity-meter"],[2,"display","grid","gap","var(--ui-space-4)","max-inline-size","28rem"],["label","Ready-to-ship shelving (parcels)",3,"value","max"],["label","Courier pickup area (parcels)",3,"value","max"]],template:function(a,y){a&1&&(t(0,"div",0)(1,"p"),r(2,"Before the courier arrives, compare the parcel count with the capacity of each warehouse area."),p(),t(3,"div",1),n(4,"baft-capacity-meter",2)(5,"baft-capacity-meter",3),p(),t(6,"p"),r(7,"The courier pickup area is full. Additional parcels stay on the shelves."),p()()),a&2&&(i(4),c("value",72)("max",120),i(),c("value",48)("max",48))},dependencies:[s],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&m(e,[{type:d,args:[{selector:"app-docs-capacity-meter-demo",standalone:!0,imports:[s],template:`
    <div lang="en" dir="ltr" data-example="capacity-meter">
      <p>Before the courier arrives, compare the parcel count with the capacity of each warehouse area.</p>
      <div style="display: grid; gap: var(--ui-space-4); max-inline-size: 28rem">
        <baft-capacity-meter label="Ready-to-ship shelving (parcels)" [value]="72" [max]="120" />
        <baft-capacity-meter label="Courier pickup area (parcels)" [value]="48" [max]="48" />
      </div>
      <p>The courier pickup area is full. Additional parcels stay on the shelves.</p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&u(e,{className:"CapacityMeterDemoComponent",filePath:"examples/docs-display/capacity-meter.en.component.ts",lineNumber:20});export{e as CapacityMeterDemoComponent};
