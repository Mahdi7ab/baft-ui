import{s as g,J as _,f as k,O as f,h as r,k as s,m as n,n as w,R as C,T as A,o as E,$ as B,p as i,q as p,H as c,W as G,u as T,a as q,y as I,z as P,aM as v,G as b,F as y,r as z,t as O,P as h,Q as x,S,U as N,a2 as K}from"./_dom_renderer-chunk-B3N5YBgk.js";import{d as U,f as F,U as M,m as D}from"./exact-amount.directive-P7rpC8D7.js";function R(u,e){if(u&1){const t=f();r(0,"button",9),w("click",function(){const o=h(t).$implicit,d=y();return x(d.toggleDetails(o))}),v(),r(1,"svg",10),b(2,"circle",11)(3,"circle",12)(4,"circle",13),n()()}if(u&2){const t=e.$implicit,a=y();z("aria-label","جزئیات مرسولهٔ "+t.city)("aria-expanded",a.details()===t)("aria-controls",a.detailsId)}}function V(u,e){if(u&1&&(r(0,"span",14),v(),r(1,"svg",15),b(2,"path",16),n(),s(3),n()),u&2){const t=e.$implicit;i(3),p(" ",t.city," ")}}function W(u,e){if(u&1&&s(0),u&2){const t=e.$implicit;O(t.status)}}function $(u,e){if(u&1&&(r(0,"strong"),s(1),n(),s(2)),u&2){const t=e;i(),p("مرسوله ",t.id,":"),i(),K(" ",t.city," · ",t.status," ")}}const L=[{id:1,city:"تهران",status:"آمادهٔ ارسال"},{id:2,city:"رشت",status:"در مسیر"},{id:3,city:"شیراز",status:"تحویل شد"}],j=[];class l{static nextId=0;detailsId=`baft-grid-example-details-${l.nextId++}`;details=g(null,...ngDevMode?[{debugName:"details"}]:[]);toggleDetails(e){this.details.update(t=>t===e?null:e)}rowKey=e=>e.id;sourceEmpty=g(!1,...ngDevMode?[{debugName:"sourceEmpty"}]:[]);rows=_(()=>this.sourceEmpty()?j:L,...ngDevMode?[{debugName:"rows"}]:[]);query=g(U(),...ngDevMode?[{debugName:"query"}]:[]);emptyText=_(()=>this.rows().length===0?"هنوز مرسوله‌ای در منبع نیست. داده‌های نمونه را بازگردانید.":"هیچ مرسوله‌ای با این فیلتر پیدا نشد. فیلتر را تغییر دهید یا پاک کنید.",...ngDevMode?[{debugName:"emptyText"}]:[]);toggleSource(){this.sourceEmpty.update(e=>!e),this.clearFilter()}clearFilter(){this.details.set(null),this.query.update(e=>({...e,page:0,filters:{}}))}static ɵfac=function(t){return new(t||l)};static ɵcmp=k({type:l,selectors:[["app-data-grid-example"]],decls:15,vars:11,consts:[["actions",""],["lang","fa","dir","rtl",2,"min-inline-size","0"],[1,"list-filters"],["app-button","","variant","secondary",1,"list-source-toggle",3,"click"],["role","status"],["variant","list","locale","fa","sortable","","selectable","","label","مرسوله‌های نمونه","configurable","","filterable","",3,"queryChange","rowActions","rows","rowKey","query","emptyText"],["uiGridColumn","city","header","شهر مقصد",3,"width"],["uiGridColumn","status","header","وضعیت",3,"width"],["role","status",1,"list-details",3,"id"],["type","button",1,"list-action",3,"click"],["width","20","height","20","viewBox","0 0 24 24","fill","currentColor","aria-hidden","true"],["cx","12","cy","5","r","1.7"],["cx","12","cy","12","r","1.7"],["cx","12","cy","19","r","1.7"],[1,"list-identity"],["width","18","height","18","viewBox","0 0 24 24","fill","none","stroke","currentColor","stroke-width","1.75","stroke-linejoin","round","aria-hidden","true"],["d","M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"]],template:function(t,a){if(t&1){const o=f();r(0,"div",1)(1,"p"),s(2,"داده‌ها ساختگی‌اند. «فیلتر» را باز کنید و در شهر مقصد، «رشت» را برای دیدن یک نتیجه و «تبریز» را برای دیدن حالت بی‌نتیجه وارد کنید."),n(),r(3,"div",2)(4,"button",3),w("click",function(){return a.toggleSource()}),s(5),n()(),r(6,"p",4),s(7),n(),C(8,R,5,3,"ng-template",null,0,S),r(10,"baft-data-grid",5),A("queryChange",function(m){return h(o),N(a.query,m)||(a.query=m),x(m)}),C(11,V,4,1,"ng-template",6)(12,W,1,1,"ng-template",7),n(),r(13,"div",8),E(14,$,3,3),n()()}if(t&2){let o;const d=B(9);i(5),p(" ",a.sourceEmpty()?"بازگرداندن داده‌های نمونه":"نمایش منبع خالی"," "),i(2),p("تعداد ردیف‌های منبع: ",a.rows().length.toLocaleString("fa")),i(3),c("rowActions",d)("rows",a.rows())("rowKey",a.rowKey),G("query",a.query),c("emptyText",a.emptyText()),i(),c("width",144),i(),c("width",120),i(),c("id",a.detailsId),i(),T((o=a.details())?14:-1,o)}},dependencies:[F,M,D],styles:[`.list-filters[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2); }
    .list-identity[_ngcontent-%COMP%] { display: flex; align-items: center; gap: var(--ui-space-2); }
    .list-identity[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { color: var(--ui-text-muted); flex: none; }
    .list-action[_ngcontent-%COMP%] { display: grid; place-items: center; margin-inline: auto; inline-size: var(--ui-control-touch); block-size: var(--ui-control-touch);
      color: var(--ui-text); background: transparent; border: 0; border-radius: 50%; }
    .list-action[_ngcontent-%COMP%]:hover, .list-action[aria-expanded=true][_ngcontent-%COMP%] { background: var(--ui-surface-muted); }
    .list-details[_ngcontent-%COMP%]:not(:empty) { padding: var(--ui-space-3); background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }`]})}(typeof ngDevMode>"u"||ngDevMode)&&q(l,[{type:I,args:[{selector:"app-data-grid-example",standalone:!0,imports:[F,M,D],template:`
    <div lang="fa" dir="rtl" style="min-inline-size: 0">
      <p>داده‌ها ساختگی‌اند. «فیلتر» را باز کنید و در شهر مقصد، «رشت» را برای دیدن یک نتیجه و «تبریز» را برای دیدن حالت بی‌نتیجه وارد کنید.</p>
      <div class="list-filters">
        <button app-button class="list-source-toggle" variant="secondary" (click)="toggleSource()">
          {{ sourceEmpty() ? 'بازگرداندن داده‌های نمونه' : 'نمایش منبع خالی' }}
        </button>
      </div>
      <p role="status">تعداد ردیف‌های منبع: {{ rows().length.toLocaleString('fa') }}</p>
      <ng-template #actions let-row>
        <button type="button" class="list-action" [attr.aria-label]="'جزئیات مرسولهٔ ' + row.city"
          [attr.aria-expanded]="details() === row" [attr.aria-controls]="detailsId" (click)="toggleDetails(row)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>
        </button>
      </ng-template>
      <baft-data-grid
        variant="list" locale="fa" sortable selectable [rowActions]="actions"
        label="مرسوله‌های نمونه"
        [rows]="rows()"
        [rowKey]="rowKey"
        configurable filterable
        [(query)]="query"
        [emptyText]="emptyText()"
      >
        <ng-template uiGridColumn="city" header="شهر مقصد" [width]="144" let-row>
          <span class="list-identity">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/></svg>
            {{ row.city }}
          </span>
        </ng-template>
        <ng-template uiGridColumn="status" header="وضعیت" [width]="120" let-row>{{ row.status }}</ng-template>
      </baft-data-grid>
      <div class="list-details" role="status" [id]="detailsId">@if (details(); as row) {
        <strong>مرسوله {{ row.id }}:</strong> {{ row.city }} · {{ row.status }}
      }</div>
    </div>
  `,styles:[`
    .list-filters { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2); }
    .list-identity { display: flex; align-items: center; gap: var(--ui-space-2); }
    .list-identity svg { color: var(--ui-text-muted); flex: none; }
    .list-action { display: grid; place-items: center; margin-inline: auto; inline-size: var(--ui-control-touch); block-size: var(--ui-control-touch);
      color: var(--ui-text); background: transparent; border: 0; border-radius: 50%; }
    .list-action:hover, .list-action[aria-expanded=true] { background: var(--ui-surface-muted); }
    .list-details:not(:empty) { padding: var(--ui-space-3); background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&P(l,{className:"DataGridExampleComponent",filePath:"examples/docs-data/data-grid.component.ts",lineNumber:65});export{l as DataGridExampleComponent};
