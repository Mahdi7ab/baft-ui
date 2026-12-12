import{b as _,v as g,E as o,s as m,e as C,f,c as D,h as n,n as l,k as d,m as i,o as b,p as v,u as y,w as h,x as F,a as A,y as x,z as w,O as k,P as M,F as j,Q as E,A as N}from"./_dom_renderer-chunk-Xs1qB9r1.js";import{a3 as r,U as p}from"./exact-amount.directive-C3dV1G-S.js";const Q=["opener"];function T(c,t){if(c&1){const e=k();n(0,"baft-dialog",4),l("dismissed",function(){M(e);const s=j();return E(s.close())}),n(1,"p"),d(2,"سفارش ۱۰۴۲ امروز بین ساعت ۱۴ تا ۱۶ تحویل می‌شود."),i()()}}class u{injector=_(D);opener=g.required("opener",{read:o});open=m(!1,...ngDevMode?[{debugName:"open"}]:[]);close(){this.open.set(!1),C(()=>this.opener().nativeElement.focus(),{injector:this.injector})}static ɵfac=function(e){return new(e||u)};static ɵcmp=f({type:u,selectors:[["app-docs-dialog-demo"]],viewQuery:function(e,a){e&1&&h(a.opener,Q,5,o),e&2&&F()},decls:5,vars:1,consts:[["opener",""],["lang","fa","dir","rtl","data-example","dialog"],["app-button","","size","lg","type","button","aria-haspopup","dialog","data-dialog-trigger","dialog",3,"click"],["heading","جزئیات تحویل سفارش"],["heading","جزئیات تحویل سفارش",3,"dismissed"]],template:function(e,a){e&1&&(n(0,"div",1)(1,"button",2,0),l("click",function(){return a.open.set(!0)}),d(3," مشاهدهٔ جزئیات تحویل "),i(),b(4,T,3,0,"baft-dialog",3),i()),e&2&&(v(4),y(a.open()?4:-1))},dependencies:[r,p],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&A(u,[{type:x,args:[{selector:"app-docs-dialog-demo",standalone:!0,imports:[r,p],template:`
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
  `}]}],null,{opener:[{type:N,args:["opener",{read:o,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&w(u,{className:"DialogDemo",filePath:"examples/docs-feedback/dialog.component.ts",lineNumber:23});export{u as DialogDemo};
