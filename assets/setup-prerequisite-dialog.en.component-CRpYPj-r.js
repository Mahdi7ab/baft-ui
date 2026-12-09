import{p as S,v as w,Y as r,s as n,q as x,ɵ as D,I as C,a as p,b as g,c as u,d as a,r as v,f as l,g as b,u as y,w as P,x as N,h as k,C as T,i as M,j,m as d,y as _,o as c,z as V}from"./_dom_renderer-chunk-D3pxycAf.js";import{V as h,U as m}from"./exact-amount.directive-DsiAmuzb.js";const I=["opener"];function z(f,i){if(f&1){const e=j();p(0,"app-setup-prerequisite-dialog",5),g("dismissed",function(){d(e);const o=_();return c(o.close())})("setup",function(o){d(e);const q=_();return c(q.startSetup(o))}),a()}}class s{injector=S(C);opener=w.required("opener",{read:r});open=n(!1,...ngDevMode?[{debugName:"open"}]:[]);nextStep=n("",...ngDevMode?[{debugName:"nextStep"}]:[]);close(){this.open.set(!1),x(()=>this.opener().nativeElement.focus(),{injector:this.injector})}startSetup(i){this.nextStep.set(i),this.close()}static ɵfac=function(e){return new(e||s)};static ɵcmp=D({type:s,selectors:[["app-docs-setup-prerequisite-dialog-demo"]],viewQuery:function(e,t){e&1&&P(t.opener,I,5,r),e&2&&N()},decls:7,vars:2,consts:[["opener",""],["lang","en","dir","ltr","data-example","setup-prerequisite-dialog"],["app-button","","size","lg","type","button","aria-haspopup","dialog","data-dialog-trigger","setup-prerequisite-dialog",3,"click"],["role","status",2,"color","var(--ui-text-muted)"],["title","Choose a shipping warehouse first","detail","To prepare order 1042, choose the warehouse that will ship the packages.","requiredStep","Choose shipping warehouse"],["title","Choose a shipping warehouse first","detail","To prepare order 1042, choose the warehouse that will ship the packages.","requiredStep","Choose shipping warehouse",3,"dismissed","setup"]],template:function(e,t){e&1&&(p(0,"div",1)(1,"button",2,0),g("click",function(){return t.open.set(!0)}),u(3," Prepare order for shipping "),a(),p(4,"p",3),u(5),a(),v(6,z,1,0,"app-setup-prerequisite-dialog",4),a()),e&2&&(l(5),b(" ",t.nextStep()?"Next step in this example: "+t.nextStep()+".":"No shipping warehouse has been selected yet."," "),l(),y(t.open()?6:-1))},dependencies:[h,m],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&k(s,[{type:T,args:[{selector:"app-docs-setup-prerequisite-dialog-demo",standalone:!0,imports:[h,m],template:`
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
  `}]}],null,{opener:[{type:V,args:["opener",{read:r,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&M(s,{className:"SetupPrerequisiteDialogDemo",filePath:"examples/docs-feedback/setup-prerequisite-dialog.en.component.ts",lineNumber:28});export{s as SetupPrerequisiteDialogDemo};
