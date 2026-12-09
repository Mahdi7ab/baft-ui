import{ad as g,k as c}from"./exact-amount.directive-By-NOZIr.js";import{s as v,f,h as a,B as _,A as n,k as e,j as l,m,n as r,M as b,o as p,P as k,a as h,r as y,t as C,U as u,O as w}from"./_dom_renderer-chunk-CbJWs_D5.js";function x(t,i){t&1&&u(0,"baft-skeleton",9)(1,"baft-skeleton",10),t&2&&(r(),w("lines",3))}function M(t,i){t&1&&(a(0,"span",11),n(1,"T"),e(),a(2,"dl")(3,"div")(4,"dt"),n(5,"Origin:"),e(),a(6,"dd"),n(7,"Tehran warehouse"),e()(),a(8,"div")(9,"dt"),n(10,"Packages:"),e(),a(11,"dd"),n(12,"3 packs of paper"),e()(),a(13,"div")(14,"dt"),n(15,"Delivery window:"),e(),a(16,"dd"),n(17,"14:00–16:00"),e()()())}function D(t,i){t&1&&u(0,"baft-skeleton",6)}function P(t,i){t&1&&(a(0,"div",7)(1,"span"),n(2,"Destination label"),e(),a(3,"strong"),n(4,"Vanak, Tehran"),e()())}class d{loading=v(!0,...ngDevMode?[{debugName:"loading"}]:[]);toggle(){this.loading.update(i=>!i)}static ɵfac=function(s){return new(s||d)};static ɵcmp=f({type:d,selectors:[["app-docs-skeleton-demo"]],decls:17,vars:6,consts:[["lang","en","dir","ltr","data-example","skeleton","data-demo","skeleton"],["app-button","","variant","secondary","size","lg","data-action","toggle",3,"click"],["data-panel",""],[1,"shipment-content"],[1,"shipment-summary"],[1,"shipment-media"],["variant","media"],[1,"shipment-label"],["role","status",1,"loading-status"],["variant","avatar"],["variant","text",3,"lines"],["role","img","aria-label","Tehran shipping team",1,"shipment-avatar"]],template:function(s,o){s&1&&(a(0,"div",0)(1,"button",1),_("click",function(){return o.toggle()}),n(2),e(),a(3,"div",2)(4,"strong"),n(5,"Shipping information for order "),a(6,"bdi"),n(7,"1042"),e()(),a(8,"div",3)(9,"div",4),l(10,x,2,1)(11,M,18,0),e(),a(12,"div",5),l(13,D,1,0,"baft-skeleton",6)(14,P,5,0,"div",7),e()()(),a(15,"p",8),n(16),e()()),s&2&&(m("data-state",o.loading()?"loading":"ready"),r(2),b(" ",o.loading()?"Show loaded information":"Reload sample"," "),r(6),m("aria-busy",o.loading()),r(2),p(o.loading()?10:11),r(3),p(o.loading()?13:14),r(3),k(o.loading()?"Loading shipping information…":"Shipping information is ready."))},dependencies:[g,c],styles:[`[data-panel][_ngcontent-%COMP%] {
      min-inline-size: 0; margin-block: var(--ui-space-3); padding: var(--ui-space-3);
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface); overflow-wrap: anywhere;
    }
    .shipment-content[_ngcontent-%COMP%] { display: grid; gap: var(--ui-space-3); margin-block-start: var(--ui-space-2); }
    .shipment-summary[_ngcontent-%COMP%] { display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: start; gap: var(--ui-space-2); min-block-size: 5rem; }
    .shipment-avatar[_ngcontent-%COMP%] { display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted); }
    .shipment-media[_ngcontent-%COMP%] { inline-size: min(100%, 16rem); }
    .shipment-label[_ngcontent-%COMP%] { display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }
    dl[_ngcontent-%COMP%] { margin: 0; }
    dl[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-2); }
    dd[_ngcontent-%COMP%] { margin: 0; font-weight: 600; }
    .loading-status[_ngcontent-%COMP%] { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }`]})}(typeof ngDevMode>"u"||ngDevMode)&&h(d,[{type:y,args:[{selector:"app-docs-skeleton-demo",standalone:!0,imports:[g,c],template:`
    <div lang="en" dir="ltr" data-example="skeleton" data-demo="skeleton" [attr.data-state]="loading() ? 'loading' : 'ready'">
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle()">
        {{ loading() ? 'Show loaded information' : 'Reload sample' }}
      </button>
      <div data-panel>
        <strong>Shipping information for order <bdi>1042</bdi></strong>
        <div class="shipment-content" [attr.aria-busy]="loading()">
          <div class="shipment-summary">
            @if (loading()) {
              <baft-skeleton variant="avatar" />
              <baft-skeleton variant="text" [lines]="3" />
            } @else {
              <span class="shipment-avatar" role="img" aria-label="Tehran shipping team">T</span>
              <dl>
                <div><dt>Origin:</dt><dd>Tehran warehouse</dd></div>
                <div><dt>Packages:</dt><dd>3 packs of paper</dd></div>
                <div><dt>Delivery window:</dt><dd>14:00–16:00</dd></div>
              </dl>
            }
          </div>
          <div class="shipment-media">
            @if (loading()) {
              <baft-skeleton variant="media" />
            } @else {
              <div class="shipment-label"><span>Destination label</span><strong>Vanak, Tehran</strong></div>
            }
          </div>
        </div>
      </div>
      <p class="loading-status" role="status">{{ loading() ? 'Loading shipping information…' : 'Shipping information is ready.' }}</p>
    </div>
  `,styles:[`
    [data-panel] {
      min-inline-size: 0; margin-block: var(--ui-space-3); padding: var(--ui-space-3);
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface); overflow-wrap: anywhere;
    }
    .shipment-content { display: grid; gap: var(--ui-space-3); margin-block-start: var(--ui-space-2); }
    .shipment-summary { display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: start; gap: var(--ui-space-2); min-block-size: 5rem; }
    .shipment-avatar { display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted); }
    .shipment-media { inline-size: min(100%, 16rem); }
    .shipment-label { display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }
    dl { margin: 0; }
    dl > div { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-2); }
    dd { margin: 0; font-weight: 600; }
    .loading-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&C(d,{className:"SkeletonDemoComponent",filePath:"examples/docs-feedback/skeleton.en.component.ts",lineNumber:59});export{d as SkeletonDemoComponent};
