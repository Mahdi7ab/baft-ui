import{s as p,v as g,E as s,f as h,h as r,n as u,m as i,k as a,o as v,p as d,H as m,r as y,u as x,w as E,x as F,a as I,y as M,z as q,A as w,F as D,t as T}from"./_dom_renderer-chunk-Xs1qB9r1.js";import{U as c,s as f,a as _}from"./exact-amount.directive-C3dV1G-S.js";const O=["orderCode"];function A(l,o){if(l&1&&(a(0," Code entered: "),r(1,"bdi"),a(2),i()),l&2){const t=D();d(2),T(t.submittedCode())}}class n{controlId="baft-docs-angular-order-code";error=p("",...ngDevMode?[{debugName:"error"}]:[]);submittedCode=p("",...ngDevMode?[{debugName:"submittedCode"}]:[]);orderCode=g.required("orderCode",{read:s});descriptionIds(){const o=`${this.controlId}-hint`;return this.error()?`${o} ${this.controlId}-error`:o}updateCode(){this.submittedCode.set(""),this.orderCode().nativeElement.value.trim()&&this.error.set("")}submit(o){o.preventDefault();const t=this.orderCode().nativeElement,e=t.value.trim();this.submittedCode.set(e),this.error.set(e?"":"Enter the order code."),e||t.focus()}static ɵfac=function(t){return new(t||n)};static ɵcmp=h({type:n,selectors:[["app-docs-form-field-example-en"]],viewQuery:function(t,e){t&1&&E(e.orderCode,O,5,s),t&2&&F()},decls:8,vars:6,consts:[["orderCode",""],["lang","en","dir","ltr","novalidate","",3,"submit"],["label","Order code","required","","hint","For example, AB-1024. The code is required when you submit.",3,"controlId","error"],["app-input","","type","text","dir","auto","required","",3,"input","id","invalid"],["app-button","","type","submit"],["role","status"]],template:function(t,e){t&1&&(r(0,"form",1),u("submit",function(C){return e.submit(C)}),r(1,"app-form-field",2)(2,"input",3,0),u("input",function(){return e.updateCode()}),i()(),r(4,"button",4),a(5,"Check code"),i(),r(6,"div",5),v(7,A,3,1),i()()),t&2&&(d(),m("controlId",e.controlId)("error",e.error()),d(),m("id",e.controlId)("invalid",!!e.error()),y("aria-describedby",e.descriptionIds()),d(5),x(e.submittedCode()?7:-1))},dependencies:[c,f,_],styles:[`form[_ngcontent-%COMP%] { display: grid; gap: var(--ui-space-3); }
    input[_ngcontent-%COMP%] { box-sizing: border-box; }
    button[_ngcontent-%COMP%] { justify-self: start; }`]})}(typeof ngDevMode>"u"||ngDevMode)&&I(n,[{type:M,args:[{selector:"app-docs-form-field-example-en",standalone:!0,imports:[c,f,_],template:`
    <form lang="en" dir="ltr" novalidate (submit)="submit($event)">
      <app-form-field [controlId]="controlId" label="Order code" required [error]="error()"
        hint="For example, AB-1024. The code is required when you submit.">
        <input #orderCode app-input [id]="controlId" type="text" dir="auto" required
          [invalid]="!!error()" [attr.aria-describedby]="descriptionIds()" (input)="updateCode()" />
      </app-form-field>
      <button app-button type="submit">Check code</button>
      <div role="status">
        @if (submittedCode()) { Code entered: <bdi>{{ submittedCode() }}</bdi> }
      </div>
    </form>
  `,styles:[`
    form { display: grid; gap: var(--ui-space-3); }
    input { box-sizing: border-box; }
    button { justify-self: start; }
  `]}]}],null,{orderCode:[{type:w,args:["orderCode",{read:s,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&q(n,{className:"FormFieldEnglishExampleComponent",filePath:"examples/docs-forms/form-field.en.component.ts",lineNumber:28});export{n as FormFieldEnglishExampleComponent};
