import{s as g,f as m,h as a,B as u,A as n,k as e,j as h,m as d,n as l,M as f,o as b,P as v,a as _,cy as k,r as w,t as y}from"./_dom_renderer-chunk-CbJWs_D5.js";import{ae as p,k as c}from"./exact-amount.directive-By-NOZIr.js";function D(r,t){r&1&&(a(0,"baft-splash")(1,"strong"),n(2,"Baft Shipping Desk"),e(),a(3,"span"),n(4,"Loading warehouse settings…"),e()())}function x(r,t){r&1&&(a(0,"div",3)(1,"strong"),n(2,"Baft Shipping Desk"),e(),a(3,"span"),n(4,"Tehran warehouse · Afternoon shift"),e()())}class o{loading=g(!1,...ngDevMode?[{debugName:"loading"}]:[]);toggle(){this.loading.update(t=>!t)}static ɵfac=function(i){return new(i||o)};static ɵcmp=m({type:o,selectors:[["app-docs-splash-demo"]],decls:8,vars:5,consts:[["lang","en","dir","ltr","data-example","splash","data-demo","splash"],["app-button","","variant","secondary","size","lg",3,"click"],["data-panel",""],[1,"workspace"],["role","status",1,"startup-status"]],template:function(i,s){i&1&&(a(0,"div",0)(1,"button",1),u("click",function(){return s.toggle()}),n(2),e(),a(3,"div",2),h(4,D,5,0,"baft-splash")(5,x,5,0,"div",3),e(),a(6,"p",4),n(7),e()()),i&2&&(d("data-state",s.loading()?"loading":"ready"),l(),d("data-action",s.loading()?"hide":"show"),l(),f(" ",s.loading()?"Finish sample startup":"Show splash screen"," "),l(2),b(s.loading()?4:5),l(3),v(s.loading()?"The shipping desk is starting.":"The shipping desk is ready."))},dependencies:[p,c],styles:[`
    [data-demo="splash"] .bf-shell-splash { min-block-size: 7rem; }
    [data-demo="splash"] [data-panel] {
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface); text-align: center;
    }
    [data-demo="splash"] .workspace {
      box-sizing: border-box; min-block-size: 7rem; display: grid; place-content: center;
      padding: var(--ui-space-3) var(--ui-space-4);
    }
    [data-demo="splash"] .startup-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&_(o,[{type:w,args:[{selector:"app-docs-splash-demo",standalone:!0,imports:[p,c],encapsulation:k.None,template:`
    <div lang="en" dir="ltr" data-example="splash" data-demo="splash" [attr.data-state]="loading() ? 'loading' : 'ready'">
      <button app-button variant="secondary" size="lg" [attr.data-action]="loading() ? 'hide' : 'show'"
        (click)="toggle()">
        {{ loading() ? 'Finish sample startup' : 'Show splash screen' }}
      </button>
      <div data-panel>
        @if (loading()) {
          <baft-splash><strong>Baft Shipping Desk</strong><span>Loading warehouse settings…</span></baft-splash>
        } @else {
          <div class="workspace">
            <strong>Baft Shipping Desk</strong>
            <span>Tehran warehouse · Afternoon shift</span>
          </div>
        }
      </div>
      <p class="startup-status" role="status">{{ loading() ? 'The shipping desk is starting.' : 'The shipping desk is ready.' }}</p>
    </div>
  `,styles:[`
    [data-demo="splash"] .bf-shell-splash { min-block-size: 7rem; }
    [data-demo="splash"] [data-panel] {
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface); text-align: center;
    }
    [data-demo="splash"] .workspace {
      box-sizing: border-box; min-block-size: 7rem; display: grid; place-content: center;
      padding: var(--ui-space-3) var(--ui-space-4);
    }
    [data-demo="splash"] .startup-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&y(o,{className:"SplashDemoComponent",filePath:"examples/docs-feedback/splash.en.component.ts",lineNumber:44});export{o as SplashDemoComponent};
