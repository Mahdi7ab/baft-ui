import{p as f,v as x,Y as o,s as r,q as C,ɵ as b,I as v,a as n,b as d,c as l,d as a,r as h,f as p,t as M,u as y,w as D,x as F,h as B,C as w,i as j,j as A,m as E,y as k,o as N,z as R}from"./_dom_renderer-chunk-D3pxycAf.js";import{M as m,U as _}from"./exact-amount.directive-DsiAmuzb.js";const I=["opener"];function T(g,u){if(g&1){const e=A();n(0,"baft-message-box",5),d("result",function(i){E(e);const c=k();return N(c.handleResult(i))}),a()}}class s{injector=f(v);opener=x.required("opener",{read:o});open=r(!1,...ngDevMode?[{debugName:"open"}]:[]);status=r("هنوز پاسخی ثبت نشده است.",...ngDevMode?[{debugName:"status"}]:[]);handleResult(u){this.status.set(u===null?"پیام بدون تأیید بسته شد.":"پیام تأیید شد."),this.open.set(!1),C(()=>this.opener().nativeElement.focus(),{injector:this.injector})}static ɵfac=function(e){return new(e||s)};static ɵcmp=b({type:s,selectors:[["app-docs-message-box-demo"]],viewQuery:function(e,t){e&1&&D(t.opener,I,5,o),e&2&&F()},decls:7,vars:2,consts:[["opener",""],["lang","fa","dir","rtl","data-example","message-box"],["app-button","","size","lg","type","button","aria-haspopup","dialog","data-dialog-trigger","message-box",3,"click"],["role","status",2,"color","var(--ui-text-muted)"],["heading","سفارش ثبت شد","message","شمارهٔ پیگیری سفارش نمونه: ۱۰۴۲."],["heading","سفارش ثبت شد","message","شمارهٔ پیگیری سفارش نمونه: ۱۰۴۲.",3,"result"]],template:function(e,t){e&1&&(n(0,"div",1)(1,"button",2,0),d("click",function(){return t.open.set(!0)}),l(3," نمایش پیام ثبت سفارش "),a(),n(4,"p",3),l(5),a(),h(6,T,1,0,"baft-message-box",4),a()),e&2&&(p(5),M(t.status()),p(),y(t.open()?6:-1))},dependencies:[m,_],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&B(s,[{type:w,args:[{selector:"app-docs-message-box-demo",standalone:!0,imports:[m,_],template:`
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
  `}]}],null,{opener:[{type:R,args:["opener",{read:o,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&j(s,{className:"MessageBoxDemo",filePath:"examples/docs-feedback/message-box.component.ts",lineNumber:23});export{s as MessageBoxDemo};
