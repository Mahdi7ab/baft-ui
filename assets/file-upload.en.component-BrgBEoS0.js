import{F as d,Z as i,R as p,t as r,u as f}from"./exact-amount.directive-DsiAmuzb.js";import{ɵ as u,a as o,c as a,d as s,k as c,f as n,e as g,ce as _,g as C,h as x,C as y,i as F}from"./_dom_renderer-chunk-D3pxycAf.js";const v=()=>["image/*"];class e{maxBytes=2*1024**2;files=new d([],{nonNullable:!0});static ɵfac=function(t){return new(t||e)};static ɵcmp=u({type:e,selectors:[["app-file-upload-example-en"]],decls:10,vars:6,consts:[["dir","ltr","lang","en"],["dir","ltr"],["label","Image attachments",3,"allowedTypes","maxFiles","maxBytes","formControl"],["role","status"]],template:function(t,l){t&1&&(o(0,"div",0)(1,"p"),a(2,"Choose up to two images ("),o(3,"bdi",1)(4,"code"),a(5,"image/*"),s()(),a(6,"), up to 2 MiB total. Files are not uploaded."),s(),c(7,"baft-file-upload",2),o(8,"p",3),a(9),s()()),t&2&&(n(7),g("allowedTypes",_(5,v))("maxFiles",2)("maxBytes",l.maxBytes)("formControl",l.files),n(2),C("Selected files: ",l.files.value.length.toLocaleString("en-US")))},dependencies:[i,p,r,f],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&x(e,[{type:y,args:[{selector:"app-file-upload-example-en",standalone:!0,imports:[i,p],template:`
    <div dir="ltr" lang="en">
      <p>Choose up to two images (<bdi dir="ltr"><code>image/*</code></bdi>), up to 2 MiB total. Files are not uploaded.</p>
      <baft-file-upload
        label="Image attachments"
        [allowedTypes]="['image/*']"
        [maxFiles]="2"
        [maxBytes]="maxBytes"
        [formControl]="files"
      />
      <p role="status">Selected files: {{ files.value.length.toLocaleString('en-US') }}</p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&F(e,{className:"FileUploadEnglishExampleComponent",filePath:"examples/docs-forms/file-upload.en.component.ts",lineNumber:24});export{e as FileUploadEnglishExampleComponent};
