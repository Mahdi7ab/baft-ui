import{s as m,f as b,h as s,k as t,m as o,n as f,o as _,p as l,H as y,u as g,a as v,V as h,y as x,z as C,F as z,t as w,a2 as S}from"./_dom_renderer-chunk-Xs1qB9r1.js";import{G as p}from"./exact-amount.directive-C3dV1G-S.js";function T(a,e){if(a&1&&(t(0," Order "),s(1,"bdi"),t(2),o(),t(3)),a&2){const i=e,n=z();l(2),w(n.digits.format(i.id)),l(),S(" for ",i.recipient,"; shipping destination: ",i.city,". ")}}function k(a,e){a&1&&t(0," Select Details on an order to see its shipping destination. ")}const c=new Intl.NumberFormat("en",{useGrouping:!1});class r{orders=[{id:1028,recipient:"Maryam Kiani",status:"Ready to ship",city:"Karaj"},{id:1021,recipient:"Ali Rezaei",status:"Shipped",city:"Rasht"},{id:1034,recipient:"Sara Mohammadi",status:"Awaiting packing",city:"Shiraz"}];digits=c;columns=[{key:"id",header:"Order number",format:e=>c.format(e.id)},{key:"recipient",header:"Recipient"},{key:"status",header:"Status"}];actions=[{id:"details",label:"Details"}];rowKey=e=>e.id;selected=m(null,...ngDevMode?[{debugName:"selected"}]:[]);selectOrder({id:e,row:i}){e==="details"&&this.selected.set(i)}static ɵfac=function(i){return new(i||r)};static ɵcmp=b({type:r,selectors:[["app-crud-table-example"]],hostAttrs:[2,"display","block","min-inline-size","0"],decls:11,vars:5,consts:[["lang","en","dir","ltr",2,"min-inline-size","0"],["dir","ltr","lang","en"],["role","region","aria-label","Scrollable orders table","tabindex","0",1,"docs-crud-scroll"],["title","Store orders",3,"action","rows","columns","rowKey","actions"],["role","status"]],template:function(i,n){if(i&1&&(s(0,"div",0)(1,"p"),t(2,"Use "),s(3,"bdi",1),t(4,"Search"),o(),t(5," to find an order by number or recipient, or select a column heading to sort."),o(),s(6,"div",2)(7,"baft-generic-crud-table",3),f("action",function(u){return n.selectOrder(u)}),o()(),s(8,"p",4),_(9,T,4,3)(10,k,1,0),o()()),i&2){let d;l(7),y("rows",n.orders)("columns",n.columns)("rowKey",n.rowKey)("actions",n.actions),l(2),g((d=n.selected())?9:10,d)}},dependencies:[p],styles:[`
    .docs-crud-scroll .baft-crud { inline-size: max-content; min-inline-size: 100%; }
    .docs-crud-scroll .baft-crud > :is(h2, .baft-crud-tools, p) {
      position: sticky;
      inset-inline-start: 0;
      inline-size: 100cqi;
    }
    .docs-crud-scroll .baft-crud-scroll { overflow: visible; }
    .docs-crud-scroll table { min-inline-size: 26rem; }
    .docs-crud-scroll { max-inline-size: 100%; overflow-x: auto; container-type: inline-size; }
    .docs-crud-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&v(r,[{type:x,args:[{selector:"app-crud-table-example",standalone:!0,imports:[p],host:{style:"display: block; min-inline-size: 0"},encapsulation:h.None,template:`
    <div lang="en" dir="ltr" style="min-inline-size: 0">
      <p>Use <bdi dir="ltr" lang="en">Search</bdi> to find an order by number or recipient, or select a column heading to sort.</p>
      <div class="docs-crud-scroll" role="region" aria-label="Scrollable orders table" tabindex="0">
        <baft-generic-crud-table
          title="Store orders"
          [rows]="orders"
          [columns]="columns"
          [rowKey]="rowKey"
          [actions]="actions"
          (action)="selectOrder($event)"
        />
      </div>
      <p role="status">
        @if (selected(); as order) {
          Order <bdi>{{ digits.format(order.id) }}</bdi> for {{ order.recipient }}; shipping destination: {{ order.city }}.
        } @else {
          Select Details on an order to see its shipping destination.
        }
      </p>
    </div>
  `,styles:[`
    .docs-crud-scroll .baft-crud { inline-size: max-content; min-inline-size: 100%; }
    .docs-crud-scroll .baft-crud > :is(h2, .baft-crud-tools, p) {
      position: sticky;
      inset-inline-start: 0;
      inline-size: 100cqi;
    }
    .docs-crud-scroll .baft-crud-scroll { overflow: visible; }
    .docs-crud-scroll table { min-inline-size: 26rem; }
    .docs-crud-scroll { max-inline-size: 100%; overflow-x: auto; container-type: inline-size; }
    .docs-crud-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&C(r,{className:"CrudTableExampleComponent",filePath:"examples/docs-data/crud-table.en.component.ts",lineNumber:51});export{r as CrudTableExampleComponent};
