import{t as m}from"./rxjs-interop-imKSfQxi.js";import{F as f,x as u,R as d,t as c,u as C}from"./exact-amount.directive-DsiAmuzb.js";import{ɵ as _,a as e,k as g,c as l,d as r,r as x,f as s,e as b,u as h,h as v,C as w,i as E,t as y}from"./_dom_renderer-chunk-D3pxycAf.js";function T(o,a){o&1&&(e(0,"pre",4)(1,"code"),l(2),r()()),o&2&&(s(2),y(a))}function M(o,a){o&1&&(e(0,"p"),l(1,"خروجی خالی است."),r())}const F="<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>";class t{toolbar=["bold","italic","link","table"];note=new f(F,{nonNullable:!0});html=m(this.note.valueChanges,{initialValue:this.note.value});static ɵfac=function(n){return new(n||t)};static ɵcmp=_({type:t,selectors:[["app-text-editor-example"]],decls:9,vars:4,consts:[["dir","rtl","lang","fa"],["label","یادداشت سفارش",3,"toolbar","showCharacterCount","formControl"],[2,"margin-inline","0"],["dir","ltr","lang","en"],["dir","ltr",2,"white-space","pre-wrap","overflow-wrap","anywhere","text-align","start"]],template:function(n,i){if(n&1&&(e(0,"div",0),g(1,"baft-text-editor",1),e(2,"figure",2)(3,"figcaption"),l(4,"خروجی "),e(5,"bdi",3),l(6,"HTML"),r()(),x(7,T,3,1,"pre",4)(8,M,2,0,"p"),r()()),n&2){let p;s(),b("toolbar",i.toolbar)("showCharacterCount",!1)("formControl",i.note),s(6),h((p=i.html())?7:8,p)}},dependencies:[u,d,c,C],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&v(t,[{type:w,args:[{selector:"app-text-editor-example",standalone:!0,imports:[u,d],template:`
    <div dir="rtl" lang="fa">
      <baft-text-editor
        label="یادداشت سفارش"
        [toolbar]="toolbar"
        [showCharacterCount]="false"
        [formControl]="note"
      />
      <figure style="margin-inline: 0">
        <figcaption>خروجی <bdi dir="ltr" lang="en">HTML</bdi></figcaption>
        @if (html(); as value) {
          <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere; text-align: start"><code>{{ value }}</code></pre>
        } @else {
          <p>خروجی خالی است.</p>
        }
      </figure>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&E(t,{className:"TextEditorExampleComponent",filePath:"examples/docs-editing/text-editor.component.ts",lineNumber:32});export{t as TextEditorExampleComponent};
