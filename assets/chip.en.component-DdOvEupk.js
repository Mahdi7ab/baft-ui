import{b as y,s as C,e as z,f as w,c as D,h as n,A as p,k as t,U as T,j as m,n as r,o as u,P as F,a as k,cy as j,r as M,t as A,z as _,B as f,y as d,O as N,F as h,X as v,G as x}from"./_dom_renderer-chunk-CbJWs_D5.js";import{K as b,k as g}from"./exact-amount.directive-By-NOZIr.js";function V(o,i){if(o&1){const e=_();n(0,"li",4)(1,"baft-chip",6),f("remove",function(){h(e);const s=d(),c=v(1);return x(s.toggleFilter(c))}),t()()}if(o&2){const e=d();r(),N("text",e.deliveryFilter)}}function B(o,i){if(o&1){const e=_();n(0,"div",4)(1,"button",7),f("click",function(){h(e);const s=d(),c=v(1);return x(s.toggleFilter(c))}),p(2," Restore delivery time filter "),t()()}}class l{injector=y(D);active=C(!0,...ngDevMode?[{debugName:"active"}]:[]);deliveryFilter="Weekday delivery after calling the recipient";toggleFilter(i){this.active.update(e=>!e),z(()=>i.querySelector("[data-chip-action] button")?.focus(),{injector:this.injector})}static ɵfac=function(e){return new(e||l)};static ɵcmp=w({type:l,selectors:[["app-docs-chip-demo"]],decls:11,vars:3,consts:[["example",""],["lang","en","dir","ltr","data-example","chip"],["role","list","aria-label","Active order filters"],["text","Tehran warehouse","tone","secondary","appearance","outlined"],["data-chip-action",""],["role","status"],["tone","info","removable","",3,"remove","text"],["app-button","","type","button","variant","secondary","size","lg",3,"click"]],template:function(e,a){e&1&&(n(0,"div",1,0)(2,"p"),p(3,"Active filters for the order list"),t(),n(4,"ul",2)(5,"li"),T(6,"baft-chip",3),t(),m(7,V,2,1,"li",4),t(),n(8,"p",5),p(9),t(),m(10,B,3,0,"div",4),t()),e&2&&(r(7),u(a.active()?7:-1),r(2),F(a.active()?"The delivery time filter is active.":"The delivery time filter was removed."),r(),u(a.active()?-1:10))},dependencies:[b,g],styles:[`
    [data-example="chip"] ul {
      display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2);
      margin: 0; padding: 0; list-style: none;
    }
    [data-example="chip"] li { min-inline-size: 0; max-inline-size: 100%; }
    [data-example="chip"] .bf-chip { box-sizing: border-box; max-inline-size: min(100%, 24rem); }
    [data-example="chip"] .bf-chip > span { min-inline-size: 0; }
    [data-example="chip"] .bf-chip > button {
      flex: none; min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch); cursor: pointer;
    }
    [data-example="chip"] [role="status"] { color: var(--ui-text-muted); }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&k(l,[{type:M,args:[{selector:"app-docs-chip-demo",standalone:!0,imports:[b,g],encapsulation:j.None,template:`
    <div #example lang="en" dir="ltr" data-example="chip">
      <p>Active filters for the order list</p>
      <ul role="list" aria-label="Active order filters">
        <li><baft-chip text="Tehran warehouse" tone="secondary" appearance="outlined" /></li>
        @if (active()) {
          <li data-chip-action><baft-chip [text]="deliveryFilter" tone="info" removable (remove)="toggleFilter(example)" /></li>
        }
      </ul>
      <p role="status">{{ active() ? 'The delivery time filter is active.' : 'The delivery time filter was removed.' }}</p>
      @if (!active()) {
        <div data-chip-action>
          <button app-button type="button" variant="secondary" size="lg" (click)="toggleFilter(example)">
            Restore delivery time filter
          </button>
        </div>
      }
    </div>
  `,styles:[`
    [data-example="chip"] ul {
      display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2);
      margin: 0; padding: 0; list-style: none;
    }
    [data-example="chip"] li { min-inline-size: 0; max-inline-size: 100%; }
    [data-example="chip"] .bf-chip { box-sizing: border-box; max-inline-size: min(100%, 24rem); }
    [data-example="chip"] .bf-chip > span { min-inline-size: 0; }
    [data-example="chip"] .bf-chip > button {
      flex: none; min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch); cursor: pointer;
    }
    [data-example="chip"] [role="status"] { color: var(--ui-text-muted); }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&A(l,{className:"ChipDemo",filePath:"examples/docs-display/chip.en.component.ts",lineNumber:44});export{l as ChipDemo};
