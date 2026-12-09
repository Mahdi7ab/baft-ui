import{a as _,aj as r,R as d,f as C,X as c}from"./exact-amount.directive-By-NOZIr.js";import{s as f,f as y,h as a,A as s,k as i,B as v,j as b,n as p,O as g,o as k,a as x,r as A,t as F,y as E,_ as h,P as D}from"./_dom_renderer-chunk-CbJWs_D5.js";function M(u,o){if(u&1&&(s(0),a(1,"bdi",3),s(2),i()),u&2){const e=o,t=E();h(" مقصد انتخاب‌شده: ",e.label," (استان ",e.province,")؛ کلید: "),p(2),D(t.destinationKey.value)}}function L(u,o){u&1&&s(0," مقصدی انتخاب نشده است. ")}class n{destinations=[{key:"tehran",label:"تهران",province:"تهران"},{key:"rasht",label:"رشت",province:"گیلان"},{key:"shiraz",label:"شیراز",province:"فارس"}];destinationKey=new _(null);destination=f(null,...ngDevMode?[{debugName:"destination"}]:[]);static ɵfac=function(e){return new(e||n)};static ɵcmp=y({type:n,selectors:[["app-lookup-example"]],decls:7,vars:3,consts:[["dir","rtl","lang","fa"],["label","جست‌وجوی مقصد",3,"entityChange","options","formControl"],["role","status"],["dir","ltr"]],template:function(e,t){if(e&1&&(a(0,"div",0)(1,"p"),s(2,"نام شهر را جست‌وجو کنید و سپس آن را از فهرست انتخاب کنید."),i(),a(3,"baft-lookup",1),v("entityChange",function(m){return t.destination.set(m)}),i(),a(4,"p",2),b(5,M,3,3)(6,L,1,0),i()()),e&2){let l;p(3),g("options",t.destinations)("formControl",t.destinationKey),p(2),k((l=t.destination())?5:6,l)}},dependencies:[r,d,C,c],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&x(n,[{type:A,args:[{selector:"app-lookup-example",standalone:!0,imports:[r,d],template:`
    <div dir="rtl" lang="fa">
      <p>نام شهر را جست‌وجو کنید و سپس آن را از فهرست انتخاب کنید.</p>
      <baft-lookup
        label="جست‌وجوی مقصد"
        [options]="destinations"
        [formControl]="destinationKey"
        (entityChange)="destination.set($event)"
      />
      <p role="status">
        @if (destination(); as entity) {
          مقصد انتخاب‌شده: {{ entity.label }} (استان {{ entity.province }})؛ کلید: <bdi dir="ltr">{{ destinationKey.value }}</bdi>
        } @else { مقصدی انتخاب نشده است. }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&F(n,{className:"LookupExampleComponent",filePath:"examples/docs-forms/lookup.component.ts",lineNumber:31});export{n as LookupExampleComponent};
