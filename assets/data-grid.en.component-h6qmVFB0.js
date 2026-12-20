import{s as g,J as _,f as S,O as f,h as r,k as o,m as s,n as w,R as y,T,o as E,$ as G,p as n,q as p,H as u,W as q,u as z,a as I,y as O,z as P,aM as v,G as b,F as h,r as R,t as N,P as x,Q as C,S as B,U as F,a2 as K}from"./_dom_renderer-chunk-B3N5YBgk.js";import{d as U,f as D,U as M,m as k}from"./exact-amount.directive-P7rpC8D7.js";function V(i,e){if(i&1){const t=f();r(0,"button",9),w("click",function(){const l=x(t).$implicit,c=h();return C(c.toggleDetails(l))}),v(),r(1,"svg",10),b(2,"circle",11)(3,"circle",12)(4,"circle",13),s()()}if(i&2){const t=e.$implicit,a=h();R("aria-label","Shipment details for "+t.city)("aria-expanded",a.details()===t)("aria-controls",a.detailsId)}}function W(i,e){if(i&1&&(r(0,"span",14),v(),r(1,"svg",15),b(2,"path",16),s(),o(3),s()),i&2){const t=e.$implicit;n(3),p(" ",t.city," ")}}function $(i,e){if(i&1&&o(0),i&2){const t=e.$implicit;N(t.status)}}function A(i,e){if(i&1&&(r(0,"strong"),o(1),s(),o(2)),i&2){const t=e;n(),p("Shipment ",t.id,":"),n(),K(" ",t.city," · ",t.status," ")}}const L=[{id:1,city:"Tehran",status:"Ready to ship"},{id:2,city:"Rasht",status:"In transit"},{id:3,city:"Shiraz",status:"Delivered"}],j=[];class d{static nextId=0;detailsId=`baft-grid-example-details-${d.nextId++}`;details=g(null,...ngDevMode?[{debugName:"details"}]:[]);toggleDetails(e){this.details.update(t=>t===e?null:e)}rowKey=e=>e.id;sourceEmpty=g(!1,...ngDevMode?[{debugName:"sourceEmpty"}]:[]);rows=_(()=>this.sourceEmpty()?j:L,...ngDevMode?[{debugName:"rows"}]:[]);query=g(U(),...ngDevMode?[{debugName:"query"}]:[]);emptyText=_(()=>this.rows().length===0?"The source has no shipments yet. Restore the sample data.":"No shipments match this filter. Change or clear the filter.",...ngDevMode?[{debugName:"emptyText"}]:[]);toggleSource(){this.sourceEmpty.update(e=>!e),this.clearFilter()}clearFilter(){this.details.set(null),this.query.update(e=>({...e,page:0,filters:{}}))}static ɵfac=function(t){return new(t||d)};static ɵcmp=S({type:d,selectors:[["app-data-grid-example"]],decls:15,vars:11,consts:[["actions",""],["lang","en","dir","ltr",2,"min-inline-size","0"],[1,"list-filters"],["app-button","","variant","secondary",1,"list-source-toggle",3,"click"],["role","status"],["variant","list","locale","en","sortable","","selectable","","label","Sample shipments","configurable","","filterable","",3,"queryChange","rowActions","rows","rowKey","query","emptyText"],["uiGridColumn","city","header","Destination city",3,"width"],["uiGridColumn","status","header","Status",3,"width"],["role","status",1,"list-details",3,"id"],["type","button",1,"list-action",3,"click"],["width","20","height","20","viewBox","0 0 24 24","fill","currentColor","aria-hidden","true"],["cx","12","cy","5","r","1.7"],["cx","12","cy","12","r","1.7"],["cx","12","cy","19","r","1.7"],[1,"list-identity"],["width","18","height","18","viewBox","0 0 24 24","fill","none","stroke","currentColor","stroke-width","1.75","stroke-linejoin","round","aria-hidden","true"],["d","M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"]],template:function(t,a){if(t&1){const l=f();r(0,"div",1)(1,"p"),o(2,"Open Filter and, in Destination city, enter “Rasht” for one result or “Tabriz” for no results."),s(),r(3,"div",2)(4,"button",3),w("click",function(){return a.toggleSource()}),o(5),s()(),r(6,"p",4),o(7),s(),y(8,V,5,3,"ng-template",null,0,B),r(10,"baft-data-grid",5),T("queryChange",function(m){return x(l),F(a.query,m)||(a.query=m),C(m)}),y(11,W,4,1,"ng-template",6)(12,$,1,1,"ng-template",7),s(),r(13,"div",8),E(14,A,3,3),s()()}if(t&2){let l;const c=G(9);n(5),p(" ",a.sourceEmpty()?"Restore sample data":"Show empty source"," "),n(2),p("Source rows: ",a.rows().length.toLocaleString("en")),n(3),u("rowActions",c)("rows",a.rows())("rowKey",a.rowKey),q("query",a.query),u("emptyText",a.emptyText()),n(),u("width",144),n(),u("width",120),n(),u("id",a.detailsId),n(),z((l=a.details())?14:-1,l)}},dependencies:[D,M,k],styles:[`.list-filters[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2); }
    .list-identity[_ngcontent-%COMP%] { display: flex; align-items: center; gap: var(--ui-space-2); }
    .list-identity[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { color: var(--ui-text-muted); flex: none; }
    .list-action[_ngcontent-%COMP%] { display: grid; place-items: center; margin-inline: auto; inline-size: var(--ui-control-touch); block-size: var(--ui-control-touch);
      color: var(--ui-text); background: transparent; border: 0; border-radius: 50%; }
    .list-action[_ngcontent-%COMP%]:hover, .list-action[aria-expanded=true][_ngcontent-%COMP%] { background: var(--ui-surface-muted); }
    .list-details[_ngcontent-%COMP%]:not(:empty) { padding: var(--ui-space-3); background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }`]})}(typeof ngDevMode>"u"||ngDevMode)&&I(d,[{type:O,args:[{selector:"app-data-grid-example",standalone:!0,imports:[D,M,k],template:`
    <div lang="en" dir="ltr" style="min-inline-size: 0">
      <p>Open Filter and, in Destination city, enter “Rasht” for one result or “Tabriz” for no results.</p>
      <div class="list-filters">
        <button app-button class="list-source-toggle" variant="secondary" (click)="toggleSource()">
          {{ sourceEmpty() ? 'Restore sample data' : 'Show empty source' }}
        </button>
      </div>
      <p role="status">Source rows: {{ rows().length.toLocaleString('en') }}</p>
      <ng-template #actions let-row>
        <button type="button" class="list-action" [attr.aria-label]="'Shipment details for ' + row.city"
          [attr.aria-expanded]="details() === row" [attr.aria-controls]="detailsId" (click)="toggleDetails(row)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>
        </button>
      </ng-template>
      <baft-data-grid
        variant="list" locale="en" sortable selectable [rowActions]="actions"
        label="Sample shipments"
        [rows]="rows()"
        [rowKey]="rowKey"
        configurable filterable
        [(query)]="query"
        [emptyText]="emptyText()"
      >
        <ng-template uiGridColumn="city" header="Destination city" [width]="144" let-row>
          <span class="list-identity">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/></svg>
            {{ row.city }}
          </span>
        </ng-template>
        <ng-template uiGridColumn="status" header="Status" [width]="120" let-row>{{ row.status }}</ng-template>
      </baft-data-grid>
      <div class="list-details" role="status" [id]="detailsId">@if (details(); as row) {
        <strong>Shipment {{ row.id }}:</strong> {{ row.city }} · {{ row.status }}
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
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&P(d,{className:"DataGridExampleComponent",filePath:"examples/docs-data/data-grid.en.component.ts",lineNumber:65});export{d as DataGridExampleComponent};
