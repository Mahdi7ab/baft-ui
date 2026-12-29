import{G as p}from"./exact-amount.directive-DIpGNTPa.js";import{s as u,f as _,h as a,k as i,m as o,n as b,o as f,p as l,H as g,u as y,a as h,y as C,z as w,F as v,t as x,a2 as S}from"./_dom_renderer-chunk-C2RZVBWo.js";function T(s,e){if(s&1&&(i(0," Order "),a(1,"bdi"),i(2),o(),i(3)),s&2){const t=e,n=v();l(2),x(n.digits.format(t.id)),l(),S(" for ",t.recipient,"; shipping destination: ",t.city,". ")}}function D(s,e){s&1&&i(0," Select Details on an order to see its shipping destination. ")}const c=new Intl.NumberFormat("en",{useGrouping:!1});class r{orders=[{id:1028,recipient:"Maryam Kiani",status:"Ready to ship",city:"Karaj"},{id:1021,recipient:"Ali Rezaei",status:"Shipped",city:"Rasht"},{id:1034,recipient:"Sara Mohammadi",status:"Awaiting packing",city:"Shiraz"}];digits=c;columns=[{key:"id",header:"Order number",format:e=>c.format(e.id)},{key:"recipient",header:"Recipient"},{key:"status",header:"Status"}];actions=[{id:"details",label:"Details"}];rowKey=e=>e.id;selected=u(null,...ngDevMode?[{debugName:"selected"}]:[]);selectOrder({id:e,row:t}){e==="details"&&this.selected.set(t)}static ɵfac=function(t){return new(t||r)};static ɵcmp=_({type:r,selectors:[["app-crud-table-example"]],hostAttrs:[2,"display","block","min-inline-size","0"],decls:10,vars:5,consts:[["lang","en","dir","ltr",2,"min-inline-size","0"],["dir","ltr","lang","en"],["locale","en","title","Store orders",3,"action","rows","columns","rowKey","actions"],["role","status"]],template:function(t,n){if(t&1&&(a(0,"div",0)(1,"p"),i(2,"Use "),a(3,"bdi",1),i(4,"Search"),o(),i(5," to find an order by number or recipient, or select a column heading to sort."),o(),a(6,"baft-generic-crud-table",2),b("action",function(m){return n.selectOrder(m)}),o(),a(7,"p",3),f(8,T,4,3)(9,D,1,0),o()()),t&2){let d;l(6),g("rows",n.orders)("columns",n.columns)("rowKey",n.rowKey)("actions",n.actions),l(2),y((d=n.selected())?8:9,d)}},dependencies:[p],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&h(r,[{type:C,args:[{selector:"app-crud-table-example",standalone:!0,imports:[p],host:{style:"display: block; min-inline-size: 0"},template:`
    <div lang="en" dir="ltr" style="min-inline-size: 0">
      <p>Use <bdi dir="ltr" lang="en">Search</bdi> to find an order by number or recipient, or select a column heading to sort.</p>
      <baft-generic-crud-table
        locale="en"
        title="Store orders"
        [rows]="orders"
        [columns]="columns"
        [rowKey]="rowKey"
        [actions]="actions"
        (action)="selectOrder($event)"
      />
      <p role="status">
        @if (selected(); as order) {
          Order <bdi>{{ digits.format(order.id) }}</bdi> for {{ order.recipient }}; shipping destination: {{ order.city }}.
        } @else {
          Select Details on an order to see its shipping destination.
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&w(r,{className:"CrudTableExampleComponent",filePath:"examples/docs-data/crud-table.en.component.ts",lineNumber:36});export{r as CrudTableExampleComponent};
