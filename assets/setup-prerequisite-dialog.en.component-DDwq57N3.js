import{b as S,v as w,E as r,s as n,e as x,f as D,c as v,h as p,B as g,A as u,k as a,j as C,n as l,M as b,o as y,p as P,q as k,a as N,r as M,t as T,z as j,F as d,y as c,G as _,V}from"./_dom_renderer-chunk-CbJWs_D5.js";import{ac as h,k as m}from"./exact-amount.directive-By-NOZIr.js";const E=["opener"];function z(f,i){if(f&1){const e=j();p(0,"app-setup-prerequisite-dialog",5),g("dismissed",function(){d(e);const o=c();return _(o.close())})("setup",function(o){d(e);const q=c();return _(q.startSetup(o))}),a()}}class s{injector=S(v);opener=w.required("opener",{read:r});open=n(!1,...ngDevMode?[{debugName:"open"}]:[]);nextStep=n("",...ngDevMode?[{debugName:"nextStep"}]:[]);close(){this.open.set(!1),x(()=>this.opener().nativeElement.focus(),{injector:this.injector})}startSetup(i){this.nextStep.set(i),this.close()}static ɵfac=function(e){return new(e||s)};static ɵcmp=D({type:s,selectors:[["app-docs-setup-prerequisite-dialog-demo"]],viewQuery:function(e,t){e&1&&P(t.opener,E,5,r),e&2&&k()},decls:7,vars:2,consts:[["opener",""],["lang","en","dir","ltr","data-example","setup-prerequisite-dialog"],["app-button","","size","lg","type","button","aria-haspopup","dialog","data-dialog-trigger","setup-prerequisite-dialog",3,"click"],["role","status",2,"color","var(--ui-text-muted)"],["title","Choose a shipping warehouse first","detail","To prepare order 1042, choose the warehouse that will ship the packages.","requiredStep","Choose shipping warehouse"],["title","Choose a shipping warehouse first","detail","To prepare order 1042, choose the warehouse that will ship the packages.","requiredStep","Choose shipping warehouse",3,"dismissed","setup"]],template:function(e,t){e&1&&(p(0,"div",1)(1,"button",2,0),g("click",function(){return t.open.set(!0)}),u(3," Prepare order for shipping "),a(),p(4,"p",3),u(5),a(),C(6,z,1,0,"app-setup-prerequisite-dialog",4),a()),e&2&&(l(5),b(" ",t.nextStep()?"Next step in this example: "+t.nextStep()+".":"No shipping warehouse has been selected yet."," "),l(),y(t.open()?6:-1))},dependencies:[h,m],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&N(s,[{type:M,args:[{selector:"app-docs-setup-prerequisite-dialog-demo",standalone:!0,imports:[h,m],template:`
    <div lang="en" dir="ltr" data-example="setup-prerequisite-dialog">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="setup-prerequisite-dialog" (click)="open.set(true)">
        Prepare order for shipping
      </button>
      <p role="status" style="color: var(--ui-text-muted)">
        {{ nextStep() ? 'Next step in this example: ' + nextStep() + '.' : 'No shipping warehouse has been selected yet.' }}
      </p>
      @if (open()) {
        <app-setup-prerequisite-dialog
          title="Choose a shipping warehouse first"
          detail="To prepare order 1042, choose the warehouse that will ship the packages."
          requiredStep="Choose shipping warehouse"
          (dismissed)="close()" (setup)="startSetup($event)" />
      }
    </div>
  `}]}],null,{opener:[{type:V,args:["opener",{read:r,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&T(s,{className:"SetupPrerequisiteDialogDemo",filePath:"examples/docs-feedback/setup-prerequisite-dialog.en.component.ts",lineNumber:28});export{s as SetupPrerequisiteDialogDemo};
