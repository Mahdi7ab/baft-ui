import{e as d,ap as i,R as p,h as r,a3 as c}from"./exact-amount.directive-DBXdflqm.js";import{f,h as o,k as t,m as s,G as u,p as n,H as g,cy as _,q as y,a as x,y as C,z as v}from"./_dom_renderer-chunk-BDgSXz_Y.js";const F=()=>["image/*"];class e{maxBytes=2*1024**2;files=new d([],{nonNullable:!0});static ɵfac=function(a){return new(a||e)};static ɵcmp=f({type:e,selectors:[["app-file-upload-example-en"]],decls:10,vars:6,consts:[["dir","ltr","lang","en"],["dir","ltr"],["locale","en","label","Image attachments",3,"allowedTypes","maxFiles","maxBytes","formControl"],["role","status"]],template:function(a,l){a&1&&(o(0,"div",0)(1,"p"),t(2,"Choose up to two images ("),o(3,"bdi",1)(4,"code"),t(5,"image/*"),s()(),t(6,"), up to 2 MiB total. Files are not uploaded."),s(),u(7,"baft-file-upload",2),o(8,"p",3),t(9),s()()),a&2&&(n(7),g("allowedTypes",_(5,F))("maxFiles",2)("maxBytes",l.maxBytes)("formControl",l.files),n(2),y("Selected files: ",l.files.value.length.toLocaleString("en-US")))},dependencies:[i,p,r,c],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&x(e,[{type:C,args:[{selector:"app-file-upload-example-en",standalone:!0,imports:[i,p],template:`
    <div dir="ltr" lang="en">
      <p>Choose up to two images (<bdi dir="ltr"><code>image/*</code></bdi>), up to 2 MiB total. Files are not uploaded.</p>
      <baft-file-upload
        locale="en"
        label="Image attachments"
        [allowedTypes]="['image/*']"
        [maxFiles]="2"
        [maxBytes]="maxBytes"
        [formControl]="files"
      />
      <p role="status">Selected files: {{ files.value.length.toLocaleString('en-US') }}</p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&v(e,{className:"FileUploadEnglishExampleComponent",filePath:"examples/docs-forms/file-upload.en.component.ts",lineNumber:25});export{e as FileUploadEnglishExampleComponent};
