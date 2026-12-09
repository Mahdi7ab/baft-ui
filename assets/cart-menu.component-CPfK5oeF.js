import{s as c,d as i,f as y,z as k,h as r,B as l,k as u,A as p,n as d,O as C,P as w,a as M,cy as D,r as z,t as N,F as P,X as $,G as q}from"./_dom_renderer-chunk-CbJWs_D5.js";import{k as v,ap as b}from"./exact-amount.directive-By-NOZIr.js";const _=[{id:"box",name:"جعبهٔ مقوایی متوسط",quantity:2,unitPrice:85e3},{id:"tape",name:"چسب بسته‌بندی",quantity:1,unitPrice:6e4}],x=new Intl.NumberFormat("fa-IR"),m=f=>`${x.format(f)} تومان`;class o{cart=c(_,...ngDevMode?[{debugName:"cart"}]:[]);total=i(()=>this.cart().reduce((e,t)=>e+t.unitPrice*t.quantity,0),...ngDevMode?[{debugName:"total"}]:[]);items=i(()=>this.cart().map(e=>({...e,price:m(e.unitPrice)})),...ngDevMode?[{debugName:"items"}]:[]);totalLabel=i(()=>`جمع سبد: ${m(this.total())}`,...ngDevMode?[{debugName:"totalLabel"}]:[]);status=c("برای دیدن اقلام سفارش آزمایشی، سبد خرید را باز کنید.",...ngDevMode?[{debugName:"status"}]:[]);remove(e,t){const n=this.cart().find(a=>a.id===e);n&&(t.querySelector("summary")?.focus(),this.cart.update(a=>a.filter(s=>s.id!==e)),this.status.set(`«${n.name}» از سبد حذف شد.`))}checkout(){this.status.set(`جمع سبد آزمایشی ${m(this.total())} است؛ خریدی ثبت نشد.`)}reset(){this.cart.set(_),this.status.set("اقلام اولیه به سبد آزمایشی برگشتند.")}static ɵfac=function(t){return new(t||o)};static ɵcmp=y({type:o,selectors:[["app-cart-menu-demo"]],hostAttrs:["lang","fa","dir","rtl"],decls:7,vars:3,consts:[["menu",""],[3,"remove","checkout","items","total"],["role","status"],["app-button","","variant","secondary",3,"click"]],template:function(t,n){if(t&1){const a=k();r(0,"div",null,0)(2,"app-cart-menu",1),l("remove",function(h){P(a);const g=$(1);return q(n.remove(h,g))})("checkout",function(){return n.checkout()}),u()(),r(3,"p",2),p(4),u(),r(5,"button",3),l("click",function(){return n.reset()}),p(6,"بازنشانی سبد"),u()}t&2&&(d(2),C("items",n.items())("total",n.totalLabel()),d(2),w(n.status()))},dependencies:[v,b],styles:[`
    app-cart-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-cart-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-cart-menu-demo .ui-nav :is(summary, button) { min-block-size: var(--ui-control-touch); }
    app-cart-menu-demo .ui-nav summary { align-content: center; }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&M(o,[{type:z,args:[{selector:"app-cart-menu-demo",standalone:!0,imports:[v,b],host:{lang:"fa",dir:"rtl"},encapsulation:D.None,template:`
    <div #menu>
      <app-cart-menu [items]="items()" [total]="totalLabel()"
        (remove)="remove($event, menu)" (checkout)="checkout()" />
    </div>
    <p role="status">{{ status() }}</p>
    <button app-button variant="secondary" (click)="reset()">بازنشانی سبد</button>
  `,styles:[`
    app-cart-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-cart-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-cart-menu-demo .ui-nav :is(summary, button) { min-block-size: var(--ui-control-touch); }
    app-cart-menu-demo .ui-nav summary { align-content: center; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&N(o,{className:"CartMenuDemoComponent",filePath:"examples/docs-navigation/cart-menu.component.ts",lineNumber:37});export{o as CartMenuDemoComponent};
