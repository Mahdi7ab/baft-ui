import{a as r,ag as n,R as i,f as m,X as d}from"./exact-amount.directive-By-NOZIr.js";import{f as C,h as l,A as a,k as o,U as f,n as s,O as c,cC as _,M as F,a as g,r as x,t as y}from"./_dom_renderer-chunk-CbJWs_D5.js";const v=()=>["image/*"];class e{maxBytes=2*1024**2;files=new r([],{nonNullable:!0});static ɵfac=function(u){return new(u||e)};static ɵcmp=C({type:e,selectors:[["app-file-upload-example"]],decls:10,vars:6,consts:[["dir","rtl","lang","fa"],["dir","ltr"],["label","تصاویر پیوست",3,"allowedTypes","maxFiles","maxBytes","formControl"],["role","status"]],template:function(u,t){u&1&&(l(0,"div",0)(1,"p"),a(2,"تا ۲ تصویر ("),l(3,"bdi",1)(4,"code"),a(5,"image/*"),o()(),a(6,") با حجم مجموع حداکثر ۲ مِبی‌بایت انتخاب کنید. فایل‌ها ارسال نمی‌شوند."),o(),f(7,"baft-file-upload",2),l(8,"p",3),a(9),o()()),u&2&&(s(7),c("allowedTypes",_(5,v))("maxFiles",2)("maxBytes",t.maxBytes)("formControl",t.files),s(2),F("تعداد فایل‌های انتخاب‌شده: ",t.files.value.length.toLocaleString("fa")))},dependencies:[n,i,m,d],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&g(e,[{type:x,args:[{selector:"app-file-upload-example",standalone:!0,imports:[n,i],template:`
    <div dir="rtl" lang="fa">
      <p>تا ۲ تصویر (<bdi dir="ltr"><code>image/*</code></bdi>) با حجم مجموع حداکثر ۲ مِبی‌بایت انتخاب کنید. فایل‌ها ارسال نمی‌شوند.</p>
      <baft-file-upload
        label="تصاویر پیوست"
        [allowedTypes]="['image/*']"
        [maxFiles]="2"
        [maxBytes]="maxBytes"
        [formControl]="files"
      />
      <p role="status">تعداد فایل‌های انتخاب‌شده: {{ files.value.length.toLocaleString('fa') }}</p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&y(e,{className:"FileUploadExampleComponent",filePath:"examples/docs-forms/file-upload.component.ts",lineNumber:24});export{e as FileUploadExampleComponent};
