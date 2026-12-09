import{s as m,ɵ as b,a as i,b as v,c as r,d as a,bF as f,bL as w,f as n,e as g,t as u,bG as _,h as y,V as k,C as x,i as C}from"./_dom_renderer-chunk-D3pxycAf.js";import{a7 as c}from"./exact-amount.directive-DsiAmuzb.js";function z(h,e){if(h&1&&(i(0,"li"),r(1),a()),h&2){const s=e.$implicit;n(),u(s)}}const t=[{href:"#shell-demo-overview",label:"نمای کلی",summary:"وضعیت شیفت صبح انبار تهران",rows:["۶ سفارش در حال بسته‌بندی","۳ بسته آمادهٔ تحویل به پیک"]},{href:"#shell-demo-orders",label:"سفارش‌ها",summary:"آخرین سفارش‌های ثبت‌شده در این شیفت",rows:["سفارش ۱۰۴۲، مریم کیانی؛ آمادهٔ ارسال","سفارش ۱۰۴۵، علی رضایی؛ در حال بسته‌بندی"]},{href:"#shell-demo-dispatch",label:"هماهنگی ارسال",summary:"برنامهٔ تحویل بسته‌ها به پیک امروز",rows:["تهران؛ ساعت ۱۴ تا ۱۶","کرج؛ ساعت ۱۶ تا ۱۸"]}];class o{groups=[{label:"عملیات انبار",links:t}];view=m(t[0],...ngDevMode?[{debugName:"view"}]:[]);selectView(e){const s=e.target.closest("a"),l=e.currentTarget.querySelector(".bf-shell-main"),d=t.find(p=>p.href===s?.getAttribute("href"));d&&(e.preventDefault(),!(e.type==="auxclick"||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)&&(this.view.set(d),l?.focus()))}static ɵfac=function(s){return new(s||o)};static ɵcmp=b({type:o,selectors:[["app-docs-app-shell-demo"]],hostAttrs:[2,"display","block","min-inline-size","0"],decls:13,vars:4,consts:[["lang","fa","dir","rtl","data-example","app-shell",1,"docs-app-shell-preview",3,"click","auxclick"],["navigationLabel","ناوبری انبار","skipLabel","رفتن به محتوای نمونه","themeLabel","حالت نمایش نمونه",3,"groups","currentRoute"],["baftShellBrand",""],["baftShellToolbar",""]],template:function(s,l){s&1&&(i(0,"div",0),v("click",function(p){return l.selectView(p)})("auxclick",function(p){return l.selectView(p)}),i(1,"baft-app-shell",1)(2,"strong",2),r(3,"میز عملیات ارسال"),a(),i(4,"span",3),r(5,"انبار تهران"),a(),i(6,"h3"),r(7),a(),i(8,"p"),r(9),a(),i(10,"ul"),f(11,z,2,1,"li",null,w),a()()()),s&2&&(n(),g("groups",l.groups)("currentRoute",l.view().href),n(6),u(l.view().label),n(2),u(l.view().summary),n(2),_(l.view().rows))},dependencies:[c],styles:[`
  .docs-app-shell-preview { container: app-shell-demo / inline-size; min-inline-size: 0; }
  .docs-app-shell-preview .bf-shell { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); isolation: isolate; }
  .docs-app-shell-preview .bf-shell-layout { min-block-size: 15rem; }
  .docs-app-shell-preview .bf-shell-header { border-radius: var(--ui-radius-md) var(--ui-radius-md) 0 0; }
  .docs-app-shell-preview .bf-shell-side { inline-size: min(12rem, 30vw); }
  .docs-app-shell-preview .bf-shell-main { padding: var(--ui-space-4); }
  .docs-app-shell-preview .bf-shell-main:focus-visible { outline-offset: -3px; }
  .docs-app-shell-preview .bf-shell-main :is(h3, p) { margin: 0 0 var(--ui-space-2); }
  .docs-app-shell-preview .bf-shell-main p { color: var(--ui-text-muted); }
  .docs-app-shell-preview .bf-shell-main ul { margin: 0; padding-inline-start: var(--ui-space-6); }
  .docs-app-shell-preview .bf-shell-actions > button:is(:hover, [aria-pressed='true']),
  .docs-app-shell-preview .bf-shell-toggle:hover { background: var(--ui-surface-muted); }
  @container app-shell-demo (max-width: 34rem) {
    .docs-app-shell-preview .bf-shell-layout { grid-template-columns: minmax(0, 1fr); }
    .docs-app-shell-preview .bf-shell-side, .docs-app-shell-preview .bf-shell-side + .bf-shell-main { grid-column: 1; }
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; border-inline-end: 0; border-block-end: 1px solid var(--ui-border); }
    .docs-app-shell-preview .bf-shell-toggle { display: inline-block; }
    .docs-app-shell-preview .bf-shell-side nav[data-expanded='false'] { display: none; }
  }
  @media (max-width: 48rem) {
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; }
  }
`],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&y(o,[{type:x,args:[{selector:"app-docs-app-shell-demo",standalone:!0,imports:[c],host:{style:"display: block; min-inline-size: 0"},encapsulation:k.None,template:`
    <div lang="fa" dir="rtl" data-example="app-shell" class="docs-app-shell-preview"
      (click)="selectView($event)" (auxclick)="selectView($event)">
      <baft-app-shell [groups]="groups" [currentRoute]="view().href" navigationLabel="ناوبری انبار"
        skipLabel="رفتن به محتوای نمونه" themeLabel="حالت نمایش نمونه">
        <strong baftShellBrand>میز عملیات ارسال</strong>
        <span baftShellToolbar>انبار تهران</span>
        <h3>{{ view().label }}</h3>
        <p>{{ view().summary }}</p>
        <ul>@for (row of view().rows; track row) { <li>{{ row }}</li> }</ul>
      </baft-app-shell>
    </div>
  `,styles:[`
  .docs-app-shell-preview { container: app-shell-demo / inline-size; min-inline-size: 0; }
  .docs-app-shell-preview .bf-shell { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); isolation: isolate; }
  .docs-app-shell-preview .bf-shell-layout { min-block-size: 15rem; }
  .docs-app-shell-preview .bf-shell-header { border-radius: var(--ui-radius-md) var(--ui-radius-md) 0 0; }
  .docs-app-shell-preview .bf-shell-side { inline-size: min(12rem, 30vw); }
  .docs-app-shell-preview .bf-shell-main { padding: var(--ui-space-4); }
  .docs-app-shell-preview .bf-shell-main:focus-visible { outline-offset: -3px; }
  .docs-app-shell-preview .bf-shell-main :is(h3, p) { margin: 0 0 var(--ui-space-2); }
  .docs-app-shell-preview .bf-shell-main p { color: var(--ui-text-muted); }
  .docs-app-shell-preview .bf-shell-main ul { margin: 0; padding-inline-start: var(--ui-space-6); }
  .docs-app-shell-preview .bf-shell-actions > button:is(:hover, [aria-pressed='true']),
  .docs-app-shell-preview .bf-shell-toggle:hover { background: var(--ui-surface-muted); }
  @container app-shell-demo (max-width: 34rem) {
    .docs-app-shell-preview .bf-shell-layout { grid-template-columns: minmax(0, 1fr); }
    .docs-app-shell-preview .bf-shell-side, .docs-app-shell-preview .bf-shell-side + .bf-shell-main { grid-column: 1; }
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; border-inline-end: 0; border-block-end: 1px solid var(--ui-border); }
    .docs-app-shell-preview .bf-shell-toggle { display: inline-block; }
    .docs-app-shell-preview .bf-shell-side nav[data-expanded='false'] { display: none; }
  }
  @media (max-width: 48rem) {
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; }
  }
`]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&C(o,{className:"AppShellDemo",filePath:"examples/docs-navigation/app-shell.component.ts",lineNumber:58});export{o as AppShellDemo};
