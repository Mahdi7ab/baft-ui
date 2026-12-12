import{s as g,J as v,f as G,O as C,h as i,k as o,m as s,n as m,Z as q,a5 as I,R as h,T as P,o as z,$ as b,p as n,H as u,_ as O,q as _,W as R,u as B,a as N,y as F,z as K,t as k,aK as D,G as M,F as w,r as A,P as f,Q as y,S as U,U as $,a2 as V}from"./_dom_renderer-chunk-Xs1qB9r1.js";import{d as W,f as S,U as T,m as E}from"./exact-amount.directive-C3dV1G-S.js";function L(r,e){if(r&1&&(i(0,"option",6),o(1),s()),r&2){const t=e.$implicit;u("value",t),n(),k(t)}}function j(r,e){if(r&1){const t=C();i(0,"button",14),m("click",function(){const l=f(t).$implicit,c=w();return y(c.toggleDetails(l))}),D(),i(1,"svg",15),M(2,"circle",16)(3,"circle",17)(4,"circle",18),s()()}if(r&2){const t=e.$implicit,a=w();A("aria-label","Shipment details for "+t.city)("aria-expanded",a.details()===t)("aria-controls",a.detailsId)}}function Q(r,e){if(r&1&&(i(0,"span",19),D(),i(1,"svg",20),M(2,"path",21),s(),o(3),s()),r&2){const t=e.$implicit;n(3),_(" ",t.city," ")}}function H(r,e){if(r&1&&o(0),r&2){const t=e.$implicit;k(t.status)}}function J(r,e){if(r&1&&(i(0,"strong"),o(1),s(),o(2)),r&2){const t=e;n(),_("Shipment ",t.id,":"),n(),V(" ",t.city," · ",t.status," ")}}const x=[{id:1,city:"Tehran",status:"Ready to ship"},{id:2,city:"Rasht",status:"In transit"},{id:3,city:"Shiraz",status:"Delivered"}],Z=[];class d{static nextId=0;detailsId=`baft-grid-example-details-${d.nextId++}`;statuses=x.map(e=>e.status);details=g(null,...ngDevMode?[{debugName:"details"}]:[]);toggleDetails(e){this.details.update(t=>t===e?null:e)}filterStatus(e){this.details.set(null),this.query.update(t=>({...t,page:0,filters:{...t.filters,status:e}}))}rowKey=e=>e.id;sourceEmpty=g(!1,...ngDevMode?[{debugName:"sourceEmpty"}]:[]);rows=v(()=>this.sourceEmpty()?Z:x,...ngDevMode?[{debugName:"rows"}]:[]);query=g(W(),...ngDevMode?[{debugName:"query"}]:[]);emptyText=v(()=>this.rows().length===0?"The source has no shipments yet. Restore the sample data.":"No shipments match this filter. Change or clear the filter.",...ngDevMode?[{debugName:"emptyText"}]:[]);toggleSource(){this.sourceEmpty.update(e=>!e),this.clearFilter()}clearFilter(){this.details.set(null),this.query.update(e=>({...e,page:0,filters:{}}))}static ɵfac=function(t){return new(t||d)};static ɵcmp=G({type:d,selectors:[["app-data-grid-example"]],decls:25,vars:13,consts:[["status",""],["actions",""],["lang","en","dir","ltr",2,"min-inline-size","0"],[1,"list-filters"],[3,"change","value"],["value",""],[3,"value"],["app-button","","variant","secondary",1,"list-source-toggle",3,"click"],["app-button","","variant","ghost",3,"click"],["role","status"],["variant","list","locale","en","sortable","","selectable","","label","Sample shipments","filterable","",3,"queryChange","rowActions","rows","rowKey","query","emptyText"],["uiGridColumn","city","header","Destination city",3,"width"],["uiGridColumn","status","header","Status",3,"width","filterable"],["role","status",1,"list-details",3,"id"],["type","button",1,"list-action",3,"click"],["width","20","height","20","viewBox","0 0 24 24","fill","currentColor","aria-hidden","true"],["cx","12","cy","5","r","1.7"],["cx","12","cy","12","r","1.7"],["cx","12","cy","19","r","1.7"],[1,"list-identity"],["width","18","height","18","viewBox","0 0 24 24","fill","none","stroke","currentColor","stroke-width","1.75","stroke-linejoin","round","aria-hidden","true"],["d","M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"]],template:function(t,a){if(t&1){const l=C();i(0,"div",2)(1,"p"),o(2,"In the destination city filter, enter “Rasht” for one result or “Tabriz” for no results."),s(),i(3,"div",3)(4,"label"),o(5,"Status "),i(6,"select",4,0),m("change",function(){f(l);const p=b(7);return y(a.filterStatus(p.value))}),i(8,"option",5),o(9,"All statuses"),s(),q(10,L,2,2,"option",6,I),s()(),i(12,"button",7),m("click",function(){return a.toggleSource()}),o(13),s(),i(14,"button",8),m("click",function(){return a.clearFilter()}),o(15,"Clear filter"),s()(),i(16,"p",9),o(17),s(),h(18,j,5,3,"ng-template",null,1,U),i(20,"baft-data-grid",10),P("queryChange",function(p){return f(l),$(a.query,p)||(a.query=p),y(p)}),h(21,Q,4,1,"ng-template",11)(22,H,1,1,"ng-template",12),s(),i(23,"div",13),z(24,J,3,3),s()()}if(t&2){let l;const c=b(19);n(6),u("value",a.query().filters.status||""),n(4),O(a.statuses),n(3),_(" ",a.sourceEmpty()?"Restore sample data":"Show empty source"," "),n(4),_("Source rows: ",a.rows().length.toLocaleString("en")),n(3),u("rowActions",c)("rows",a.rows())("rowKey",a.rowKey),R("query",a.query),u("emptyText",a.emptyText()),n(),u("width",144),n(),u("width",120)("filterable",!1),n(),u("id",a.detailsId),n(),B((l=a.details())?24:-1,l)}},dependencies:[S,T,E],styles:[`.list-filters[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2); }
    .list-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] { font: inherit; color: var(--ui-text); background: var(--ui-surface);
      border: 1px solid var(--ui-control-border); border-radius: 999px; min-block-size: var(--ui-control-compact); padding-inline: var(--ui-space-2); }
    .list-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus-visible { outline: var(--ui-focus-width) solid var(--ui-primary); }
    .list-identity[_ngcontent-%COMP%] { display: flex; align-items: center; gap: var(--ui-space-2); }
    .list-identity[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { color: var(--ui-text-muted); flex: none; }
    .list-action[_ngcontent-%COMP%] { display: grid; place-items: center; margin-inline: auto; inline-size: var(--ui-control-touch); block-size: var(--ui-control-touch);
      color: var(--ui-text); background: transparent; border: 0; border-radius: 50%; }
    .list-action[_ngcontent-%COMP%]:hover, .list-action[aria-expanded=true][_ngcontent-%COMP%] { background: var(--ui-surface-muted); }
    .list-details[_ngcontent-%COMP%]:not(:empty) { padding: var(--ui-space-3); background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }`]})}(typeof ngDevMode>"u"||ngDevMode)&&N(d,[{type:F,args:[{selector:"app-data-grid-example",standalone:!0,imports:[S,T,E],template:`
    <div lang="en" dir="ltr" style="min-inline-size: 0">
      <p>In the destination city filter, enter “Rasht” for one result or “Tabriz” for no results.</p>
      <div class="list-filters">
        <label>Status
          <select #status [value]="query().filters['status'] || ''" (change)="filterStatus(status.value)">
            <option value="">All statuses</option>
            @for (option of statuses; track option) { <option [value]="option">{{ option }}</option> }
          </select>
        </label>
        <button app-button class="list-source-toggle" variant="secondary" (click)="toggleSource()">
          {{ sourceEmpty() ? 'Restore sample data' : 'Show empty source' }}
        </button>
        <button app-button variant="ghost" (click)="clearFilter()">Clear filter</button>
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
        filterable
        [(query)]="query"
        [emptyText]="emptyText()"
      >
        <ng-template uiGridColumn="city" header="Destination city" [width]="144" let-row>
          <span class="list-identity">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/></svg>
            {{ row.city }}
          </span>
        </ng-template>
        <ng-template uiGridColumn="status" header="Status" [width]="120" [filterable]="false" let-row>{{ row.status }}</ng-template>
      </baft-data-grid>
      <div class="list-details" role="status" [id]="detailsId">@if (details(); as row) {
        <strong>Shipment {{ row.id }}:</strong> {{ row.city }} · {{ row.status }}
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
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&K(d,{className:"DataGridExampleComponent",filePath:"examples/docs-data/data-grid.en.component.ts",lineNumber:75});export{d as DataGridExampleComponent};
