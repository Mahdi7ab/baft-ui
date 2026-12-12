import{s as g,J as v,f as T,O as x,h as i,k as o,m as n,n as m,Z as G,a5 as q,R as y,T as P,o as B,$ as b,p as r,H as c,_ as O,q as _,W as I,u as S,a as z,y as K,z as N,t as k,aK as F,G as M,F as w,r as U,P as C,Q as f,S as $,U as R,a2 as V}from"./_dom_renderer-chunk-Xs1qB9r1.js";import{d as W,f as D,U as A,m as E}from"./exact-amount.directive-C3dV1G-S.js";function L(u,e){if(u&1&&(i(0,"option",6),o(1),n()),u&2){const t=e.$implicit;c("value",t),r(),k(t)}}function j(u,e){if(u&1){const t=x();i(0,"button",14),m("click",function(){const s=C(t).$implicit,l=w();return f(l.toggleDetails(s))}),F(),i(1,"svg",15),M(2,"circle",16)(3,"circle",17)(4,"circle",18),n()()}if(u&2){const t=e.$implicit,a=w();U("aria-label","جزئیات مرسولهٔ "+t.city)("aria-expanded",a.details()===t)("aria-controls",a.detailsId)}}function Q(u,e){if(u&1&&(i(0,"span",19),F(),i(1,"svg",20),M(2,"path",21),n(),o(3),n()),u&2){const t=e.$implicit;r(3),_(" ",t.city," ")}}function H(u,e){if(u&1&&o(0),u&2){const t=e.$implicit;k(t.status)}}function J(u,e){if(u&1&&(i(0,"strong"),o(1),n(),o(2)),u&2){const t=e;r(),_("مرسوله ",t.id,":"),r(),V(" ",t.city," · ",t.status," ")}}const h=[{id:1,city:"تهران",status:"آمادهٔ ارسال"},{id:2,city:"رشت",status:"در مسیر"},{id:3,city:"شیراز",status:"تحویل شد"}],Z=[];class d{static nextId=0;detailsId=`baft-grid-example-details-${d.nextId++}`;statuses=h.map(e=>e.status);details=g(null,...ngDevMode?[{debugName:"details"}]:[]);toggleDetails(e){this.details.update(t=>t===e?null:e)}filterStatus(e){this.details.set(null),this.query.update(t=>({...t,page:0,filters:{...t.filters,status:e}}))}rowKey=e=>e.id;sourceEmpty=g(!1,...ngDevMode?[{debugName:"sourceEmpty"}]:[]);rows=v(()=>this.sourceEmpty()?Z:h,...ngDevMode?[{debugName:"rows"}]:[]);query=g(W(),...ngDevMode?[{debugName:"query"}]:[]);emptyText=v(()=>this.rows().length===0?"هنوز مرسوله‌ای در منبع نیست. داده‌های نمونه را بازگردانید.":"هیچ مرسوله‌ای با این فیلتر پیدا نشد. فیلتر را تغییر دهید یا پاک کنید.",...ngDevMode?[{debugName:"emptyText"}]:[]);toggleSource(){this.sourceEmpty.update(e=>!e),this.clearFilter()}clearFilter(){this.details.set(null),this.query.update(e=>({...e,page:0,filters:{}}))}static ɵfac=function(t){return new(t||d)};static ɵcmp=T({type:d,selectors:[["app-data-grid-example"]],decls:25,vars:13,consts:[["status",""],["actions",""],["lang","fa","dir","rtl",2,"min-inline-size","0"],[1,"list-filters"],[3,"change","value"],["value",""],[3,"value"],["app-button","","variant","secondary",1,"list-source-toggle",3,"click"],["app-button","","variant","ghost",3,"click"],["role","status"],["variant","list","locale","fa","sortable","","selectable","","label","مرسوله‌های نمونه","filterable","",3,"queryChange","rowActions","rows","rowKey","query","emptyText"],["uiGridColumn","city","header","شهر مقصد",3,"width"],["uiGridColumn","status","header","وضعیت",3,"width","filterable"],["role","status",1,"list-details",3,"id"],["type","button",1,"list-action",3,"click"],["width","20","height","20","viewBox","0 0 24 24","fill","currentColor","aria-hidden","true"],["cx","12","cy","5","r","1.7"],["cx","12","cy","12","r","1.7"],["cx","12","cy","19","r","1.7"],[1,"list-identity"],["width","18","height","18","viewBox","0 0 24 24","fill","none","stroke","currentColor","stroke-width","1.75","stroke-linejoin","round","aria-hidden","true"],["d","M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"]],template:function(t,a){if(t&1){const s=x();i(0,"div",2)(1,"p"),o(2,"داده‌ها ساختگی‌اند. در فیلتر شهر مقصد، «رشت» را برای دیدن یک نتیجه و «تبریز» را برای دیدن حالت بی‌نتیجه وارد کنید."),n(),i(3,"div",3)(4,"label"),o(5,"وضعیت "),i(6,"select",4,0),m("change",function(){C(s);const p=b(7);return f(a.filterStatus(p.value))}),i(8,"option",5),o(9,"همه وضعیت‌ها"),n(),G(10,L,2,2,"option",6,q),n()(),i(12,"button",7),m("click",function(){return a.toggleSource()}),o(13),n(),i(14,"button",8),m("click",function(){return a.clearFilter()}),o(15,"پاک‌کردن فیلتر"),n()(),i(16,"p",9),o(17),n(),y(18,j,5,3,"ng-template",null,1,$),i(20,"baft-data-grid",10),P("queryChange",function(p){return C(s),R(a.query,p)||(a.query=p),f(p)}),y(21,Q,4,1,"ng-template",11)(22,H,1,1,"ng-template",12),n(),i(23,"div",13),B(24,J,3,3),n()()}if(t&2){let s;const l=b(19);r(6),c("value",a.query().filters.status||""),r(4),O(a.statuses),r(3),_(" ",a.sourceEmpty()?"بازگرداندن داده‌های نمونه":"نمایش منبع خالی"," "),r(4),_("تعداد ردیف‌های منبع: ",a.rows().length.toLocaleString("fa")),r(3),c("rowActions",l)("rows",a.rows())("rowKey",a.rowKey),I("query",a.query),c("emptyText",a.emptyText()),r(),c("width",144),r(),c("width",120)("filterable",!1),r(),c("id",a.detailsId),r(),S((s=a.details())?24:-1,s)}},dependencies:[D,A,E],styles:[`.list-filters[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2); }
    .list-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] { font: inherit; color: var(--ui-text); background: var(--ui-surface);
      border: 1px solid var(--ui-control-border); border-radius: 999px; min-block-size: var(--ui-control-compact); padding-inline: var(--ui-space-2); }
    .list-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus-visible { outline: var(--ui-focus-width) solid var(--ui-primary); }
    .list-identity[_ngcontent-%COMP%] { display: flex; align-items: center; gap: var(--ui-space-2); }
    .list-identity[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { color: var(--ui-text-muted); flex: none; }
    .list-action[_ngcontent-%COMP%] { display: grid; place-items: center; margin-inline: auto; inline-size: var(--ui-control-touch); block-size: var(--ui-control-touch);
      color: var(--ui-text); background: transparent; border: 0; border-radius: 50%; }
    .list-action[_ngcontent-%COMP%]:hover, .list-action[aria-expanded=true][_ngcontent-%COMP%] { background: var(--ui-surface-muted); }
    .list-details[_ngcontent-%COMP%]:not(:empty) { padding: var(--ui-space-3); background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }`]})}(typeof ngDevMode>"u"||ngDevMode)&&z(d,[{type:K,args:[{selector:"app-data-grid-example",standalone:!0,imports:[D,A,E],template:`
    <div lang="fa" dir="rtl" style="min-inline-size: 0">
      <p>داده‌ها ساختگی‌اند. در فیلتر شهر مقصد، «رشت» را برای دیدن یک نتیجه و «تبریز» را برای دیدن حالت بی‌نتیجه وارد کنید.</p>
      <div class="list-filters">
        <label>وضعیت
          <select #status [value]="query().filters['status'] || ''" (change)="filterStatus(status.value)">
            <option value="">همه وضعیت‌ها</option>
            @for (option of statuses; track option) { <option [value]="option">{{ option }}</option> }
          </select>
        </label>
        <button app-button class="list-source-toggle" variant="secondary" (click)="toggleSource()">
          {{ sourceEmpty() ? 'بازگرداندن داده‌های نمونه' : 'نمایش منبع خالی' }}
        </button>
        <button app-button variant="ghost" (click)="clearFilter()">پاک‌کردن فیلتر</button>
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
        filterable
        [(query)]="query"
        [emptyText]="emptyText()"
      >
        <ng-template uiGridColumn="city" header="شهر مقصد" [width]="144" let-row>
          <span class="list-identity">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/></svg>
            {{ row.city }}
          </span>
        </ng-template>
        <ng-template uiGridColumn="status" header="وضعیت" [width]="120" [filterable]="false" let-row>{{ row.status }}</ng-template>
      </baft-data-grid>
      <div class="list-details" role="status" [id]="detailsId">@if (details(); as row) {
        <strong>مرسوله {{ row.id }}:</strong> {{ row.city }} · {{ row.status }}
      }</div>
    </div>
  `,styles:[`
    .list-filters { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2); }
    .list-filters select { font: inherit; color: var(--ui-text); background: var(--ui-surface);
      border: 1px solid var(--ui-control-border); border-radius: 999px; min-block-size: var(--ui-control-compact); padding-inline: var(--ui-space-2); }
    .list-filters select:focus-visible { outline: var(--ui-focus-width) solid var(--ui-primary); }
    .list-identity { display: flex; align-items: center; gap: var(--ui-space-2); }
    .list-identity svg { color: var(--ui-text-muted); flex: none; }
    .list-action { display: grid; place-items: center; margin-inline: auto; inline-size: var(--ui-control-touch); block-size: var(--ui-control-touch);
      color: var(--ui-text); background: transparent; border: 0; border-radius: 50%; }
    .list-action:hover, .list-action[aria-expanded=true] { background: var(--ui-surface-muted); }
    .list-details:not(:empty) { padding: var(--ui-space-3); background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&N(d,{className:"DataGridExampleComponent",filePath:"examples/docs-data/data-grid.component.ts",lineNumber:75});export{d as DataGridExampleComponent};
