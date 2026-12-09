import{v as g,s as r,b5 as b,ɵ as _,a as o,c as h,d as i,b as u,r as v,f as p,e as f,u as y,w,x as S,h as C,V as D,a3 as x,C as q,i as k,z,D as G}from"./_dom_renderer-chunk-D3pxycAf.js";import{aa as d,ab as m}from"./exact-amount.directive-DsiAmuzb.js";const M=["search"];function N(c,e){if(c&1&&h(0),c&2){const a=e;G(" Selected result: ",a.result.label," — ",a.result.detail," ")}}const T=[{id:"orders",label:"Orders",results:[{id:"1024",label:"Order 1024: Aban Store",detail:"Awaiting dispatch planning"},{id:"1026",label:"Order 1026: Baran Bookshop",detail:"Ready to ship to the West warehouse"}]},{id:"warehouses",label:"Warehouses",results:[{id:"west",label:"West warehouse",detail:"Accepts deliveries during the morning shift"},{id:"central",label:"Central warehouse",detail:"Accepts deliveries during both shifts"}]}];class n{search=g.required("search");query=r("",...ngDevMode?[{debugName:"query"}]:[]);open=r(!0,...ngDevMode?[{debugName:"open"}]:[]);selection=r(null,...ngDevMode?[{debugName:"selection"}]:[]);groups=b(()=>{const e=d(this.query().trim());return T.map(a=>({...a,results:a.results.filter(t=>d(`${t.label} ${t.detail}`).includes(e))}))},...ngDevMode?[{debugName:"groups"}]:[]);updateQuery(e){this.query.set(e),e||this.focusField()}selectResult(e){this.selection.set(e),this.focusField(),this.open.set(!1)}closeWithEscape(e){e.preventDefault(),this.focusField(),this.open.set(!1)}focusField(){this.search().nativeElement.querySelector('input[type="search"]')?.focus()}static ɵfac=function(a){return new(a||n)};static ɵcmp=_({type:n,selectors:[["app-global-search-demo"]],viewQuery:function(a,t){a&1&&w(t.search,M,5),a&2&&S()},decls:8,vars:4,consts:[["search",""],["lang","en","dir","ltr","data-example","global-search"],[3,"keydown.escape"],["clearLabel","Clear","loadingLabel","Searching…","label","Search orders and warehouses","prompt","Enter a recipient, warehouse, or order number.","emptyLabel","No results found. Try another name or number.",3,"queryChange","openChange","selectResult","query","groups","open"],["role","status","data-example-status","search-selection"]],template:function(a,t){if(a&1&&(o(0,"div",1)(1,"p"),h(2,"Search the sample data for “warehouse” or “1024”. Selecting a result does not change the page route."),i(),o(3,"div",2,0),u("keydown.escape",function(s){return t.closeWithEscape(s)}),o(5,"app-global-search",3),u("queryChange",function(s){return t.updateQuery(s)})("openChange",function(s){return t.open.set(s)})("selectResult",function(s){return t.selectResult(s)}),i()(),o(6,"p",4),v(7,N,1,2),i()()),a&2){let l;p(5),f("query",t.query())("groups",t.groups())("open",t.open()),p(2),y((l=t.selection())?7:-1,l)}},dependencies:[m],styles:[`
    [data-example="global-search"] .ui-nav { max-inline-size: 26rem; }
    [data-example="global-search"] .ui-nav > .ui-nav-panel {
      position: static; inline-size: 100%; max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    [data-example="global-search"] .ui-nav :is(input, button) { min-block-size: var(--ui-control-touch); }
    [data-example="global-search"] .ui-nav input { flex: 1 1 12rem; }
    [data-example="global-search"] .ui-nav-stack button { text-align: start; }
  `],encapsulation:2,changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&C(n,[{type:q,args:[{selector:"app-global-search-demo",standalone:!0,imports:[m],changeDetection:x.OnPush,encapsulation:D.None,template:`
    <div lang="en" dir="ltr" data-example="global-search">
      <p>Search the sample data for “warehouse” or “1024”. Selecting a result does not change the page route.</p>
      <div #search (keydown.escape)="closeWithEscape($event)">
        <app-global-search clearLabel="Clear" loadingLabel="Searching…" label="Search orders and warehouses" [query]="query()" [groups]="groups()" [open]="open()"
          prompt="Enter a recipient, warehouse, or order number."
          emptyLabel="No results found. Try another name or number."
          (queryChange)="updateQuery($event)" (openChange)="open.set($event)" (selectResult)="selectResult($event)" />
      </div>
      <p role="status" data-example-status="search-selection">@if (selection(); as selected) {
        Selected result: {{ selected.result.label }} — {{ selected.result.detail }}
      }</p>
    </div>
  `,styles:[`
    [data-example="global-search"] .ui-nav { max-inline-size: 26rem; }
    [data-example="global-search"] .ui-nav > .ui-nav-panel {
      position: static; inline-size: 100%; max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    [data-example="global-search"] .ui-nav :is(input, button) { min-block-size: var(--ui-control-touch); }
    [data-example="global-search"] .ui-nav input { flex: 1 1 12rem; }
    [data-example="global-search"] .ui-nav-stack button { text-align: start; }
  `]}]}],null,{search:[{type:z,args:["search",{isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&k(n,{className:"GlobalSearchDemo",filePath:"examples/docs-navigation/global-search.en.component.ts",lineNumber:48});export{n as GlobalSearchDemo};
