import{a5 as l}from"./exact-amount.directive-CvmfXmQG.js";import{f as c,h as o,k as s,m as d,Z as p,p as n,_ as m,a as u,y as g,z as b,G as f,t as _,H as v,q as x}from"./_dom_renderer-chunk-B9S79-rk.js";const y=(i,t)=>t.label;function w(i,t){if(i&1&&(o(0,"div")(1,"dt"),s(2),d(),o(3,"dd"),f(4,"baft-count-badge",1),s(5),d()()),i&2){const e=t.$implicit;n(2),_(e.label),n(2),v("count",e.count)("max",e.max??99)("showZero",e.showZero??!1),n(),x(" ",e.empty," ")}}class a{counts=[{label:"Orders ready to ship",count:12},{label:"Unread notifications",count:132,max:99},{label:"Returns awaiting review",count:0,empty:"None"},{label:"Failed shipments today",count:0,showZero:!0}];static ɵfac=function(e){return new(e||a)};static ɵcmp=c({type:a,selectors:[["app-docs-count-badge-demo"]],decls:6,vars:0,consts:[["lang","en","dir","ltr","data-example","count-badge"],[3,"count","max","showZero"]],template:function(e,r){e&1&&(o(0,"div",0)(1,"p"),s(2,"Order and notification counts in the operations dashboard"),d(),o(3,"dl"),p(4,w,6,5,"div",null,y),d()()),e&2&&(n(4),m(r.counts))},dependencies:[l],styles:[`dl[_ngcontent-%COMP%] { margin: 0; max-inline-size: 25rem; }
    dl[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;
      gap: 0 var(--ui-space-3); padding-block: var(--ui-space-2); border-block-end: 1px solid var(--ui-border);
    }
    dd[_ngcontent-%COMP%] { margin: 0; }`]})}(typeof ngDevMode>"u"||ngDevMode)&&u(a,[{type:g,args:[{selector:"app-docs-count-badge-demo",standalone:!0,imports:[l],template:`
    <div lang="en" dir="ltr" data-example="count-badge">
      <p>Order and notification counts in the operations dashboard</p>
      <dl>
        @for (item of counts; track item.label) {
          <div>
            <dt>{{ item.label }}</dt>
            <dd>
              <baft-count-badge [count]="item.count" [max]="item.max ?? 99" [showZero]="item.showZero ?? false" />
              {{ item.empty }}
            </dd>
          </div>
        }
      </dl>
    </div>
  `,styles:[`
    dl { margin: 0; max-inline-size: 25rem; }
    dl > div {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;
      gap: 0 var(--ui-space-3); padding-block: var(--ui-space-2); border-block-end: 1px solid var(--ui-border);
    }
    dd { margin: 0; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&b(a,{className:"CountBadgeDemo",filePath:"examples/docs-display/count-badge.en.component.ts",lineNumber:34});export{a as CountBadgeDemo};
