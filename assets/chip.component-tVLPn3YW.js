import{b as g,s as y,e as z,f as D,c as F,h as n,A as s,k as t,U as A,j as m,n as l,o as d,P as w,a as k,cy as j,r as M,t as N,z as _,B as x,y as r,O as T,F as f,X as h,G as C}from"./_dom_renderer-chunk-CbJWs_D5.js";import{K as v,k as b}from"./exact-amount.directive-By-NOZIr.js";function V(o,i){if(o&1){const e=_();n(0,"li",4)(1,"baft-chip",6),x("remove",function(){f(e);const p=r(),c=h(1);return C(p.toggleFilter(c))}),t()()}if(o&2){const e=r();l(),T("text",e.deliveryFilter)}}function B(o,i){if(o&1){const e=_();n(0,"div",4)(1,"button",7),x("click",function(){f(e);const p=r(),c=h(1);return C(p.toggleFilter(c))}),s(2," بازگردانی فیلتر زمان تحویل "),t()()}}class u{injector=g(F);active=y(!0,...ngDevMode?[{debugName:"active"}]:[]);deliveryFilter="تحویل در روزهای کاری، پس از هماهنگی تلفنی با مسئول دریافت سفارش";toggleFilter(i){this.active.update(e=>!e),z(()=>i.querySelector("[data-chip-action] button")?.focus(),{injector:this.injector})}static ɵfac=function(e){return new(e||u)};static ɵcmp=D({type:u,selectors:[["app-docs-chip-demo"]],decls:11,vars:3,consts:[["example",""],["lang","fa","dir","rtl","data-example","chip"],["role","list","aria-label","فیلترهای فعال سفارش‌ها"],["text","انبار تهران","tone","secondary","appearance","outlined"],["data-chip-action",""],["role","status"],["tone","info","removable","",3,"remove","text"],["app-button","","type","button","variant","secondary","size","lg",3,"click"]],template:function(e,a){e&1&&(n(0,"div",1,0)(2,"p"),s(3,"فیلترهای فعال برای مشاهدهٔ سفارش‌ها"),t(),n(4,"ul",2)(5,"li"),A(6,"baft-chip",3),t(),m(7,V,2,1,"li",4),t(),n(8,"p",5),s(9),t(),m(10,B,3,0,"div",4),t()),e&2&&(l(7),d(a.active()?7:-1),l(2),w(a.active()?"فیلتر زمان تحویل فعال است.":"فیلتر زمان تحویل حذف شد."),l(),d(a.active()?-1:10))},dependencies:[v,b],styles:[`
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
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&k(u,[{type:M,args:[{selector:"app-docs-chip-demo",standalone:!0,imports:[v,b],encapsulation:j.None,template:`
    <div #example lang="fa" dir="rtl" data-example="chip">
      <p>فیلترهای فعال برای مشاهدهٔ سفارش‌ها</p>
      <ul role="list" aria-label="فیلترهای فعال سفارش‌ها">
        <li><baft-chip text="انبار تهران" tone="secondary" appearance="outlined" /></li>
        @if (active()) {
          <li data-chip-action><baft-chip [text]="deliveryFilter" tone="info" removable (remove)="toggleFilter(example)" /></li>
        }
      </ul>
      <p role="status">{{ active() ? 'فیلتر زمان تحویل فعال است.' : 'فیلتر زمان تحویل حذف شد.' }}</p>
      @if (!active()) {
        <div data-chip-action>
          <button app-button type="button" variant="secondary" size="lg" (click)="toggleFilter(example)">
            بازگردانی فیلتر زمان تحویل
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
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&N(u,{className:"ChipDemo",filePath:"examples/docs-display/chip.component.ts",lineNumber:44});export{u as ChipDemo};
