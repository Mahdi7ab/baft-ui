import{s as u,b5 as d,ɵ as _,a,c as n,d as r,b as m,c8 as w,f as l,g as c,e as y,c9 as b,h as v,C,i as D,ca as S}from"./_dom_renderer-chunk-D3pxycAf.js";import{d as g,b as f,U as h}from"./exact-amount.directive-DsiAmuzb.js";const T=[{id:1,city:"Tehran",status:"Ready to ship"},{id:2,city:"Rasht",status:"In transit"},{id:3,city:"Shiraz",status:"Delivered"}],q=[];class s{columns=[{field:"city",header:"Destination city",width:118},{field:"status",header:"Status",width:90,filterable:!1}];rowKey=t=>t.id;sourceEmpty=u(!1,...ngDevMode?[{debugName:"sourceEmpty"}]:[]);rows=d(()=>this.sourceEmpty()?q:T,...ngDevMode?[{debugName:"rows"}]:[]);query=u(g(),...ngDevMode?[{debugName:"query"}]:[]);emptyText=d(()=>this.rows().length===0?"The source has no shipments yet. Restore the sample data.":"No shipments match this filter. Change or clear the filter.",...ngDevMode?[{debugName:"emptyText"}]:[]);toggleSource(){this.sourceEmpty.update(t=>!t),this.clearFilter()}clearFilter(){this.query.set(g())}static ɵfac=function(o){return new(o||s)};static ɵcmp=_({type:s,selectors:[["app-data-grid-example"]],decls:11,vars:7,consts:[["lang","en","dir","ltr",2,"min-inline-size","0"],[2,"display","flex","flex-wrap","wrap","gap","var(--ui-space-2)"],["app-button","","variant","secondary",3,"click"],["app-button","","variant","ghost",3,"click"],["role","status"],["label","Sample shipments","filterable","",3,"queryChange","rows","columns","rowKey","query","emptyText"]],template:function(o,e){o&1&&(a(0,"div",0)(1,"p"),n(2,"In the destination city filter, enter “Rasht” for one result or “Tabriz” for no results."),r(),a(3,"div",1)(4,"button",2),m("click",function(){return e.toggleSource()}),n(5),r(),a(6,"button",3),m("click",function(){return e.clearFilter()}),n(7,"Clear filter"),r()(),a(8,"p",4),n(9),r(),a(10,"baft-data-grid",5),w("queryChange",function(i){return S(e.query,i)||(e.query=i),i}),r()()),o&2&&(l(5),c(" ",e.sourceEmpty()?"Restore sample data":"Show empty source"," "),l(4),c("Source rows: ",e.rows().length.toLocaleString("en")),l(),y("rows",e.rows())("columns",e.columns)("rowKey",e.rowKey),b("query",e.query),y("emptyText",e.emptyText()))},dependencies:[f,h],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&v(s,[{type:C,args:[{selector:"app-data-grid-example",standalone:!0,imports:[f,h],template:`
    <div lang="en" dir="ltr" style="min-inline-size: 0">
      <p>In the destination city filter, enter “Rasht” for one result or “Tabriz” for no results.</p>
      <div style="display: flex; flex-wrap: wrap; gap: var(--ui-space-2)">
        <button app-button variant="secondary" (click)="toggleSource()">
          {{ sourceEmpty() ? 'Restore sample data' : 'Show empty source' }}
        </button>
        <button app-button variant="ghost" (click)="clearFilter()">Clear filter</button>
      </div>
      <p role="status">Source rows: {{ rows().length.toLocaleString('en') }}</p>
      <baft-data-grid
        label="Sample shipments"
        [rows]="rows()"
        [columns]="columns"
        [rowKey]="rowKey"
        filterable
        [(query)]="query"
        [emptyText]="emptyText()"
      />
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&D(s,{className:"DataGridExampleComponent",filePath:"examples/docs-data/data-grid.en.component.ts",lineNumber:40});export{s as DataGridExampleComponent};
