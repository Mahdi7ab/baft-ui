import{G as c}from"./exact-amount.directive-DBXdflqm.js";import{s as p,f as m,h as s,k as a,m as o,n as _,o as f,p as l,H as b,u as y,a as g,y as F,z as A,F as v,t as w,a2 as x}from"./_dom_renderer-chunk-BDgSXz_Y.js";function T(i,e){if(i&1&&(a(0," سفارش "),s(1,"bdi"),a(2),o(),a(3)),i&2){const u=e,t=v();l(2),w(t.digits.format(u.id)),l(),x(" برای ",u.recipient,"؛ مقصد ارسال: ",u.city,". ")}}function h(i,e){i&1&&a(0," برای دیدن مقصد ارسال، «جزئیات» یکی از سفارش‌ها را بزنید. ")}const d=new Intl.NumberFormat("fa-IR",{useGrouping:!1});class n{orders=[{id:1028,recipient:"مریم کیانی",status:"آمادهٔ ارسال",city:"کرج"},{id:1021,recipient:"علی رضایی",status:"ارسال‌شده",city:"رشت"},{id:1034,recipient:"سارا محمدی",status:"در انتظار بسته‌بندی",city:"شیراز"}];digits=d;columns=[{key:"id",header:"شمارهٔ سفارش",format:e=>d.format(e.id)},{key:"recipient",header:"گیرنده"},{key:"status",header:"وضعیت"}];actions=[{id:"details",label:"جزئیات"}];rowKey=e=>e.id;selected=p(null,...ngDevMode?[{debugName:"selected"}]:[]);selectOrder({id:e,row:u}){e==="details"&&this.selected.set(u)}static ɵfac=function(u){return new(u||n)};static ɵcmp=m({type:n,selectors:[["app-crud-table-example"]],hostAttrs:[2,"display","block","min-inline-size","0"],decls:7,vars:5,consts:[["lang","fa","dir","rtl",2,"min-inline-size","0"],["locale","fa","title","سفارش‌های فروشگاه",3,"action","rows","columns","rowKey","actions"],["role","status"]],template:function(u,t){if(u&1&&(s(0,"div",0)(1,"p"),a(2,"شماره یا نام گیرنده را در کادر «جست‌وجو» وارد کنید، یا برای مرتب‌سازی روی عنوان ستون بزنید."),o(),s(3,"baft-generic-crud-table",1),_("action",function(C){return t.selectOrder(C)}),o(),s(4,"p",2),f(5,T,4,3)(6,h,1,0),o()()),u&2){let r;l(3),b("rows",t.orders)("columns",t.columns)("rowKey",t.rowKey)("actions",t.actions),l(2),y((r=t.selected())?5:6,r)}},dependencies:[c],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&g(n,[{type:F,args:[{selector:"app-crud-table-example",standalone:!0,imports:[c],host:{style:"display: block; min-inline-size: 0"},template:`
    <div lang="fa" dir="rtl" style="min-inline-size: 0">
      <p>شماره یا نام گیرنده را در کادر «جست‌وجو» وارد کنید، یا برای مرتب‌سازی روی عنوان ستون بزنید.</p>
      <baft-generic-crud-table
        locale="fa"
        title="سفارش‌های فروشگاه"
        [rows]="orders"
        [columns]="columns"
        [rowKey]="rowKey"
        [actions]="actions"
        (action)="selectOrder($event)"
      />
      <p role="status">
        @if (selected(); as order) {
          سفارش <bdi>{{ digits.format(order.id) }}</bdi> برای {{ order.recipient }}؛ مقصد ارسال: {{ order.city }}.
        } @else {
          برای دیدن مقصد ارسال، «جزئیات» یکی از سفارش‌ها را بزنید.
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&A(n,{className:"CrudTableExampleComponent",filePath:"examples/docs-data/crud-table.component.ts",lineNumber:36});export{n as CrudTableExampleComponent};
