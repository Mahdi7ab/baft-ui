import{b as f,v as x,E as o,s as r,e as b,f as C,c as v,h as n,n as d,k as l,m as a,o as h,p,t as y,u as F,w as M,x as D,a as B,y as w,z as A,O as E,P as k,F as j,Q as N,A as R}from"./_dom_renderer-chunk-Xs1qB9r1.js";import{a6 as m,U as _}from"./exact-amount.directive-C3dV1G-S.js";const Q=["opener"];function T(g,u){if(g&1){const e=E();n(0,"baft-message-box",5),d("result",function(i){k(e);const c=j();return N(c.handleResult(i))}),a()}}class s{injector=f(v);opener=x.required("opener",{read:o});open=r(!1,...ngDevMode?[{debugName:"open"}]:[]);status=r("هنوز پاسخی ثبت نشده است.",...ngDevMode?[{debugName:"status"}]:[]);handleResult(u){this.status.set(u===null?"پیام بدون تأیید بسته شد.":"پیام تأیید شد."),this.open.set(!1),b(()=>this.opener().nativeElement.focus(),{injector:this.injector})}static ɵfac=function(e){return new(e||s)};static ɵcmp=C({type:s,selectors:[["app-docs-message-box-demo"]],viewQuery:function(e,t){e&1&&M(t.opener,Q,5,o),e&2&&D()},decls:7,vars:2,consts:[["opener",""],["lang","fa","dir","rtl","data-example","message-box"],["app-button","","size","lg","type","button","aria-haspopup","dialog","data-dialog-trigger","message-box",3,"click"],["role","status",2,"color","var(--ui-text-muted)"],["heading","سفارش ثبت شد","message","شمارهٔ پیگیری سفارش نمونه: ۱۰۴۲."],["heading","سفارش ثبت شد","message","شمارهٔ پیگیری سفارش نمونه: ۱۰۴۲.",3,"result"]],template:function(e,t){e&1&&(n(0,"div",1)(1,"button",2,0),d("click",function(){return t.open.set(!0)}),l(3," نمایش پیام ثبت سفارش "),a(),n(4,"p",3),l(5),a(),h(6,T,1,0,"baft-message-box",4),a()),e&2&&(p(5),y(t.status()),p(),F(t.open()?6:-1))},dependencies:[m,_],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&B(s,[{type:w,args:[{selector:"app-docs-message-box-demo",standalone:!0,imports:[m,_],template:`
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
  `}]}],null,{opener:[{type:R,args:["opener",{read:o,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&A(s,{className:"MessageBoxDemo",filePath:"examples/docs-feedback/message-box.component.ts",lineNumber:23});export{s as MessageBoxDemo};
