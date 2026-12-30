import{e as m,an as n,R as i,h as r,a1 as d}from"./exact-amount.directive-CGEZwa87.js";import{f as C,h as t,k as a,m as o,G as f,p as s,H as c,cy as _,q as F,a as g,y,z as x}from"./_dom_renderer-chunk-BDgSXz_Y.js";const v=()=>["image/*"];class e{maxBytes=2*1024**2;files=new m([],{nonNullable:!0});static ɵfac=function(u){return new(u||e)};static ɵcmp=C({type:e,selectors:[["app-file-upload-example"]],decls:10,vars:6,consts:[["dir","rtl","lang","fa"],["dir","ltr"],["label","تصاویر پیوست",3,"allowedTypes","maxFiles","maxBytes","formControl"],["role","status"]],template:function(u,l){u&1&&(t(0,"div",0)(1,"p"),a(2,"تا ۲ تصویر ("),t(3,"bdi",1)(4,"code"),a(5,"image/*"),o()(),a(6,") با حجم مجموع حداکثر ۲ مِبی‌بایت انتخاب کنید. فایل‌ها ارسال نمی‌شوند."),o(),f(7,"baft-file-upload",2),t(8,"p",3),a(9),o()()),u&2&&(s(7),c("allowedTypes",_(5,v))("maxFiles",2)("maxBytes",l.maxBytes)("formControl",l.files),s(2),F("تعداد فایل‌های انتخاب‌شده: ",l.files.value.length.toLocaleString("fa")))},dependencies:[n,i,r,d],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&g(e,[{type:y,args:[{selector:"app-file-upload-example",standalone:!0,imports:[n,i],template:`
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
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&x(e,{className:"FileUploadExampleComponent",filePath:"examples/docs-forms/file-upload.component.ts",lineNumber:24});export{e as FileUploadExampleComponent};
