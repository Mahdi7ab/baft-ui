import{b as C,s as y,d as b,e as E,f as F,c as T,z as M,h as t,B as c,A as n,k as i,U as $,j as _,n as o,O as m,m as g,o as v,P as h,a as j,cy as N,r as k,t as I,y as x,F as q,X as V,G as B}from"./_dom_renderer-chunk-CbJWs_D5.js";import{a4 as D,k as S,n as w}from"./exact-amount.directive-By-NOZIr.js";function R(p,a){if(p&1&&(t(0,"p",6),n(1),i()),p&2){const r=x();m("id",r.ids.phone+"-error"),o(),h(a)}}function U(p,a){if(p&1&&(t(0,"p",6),n(1),i()),p&2){const r=x();m("id",r.ids.address+"-error"),o(),h(a)}}const A=["phone","address"];let P=0;function f(p,a){const r=a.trim();if(p==="address")return r?"":"Enter the delivery address.";if(!r)return"Enter a mobile number.";const e=r.replace(/[۰-۹٠-٩]/g,s=>String(s.charCodeAt(0)-(s>="۰"?1776:1632)));return/^09[0-9]{9}$/.test(e)?"":"The mobile number must have 11 digits and start with 09."}class u{injector=C(T);id=`docs-angular-delivery-${++P}`;ids={phone:`${this.id}-phone`,address:`${this.id}-address`};errors=y({phone:"",address:""},...ngDevMode?[{debugName:"errors"}]:[]);saved=y(!1,...ngDevMode?[{debugName:"saved"}]:[]);items=b(()=>A.flatMap(a=>{const r=this.errors()[a];return r?[{fieldId:this.ids[a],message:r}]:[]}),...ngDevMode?[{debugName:"items"}]:[]);phoneDescription=b(()=>this.errors().phone?`${this.ids.phone}-error ${this.ids.phone}-hint`:`${this.ids.phone}-hint`,...ngDevMode?[{debugName:"phoneDescription"}]:[]);submit(a,r){a.preventDefault();const e=new FormData(r),s={phone:f("phone",String(e.get("phone")??"")),address:f("address",String(e.get("address")??""))},d=!s.phone&&!s.address;this.errors.set(s),this.saved.set(d),d||E({write:()=>r.querySelector(".bf-error-summary")?.focus()},{injector:this.injector})}updateField(a,r){if(!(r.currentTarget instanceof HTMLInputElement))return;this.saved.set(!1);const e=f(a,r.currentTarget.value),s=this.errors()[a];s&&s!==e&&this.errors.update(d=>({...d,[a]:e}))}static ɵfac=function(r){return new(r||u)};static ɵcmp=F({type:u,selectors:[["app-docs-error-summary-demo"]],decls:21,vars:13,consts:[["form",""],["lang","en","dir","ltr","data-example","error-summary","novalidate","",3,"submit"],["heading","Fix the form errors",3,"errors"],[1,"demo-error-field"],[3,"for"],["app-input","","data-error-field","phone","name","phone","type","tel","dir","ltr","required","","controlSize","lg",3,"input","id","invalid"],["data-field-error","",3,"id"],[3,"id"],["app-input","","data-error-field","address","name","address","type","text","dir","auto","required","","controlSize","lg",3,"input","id","invalid"],["app-button","","type","submit","size","lg","data-error-submit",""],["role","status","data-error-result",""]],template:function(r,e){if(r&1){const s=M();t(0,"form",1,0),c("submit",function(l){q(s);const z=V(1);return B(e.submit(l,z))}),t(2,"p"),n(3,"Complete both fields to save the shipping address."),i(),$(4,"baft-error-summary",2),t(5,"div",3)(6,"label",4),n(7,"Recipient mobile number"),i(),t(8,"input",5),c("input",function(l){return e.updateField("phone",l)}),i(),_(9,R,2,2,"p",6),t(10,"p",7),n(11,"For example, 09123456789"),i()(),t(12,"div",3)(13,"label",4),n(14,"Delivery address"),i(),t(15,"input",8),c("input",function(l){return e.updateField("address",l)}),i(),_(16,U,2,2,"p",6),i(),t(17,"button",9),n(18,"Save shipping address"),i(),t(19,"p",10),n(20),i()()}if(r&2){let s,d;o(4),m("errors",e.items()),o(2),m("for",e.ids.phone),o(2),m("id",e.ids.phone)("invalid",!!e.errors().phone),g("aria-describedby",e.phoneDescription()),o(),v((s=e.errors().phone)?9:-1,s),o(),m("id",e.ids.phone+"-hint"),o(3),m("for",e.ids.address),o(2),m("id",e.ids.address)("invalid",!!e.errors().address),g("aria-describedby",e.errors().address?e.ids.address+"-error":null),o(),v((d=e.errors().address)?16:-1,d),o(4),h(e.saved()?"The shipping address was saved in this example.":"")}},dependencies:[D,S,w],styles:[`
    [data-example="error-summary"] {
      display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ui-space-3);
      max-inline-size: 34rem; overflow-wrap: anywhere;
    }
    [data-example="error-summary"] :is(p, .bf-error-summary) { margin: 0; }
    [data-example="error-summary"] .bf-error-summary__action { min-block-size: var(--ui-control-touch); }
    [data-example="error-summary"] .demo-error-field { display: grid; gap: var(--ui-space-2); min-inline-size: 0; }
    [data-example="error-summary"] .demo-error-field p { color: var(--ui-text-muted); font-size: 0.875rem; }
    [data-example="error-summary"] label { font-weight: 600; }
    [data-example="error-summary"] .demo-error-field [data-field-error] { color: var(--ui-danger); }
    [data-example="error-summary"] input { box-sizing: border-box; }
    [data-example="error-summary"] [data-error-result] { color: var(--ui-text-muted); }
    [data-example="error-summary"] [data-error-result]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
    [data-example="error-summary"] [data-error-submit] { justify-self: start; }
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&j(u,[{type:k,args:[{selector:"app-docs-error-summary-demo",standalone:!0,imports:[D,S,w],encapsulation:N.None,template:`
    <form #form lang="en" dir="ltr" data-example="error-summary" novalidate (submit)="submit($event, form)">
      <p>Complete both fields to save the shipping address.</p>
      <baft-error-summary heading="Fix the form errors" [errors]="items()" />
      <div class="demo-error-field">
        <label [for]="ids.phone">Recipient mobile number</label>
        <input app-input [id]="ids.phone" data-error-field="phone" name="phone" type="tel" dir="ltr" required
          controlSize="lg" [invalid]="!!errors().phone" [attr.aria-describedby]="phoneDescription()"
          (input)="updateField('phone', $event)" />
        @if (errors().phone; as error) { <p [id]="ids.phone + '-error'" data-field-error>{{ error }}</p> }
        <p [id]="ids.phone + '-hint'">For example, 09123456789</p>
      </div>
      <div class="demo-error-field">
        <label [for]="ids.address">Delivery address</label>
        <input app-input [id]="ids.address" data-error-field="address" name="address" type="text" dir="auto" required
          controlSize="lg" [invalid]="!!errors().address" [attr.aria-describedby]="errors().address ? ids.address + '-error' : null"
          (input)="updateField('address', $event)" />
        @if (errors().address; as error) { <p [id]="ids.address + '-error'" data-field-error>{{ error }}</p> }
      </div>
      <button app-button type="submit" size="lg" data-error-submit>Save shipping address</button>
      <p role="status" data-error-result>{{ saved() ? 'The shipping address was saved in this example.' : '' }}</p>
    </form>
  `,styles:[`
    [data-example="error-summary"] {
      display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ui-space-3);
      max-inline-size: 34rem; overflow-wrap: anywhere;
    }
    [data-example="error-summary"] :is(p, .bf-error-summary) { margin: 0; }
    [data-example="error-summary"] .bf-error-summary__action { min-block-size: var(--ui-control-touch); }
    [data-example="error-summary"] .demo-error-field { display: grid; gap: var(--ui-space-2); min-inline-size: 0; }
    [data-example="error-summary"] .demo-error-field p { color: var(--ui-text-muted); font-size: 0.875rem; }
    [data-example="error-summary"] label { font-weight: 600; }
    [data-example="error-summary"] .demo-error-field [data-field-error] { color: var(--ui-danger); }
    [data-example="error-summary"] input { box-sizing: border-box; }
    [data-example="error-summary"] [data-error-result] { color: var(--ui-text-muted); }
    [data-example="error-summary"] [data-error-result]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
    [data-example="error-summary"] [data-error-submit] { justify-self: start; }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&I(u,{className:"ErrorSummaryDemo",filePath:"examples/docs-feedback/error-summary.en.component.ts",lineNumber:63});export{u as ErrorSummaryDemo};
