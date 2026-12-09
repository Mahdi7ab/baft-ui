import{b as _,v as g,E as o,s as m,e as C,f,c as D,h as n,B as l,A as d,k as i,j as b,n as v,o as y,p as h,q as F,a as A,r as x,t as w,z as k,F as j,y as M,G as V,V as E}from"./_dom_renderer-chunk-CbJWs_D5.js";import{a3 as r,k as p}from"./exact-amount.directive-By-NOZIr.js";const N=["opener"];function T(c,u){if(c&1){const e=k();n(0,"baft-dialog",4),l("dismissed",function(){j(e);const s=M();return V(s.close())}),n(1,"p"),d(2,"سفارش ۱۰۴۲ امروز بین ساعت ۱۴ تا ۱۶ تحویل می‌شود."),i()()}}class t{injector=_(D);opener=g.required("opener",{read:o});open=m(!1,...ngDevMode?[{debugName:"open"}]:[]);close(){this.open.set(!1),C(()=>this.opener().nativeElement.focus(),{injector:this.injector})}static ɵfac=function(e){return new(e||t)};static ɵcmp=f({type:t,selectors:[["app-docs-dialog-demo"]],viewQuery:function(e,a){e&1&&h(a.opener,N,5,o),e&2&&F()},decls:5,vars:1,consts:[["opener",""],["lang","fa","dir","rtl","data-example","dialog"],["app-button","","size","lg","type","button","aria-haspopup","dialog","data-dialog-trigger","dialog",3,"click"],["heading","جزئیات تحویل سفارش"],["heading","جزئیات تحویل سفارش",3,"dismissed"]],template:function(e,a){e&1&&(n(0,"div",1)(1,"button",2,0),l("click",function(){return a.open.set(!0)}),d(3," مشاهدهٔ جزئیات تحویل "),i(),b(4,T,3,0,"baft-dialog",3),i()),e&2&&(v(4),y(a.open()?4:-1))},dependencies:[r,p],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&A(t,[{type:x,args:[{selector:"app-docs-dialog-demo",standalone:!0,imports:[r,p],template:`
    <div lang="fa" dir="rtl" data-example="dialog">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="dialog" (click)="open.set(true)">
        مشاهدهٔ جزئیات تحویل
      </button>
      @if (open()) {
        <baft-dialog heading="جزئیات تحویل سفارش" (dismissed)="close()">
          <p>سفارش ۱۰۴۲ امروز بین ساعت ۱۴ تا ۱۶ تحویل می‌شود.</p>
        </baft-dialog>
      }
    </div>
  `}]}],null,{opener:[{type:E,args:["opener",{read:o,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&w(t,{className:"DialogDemo",filePath:"examples/docs-feedback/dialog.component.ts",lineNumber:23});export{t as DialogDemo};
