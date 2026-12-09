import{s as p,b5 as d,ɵ as f,a as t,c as n,d as a,b as c,c8 as b,f as i,g as C,e as m,c9 as w,h as F,C as v,i as h,ca as A}from"./_dom_renderer-chunk-D3pxycAf.js";import{d as y,b as g,U as _}from"./exact-amount.directive-DsiAmuzb.js";const D=[{id:1,city:"تهران",status:"آمادهٔ ارسال"},{id:2,city:"رشت",status:"در مسیر"},{id:3,city:"شیراز",status:"تحویل شد"}],E=[];class o{columns=[{field:"city",header:"شهر مقصد",width:118},{field:"status",header:"وضعیت",width:90,filterable:!1}];rowKey=e=>e.id;sourceEmpty=p(!1,...ngDevMode?[{debugName:"sourceEmpty"}]:[]);rows=d(()=>this.sourceEmpty()?E:D,...ngDevMode?[{debugName:"rows"}]:[]);query=p(y(),...ngDevMode?[{debugName:"query"}]:[]);emptyText=d(()=>this.rows().length===0?"هنوز مرسوله‌ای در منبع نیست. داده‌های نمونه را بازگردانید.":"هیچ مرسوله‌ای با این فیلتر پیدا نشد. فیلتر را تغییر دهید یا پاک کنید.",...ngDevMode?[{debugName:"emptyText"}]:[]);toggleSource(){this.sourceEmpty.update(e=>!e),this.clearFilter()}clearFilter(){this.query.set(y())}static ɵfac=function(r){return new(r||o)};static ɵcmp=f({type:o,selectors:[["app-data-grid-example"]],decls:11,vars:7,consts:[["lang","fa","dir","rtl",2,"min-inline-size","0"],[2,"display","flex","flex-wrap","wrap","gap","var(--ui-space-2)"],["app-button","","variant","secondary",3,"click"],["app-button","","variant","ghost",3,"click"],["role","status"],["label","مرسوله‌های نمونه","filterable","",3,"queryChange","rows","columns","rowKey","query","emptyText"]],template:function(r,u){r&1&&(t(0,"div",0)(1,"p"),n(2,"داده‌ها ساختگی‌اند. در فیلتر شهر مقصد، «رشت» را برای دیدن یک نتیجه و «تبریز» را برای دیدن حالت بی‌نتیجه وارد کنید."),a(),t(3,"div",1)(4,"button",2),c("click",function(){return u.toggleSource()}),n(5),a(),t(6,"button",3),c("click",function(){return u.clearFilter()}),n(7,"پاک‌کردن فیلتر"),a()(),t(8,"p",4),n(9),a(),t(10,"baft-data-grid",5),b("queryChange",function(s){return A(u.query,s)||(u.query=s),s}),a()()),r&2&&(i(5),C(" ",u.sourceEmpty()?"بازگرداندن داده‌های نمونه":"نمایش منبع خالی"," "),i(4),C("تعداد ردیف‌های منبع: ",u.rows().length.toLocaleString("fa")),i(),m("rows",u.rows())("columns",u.columns)("rowKey",u.rowKey),w("query",u.query),m("emptyText",u.emptyText()))},dependencies:[g,_],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&F(o,[{type:v,args:[{selector:"app-data-grid-example",standalone:!0,imports:[g,_],template:`
    <div lang="fa" dir="rtl" style="min-inline-size: 0">
      <p>داده‌ها ساختگی‌اند. در فیلتر شهر مقصد، «رشت» را برای دیدن یک نتیجه و «تبریز» را برای دیدن حالت بی‌نتیجه وارد کنید.</p>
      <div style="display: flex; flex-wrap: wrap; gap: var(--ui-space-2)">
        <button app-button variant="secondary" (click)="toggleSource()">
          {{ sourceEmpty() ? 'بازگرداندن داده‌های نمونه' : 'نمایش منبع خالی' }}
        </button>
        <button app-button variant="ghost" (click)="clearFilter()">پاک‌کردن فیلتر</button>
      </div>
      <p role="status">تعداد ردیف‌های منبع: {{ rows().length.toLocaleString('fa') }}</p>
      <baft-data-grid
        label="مرسوله‌های نمونه"
        [rows]="rows()"
        [columns]="columns"
        [rowKey]="rowKey"
        filterable
        [(query)]="query"
        [emptyText]="emptyText()"
      />
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&h(o,{className:"DataGridExampleComponent",filePath:"examples/docs-data/data-grid.component.ts",lineNumber:40});export{o as DataGridExampleComponent};
