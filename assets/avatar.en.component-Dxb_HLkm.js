import{H as l}from"./exact-amount.directive-C3dV1G-S.js";import{s as c,f as d,h as e,k as o,m as r,G as v,n as u,o as f,p as i,H as g,q as p,u as _,a as b,y as h,z as C,F as w}from"./_dom_renderer-chunk-Xs1qB9r1.js";function S(m,s){if(m&1&&o(0),m&2){const a=w();p(" ",a.memberName," coordinates pickup times for Aban Store orders with the afternoon courier. ")}}const x=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>
  <path fill="#1e40af" d="M0 0h48L0 48z"/>
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>
</svg>`)}`;class n{profileShown=c(!1,...ngDevMode?[{debugName:"profileShown"}]:[]);memberName="Nastaran Rezaei";imageUrl=x;static ɵfac=function(a){return new(a||n)};static ɵcmp=d({type:n,selectors:[["app-docs-avatar-demo"]],decls:13,vars:5,consts:[["lang","en","dir","ltr","data-example","avatar"],[1,"avatar-member"],["name","Sara Ahmadi"],[3,"avatarClick","name","imageUrl","clickable"],["role","status","data-example-status","avatar-profile"]],template:function(a,t){a&1&&(e(0,"div",0)(1,"p"),o(2,"Sara has no profile picture. Select Nastaran’s avatar to see what she does on the shipping team."),r(),e(3,"div",1),v(4,"baft-avatar",2),e(5,"span"),o(6,"Sara Ahmadi — Order support"),r()(),e(7,"div",1)(8,"baft-avatar",3),u("avatarClick",function(){return t.profileShown.set(!0)}),r(),e(9,"span"),o(10),r()(),e(11,"p",4),f(12,S,1,1),r()()),a&2&&(i(8),g("name",t.memberName)("imageUrl",t.imageUrl)("clickable",!0),i(2),p("",t.memberName," — View team role"),i(2),_(t.profileShown()?12:-1))},dependencies:[l],styles:[`[data-example="avatar"][_ngcontent-%COMP%] { --ui-control-main: var(--ui-control-touch); }
    .avatar-member[_ngcontent-%COMP%] {
      display: grid; grid-template-columns: auto minmax(0, 1fr);
      align-items: center; gap: var(--ui-space-2);
    }
    .avatar-member[_ngcontent-%COMP%]    + .avatar-member[_ngcontent-%COMP%] { margin-block-start: var(--ui-space-2); }`]})}(typeof ngDevMode>"u"||ngDevMode)&&b(n,[{type:h,args:[{selector:"app-docs-avatar-demo",standalone:!0,imports:[l],template:`
    <div lang="en" dir="ltr" data-example="avatar">
      <p>Sara has no profile picture. Select Nastaran’s avatar to see what she does on the shipping team.</p>
      <div class="avatar-member">
        <baft-avatar name="Sara Ahmadi" />
        <span>Sara Ahmadi — Order support</span>
      </div>
      <div class="avatar-member">
        <baft-avatar [name]="memberName" [imageUrl]="imageUrl" [clickable]="true" (avatarClick)="profileShown.set(true)" />
        <span>{{ memberName }} — View team role</span>
      </div>
      <p role="status" data-example-status="avatar-profile">@if (profileShown()) {
        {{ memberName }} coordinates pickup times for Aban Store orders with the afternoon courier.
      }</p>
    </div>
  `,styles:[`
    [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }
    .avatar-member {
      display: grid; grid-template-columns: auto minmax(0, 1fr);
      align-items: center; gap: var(--ui-space-2);
    }
    .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&C(n,{className:"AvatarDemoComponent",filePath:"examples/docs-display/avatar.en.component.ts",lineNumber:41});export{n as AvatarDemoComponent};
