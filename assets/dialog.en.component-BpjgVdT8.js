import{b as g,v as m,E as i,s as u,e as f,f as b,c as v,h as n,n as d,k as r,m as s,o as y,p as D,u as C,w,x as h,a as x,y as k,z as M,O,P as V,F as j,Q as E,A as N}from"./_dom_renderer-chunk-Xs1qB9r1.js";import{a3 as p,U as c}from"./exact-amount.directive-C3dV1G-S.js";const Q=["opener"];function T(_,o){if(_&1){const e=O();n(0,"baft-dialog",4),d("dismissed",function(){V(e);const l=j();return E(l.close())}),n(1,"p"),r(2,"Order 1042 will be delivered today between 14:00 and 16:00."),s()()}}class t{injector=g(v);opener=m.required("opener",{read:i});open=u(!1,...ngDevMode?[{debugName:"open"}]:[]);close(){this.open.set(!1),f(()=>this.opener().nativeElement.focus(),{injector:this.injector})}static ɵfac=function(e){return new(e||t)};static ɵcmp=b({type:t,selectors:[["app-docs-dialog-demo"]],viewQuery:function(e,a){e&1&&w(a.opener,Q,5,i),e&2&&h()},decls:5,vars:1,consts:[["opener",""],["lang","en","dir","ltr","data-example","dialog"],["app-button","","size","lg","type","button","aria-haspopup","dialog","data-dialog-trigger","dialog",3,"click"],["closeLabel","Close","heading","Order delivery details"],["closeLabel","Close","heading","Order delivery details",3,"dismissed"]],template:function(e,a){e&1&&(n(0,"div",1)(1,"button",2,0),d("click",function(){return a.open.set(!0)}),r(3," View delivery details "),s(),y(4,T,3,0,"baft-dialog",3),s()),e&2&&(D(4),C(a.open()?4:-1))},dependencies:[p,c],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&x(t,[{type:k,args:[{selector:"app-docs-dialog-demo",standalone:!0,imports:[p,c],template:`
    <div lang="en" dir="ltr" data-example="dialog">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="dialog" (click)="open.set(true)">
        View delivery details
      </button>
      @if (open()) {
        <baft-dialog closeLabel="Close" heading="Order delivery details" (dismissed)="close()">
          <p>Order 1042 will be delivered today between 14:00 and 16:00.</p>
        </baft-dialog>
      }
    </div>
  `}]}],null,{opener:[{type:N,args:["opener",{read:i,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&M(t,{className:"DialogDemo",filePath:"examples/docs-feedback/dialog.en.component.ts",lineNumber:23});export{t as DialogDemo};
