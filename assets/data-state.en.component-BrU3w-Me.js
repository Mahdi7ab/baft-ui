import{b as k,s as C,e as w,f as D,c as T,h as s,T as S,k as i,w as z,j as m,A as n,m as u,n as r,W as M,x as N,o as _,P as j,a as R,cy as L,r as O,t as B,z as v,B as y,y as p,O as b,M as F,F as g,G as f,U as I,R as V,X as A}from"./_dom_renderer-chunk-CbJWs_D5.js";import{k as h,a2 as x}from"./exact-amount.directive-By-NOZIr.js";const E=(a,o)=>o.value;function U(a,o){if(a&1){const t=v();s(0,"button",7),y("click",function(){const l=g(t).$implicit,c=p();return f(c.state.set(l.value))}),n(1),i()}if(a&2){const t=o.$implicit,e=p();b("variant",e.state()===t.value?"primary":"secondary"),u("aria-pressed",e.state()===t.value)("data-action",t.value),r(),F(" ",t.label," ")}}function $(a,o){a&1&&(s(0,"ul",5)(1,"li"),n(2,"Order "),s(3,"bdi"),n(4,"1042"),i(),n(5," · 3 packages, delivery 14:00–16:00"),i(),s(6,"li"),n(7,"Order "),s(8,"bdi"),n(9,"1043"),i(),n(10," · 1 package, awaiting address confirmation"),i()())}function G(a,o){if(a&1){const t=v();s(0,"button",10),y("click",function(){g(t);const l=p(2),c=A(2);return f(l.retry(c))}),n(1,"Retry"),i()}}function P(a,o){if(a&1&&(I(0,"app-data-state",8),m(1,G,2,0,"button",9)),a&2){const t=p(),e=V(6);b("state",e)("title",t.messages[e].title)("description",t.messages[e].description),r(),_(e==="error"?1:-1)}}class d{injector=k(T);state=C("ready",...ngDevMode?[{debugName:"state"}]:[]);states=[{value:"ready",label:"Ready"},{value:"loading",label:"Loading"},{value:"empty",label:"No results"},{value:"error",label:"Error"}];messages={loading:{title:"Loading shipment report",description:"Getting delivery times and package counts from the warehouse."},empty:{title:"No shipments are scheduled for this shift",description:"Check another day or shift in the full report."},error:{title:"Shipment report unavailable",description:"The warehouse connection was lost. Select Retry to load the report again."}};retry(o){this.state.set("ready"),w(()=>o.querySelector('[data-action="ready"]')?.focus(),{injector:this.injector})}static ɵfac=function(t){return new(t||d)};static ɵcmp=D({type:d,selectors:[["app-docs-data-state-demo"]],decls:11,vars:4,consts:[["options",""],["lang","en","dir","ltr","data-example","data-state","data-demo","data-state"],["role","group","aria-label","Sample report state",1,"state-options"],["app-button","","size","lg",3,"variant"],["data-panel",""],["role","list","aria-label","Afternoon shipments"],["role","status",1,"report-status"],["app-button","","size","lg",3,"click","variant"],[3,"state","title","description"],["app-button","","variant","secondary"],["app-button","","variant","secondary",3,"click"]],template:function(t,e){if(t&1&&(s(0,"div",1)(1,"div",2,0),S(3,U,2,4,"button",3,E),i(),s(5,"div",4),z(6),m(7,$,11,0,"ul",5)(8,P,2,4),i(),s(9,"p",6),n(10),i()()),t&2){u("data-state",e.state()),r(3),M(e.states),r(3);const l=N(e.state());r(),_(l==="ready"?7:8),r(3),j(e.state()==="ready"?"The sample report is ready.":e.state()==="loading"?"The sample report is loading.":"")}},dependencies:[h,x],styles:[`
    [data-demo="data-state"] .state-options { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
    [data-demo="data-state"] [data-panel] { min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere; }
    [data-demo="data-state"] ul {
      list-style: none; margin: 0; padding: 0;
    }
    [data-demo="data-state"] li { padding-block: var(--ui-space-2); text-wrap: pretty; }
    [data-demo="data-state"] li + li { border-block-start: 1px solid var(--ui-border); }
    /* The public component's icon is decorative; keep this standalone example text-only. */
    [data-demo="data-state"] app-data-state .material-icons { display: none; }
    [data-demo="data-state"] .report-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&R(d,[{type:O,args:[{selector:"app-docs-data-state-demo",standalone:!0,imports:[h,x],encapsulation:L.None,template:`
    <div lang="en" dir="ltr" data-example="data-state" data-demo="data-state" [attr.data-state]="state()">
      <div #options class="state-options" role="group" aria-label="Sample report state">
        @for (option of states; track option.value) {
          <button app-button size="lg" [variant]="state() === option.value ? 'primary' : 'secondary'"
            [attr.aria-pressed]="state() === option.value" [attr.data-action]="option.value" (click)="state.set(option.value)">
            {{ option.label }}
          </button>
        }
      </div>
      <div data-panel>
        @let active = state();
        @if (active === 'ready') {
          <ul role="list" aria-label="Afternoon shipments">
            <li>Order <bdi>1042</bdi> · 3 packages, delivery 14:00–16:00</li>
            <li>Order <bdi>1043</bdi> · 1 package, awaiting address confirmation</li>
          </ul>
        } @else {
          <app-data-state [state]="active" [title]="messages[active].title" [description]="messages[active].description" />
          @if (active === 'error') {
            <button app-button variant="secondary" (click)="retry(options)">Retry</button>
          }
        }
      </div>
      <p class="report-status" role="status">{{ state() === 'ready' ? 'The sample report is ready.' :
        state() === 'loading' ? 'The sample report is loading.' : '' }}</p>
    </div>
  `,styles:[`
    [data-demo="data-state"] .state-options { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
    [data-demo="data-state"] [data-panel] { min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere; }
    [data-demo="data-state"] ul {
      list-style: none; margin: 0; padding: 0;
    }
    [data-demo="data-state"] li { padding-block: var(--ui-space-2); text-wrap: pretty; }
    [data-demo="data-state"] li + li { border-block-start: 1px solid var(--ui-border); }
    /* The public component's icon is decorative; keep this standalone example text-only. */
    [data-demo="data-state"] app-data-state .material-icons { display: none; }
    [data-demo="data-state"] .report-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&B(d,{className:"DataStateDemoComponent",filePath:"examples/docs-feedback/data-state.en.component.ts",lineNumber:51});export{d as DataStateDemoComponent};
