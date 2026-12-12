import{b as q,v as S,E as o,s as n,e as D,f as v,c as x,h as r,n as g,k as p,m as a,o as A,p as l,q as b,u as y,w as h,x as E,a as P,y as w,z as M,O as k,P as d,F as _,Q as c,A as j}from"./_dom_renderer-chunk-Xs1qB9r1.js";import{ac as m,U as C}from"./exact-amount.directive-C3dV1G-S.js";const N=["opener"];function T(f,t){if(f&1){const u=k();r(0,"app-setup-prerequisite-dialog",5),g("dismissed",function(){d(u);const s=_();return c(s.close())})("setup",function(s){d(u);const F=_();return c(F.startSetup(s))}),a()}}class i{injector=q(x);opener=S.required("opener",{read:o});open=n(!1,...ngDevMode?[{debugName:"open"}]:[]);nextStep=n("",...ngDevMode?[{debugName:"nextStep"}]:[]);close(){this.open.set(!1),D(()=>this.opener().nativeElement.focus(),{injector:this.injector})}startSetup(t){this.nextStep.set(t),this.close()}static ɵfac=function(u){return new(u||i)};static ɵcmp=v({type:i,selectors:[["app-docs-setup-prerequisite-dialog-demo"]],viewQuery:function(u,e){u&1&&h(e.opener,N,5,o),u&2&&E()},decls:7,vars:2,consts:[["opener",""],["lang","fa","dir","rtl","data-example","setup-prerequisite-dialog"],["app-button","","size","lg","type","button","aria-haspopup","dialog","data-dialog-trigger","setup-prerequisite-dialog",3,"click"],["role","status",2,"color","var(--ui-text-muted)"],["title","ابتدا انبار ارسال را انتخاب کنید","detail","برای آماده‌سازی سفارش ۱۰۴۲، باید مشخص کنید بسته‌ها از کدام انبار ارسال شوند.","requiredStep","انتخاب انبار ارسال"],["title","ابتدا انبار ارسال را انتخاب کنید","detail","برای آماده‌سازی سفارش ۱۰۴۲، باید مشخص کنید بسته‌ها از کدام انبار ارسال شوند.","requiredStep","انتخاب انبار ارسال",3,"dismissed","setup"]],template:function(u,e){u&1&&(r(0,"div",1)(1,"button",2,0),g("click",function(){return e.open.set(!0)}),p(3," آماده‌سازی ارسال سفارش "),a(),r(4,"p",3),p(5),a(),A(6,T,1,0,"app-setup-prerequisite-dialog",4),a()),u&2&&(l(5),b(" ",e.nextStep()?"مرحلهٔ بعد در این نمونه: "+e.nextStep()+".":"انبار ارسال هنوز انتخاب نشده است."," "),l(),y(e.open()?6:-1))},dependencies:[m,C],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&P(i,[{type:w,args:[{selector:"app-docs-setup-prerequisite-dialog-demo",standalone:!0,imports:[m,C],template:`
    <div lang="fa" dir="rtl" data-example="setup-prerequisite-dialog">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="setup-prerequisite-dialog" (click)="open.set(true)">
        آماده‌سازی ارسال سفارش
      </button>
      <p role="status" style="color: var(--ui-text-muted)">
        {{ nextStep() ? 'مرحلهٔ بعد در این نمونه: ' + nextStep() + '.' : 'انبار ارسال هنوز انتخاب نشده است.' }}
      </p>
      @if (open()) {
        <app-setup-prerequisite-dialog
          title="ابتدا انبار ارسال را انتخاب کنید"
          detail="برای آماده‌سازی سفارش ۱۰۴۲، باید مشخص کنید بسته‌ها از کدام انبار ارسال شوند."
          requiredStep="انتخاب انبار ارسال"
          (dismissed)="close()" (setup)="startSetup($event)" />
      }
    </div>
  `}]}],null,{opener:[{type:j,args:["opener",{read:o,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&M(i,{className:"SetupPrerequisiteDialogDemo",filePath:"examples/docs-feedback/setup-prerequisite-dialog.component.ts",lineNumber:28});export{i as SetupPrerequisiteDialogDemo};
