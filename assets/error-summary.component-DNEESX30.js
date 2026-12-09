import{p as z,s as _,b5 as b,q as w,ɵ as E,I as M,j as $,a as s,b as f,c as n,d as o,k as I,r as h,f as i,e as d,l as g,u as v,t as y,h as T,V as j,C as N,i as A,y as x,m as B,n as k,o as q}from"./_dom_renderer-chunk-D3pxycAf.js";import{I as C,U as F,J as D}from"./exact-amount.directive-DsiAmuzb.js";function V(m,a){if(m&1&&(s(0,"p",6),n(1),o()),m&2){const r=x();d("id",r.ids.phone+"-error"),i(),y(a)}}function U(m,a){if(m&1&&(s(0,"p",6),n(1),o()),m&2){const r=x();d("id",r.ids.address+"-error"),i(),y(a)}}const H=["phone","address"];let J=0;function c(m,a){const r=a.trim();if(m==="address")return r?"":"نشانی تحویل را وارد کنید.";if(!r)return"شمارهٔ همراه را وارد کنید.";const e=r.replace(/[۰-۹٠-٩]/g,t=>String(t.charCodeAt(0)-(t>="۰"?1776:1632)));return/^09[0-9]{9}$/.test(e)?"":"شمارهٔ همراه باید ۱۱ رقم باشد و با ۰۹ شروع شود."}class l{injector=z(M);id=`docs-angular-delivery-${++J}`;ids={phone:`${this.id}-phone`,address:`${this.id}-address`};errors=_({phone:"",address:""},...ngDevMode?[{debugName:"errors"}]:[]);saved=_(!1,...ngDevMode?[{debugName:"saved"}]:[]);items=b(()=>H.flatMap(a=>{const r=this.errors()[a];return r?[{fieldId:this.ids[a],message:r}]:[]}),...ngDevMode?[{debugName:"items"}]:[]);phoneDescription=b(()=>this.errors().phone?`${this.ids.phone}-error ${this.ids.phone}-hint`:`${this.ids.phone}-hint`,...ngDevMode?[{debugName:"phoneDescription"}]:[]);submit(a,r){a.preventDefault();const e=new FormData(r),t={phone:c("phone",String(e.get("phone")??"")),address:c("address",String(e.get("address")??""))},u=!t.phone&&!t.address;this.errors.set(t),this.saved.set(u),u||w({write:()=>r.querySelector(".bf-error-summary")?.focus()},{injector:this.injector})}updateField(a,r){if(!(r.currentTarget instanceof HTMLInputElement))return;this.saved.set(!1);const e=c(a,r.currentTarget.value),t=this.errors()[a];t&&t!==e&&this.errors.update(u=>({...u,[a]:e}))}static ɵfac=function(r){return new(r||l)};static ɵcmp=E({type:l,selectors:[["app-docs-error-summary-demo"]],decls:21,vars:13,consts:[["form",""],["lang","fa","dir","rtl","data-example","error-summary","novalidate","",3,"submit"],[3,"errors"],[1,"demo-error-field"],[3,"for"],["app-input","","data-error-field","phone","name","phone","type","tel","dir","ltr","required","","controlSize","lg",3,"input","id","invalid"],["data-field-error","",3,"id"],[3,"id"],["app-input","","data-error-field","address","name","address","type","text","dir","auto","required","","controlSize","lg",3,"input","id","invalid"],["app-button","","type","submit","size","lg","data-error-submit",""],["role","status","data-error-result",""]],template:function(r,e){if(r&1){const t=$();s(0,"form",1,0),f("submit",function(p){B(t);const S=k(1);return q(e.submit(p,S))}),s(2,"p"),n(3,"برای ثبت نشانی ارسال، هر دو فیلد را پر کنید."),o(),I(4,"baft-error-summary",2),s(5,"div",3)(6,"label",4),n(7,"شمارهٔ همراه گیرنده"),o(),s(8,"input",5),f("input",function(p){return e.updateField("phone",p)}),o(),h(9,V,2,2,"p",6),s(10,"p",7),n(11,"مثلاً ۰۹۱۲۳۴۵۶۷۸۹"),o()(),s(12,"div",3)(13,"label",4),n(14,"نشانی تحویل"),o(),s(15,"input",8),f("input",function(p){return e.updateField("address",p)}),o(),h(16,U,2,2,"p",6),o(),s(17,"button",9),n(18,"ثبت نشانی ارسال"),o(),s(19,"p",10),n(20),o()()}if(r&2){let t,u;i(4),d("errors",e.items()),i(2),d("for",e.ids.phone),i(2),d("id",e.ids.phone)("invalid",!!e.errors().phone),g("aria-describedby",e.phoneDescription()),i(),v((t=e.errors().phone)?9:-1,t),i(),d("id",e.ids.phone+"-hint"),i(3),d("for",e.ids.address),i(2),d("id",e.ids.address)("invalid",!!e.errors().address),g("aria-describedby",e.errors().address?e.ids.address+"-error":null),i(),v((u=e.errors().address)?16:-1,u),i(4),y(e.saved()?"نشانی ارسال در این نمونه ثبت شد.":"")}},dependencies:[C,F,D],styles:[`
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
  `],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&T(l,[{type:N,args:[{selector:"app-docs-error-summary-demo",standalone:!0,imports:[C,F,D],encapsulation:j.None,template:`
    <form #form lang="fa" dir="rtl" data-example="error-summary" novalidate (submit)="submit($event, form)">
      <p>برای ثبت نشانی ارسال، هر دو فیلد را پر کنید.</p>
      <baft-error-summary [errors]="items()" />
      <div class="demo-error-field">
        <label [for]="ids.phone">شمارهٔ همراه گیرنده</label>
        <input app-input [id]="ids.phone" data-error-field="phone" name="phone" type="tel" dir="ltr" required
          controlSize="lg" [invalid]="!!errors().phone" [attr.aria-describedby]="phoneDescription()"
          (input)="updateField('phone', $event)" />
        @if (errors().phone; as error) { <p [id]="ids.phone + '-error'" data-field-error>{{ error }}</p> }
        <p [id]="ids.phone + '-hint'">مثلاً ۰۹۱۲۳۴۵۶۷۸۹</p>
      </div>
      <div class="demo-error-field">
        <label [for]="ids.address">نشانی تحویل</label>
        <input app-input [id]="ids.address" data-error-field="address" name="address" type="text" dir="auto" required
          controlSize="lg" [invalid]="!!errors().address" [attr.aria-describedby]="errors().address ? ids.address + '-error' : null"
          (input)="updateField('address', $event)" />
        @if (errors().address; as error) { <p [id]="ids.address + '-error'" data-field-error>{{ error }}</p> }
      </div>
      <button app-button type="submit" size="lg" data-error-submit>ثبت نشانی ارسال</button>
      <p role="status" data-error-result>{{ saved() ? 'نشانی ارسال در این نمونه ثبت شد.' : '' }}</p>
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
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&A(l,{className:"ErrorSummaryDemo",filePath:"examples/docs-feedback/error-summary.component.ts",lineNumber:63});export{l as ErrorSummaryDemo};
