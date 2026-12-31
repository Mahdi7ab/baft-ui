import{e as d,ba as r,R as p,h as m,aw as C}from"./exact-amount.directive-CvmfXmQG.js";import{f as c,h as s,k as o,m as i,G as _,o as f,p as n,H as y,q as g,u as b,a as v,y as F,z as x,F as M,t as h}from"./_dom_renderer-chunk-B9S79-rk.js";function A(u,l){if(u&1&&(s(0,"bdi",3),o(1),i()),u&2){const e=M();n(),h(e.destinationKeys.value.join(", "))}}function K(u,l){u&1&&o(0," هیچ‌کدام ")}class t{destinations=[{key:"rasht",label:"رشت",group:"شمال"},{key:"sari",label:"ساری",group:"شمال"},{key:"tehran",label:"تهران",group:"مرکز"},{key:"isfahan",label:"اصفهان",group:"مرکز"},{key:"qom",label:"قم",group:"مرکز",disabled:!0}];destinationKeys=new d([],{nonNullable:!0});static ɵfac=function(e){return new(e||t)};static ɵcmp=c({type:t,selectors:[["app-multi-select-example"]],decls:8,vars:4,consts:[["dir","rtl","lang","fa"],["label","مقصدهای ارسال",3,"options","formControl"],["role","status"],["dir","ltr"]],template:function(e,a){e&1&&(s(0,"div",0)(1,"p"),o(2,"با نام شهر یا گروه جست‌وجو کنید. مقصد قم در این نمونه قابل انتخاب نیست."),i(),_(3,"baft-multi-select",1),s(4,"p",2),o(5),f(6,A,2,1,"bdi",3)(7,K,1,0),i()()),e&2&&(n(3),y("options",a.destinations)("formControl",a.destinationKeys),n(2),g(" تعداد انتخاب‌ها: ",a.destinationKeys.value.length.toLocaleString("fa"),"؛ کلیدها: "),n(),b(a.destinationKeys.value.length?6:7))},dependencies:[r,p,m,C],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&v(t,[{type:F,args:[{selector:"app-multi-select-example",standalone:!0,imports:[r,p],template:`
    <div dir="rtl" lang="fa">
      <p>با نام شهر یا گروه جست‌وجو کنید. مقصد قم در این نمونه قابل انتخاب نیست.</p>
      <baft-multi-select label="مقصدهای ارسال" [options]="destinations" [formControl]="destinationKeys" />
      <p role="status">
        تعداد انتخاب‌ها: {{ destinationKeys.value.length.toLocaleString('fa') }}؛ کلیدها:
        @if (destinationKeys.value.length) {
          <bdi dir="ltr">{{ destinationKeys.value.join(', ') }}</bdi>
        } @else { هیچ‌کدام }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&x(t,{className:"MultiSelectExampleComponent",filePath:"examples/docs-forms/multi-select.component.ts",lineNumber:23});export{t as MultiSelectExampleComponent};
