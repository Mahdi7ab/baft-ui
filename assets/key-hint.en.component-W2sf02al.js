import{ad as r}from"./exact-amount.directive-CvmfXmQG.js";import{f as p,h as n,k as d,m as o,Z as c,p as i,_ as m,a as h,y as u,z as y,G as f,H as _}from"./_dom_renderer-chunk-B9S79-rk.js";const k=(s,t)=>t.label;function g(s,t){if(s&1&&(n(0,"li"),f(1,"baft-key-hint",2),o()),s&2){const e=t.$implicit;i(),_("label",e.label)("keys",e.keys)}}class a{shortcuts=[{label:"Save order draft",keys:["Ctrl","S"]},{label:"Search archived orders and shipments",keys:["Ctrl","Shift","F"]},{label:"Close the search window",keys:["Esc"]}];static ɵfac=function(e){return new(e||a)};static ɵcmp=p({type:a,selectors:[["app-docs-key-hint-demo"]],decls:6,vars:0,consts:[["lang","en","dir","ltr","data-example","key-hint"],[2,"display","grid","gap","var(--ui-space-2)","padding-inline-start","var(--ui-space-6)"],[3,"label","keys"]],template:function(e,l){e&1&&(n(0,"div",0)(1,"p"),d(2,"These shortcuts are for working with orders. Pressing them in this example does not run a command."),o(),n(3,"ul",1),c(4,g,2,2,"li",null,k),o()()),e&2&&(i(4),m(l.shortcuts))},dependencies:[r],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&h(a,[{type:u,args:[{selector:"app-docs-key-hint-demo",standalone:!0,imports:[r],template:`
    <div lang="en" dir="ltr" data-example="key-hint">
      <p>These shortcuts are for working with orders. Pressing them in this example does not run a command.</p>
      <ul style="display: grid; gap: var(--ui-space-2); padding-inline-start: var(--ui-space-6)">
        @for (shortcut of shortcuts; track shortcut.label) {
          <li><baft-key-hint [label]="shortcut.label" [keys]="shortcut.keys" /></li>
        }
      </ul>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&y(a,{className:"KeyHintDemoComponent",filePath:"examples/docs-display/key-hint.en.component.ts",lineNumber:20});export{a as KeyHintDemoComponent};
