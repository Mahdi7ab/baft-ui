import{s as u,f as b,h as a,B as v,A as n,k as i,T as f,a2 as w,n as p,O as g,P as h,W as y,a as k,cy as _,r as x,t as S}from"./_dom_renderer-chunk-CbJWs_D5.js";import{an as m}from"./exact-amount.directive-By-NOZIr.js";function D(c,e){if(c&1&&(a(0,"li"),n(1),i()),c&2){const s=e.$implicit;p(),h(s)}}const d=[{href:"#shell-demo-overview",label:"Overview",summary:"Morning shift at the Tehran warehouse",rows:["6 orders being packed","3 packages ready for courier pickup"]},{href:"#shell-demo-orders",label:"Orders",summary:"Latest orders from this shift",rows:["Order 1042, Maryam Kiani: Ready to ship","Order 1045, Ali Rezaei: Packing in progress"]},{href:"#shell-demo-dispatch",label:"Dispatch planning",summary:"Today’s courier pickup schedule",rows:["Tehran: 14:00–16:00","Karaj: 16:00–18:00"]}];class o{themeModeLabels={light:"Light",dark:"Dark",system:"System"};groups=[{label:"Warehouse operations",links:d}];view=u(d[0],...ngDevMode?[{debugName:"view"}]:[]);selectView(e){const s=e.target.closest("a"),l=e.currentTarget.querySelector(".bf-shell-main"),t=d.find(r=>r.href===s?.getAttribute("href"));t&&(e.preventDefault(),!(e.type==="auxclick"||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)&&(this.view.set(t),l?.focus()))}static ɵfac=function(s){return new(s||o)};static ɵcmp=b({type:o,selectors:[["app-docs-app-shell-demo"]],hostAttrs:[2,"display","block","min-inline-size","0"],decls:13,vars:5,consts:[["lang","en","dir","ltr","data-example","app-shell",1,"docs-app-shell-preview",3,"click","auxclick"],["navigationLabel","Warehouse navigation","skipLabel","Skip to example content","themeLabel","Example theme",3,"themeModeLabels","groups","currentRoute"],["baftShellBrand",""],["baftShellToolbar",""]],template:function(s,l){s&1&&(a(0,"div",0),v("click",function(r){return l.selectView(r)})("auxclick",function(r){return l.selectView(r)}),a(1,"baft-app-shell",1)(2,"strong",2),n(3,"Shipping Operations Desk"),i(),a(4,"span",3),n(5,"Tehran warehouse"),i(),a(6,"h3"),n(7),i(),a(8,"p"),n(9),i(),a(10,"ul"),f(11,D,2,1,"li",null,w),i()()()),s&2&&(p(),g("themeModeLabels",l.themeModeLabels)("groups",l.groups)("currentRoute",l.view().href),p(6),h(l.view().label),p(2),h(l.view().summary),p(2),y(l.view().rows))},dependencies:[m],styles:[`
  .docs-app-shell-preview { container: app-shell-demo / inline-size; min-inline-size: 0; }
  .docs-app-shell-preview .bf-shell { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); isolation: isolate; }
  .docs-app-shell-preview .bf-shell-layout { min-block-size: 15rem; }
  .docs-app-shell-preview .bf-shell-header { border-radius: var(--ui-radius-md) var(--ui-radius-md) 0 0; }
  .docs-app-shell-preview .bf-shell-side { inline-size: min(12rem, 30vw); }
  .docs-app-shell-preview .bf-shell-main { padding: var(--ui-space-4); }
  .docs-app-shell-preview .bf-shell-main:focus-visible { outline-offset: -3px; }
  .docs-app-shell-preview .bf-shell-main :is(h3, p) { margin: 0 0 var(--ui-space-2); }
  .docs-app-shell-preview .bf-shell-main p { color: var(--ui-text-muted); }
  .docs-app-shell-preview .bf-shell-main ul { margin: 0; padding-inline-start: var(--ui-space-6); }
  .docs-app-shell-preview .bf-shell-actions > button:is(:hover, [aria-pressed='true']),
  .docs-app-shell-preview .bf-shell-toggle:hover { background: var(--ui-surface-muted); }
  @container app-shell-demo (max-width: 34rem) {
    .docs-app-shell-preview .bf-shell-layout { grid-template-columns: minmax(0, 1fr); }
    .docs-app-shell-preview .bf-shell-side, .docs-app-shell-preview .bf-shell-side + .bf-shell-main { grid-column: 1; }
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; border-inline-end: 0; border-block-end: 1px solid var(--ui-border); }
    .docs-app-shell-preview .bf-shell-toggle { display: inline-block; }
    .docs-app-shell-preview .bf-shell-side nav[data-expanded='false'] { display: none; }
  }
  @media (max-width: 48rem) {
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; }
  }
`],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&k(o,[{type:x,args:[{selector:"app-docs-app-shell-demo",standalone:!0,imports:[m],host:{style:"display: block; min-inline-size: 0"},encapsulation:_.None,template:`
    <div lang="en" dir="ltr" data-example="app-shell" class="docs-app-shell-preview"
      (click)="selectView($event)" (auxclick)="selectView($event)">
      <baft-app-shell [themeModeLabels]="themeModeLabels" [groups]="groups" [currentRoute]="view().href" navigationLabel="Warehouse navigation"
        skipLabel="Skip to example content" themeLabel="Example theme">
        <strong baftShellBrand>Shipping Operations Desk</strong>
        <span baftShellToolbar>Tehran warehouse</span>
        <h3>{{ view().label }}</h3>
        <p>{{ view().summary }}</p>
        <ul>@for (row of view().rows; track row) { <li>{{ row }}</li> }</ul>
      </baft-app-shell>
    </div>
  `,styles:[`
  .docs-app-shell-preview { container: app-shell-demo / inline-size; min-inline-size: 0; }
  .docs-app-shell-preview .bf-shell { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); isolation: isolate; }
  .docs-app-shell-preview .bf-shell-layout { min-block-size: 15rem; }
  .docs-app-shell-preview .bf-shell-header { border-radius: var(--ui-radius-md) var(--ui-radius-md) 0 0; }
  .docs-app-shell-preview .bf-shell-side { inline-size: min(12rem, 30vw); }
  .docs-app-shell-preview .bf-shell-main { padding: var(--ui-space-4); }
  .docs-app-shell-preview .bf-shell-main:focus-visible { outline-offset: -3px; }
  .docs-app-shell-preview .bf-shell-main :is(h3, p) { margin: 0 0 var(--ui-space-2); }
  .docs-app-shell-preview .bf-shell-main p { color: var(--ui-text-muted); }
  .docs-app-shell-preview .bf-shell-main ul { margin: 0; padding-inline-start: var(--ui-space-6); }
  .docs-app-shell-preview .bf-shell-actions > button:is(:hover, [aria-pressed='true']),
  .docs-app-shell-preview .bf-shell-toggle:hover { background: var(--ui-surface-muted); }
  @container app-shell-demo (max-width: 34rem) {
    .docs-app-shell-preview .bf-shell-layout { grid-template-columns: minmax(0, 1fr); }
    .docs-app-shell-preview .bf-shell-side, .docs-app-shell-preview .bf-shell-side + .bf-shell-main { grid-column: 1; }
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; border-inline-end: 0; border-block-end: 1px solid var(--ui-border); }
    .docs-app-shell-preview .bf-shell-toggle { display: inline-block; }
    .docs-app-shell-preview .bf-shell-side nav[data-expanded='false'] { display: none; }
  }
  @media (max-width: 48rem) {
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; }
  }
`]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&S(o,{className:"AppShellDemo",filePath:"examples/docs-navigation/app-shell.en.component.ts",lineNumber:58});export{o as AppShellDemo};
