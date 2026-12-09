import{s as m,b5 as v,ɵ as _,j as x,a as t,b as c,d as r,c as l,bJ as k,k as w,bM as M,r as S,bF as C,f as i,e as h,l as P,u as z,g as d,bG as H,h as D,V as O,C as A,i as R,t as p,m as T,n as N,o as V,y as F}from"./_dom_renderer-chunk-D3pxycAf.js";import{ag as u,U as g}from"./exact-amount.directive-DsiAmuzb.js";const I=(s,n)=>n.id;function B(s,n){if(s&1&&(t(0,"h3"),l(1),r()),s&2){const e=F();i(),p(e.title)}}function L(s,n){if(s&1&&(t(0,"li")(1,"details")(2,"summary"),l(3,"Order "),t(4,"bdi"),l(5),r(),l(6),t(7,"span"),l(8),r()(),t(9,"p"),l(10),r()()()),s&2){const e=n.$implicit;i(5),p(e.id),i(),d(", ",e.city,"; "),i(2),p(e.ready?"Ready to ship":"Packing in progress"),i(2),d("Recipient: ",e.recipient)}}class o{title="Manage order shipments";digits=new Intl.NumberFormat("en");shipments=[{id:"1042",city:"Tehran",recipient:"Maryam Kiani",ready:!0},{id:"1045",city:"Rasht",recipient:"Ali Rezaei",ready:!1},{id:"1048",city:"Shiraz",recipient:"Sara Mohammadi",ready:!0}];showHeader=m(!0,...ngDevMode?[{debugName:"showHeader"}]:[]);readyOnly=m(!1,...ngDevMode?[{debugName:"readyOnly"}]:[]);visibleShipments=v(()=>this.readyOnly()?this.shipments.filter(n=>n.ready):this.shipments,...ngDevMode?[{debugName:"visibleShipments"}]:[]);setHeader(n){this.showHeader.set(n),this.readyOnly.set(!1)}static ɵfac=function(e){return new(e||o)};static ɵcmp=_({type:o,selectors:[["app-docs-platform-admin-page-shell-demo"]],hostAttrs:[2,"display","block","min-inline-size","0"],decls:16,vars:6,consts:[["header",""],["lang","en","dir","ltr","data-example","platform-admin-page-shell"],[1,"docs-admin-header-option"],["type","checkbox",3,"change","checked"],["eyebrow","","description","Check destinations and package status for this shift.",3,"title","showHeader"],["page-icon","","width","24","height","24","viewBox","0 0 24 24","fill","none","stroke","currentColor","stroke-width","1.5","focusable","false"],["d","M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5"],["page-actions","","app-button","","variant","secondary","size","lg",3,"click"],["role","status",1,"docs-admin-count"],["aria-label","Orders in this shift","role","list",1,"docs-admin-orders"]],template:function(e,a){if(e&1){const f=x();t(0,"div",1)(1,"label",2)(2,"input",3,0),c("change",function(){T(f);const y=N(3);return V(a.setHeader(y.checked))}),r(),l(4," Show page header "),r(),t(5,"app-platform-admin-page-shell",4),k(),t(6,"svg",5),w(7,"path",6),r(),M(),t(8,"button",7),c("click",function(){return a.readyOnly.set(!a.readyOnly())}),l(9,"Ready to ship only"),r(),S(10,B,2,1,"h3"),t(11,"p",8),l(12),r(),t(13,"ul",9),C(14,L,11,4,"li",null,I),r()()()}e&2&&(i(2),h("checked",a.showHeader()),i(3),h("title",a.title)("showHeader",a.showHeader()),i(3),P("aria-pressed",a.readyOnly()),i(2),z(a.showHeader()?-1:10),i(2),d("",a.digits.format(a.visibleShipments().length)," orders in the list"),i(2),H(a.visibleShipments()))},dependencies:[u,g],styles:[`
    [data-example='platform-admin-page-shell'] .docs-admin-header-option {
      display: flex; align-items: center; gap: var(--ui-space-2); width: fit-content;
      min-block-size: var(--ui-control-touch); margin-block-end: var(--ui-space-3); cursor: pointer;
    }
    [data-example='platform-admin-page-shell'] .docs-admin-header-option input {
      margin: 0; accent-color: var(--ui-primary);
    }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin {
      margin: 0; border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md);
    }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin header { margin-block-end: var(--ui-space-4); }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin header > div { min-inline-size: 0; }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin h1 { font-size: var(--ui-font-lg); }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin svg { display: block; color: var(--ui-info); }
    [data-example='platform-admin-page-shell'] button[aria-pressed='true'] {
      background: var(--ui-info-surface); color: var(--ui-info); border-color: currentColor;
    }
    [data-example='platform-admin-page-shell'] .docs-admin-count { margin: 0 0 var(--ui-space-2); color: var(--ui-text-muted); }
    [data-example='platform-admin-page-shell'] .docs-admin-orders { margin: 0; padding: 0; list-style: none; }
    [data-example='platform-admin-page-shell'] .docs-admin-orders li { border-block-start: 1px solid var(--ui-border); }
    [data-example='platform-admin-page-shell'] summary {
      min-block-size: var(--ui-control-touch); align-content: center; padding-block: var(--ui-space-2); cursor: pointer;
    }
    [data-example='platform-admin-page-shell'] summary:hover { text-decoration: underline; }
    [data-example='platform-admin-page-shell'] summary span { color: var(--ui-text-muted); }
    [data-example='platform-admin-page-shell'] details p { margin: 0 0 var(--ui-space-3); }
    [data-example='platform-admin-page-shell'] :is(input, summary):focus-visible {
      outline: 2px solid var(--ui-primary); outline-offset: 2px;
    }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&D(o,[{type:A,args:[{selector:"app-docs-platform-admin-page-shell-demo",standalone:!0,imports:[u,g],host:{style:"display: block; min-inline-size: 0"},encapsulation:O.None,template:`
    <div lang="en" dir="ltr" data-example="platform-admin-page-shell">
      <label class="docs-admin-header-option">
        <input #header type="checkbox" [checked]="showHeader()" (change)="setHeader(header.checked)" />
        Show page header
      </label>
      <app-platform-admin-page-shell [title]="title" eyebrow="" description="Check destinations and package status for this shift."
        [showHeader]="showHeader()">
        <svg page-icon width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" focusable="false">
          <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5" />
        </svg>
        <button page-actions app-button variant="secondary" size="lg" [attr.aria-pressed]="readyOnly()"
          (click)="readyOnly.set(!readyOnly())">Ready to ship only</button>
        @if (!showHeader()) { <h3>{{ title }}</h3> }
        <p class="docs-admin-count" role="status">{{ digits.format(visibleShipments().length) }} orders in the list</p>
        <ul class="docs-admin-orders" aria-label="Orders in this shift" role="list">
          @for (shipment of visibleShipments(); track shipment.id) {
            <li>
              <details>
                <summary>Order <bdi>{{ shipment.id }}</bdi>, {{ shipment.city }};
                  <span>{{ shipment.ready ? 'Ready to ship' : 'Packing in progress' }}</span></summary>
                <p>Recipient: {{ shipment.recipient }}</p>
              </details>
            </li>
          }
        </ul>
      </app-platform-admin-page-shell>
    </div>
  `,styles:[`
    [data-example='platform-admin-page-shell'] .docs-admin-header-option {
      display: flex; align-items: center; gap: var(--ui-space-2); width: fit-content;
      min-block-size: var(--ui-control-touch); margin-block-end: var(--ui-space-3); cursor: pointer;
    }
    [data-example='platform-admin-page-shell'] .docs-admin-header-option input {
      margin: 0; accent-color: var(--ui-primary);
    }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin {
      margin: 0; border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md);
    }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin header { margin-block-end: var(--ui-space-4); }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin header > div { min-inline-size: 0; }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin h1 { font-size: var(--ui-font-lg); }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin svg { display: block; color: var(--ui-info); }
    [data-example='platform-admin-page-shell'] button[aria-pressed='true'] {
      background: var(--ui-info-surface); color: var(--ui-info); border-color: currentColor;
    }
    [data-example='platform-admin-page-shell'] .docs-admin-count { margin: 0 0 var(--ui-space-2); color: var(--ui-text-muted); }
    [data-example='platform-admin-page-shell'] .docs-admin-orders { margin: 0; padding: 0; list-style: none; }
    [data-example='platform-admin-page-shell'] .docs-admin-orders li { border-block-start: 1px solid var(--ui-border); }
    [data-example='platform-admin-page-shell'] summary {
      min-block-size: var(--ui-control-touch); align-content: center; padding-block: var(--ui-space-2); cursor: pointer;
    }
    [data-example='platform-admin-page-shell'] summary:hover { text-decoration: underline; }
    [data-example='platform-admin-page-shell'] summary span { color: var(--ui-text-muted); }
    [data-example='platform-admin-page-shell'] details p { margin: 0 0 var(--ui-space-3); }
    [data-example='platform-admin-page-shell'] :is(input, summary):focus-visible {
      outline: 2px solid var(--ui-primary); outline-offset: 2px;
    }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&R(o,{className:"PlatformAdminPageShellDemo",filePath:"examples/docs-navigation/platform-admin-page-shell.en.component.ts",lineNumber:73});export{o as PlatformAdminPageShellDemo};
