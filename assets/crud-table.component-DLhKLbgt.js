import{s as C,f as m,h as t,A as n,k as s,B as f,j as b,n as r,O as _,o as y,a as v,cy as g,r as x,t as w,y as z,P as F,_ as h}from"./_dom_renderer-chunk-CbJWs_D5.js";import{G as d}from"./exact-amount.directive-By-NOZIr.js";function A(l,e){if(l&1&&(n(0," سفارش "),t(1,"bdi"),n(2),s(),n(3)),l&2){const u=e,i=z();r(2),F(i.digits.format(u.id)),r(),h(" برای ",u.recipient,"؛ مقصد ارسال: ",u.city,". ")}}function T(l,e){l&1&&n(0," برای دیدن مقصد ارسال، «جزئیات» یکی از سفارش‌ها را بزنید. ")}const c=new Intl.NumberFormat("fa-IR",{useGrouping:!1});class o{orders=[{id:1028,recipient:"مریم کیانی",status:"آمادهٔ ارسال",city:"کرج"},{id:1021,recipient:"علی رضایی",status:"ارسال‌شده",city:"رشت"},{id:1034,recipient:"سارا محمدی",status:"در انتظار بسته‌بندی",city:"شیراز"}];digits=c;columns=[{key:"id",header:"شمارهٔ سفارش",format:e=>c.format(e.id)},{key:"recipient",header:"گیرنده"},{key:"status",header:"وضعیت"}];actions=[{id:"details",label:"جزئیات"}];rowKey=e=>e.id;selected=C(null,...ngDevMode?[{debugName:"selected"}]:[]);selectOrder({id:e,row:u}){e==="details"&&this.selected.set(u)}static ɵfac=function(u){return new(u||o)};static ɵcmp=m({type:o,selectors:[["app-crud-table-example"]],hostAttrs:[2,"display","block","min-inline-size","0"],decls:11,vars:5,consts:[["lang","fa","dir","rtl",2,"min-inline-size","0"],["dir","ltr","lang","en"],["role","region","aria-label","ناحیهٔ پیمایش سفارش‌ها","tabindex","0",1,"docs-crud-scroll"],["title","سفارش‌های فروشگاه",3,"action","rows","columns","rowKey","actions"],["role","status"]],template:function(u,i){if(u&1&&(t(0,"div",0)(1,"p"),n(2,"شماره یا نام گیرنده را در کادر "),t(3,"bdi",1),n(4,"Search"),s(),n(5," جست‌وجو کنید، یا برای مرتب‌سازی روی عنوان ستون بزنید."),s(),t(6,"div",2)(7,"baft-generic-crud-table",3),f("action",function(p){return i.selectOrder(p)}),s()(),t(8,"p",4),b(9,A,4,3)(10,T,1,0),s()()),u&2){let a;r(7),_("rows",i.orders)("columns",i.columns)("rowKey",i.rowKey)("actions",i.actions),r(2),y((a=i.selected())?9:10,a)}},dependencies:[d],styles:[`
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
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&v(o,[{type:x,args:[{selector:"app-crud-table-example",standalone:!0,imports:[d],host:{style:"display: block; min-inline-size: 0"},encapsulation:g.None,template:`
    <div lang="fa" dir="rtl" style="min-inline-size: 0">
      <p>شماره یا نام گیرنده را در کادر <bdi dir="ltr" lang="en">Search</bdi> جست‌وجو کنید، یا برای مرتب‌سازی روی عنوان ستون بزنید.</p>
      <div class="docs-crud-scroll" role="region" aria-label="ناحیهٔ پیمایش سفارش‌ها" tabindex="0">
        <baft-generic-crud-table
          title="سفارش‌های فروشگاه"
          [rows]="orders"
          [columns]="columns"
          [rowKey]="rowKey"
          [actions]="actions"
          (action)="selectOrder($event)"
        />
      </div>
      <p role="status">
        @if (selected(); as order) {
          سفارش <bdi>{{ digits.format(order.id) }}</bdi> برای {{ order.recipient }}؛ مقصد ارسال: {{ order.city }}.
        } @else {
          برای دیدن مقصد ارسال، «جزئیات» یکی از سفارش‌ها را بزنید.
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
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&w(o,{className:"CrudTableExampleComponent",filePath:"examples/docs-data/crud-table.component.ts",lineNumber:51});export{o as CrudTableExampleComponent};
