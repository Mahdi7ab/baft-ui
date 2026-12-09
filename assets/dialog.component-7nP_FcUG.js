import{p as _,v as g,Y as o,s as m,q as C,ɵ as f,I as D,a as n,b as l,c as d,d as i,r as b,f as v,u as y,w as h,x as F,h as x,C as A,i as w,j,m as M,y as k,o as N,z as T}from"./_dom_renderer-chunk-D3pxycAf.js";import{H as r,U as p}from"./exact-amount.directive-DsiAmuzb.js";const V=["opener"];function q(c,t){if(c&1){const e=j();n(0,"baft-dialog",4),l("dismissed",function(){M(e);const s=k();return N(s.close())}),n(1,"p"),d(2,"سفارش ۱۰۴۲ امروز بین ساعت ۱۴ تا ۱۶ تحویل می‌شود."),i()()}}class u{injector=_(D);opener=g.required("opener",{read:o});open=m(!1,...ngDevMode?[{debugName:"open"}]:[]);close(){this.open.set(!1),C(()=>this.opener().nativeElement.focus(),{injector:this.injector})}static ɵfac=function(e){return new(e||u)};static ɵcmp=f({type:u,selectors:[["app-docs-dialog-demo"]],viewQuery:function(e,a){e&1&&h(a.opener,V,5,o),e&2&&F()},decls:5,vars:1,consts:[["opener",""],["lang","fa","dir","rtl","data-example","dialog"],["app-button","","size","lg","type","button","aria-haspopup","dialog","data-dialog-trigger","dialog",3,"click"],["heading","جزئیات تحویل سفارش"],["heading","جزئیات تحویل سفارش",3,"dismissed"]],template:function(e,a){e&1&&(n(0,"div",1)(1,"button",2,0),l("click",function(){return a.open.set(!0)}),d(3," مشاهدهٔ جزئیات تحویل "),i(),b(4,q,3,0,"baft-dialog",3),i()),e&2&&(v(4),y(a.open()?4:-1))},dependencies:[r,p],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&x(u,[{type:A,args:[{selector:"app-docs-dialog-demo",standalone:!0,imports:[r,p],template:`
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
  `}]}],null,{opener:[{type:T,args:["opener",{read:o,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&w(u,{className:"DialogDemo",filePath:"examples/docs-feedback/dialog.component.ts",lineNumber:23});export{u as DialogDemo};
