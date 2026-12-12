import{s as l,v,E as d,f as g,h as r,n as p,m as n,k as a,o as F,p as u,H as m,r as y,u as h,w as I,x,a as E,y as A,z as M,A as D,F as q,t as w}from"./_dom_renderer-chunk-Xs1qB9r1.js";import{U as f,s as C,a as c}from"./exact-amount.directive-C3dV1G-S.js";const B=["orderCode"];function N(s,o){if(s&1&&(a(0," کد واردشده: "),r(1,"bdi"),a(2),n()),s&2){const t=q();u(2),w(t.submittedCode())}}class i{controlId="baft-docs-angular-order-code";error=l("",...ngDevMode?[{debugName:"error"}]:[]);submittedCode=l("",...ngDevMode?[{debugName:"submittedCode"}]:[]);orderCode=v.required("orderCode",{read:d});descriptionIds(){const o=`${this.controlId}-hint`;return this.error()?`${o} ${this.controlId}-error`:o}updateCode(){this.submittedCode.set(""),this.orderCode().nativeElement.value.trim()&&this.error.set("")}submit(o){o.preventDefault();const t=this.orderCode().nativeElement,e=t.value.trim();this.submittedCode.set(e),this.error.set(e?"":"کد سفارش را وارد کنید."),e||t.focus()}static ɵfac=function(t){return new(t||i)};static ɵcmp=g({type:i,selectors:[["app-docs-form-field-example"]],viewQuery:function(t,e){t&1&&I(e.orderCode,B,5,d),t&2&&x()},decls:8,vars:6,consts:[["orderCode",""],["lang","fa","dir","rtl","novalidate","",3,"submit"],["label","کد سفارش","required","","hint","مثلاً AB-1024. خالی بودن کد هنگام ثبت بررسی می‌شود.",3,"controlId","error"],["app-input","","type","text","dir","auto","required","",3,"input","id","invalid"],["app-button","","type","submit"],["role","status"]],template:function(t,e){t&1&&(r(0,"form",1),p("submit",function(b){return e.submit(b)}),r(1,"app-form-field",2)(2,"input",3,0),p("input",function(){return e.updateCode()}),n()(),r(4,"button",4),a(5,"بررسی کد"),n(),r(6,"div",5),F(7,N,3,1),n()()),t&2&&(u(),m("controlId",e.controlId)("error",e.error()),u(),m("id",e.controlId)("invalid",!!e.error()),y("aria-describedby",e.descriptionIds()),u(5),h(e.submittedCode()?7:-1))},dependencies:[f,C,c],styles:[`form[_ngcontent-%COMP%] { display: grid; gap: var(--ui-space-3); }
    input[_ngcontent-%COMP%] { box-sizing: border-box; }
    button[_ngcontent-%COMP%] { justify-self: start; }`]})}(typeof ngDevMode>"u"||ngDevMode)&&E(i,[{type:A,args:[{selector:"app-docs-form-field-example",standalone:!0,imports:[f,C,c],template:`
    <form lang="fa" dir="rtl" novalidate (submit)="submit($event)">
      <app-form-field [controlId]="controlId" label="کد سفارش" required [error]="error()"
        hint="مثلاً AB-1024. خالی بودن کد هنگام ثبت بررسی می‌شود.">
        <input #orderCode app-input [id]="controlId" type="text" dir="auto" required
          [invalid]="!!error()" [attr.aria-describedby]="descriptionIds()" (input)="updateCode()" />
      </app-form-field>
      <button app-button type="submit">بررسی کد</button>
      <div role="status">
        @if (submittedCode()) { کد واردشده: <bdi>{{ submittedCode() }}</bdi> }
      </div>
    </form>
  `,styles:[`
    form { display: grid; gap: var(--ui-space-3); }
    input { box-sizing: border-box; }
    button { justify-self: start; }
  `]}]}],null,{orderCode:[{type:D,args:["orderCode",{read:d,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&M(i,{className:"FormFieldExampleComponent",filePath:"examples/docs-forms/form-field.component.ts",lineNumber:28});export{i as FormFieldExampleComponent};
