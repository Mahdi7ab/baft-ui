import{a4 as l}from"./exact-amount.directive-DOyq8uQ9.js";import{f as p,h as t,k as r,m as d,Z as m,p as o,_ as u,a as c,y as b,z as g,G as _,t as f,H as v}from"./_dom_renderer-chunk-BDgSXz_Y.js";const y=(s,a)=>a.number;function x(s,a){if(s&1&&(t(0,"div")(1,"dt"),r(2,"Order "),t(3,"bdi"),r(4),d()(),t(5,"dd"),_(6,"app-status-badge",1),d()()),s&2){const e=a.$implicit;o(4),f(e.number),o(2),v("label",e.label)("tone",e.tone)}}class n{orders=[{number:"1042",label:"Delivered",tone:"success"},{number:"1043",label:"Ready to ship",tone:"info"},{number:"1044",label:"Awaiting address confirmation",tone:"warning"},{number:"1045",label:"Delivery failed",tone:"danger"},{number:"1046",label:"Not yet scheduled",tone:"neutral"}];static ɵfac=function(e){return new(e||n)};static ɵcmp=p({type:n,selectors:[["app-docs-status-badge-demo"]],decls:6,vars:0,consts:[["lang","en","dir","ltr","data-example","status-badge"],[3,"label","tone"]],template:function(e,i){e&1&&(t(0,"div",0)(1,"p"),r(2,"Shipping status for today’s orders"),d(),t(3,"dl"),m(4,x,7,3,"div",null,y),d()()),e&2&&(o(4),u(i.orders))},dependencies:[l],styles:[`dl[_ngcontent-%COMP%] { margin: 0; max-inline-size: 25rem; }
    dl[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;
      gap: var(--ui-space-1) var(--ui-space-3); padding-block: var(--ui-space-2);
      border-block-end: 1px solid var(--ui-border);
    }
    dd[_ngcontent-%COMP%] { margin: 0; }`]})}(typeof ngDevMode>"u"||ngDevMode)&&c(n,[{type:b,args:[{selector:"app-docs-status-badge-demo",standalone:!0,imports:[l],template:`
    <div lang="en" dir="ltr" data-example="status-badge">
      <p>Shipping status for today’s orders</p>
      <dl>
        @for (order of orders; track order.number) {
          <div>
            <dt>Order <bdi>{{ order.number }}</bdi></dt>
            <dd><app-status-badge [label]="order.label" [tone]="order.tone" /></dd>
          </div>
        }
      </dl>
    </div>
  `,styles:[`
    dl { margin: 0; max-inline-size: 25rem; }
    dl > div {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;
      gap: var(--ui-space-1) var(--ui-space-3); padding-block: var(--ui-space-2);
      border-block-end: 1px solid var(--ui-border);
    }
    dd { margin: 0; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&g(n,{className:"StatusBadgeDemo",filePath:"examples/docs-display/status-badge.en.component.ts",lineNumber:32});export{n as StatusBadgeDemo};
