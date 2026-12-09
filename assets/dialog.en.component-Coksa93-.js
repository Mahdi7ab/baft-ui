import{p as g,v as m,Y as i,s as u,q as f,ɵ as b,I as v,a as n,b as d,c as r,d as s,r as y,f as D,u as C,w,x as h,h as x,C as j,i as M,j as V,m as k,y as O,o as N,z as T}from"./_dom_renderer-chunk-D3pxycAf.js";import{H as p,U as c}from"./exact-amount.directive-DsiAmuzb.js";const q=["opener"];function z(_,o){if(_&1){const e=V();n(0,"baft-dialog",4),d("dismissed",function(){k(e);const l=O();return N(l.close())}),n(1,"p"),r(2,"Order 1042 will be delivered today between 14:00 and 16:00."),s()()}}class t{injector=g(v);opener=m.required("opener",{read:i});open=u(!1,...ngDevMode?[{debugName:"open"}]:[]);close(){this.open.set(!1),f(()=>this.opener().nativeElement.focus(),{injector:this.injector})}static ɵfac=function(e){return new(e||t)};static ɵcmp=b({type:t,selectors:[["app-docs-dialog-demo"]],viewQuery:function(e,a){e&1&&w(a.opener,q,5,i),e&2&&h()},decls:5,vars:1,consts:[["opener",""],["lang","en","dir","ltr","data-example","dialog"],["app-button","","size","lg","type","button","aria-haspopup","dialog","data-dialog-trigger","dialog",3,"click"],["closeLabel","Close","heading","Order delivery details"],["closeLabel","Close","heading","Order delivery details",3,"dismissed"]],template:function(e,a){e&1&&(n(0,"div",1)(1,"button",2,0),d("click",function(){return a.open.set(!0)}),r(3," View delivery details "),s(),y(4,z,3,0,"baft-dialog",3),s()),e&2&&(D(4),C(a.open()?4:-1))},dependencies:[p,c],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&x(t,[{type:j,args:[{selector:"app-docs-dialog-demo",standalone:!0,imports:[p,c],template:`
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
  `}]}],null,{opener:[{type:T,args:["opener",{read:i,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&M(t,{className:"DialogDemo",filePath:"examples/docs-feedback/dialog.en.component.ts",lineNumber:23});export{t as DialogDemo};
