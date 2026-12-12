import{s as m,J as y,f as _,O as x,h as t,n as u,m as l,k as r,aK as C,G as k,ce as w,o as A,Z as H,p as n,H as c,r as D,u as P,q as d,_ as z,a as M,V as S,y as F,z as O,t as p,P as N,$ as T,Q as V,F as I}from"./_dom_renderer-chunk-Xs1qB9r1.js";import{au as h,U as f}from"./exact-amount.directive-C3dV1G-S.js";const B=(o,i)=>i.id;function L(o,i){if(o&1&&(t(0,"h3"),r(1),l()),o&2){const e=I();n(),p(e.title)}}function $(o,i){if(o&1&&(t(0,"li")(1,"details")(2,"summary"),r(3,"سفارش "),t(4,"bdi"),r(5),l(),r(6),t(7,"span"),r(8),l()(),t(9,"p"),r(10),l()()()),o&2){const e=i.$implicit;n(5),p(e.id),n(),d("، ",e.city,"؛ "),n(2),p(e.ready?"آمادهٔ ارسال":"در حال بسته‌بندی"),n(2),d("گیرنده: ",e.recipient)}}class s{title="مدیریت ارسال سفارش‌ها";digits=new Intl.NumberFormat("fa-IR");shipments=[{id:"۱۰۴۲",city:"تهران",recipient:"مریم کیانی",ready:!0},{id:"۱۰۴۵",city:"رشت",recipient:"علی رضایی",ready:!1},{id:"۱۰۴۸",city:"شیراز",recipient:"سارا محمدی",ready:!0}];showHeader=m(!0,...ngDevMode?[{debugName:"showHeader"}]:[]);readyOnly=m(!1,...ngDevMode?[{debugName:"readyOnly"}]:[]);visibleShipments=y(()=>this.readyOnly()?this.shipments.filter(i=>i.ready):this.shipments,...ngDevMode?[{debugName:"visibleShipments"}]:[]);setHeader(i){this.showHeader.set(i),this.readyOnly.set(!1)}static ɵfac=function(e){return new(e||s)};static ɵcmp=_({type:s,selectors:[["app-docs-platform-admin-page-shell-demo"]],hostAttrs:[2,"display","block","min-inline-size","0"],decls:16,vars:6,consts:[["header",""],["lang","fa","dir","rtl","data-example","platform-admin-page-shell"],[1,"docs-admin-header-option"],["type","checkbox",3,"change","checked"],["eyebrow","","description","مقصد و وضعیت بسته‌های این نوبت را بررسی کنید.",3,"title","showHeader"],["page-icon","","width","24","height","24","viewBox","0 0 24 24","fill","none","stroke","currentColor","stroke-width","1.5","focusable","false"],["d","M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5"],["page-actions","","app-button","","variant","secondary","size","lg",3,"click"],["role","status",1,"docs-admin-count"],["aria-label","سفارش‌های این نوبت","role","list",1,"docs-admin-orders"]],template:function(e,a){if(e&1){const g=x();t(0,"div",1)(1,"label",2)(2,"input",3,0),u("change",function(){N(g);const v=T(3);return V(a.setHeader(v.checked))}),l(),r(4," نمایش سربرگ صفحه "),l(),t(5,"app-platform-admin-page-shell",4),C(),t(6,"svg",5),k(7,"path",6),l(),w(),t(8,"button",7),u("click",function(){return a.readyOnly.set(!a.readyOnly())}),r(9,"فقط آمادهٔ ارسال"),l(),A(10,L,2,1,"h3"),t(11,"p",8),r(12),l(),t(13,"ul",9),H(14,$,11,4,"li",null,B),l()()()}e&2&&(n(2),c("checked",a.showHeader()),n(3),c("title",a.title)("showHeader",a.showHeader()),n(3),D("aria-pressed",a.readyOnly()),n(2),P(a.showHeader()?-1:10),n(2),d("",a.digits.format(a.visibleShipments().length)," سفارش در فهرست"),n(2),z(a.visibleShipments()))},dependencies:[h,f],styles:[`
    [data-example='platform-admin-page-shell'] .docs-admin-header-option {
      display: flex; align-items: center; gap: var(--ui-space-2); width: fit-content;
      min-block-size: var(--ui-control-touch); margin-block-end: var(--ui-space-3); cursor: pointer;
    }
    [data-example='platform-admin-page-shell'] .docs-admin-header-option input {
      margin: 0; accent-color: var(--ui-primary);
    }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin {
      margin: 0; border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md);
    }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin header { margin-block-end: var(--ui-space-4); }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin header > div { min-inline-size: 0; }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin h1 { font-size: var(--ui-font-lg); }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin svg { display: block; color: var(--ui-info); }
    [data-example='platform-admin-page-shell'] button[aria-pressed='true'] {
      background: var(--ui-info-surface); color: var(--ui-info); border-color: currentColor;
    }
    [data-example='platform-admin-page-shell'] .docs-admin-count { margin: 0 0 var(--ui-space-2); color: var(--ui-text-muted); }
    [data-example='platform-admin-page-shell'] .docs-admin-orders { margin: 0; padding: 0; list-style: none; }
    [data-example='platform-admin-page-shell'] .docs-admin-orders li { border-block-start: 1px solid var(--ui-border); }
    [data-example='platform-admin-page-shell'] summary {
      min-block-size: var(--ui-control-touch); align-content: center; padding-block: var(--ui-space-2); cursor: pointer;
    }
    [data-example='platform-admin-page-shell'] summary:hover { text-decoration: underline; }
    [data-example='platform-admin-page-shell'] summary span { color: var(--ui-text-muted); }
    [data-example='platform-admin-page-shell'] details p { margin: 0 0 var(--ui-space-3); }
    [data-example='platform-admin-page-shell'] :is(input, summary):focus-visible {
      outline: 2px solid var(--ui-primary); outline-offset: 2px;
    }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&M(s,[{type:F,args:[{selector:"app-docs-platform-admin-page-shell-demo",standalone:!0,imports:[h,f],host:{style:"display: block; min-inline-size: 0"},encapsulation:S.None,template:`
    <div lang="fa" dir="rtl" data-example="platform-admin-page-shell">
      <label class="docs-admin-header-option">
        <input #header type="checkbox" [checked]="showHeader()" (change)="setHeader(header.checked)" />
        نمایش سربرگ صفحه
      </label>
      <app-platform-admin-page-shell [title]="title" eyebrow="" description="مقصد و وضعیت بسته‌های این نوبت را بررسی کنید."
        [showHeader]="showHeader()">
        <svg page-icon width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" focusable="false">
          <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5" />
        </svg>
        <button page-actions app-button variant="secondary" size="lg" [attr.aria-pressed]="readyOnly()"
          (click)="readyOnly.set(!readyOnly())">فقط آمادهٔ ارسال</button>
        @if (!showHeader()) { <h3>{{ title }}</h3> }
        <p class="docs-admin-count" role="status">{{ digits.format(visibleShipments().length) }} سفارش در فهرست</p>
        <ul class="docs-admin-orders" aria-label="سفارش‌های این نوبت" role="list">
          @for (shipment of visibleShipments(); track shipment.id) {
            <li>
              <details>
                <summary>سفارش <bdi>{{ shipment.id }}</bdi>، {{ shipment.city }}؛
                  <span>{{ shipment.ready ? 'آمادهٔ ارسال' : 'در حال بسته‌بندی' }}</span></summary>
                <p>گیرنده: {{ shipment.recipient }}</p>
              </details>
            </li>
          }
        </ul>
      </app-platform-admin-page-shell>
    </div>
  `,styles:[`
    [data-example='platform-admin-page-shell'] .docs-admin-header-option {
      display: flex; align-items: center; gap: var(--ui-space-2); width: fit-content;
      min-block-size: var(--ui-control-touch); margin-block-end: var(--ui-space-3); cursor: pointer;
    }
    [data-example='platform-admin-page-shell'] .docs-admin-header-option input {
      margin: 0; accent-color: var(--ui-primary);
    }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin {
      margin: 0; border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md);
    }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin header { margin-block-end: var(--ui-space-4); }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin header > div { min-inline-size: 0; }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin h1 { font-size: var(--ui-font-lg); }
    [data-example='platform-admin-page-shell'] .baft-pattern-admin svg { display: block; color: var(--ui-info); }
    [data-example='platform-admin-page-shell'] button[aria-pressed='true'] {
      background: var(--ui-info-surface); color: var(--ui-info); border-color: currentColor;
    }
    [data-example='platform-admin-page-shell'] .docs-admin-count { margin: 0 0 var(--ui-space-2); color: var(--ui-text-muted); }
    [data-example='platform-admin-page-shell'] .docs-admin-orders { margin: 0; padding: 0; list-style: none; }
    [data-example='platform-admin-page-shell'] .docs-admin-orders li { border-block-start: 1px solid var(--ui-border); }
    [data-example='platform-admin-page-shell'] summary {
      min-block-size: var(--ui-control-touch); align-content: center; padding-block: var(--ui-space-2); cursor: pointer;
    }
    [data-example='platform-admin-page-shell'] summary:hover { text-decoration: underline; }
    [data-example='platform-admin-page-shell'] summary span { color: var(--ui-text-muted); }
    [data-example='platform-admin-page-shell'] details p { margin: 0 0 var(--ui-space-3); }
    [data-example='platform-admin-page-shell'] :is(input, summary):focus-visible {
      outline: 2px solid var(--ui-primary); outline-offset: 2px;
    }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&O(s,{className:"PlatformAdminPageShellDemo",filePath:"examples/docs-navigation/platform-admin-page-shell.component.ts",lineNumber:73});export{s as PlatformAdminPageShellDemo};
