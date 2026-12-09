import{b as f,v as b,E as o,s as r,e as x,f as C,c as v,h as n,B as d,A as l,k as a,j as h,n as p,P as y,o as F,p as M,q as D,a as B,r as w,t as k,z as A,F as E,y as j,G as N,V as R}from"./_dom_renderer-chunk-CbJWs_D5.js";import{a6 as m,k as _}from"./exact-amount.directive-By-NOZIr.js";const V=["opener"];function T(g,s){if(g&1){const e=A();n(0,"baft-message-box",5),d("result",function(i){E(e);const c=j();return N(c.handleResult(i))}),a()}}class u{injector=f(v);opener=b.required("opener",{read:o});open=r(!1,...ngDevMode?[{debugName:"open"}]:[]);status=r("هنوز پاسخی ثبت نشده است.",...ngDevMode?[{debugName:"status"}]:[]);handleResult(s){this.status.set(s===null?"پیام بدون تأیید بسته شد.":"پیام تأیید شد."),this.open.set(!1),x(()=>this.opener().nativeElement.focus(),{injector:this.injector})}static ɵfac=function(e){return new(e||u)};static ɵcmp=C({type:u,selectors:[["app-docs-message-box-demo"]],viewQuery:function(e,t){e&1&&M(t.opener,V,5,o),e&2&&D()},decls:7,vars:2,consts:[["opener",""],["lang","fa","dir","rtl","data-example","message-box"],["app-button","","size","lg","type","button","aria-haspopup","dialog","data-dialog-trigger","message-box",3,"click"],["role","status",2,"color","var(--ui-text-muted)"],["heading","سفارش ثبت شد","message","شمارهٔ پیگیری سفارش نمونه: ۱۰۴۲."],["heading","سفارش ثبت شد","message","شمارهٔ پیگیری سفارش نمونه: ۱۰۴۲.",3,"result"]],template:function(e,t){e&1&&(n(0,"div",1)(1,"button",2,0),d("click",function(){return t.open.set(!0)}),l(3," نمایش پیام ثبت سفارش "),a(),n(4,"p",3),l(5),a(),h(6,T,1,0,"baft-message-box",4),a()),e&2&&(p(5),y(t.status()),p(),F(t.open()?6:-1))},dependencies:[m,_],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&B(u,[{type:w,args:[{selector:"app-docs-message-box-demo",standalone:!0,imports:[m,_],template:`
    <div lang="fa" dir="rtl" data-example="message-box">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="message-box" (click)="open.set(true)">
        نمایش پیام ثبت سفارش
      </button>
      <p role="status" style="color: var(--ui-text-muted)">{{ status() }}</p>
      @if (open()) {
        <baft-message-box heading="سفارش ثبت شد" message="شمارهٔ پیگیری سفارش نمونه: ۱۰۴۲."
          (result)="handleResult($event)" />
      }
    </div>
  `}]}],null,{opener:[{type:R,args:["opener",{read:o,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&k(u,{className:"MessageBoxDemo",filePath:"examples/docs-feedback/message-box.component.ts",lineNumber:23});export{u as MessageBoxDemo};
