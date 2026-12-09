import{s as u,d as r,f as g,z as k,h as i,B as l,k as m,A as p,n as d,O as C,P as w,a as M,cy as D,r as L,t as N,F as z,X as P,G as T}from"./_dom_renderer-chunk-CbJWs_D5.js";import{k as _,ap as b}from"./exact-amount.directive-By-NOZIr.js";const v=[{id:"box",name:"Medium cardboard box",quantity:2,unitPrice:85e3},{id:"tape",name:"Packing tape",quantity:1,unitPrice:6e4}],V=new Intl.NumberFormat("en"),c=h=>`${V.format(h)} tomans`;class o{cart=u(v,...ngDevMode?[{debugName:"cart"}]:[]);total=r(()=>this.cart().reduce((e,t)=>e+t.unitPrice*t.quantity,0),...ngDevMode?[{debugName:"total"}]:[]);items=r(()=>this.cart().map(e=>({...e,price:c(e.unitPrice)})),...ngDevMode?[{debugName:"items"}]:[]);totalLabel=r(()=>`Cart total: ${c(this.total())}`,...ngDevMode?[{debugName:"totalLabel"}]:[]);status=u("Open the cart to see the sample order items.",...ngDevMode?[{debugName:"status"}]:[]);remove(e,t){const a=this.cart().find(n=>n.id===e);a&&(t.querySelector("summary")?.focus(),this.cart.update(n=>n.filter(s=>s.id!==e)),this.status.set(`${a.name} was removed from the cart.`))}checkout(){this.status.set(`The sample cart total is ${c(this.total())}. No purchase was made.`)}reset(){this.cart.set(v),this.status.set("The original items are back in the sample cart.")}static ɵfac=function(t){return new(t||o)};static ɵcmp=g({type:o,selectors:[["app-cart-menu-demo"]],hostAttrs:["lang","en","dir","ltr"],decls:7,vars:3,consts:[["menu",""],["title","Cart","emptyLabel","Your cart is empty","removeLabel","Remove","checkoutLabel","View cart",3,"remove","checkout","items","total"],["role","status"],["app-button","","variant","secondary",3,"click"]],template:function(t,a){if(t&1){const n=k();i(0,"div",null,0)(2,"app-cart-menu",1),l("remove",function(f){z(n);const y=P(1);return T(a.remove(f,y))})("checkout",function(){return a.checkout()}),m()(),i(3,"p",2),p(4),m(),i(5,"button",3),l("click",function(){return a.reset()}),p(6,"Reset cart"),m()}t&2&&(d(2),C("items",a.items())("total",a.totalLabel()),d(2),w(a.status()))},dependencies:[_,b],styles:[`
    app-cart-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-cart-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-cart-menu-demo .ui-nav :is(summary, button) { min-block-size: var(--ui-control-touch); }
    app-cart-menu-demo .ui-nav summary { align-content: center; }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&M(o,[{type:L,args:[{selector:"app-cart-menu-demo",standalone:!0,imports:[_,b],host:{lang:"en",dir:"ltr"},encapsulation:D.None,template:`
    <div #menu>
      <app-cart-menu title="Cart" emptyLabel="Your cart is empty" removeLabel="Remove" checkoutLabel="View cart" [items]="items()" [total]="totalLabel()"
        (remove)="remove($event, menu)" (checkout)="checkout()" />
    </div>
    <p role="status">{{ status() }}</p>
    <button app-button variant="secondary" (click)="reset()">Reset cart</button>
  `,styles:[`
    app-cart-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-cart-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-cart-menu-demo .ui-nav :is(summary, button) { min-block-size: var(--ui-control-touch); }
    app-cart-menu-demo .ui-nav summary { align-content: center; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&N(o,{className:"CartMenuDemoComponent",filePath:"examples/docs-navigation/cart-menu.en.component.ts",lineNumber:37});export{o as CartMenuDemoComponent};
