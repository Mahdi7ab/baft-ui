import{a as l}from"./exact-amount.directive-C3dV1G-S.js";import{s as m,f as u,h as a,k as s,n as d,m as o,p as i,H as c,t as _,a as f,y as g,z as b}from"./_dom_renderer-chunk-Xs1qB9r1.js";class e{name=m("",...ngDevMode?[{debugName:"name"}]:[]);updateName(t){t.currentTarget instanceof HTMLInputElement&&this.name.set(t.currentTarget.value)}static ɵfac=function(n){return new(n||e)};static ɵcmp=u({type:e,selectors:[["app-docs-input-example-en"]],hostAttrs:["lang","en","dir","ltr"],decls:7,vars:2,consts:[["app-input","","type","text","dir","auto",2,"box-sizing","border-box",3,"input","value"],["role","status"]],template:function(n,p){n&1&&(a(0,"label"),s(1," Recipient name "),a(2,"input",0),d("input",function(r){return p.updateName(r)}),o()(),a(3,"p",1),s(4,"Name entered: "),a(5,"bdi"),s(6),o()()),n&2&&(i(2),c("value",p.name()),i(4),_(p.name().trim()||"Not entered yet"))},dependencies:[l],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&f(e,[{type:g,args:[{selector:"app-docs-input-example-en",standalone:!0,imports:[l],host:{lang:"en",dir:"ltr"},template:`
    <label>
      Recipient name
      <input app-input type="text" dir="auto" style="box-sizing: border-box"
        [value]="name()" (input)="updateName($event)" />
    </label>
    <p role="status">Name entered: <bdi>{{ name().trim() || 'Not entered yet' }}</bdi></p>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&b(e,{className:"InputEnglishExampleComponent",filePath:"examples/docs-forms/input.en.component.ts",lineNumber:19});export{e as InputEnglishExampleComponent};
