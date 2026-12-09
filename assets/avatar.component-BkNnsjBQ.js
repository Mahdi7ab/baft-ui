import{H as s}from"./exact-amount.directive-By-NOZIr.js";import{s as p,f as C,h as u,A as r,k as t,U as c,B as v,j as d,n as m,O as f,M as i,o as _,a as g,r as b,t as A,y as x}from"./_dom_renderer-chunk-CbJWs_D5.js";function h(o,l){if(o&1&&r(0),o&2){const a=x();i(" ",a.memberName," زمان تحویل سفارش‌های آمادهٔ فروشگاه آبان را با پیک شیفت عصر هماهنگ می‌کند. ")}}const y=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>
  <path fill="#1e40af" d="M0 0h48L0 48z"/>
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>
</svg>`)}`;class n{profileShown=p(!1,...ngDevMode?[{debugName:"profileShown"}]:[]);memberName="نسترن رضایی";imageUrl=y;static ɵfac=function(a){return new(a||n)};static ɵcmp=C({type:n,selectors:[["app-docs-avatar-demo"]],decls:13,vars:5,consts:[["lang","fa","dir","rtl","data-example","avatar"],[1,"avatar-member"],["name","سارا احمدی"],[3,"avatarClick","name","imageUrl","clickable"],["role","status","data-example-status","avatar-profile"]],template:function(a,e){a&1&&(u(0,"div",0)(1,"p"),r(2,"سارا عکس نمایه ندارد. برای دیدن مسئولیت نسترن در تیم ارسال، تصویر او را انتخاب کنید."),t(),u(3,"div",1),c(4,"baft-avatar",2),u(5,"span"),r(6,"سارا احمدی — پشتیبانی سفارش‌ها"),t()(),u(7,"div",1)(8,"baft-avatar",3),v("avatarClick",function(){return e.profileShown.set(!0)}),t(),u(9,"span"),r(10),t()(),u(11,"p",4),d(12,h,1,1),t()()),a&2&&(m(8),f("name",e.memberName)("imageUrl",e.imageUrl)("clickable",!0),m(2),i("",e.memberName," — نمایش مسئولیت"),m(2),_(e.profileShown()?12:-1))},dependencies:[s],styles:[`[data-example="avatar"][_ngcontent-%COMP%] { --ui-control-main: var(--ui-control-touch); }
    .avatar-member[_ngcontent-%COMP%] {
      display: grid; grid-template-columns: auto minmax(0, 1fr);
      align-items: center; gap: var(--ui-space-2);
    }
    .avatar-member[_ngcontent-%COMP%]    + .avatar-member[_ngcontent-%COMP%] { margin-block-start: var(--ui-space-2); }`]})}(typeof ngDevMode>"u"||ngDevMode)&&g(n,[{type:b,args:[{selector:"app-docs-avatar-demo",standalone:!0,imports:[s],template:`
    <div lang="fa" dir="rtl" data-example="avatar">
      <p>سارا عکس نمایه ندارد. برای دیدن مسئولیت نسترن در تیم ارسال، تصویر او را انتخاب کنید.</p>
      <div class="avatar-member">
        <baft-avatar name="سارا احمدی" />
        <span>سارا احمدی — پشتیبانی سفارش‌ها</span>
      </div>
      <div class="avatar-member">
        <baft-avatar [name]="memberName" [imageUrl]="imageUrl" [clickable]="true" (avatarClick)="profileShown.set(true)" />
        <span>{{ memberName }} — نمایش مسئولیت</span>
      </div>
      <p role="status" data-example-status="avatar-profile">@if (profileShown()) {
        {{ memberName }} زمان تحویل سفارش‌های آمادهٔ فروشگاه آبان را با پیک شیفت عصر هماهنگ می‌کند.
      }</p>
    </div>
  `,styles:[`
    [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }
    .avatar-member {
      display: grid; grid-template-columns: auto minmax(0, 1fr);
      align-items: center; gap: var(--ui-space-2);
    }
    .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&A(n,{className:"AvatarDemoComponent",filePath:"examples/docs-display/avatar.component.ts",lineNumber:41});export{n as AvatarDemoComponent};
