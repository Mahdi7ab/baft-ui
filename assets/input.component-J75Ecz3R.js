import{a as i}from"./exact-amount.directive-C3dV1G-S.js";import{s as r,f as m,h as a,k as p,n as d,m as s,p as o,H as c,t as _,a as f,y as b,z as g}from"./_dom_renderer-chunk-Xs1qB9r1.js";class e{name=r("",...ngDevMode?[{debugName:"name"}]:[]);updateName(t){t.currentTarget instanceof HTMLInputElement&&this.name.set(t.currentTarget.value)}static ɵfac=function(n){return new(n||e)};static ɵcmp=m({type:e,selectors:[["app-docs-input-example"]],hostAttrs:["lang","fa","dir","rtl"],decls:7,vars:2,consts:[["app-input","","type","text","dir","auto",2,"box-sizing","border-box",3,"input","value"],["role","status"]],template:function(n,u){n&1&&(a(0,"label"),p(1," نام گیرنده "),a(2,"input",0),d("input",function(l){return u.updateName(l)}),s()(),a(3,"p",1),p(4,"نام واردشده: "),a(5,"bdi"),p(6),s()()),n&2&&(o(2),c("value",u.name()),o(4),_(u.name().trim()||"هنوز وارد نشده"))},dependencies:[i],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&f(e,[{type:b,args:[{selector:"app-docs-input-example",standalone:!0,imports:[i],host:{lang:"fa",dir:"rtl"},template:`
    <label>
      نام گیرنده
      <input app-input type="text" dir="auto" style="box-sizing: border-box"
        [value]="name()" (input)="updateName($event)" />
    </label>
    <p role="status">نام واردشده: <bdi>{{ name().trim() || 'هنوز وارد نشده' }}</bdi></p>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&g(e,{className:"InputExampleComponent",filePath:"examples/docs-forms/input.component.ts",lineNumber:19});export{e as InputExampleComponent};
