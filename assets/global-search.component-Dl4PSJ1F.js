import{v as C,s as o,b5 as b,ɵ as g,a as n,c as h,d as i,b as c,r as _,f as p,e as v,u as f,w as y,x as D,h as F,V as x,a3 as A,C as w,i as q,z as S,D as k}from"./_dom_renderer-chunk-D3pxycAf.js";import{aa as d,ab as m}from"./exact-amount.directive-DsiAmuzb.js";const z=["search"];function G(r,e){if(r&1&&h(0),r&2){const u=e;k(" نتیجهٔ انتخاب‌شده: ",u.result.label," — ",u.result.detail," ")}}const M=[{id:"orders",label:"سفارش‌ها",results:[{id:"1024",label:"سفارش ۱۰۲۴؛ فروشگاه آبان",detail:"در انتظار هماهنگی ارسال"},{id:"1026",label:"سفارش ۱۰۲۶؛ کتاب‌فروشی باران",detail:"آمادهٔ ارسال به انبار غرب"}]},{id:"warehouses",label:"انبارها",results:[{id:"west",label:"انبار غرب",detail:"پذیرش بار در شیفت صبح"},{id:"central",label:"انبار مرکزی",detail:"پذیرش بار در دو شیفت"}]}];class s{search=C.required("search");query=o("",...ngDevMode?[{debugName:"query"}]:[]);open=o(!0,...ngDevMode?[{debugName:"open"}]:[]);selection=o(null,...ngDevMode?[{debugName:"selection"}]:[]);groups=b(()=>{const e=d(this.query().trim());return M.map(u=>({...u,results:u.results.filter(a=>d(`${a.label} ${a.detail}`).includes(e))}))},...ngDevMode?[{debugName:"groups"}]:[]);updateQuery(e){this.query.set(e),e||this.focusField()}selectResult(e){this.selection.set(e),this.focusField(),this.open.set(!1)}closeWithEscape(e){e.preventDefault(),this.focusField(),this.open.set(!1)}focusField(){this.search().nativeElement.querySelector('input[type="search"]')?.focus()}static ɵfac=function(u){return new(u||s)};static ɵcmp=g({type:s,selectors:[["app-global-search-demo"]],viewQuery:function(u,a){u&1&&y(a.search,z,5),u&2&&D()},decls:8,vars:4,consts:[["search",""],["lang","fa","dir","rtl","data-example","global-search"],[3,"keydown.escape"],["label","جست‌وجوی سفارش و انبار","prompt","نام گیرنده، نام انبار یا شمارهٔ سفارش را وارد کنید.","emptyLabel","نتیجه‌ای یافت نشد. نام یا شمارهٔ دیگری را امتحان کنید.",3,"queryChange","openChange","selectResult","query","groups","open"],["role","status","data-example-status","search-selection"]],template:function(u,a){if(u&1&&(n(0,"div",1)(1,"p"),h(2,"در داده‌های نمونه، «انبار» یا «۱۰۲۴» را جست‌وجو کنید. انتخاب نتیجه مسیر صفحه را تغییر نمی‌دهد."),i(),n(3,"div",2,0),c("keydown.escape",function(t){return a.closeWithEscape(t)}),n(5,"app-global-search",3),c("queryChange",function(t){return a.updateQuery(t)})("openChange",function(t){return a.open.set(t)})("selectResult",function(t){return a.selectResult(t)}),i()(),n(6,"p",4),_(7,G,1,2),i()()),u&2){let l;p(5),v("query",a.query())("groups",a.groups())("open",a.open()),p(2),f((l=a.selection())?7:-1,l)}},dependencies:[m],styles:[`
    [data-example="global-search"] .ui-nav { max-inline-size: 26rem; }
    [data-example="global-search"] .ui-nav > .ui-nav-panel {
      position: static; inline-size: 100%; max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    [data-example="global-search"] .ui-nav :is(input, button) { min-block-size: var(--ui-control-touch); }
    [data-example="global-search"] .ui-nav input { flex: 1 1 12rem; }
    [data-example="global-search"] .ui-nav-stack button { text-align: start; }
  `],encapsulation:2,changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&F(s,[{type:w,args:[{selector:"app-global-search-demo",standalone:!0,imports:[m],changeDetection:A.OnPush,encapsulation:x.None,template:`
    <div lang="fa" dir="rtl" data-example="global-search">
      <p>در داده‌های نمونه، «انبار» یا «۱۰۲۴» را جست‌وجو کنید. انتخاب نتیجه مسیر صفحه را تغییر نمی‌دهد.</p>
      <div #search (keydown.escape)="closeWithEscape($event)">
        <app-global-search label="جست‌وجوی سفارش و انبار" [query]="query()" [groups]="groups()" [open]="open()"
          prompt="نام گیرنده، نام انبار یا شمارهٔ سفارش را وارد کنید."
          emptyLabel="نتیجه‌ای یافت نشد. نام یا شمارهٔ دیگری را امتحان کنید."
          (queryChange)="updateQuery($event)" (openChange)="open.set($event)" (selectResult)="selectResult($event)" />
      </div>
      <p role="status" data-example-status="search-selection">@if (selection(); as selected) {
        نتیجهٔ انتخاب‌شده: {{ selected.result.label }} — {{ selected.result.detail }}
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
  `]}]}],null,{search:[{type:S,args:["search",{isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&q(s,{className:"GlobalSearchDemo",filePath:"examples/docs-navigation/global-search.component.ts",lineNumber:48});export{s as GlobalSearchDemo};
