import{s as p,v as g,E as s,f as h,h as r,B as u,k as i,A as a,j as v,n as d,O as m,m as y,o as E,p as x,q as F,a as I,r as M,t as q,V as D,y as w,P as O}from"./_dom_renderer-chunk-CbJWs_D5.js";import{k as c,s as f,n as _}from"./exact-amount.directive-By-NOZIr.js";const T=["orderCode"];function P(l,o){if(l&1&&(a(0," Code entered: "),r(1,"bdi"),a(2),i()),l&2){const t=w();d(2),O(t.submittedCode())}}class n{controlId="baft-docs-angular-order-code";error=p("",...ngDevMode?[{debugName:"error"}]:[]);submittedCode=p("",...ngDevMode?[{debugName:"submittedCode"}]:[]);orderCode=g.required("orderCode",{read:s});descriptionIds(){const o=`${this.controlId}-hint`;return this.error()?`${o} ${this.controlId}-error`:o}updateCode(){this.submittedCode.set(""),this.orderCode().nativeElement.value.trim()&&this.error.set("")}submit(o){o.preventDefault();const t=this.orderCode().nativeElement,e=t.value.trim();this.submittedCode.set(e),this.error.set(e?"":"Enter the order code."),e||t.focus()}static ɵfac=function(t){return new(t||n)};static ɵcmp=h({type:n,selectors:[["app-docs-form-field-example-en"]],viewQuery:function(t,e){t&1&&x(e.orderCode,T,5,s),t&2&&F()},decls:8,vars:6,consts:[["orderCode",""],["lang","en","dir","ltr","novalidate","",3,"submit"],["label","Order code","required","","hint","For example, AB-1024. The code is required when you submit.",3,"controlId","error"],["app-input","","type","text","dir","auto","required","",3,"input","id","invalid"],["app-button","","type","submit"],["role","status"]],template:function(t,e){t&1&&(r(0,"form",1),u("submit",function(C){return e.submit(C)}),r(1,"app-form-field",2)(2,"input",3,0),u("input",function(){return e.updateCode()}),i()(),r(4,"button",4),a(5,"Check code"),i(),r(6,"div",5),v(7,P,3,1),i()()),t&2&&(d(),m("controlId",e.controlId)("error",e.error()),d(),m("id",e.controlId)("invalid",!!e.error()),y("aria-describedby",e.descriptionIds()),d(5),E(e.submittedCode()?7:-1))},dependencies:[c,f,_],styles:[`form[_ngcontent-%COMP%] { display: grid; gap: var(--ui-space-3); }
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
  `]}]}],null,{orderCode:[{type:D,args:["orderCode",{read:s,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&q(n,{className:"FormFieldEnglishExampleComponent",filePath:"examples/docs-forms/form-field.en.component.ts",lineNumber:28});export{n as FormFieldEnglishExampleComponent};
