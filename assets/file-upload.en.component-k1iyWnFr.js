import{a as r,ag as i,R as p,f as d,X as f}from"./exact-amount.directive-By-NOZIr.js";import{f as u,h as o,A as t,k as s,U as c,n,O as g,cC as _,M as C,a as x,r as y,t as v}from"./_dom_renderer-chunk-CbJWs_D5.js";const F=()=>["image/*"];class e{maxBytes=2*1024**2;files=new r([],{nonNullable:!0});static ɵfac=function(a){return new(a||e)};static ɵcmp=u({type:e,selectors:[["app-file-upload-example-en"]],decls:10,vars:6,consts:[["dir","ltr","lang","en"],["dir","ltr"],["label","Image attachments",3,"allowedTypes","maxFiles","maxBytes","formControl"],["role","status"]],template:function(a,l){a&1&&(o(0,"div",0)(1,"p"),t(2,"Choose up to two images ("),o(3,"bdi",1)(4,"code"),t(5,"image/*"),s()(),t(6,"), up to 2 MiB total. Files are not uploaded."),s(),c(7,"baft-file-upload",2),o(8,"p",3),t(9),s()()),a&2&&(n(7),g("allowedTypes",_(5,F))("maxFiles",2)("maxBytes",l.maxBytes)("formControl",l.files),n(2),C("Selected files: ",l.files.value.length.toLocaleString("en-US")))},dependencies:[i,p,d,f],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&x(e,[{type:y,args:[{selector:"app-file-upload-example-en",standalone:!0,imports:[i,p],template:`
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
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&v(e,{className:"FileUploadEnglishExampleComponent",filePath:"examples/docs-forms/file-upload.en.component.ts",lineNumber:24});export{e as FileUploadEnglishExampleComponent};
