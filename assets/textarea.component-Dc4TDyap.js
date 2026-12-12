import{a as l}from"./exact-amount.directive-C3dV1G-S.js";import{s as i,f as m,h as o,k as s,n as d,m as u,p as r,H as c,a2 as g,a as f,y as x,z as _}from"./_dom_renderer-chunk-Xs1qB9r1.js";class t{maxLength=120;note=i("",...ngDevMode?[{debugName:"note"}]:[]);updateNote(a){a.currentTarget instanceof HTMLTextAreaElement&&this.note.set(a.currentTarget.value)}static ɵfac=function(n){return new(n||t)};static ɵcmp=m({type:t,selectors:[["app-docs-textarea-example"]],hostAttrs:["lang","fa","dir","rtl"],decls:5,vars:4,consts:[["app-input","","rows","3","aria-describedby","baft-docs-angular-note-count",2,"box-sizing","border-box",3,"input","maxLength","value"],["id","baft-docs-angular-note-count","role","status"]],template:function(n,e){n&1&&(o(0,"label"),s(1," یادداشت سفارش "),o(2,"textarea",0),d("input",function(p){return e.updateNote(p)}),u()(),o(3,"p",1),s(4),u()),n&2&&(r(2),c("maxLength",e.maxLength)("value",e.note()),r(2),g(" تعداد نویسه‌ها: ",e.note().length.toLocaleString("fa")," از ",e.maxLength.toLocaleString("fa")," "))},dependencies:[l],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&f(t,[{type:x,args:[{selector:"app-docs-textarea-example",standalone:!0,imports:[l],host:{lang:"fa",dir:"rtl"},template:`
    <label>
      یادداشت سفارش
      <textarea app-input rows="3" aria-describedby="baft-docs-angular-note-count"
        style="box-sizing: border-box" [maxLength]="maxLength" [value]="note()"
        (input)="updateNote($event)"></textarea>
    </label>
    <p id="baft-docs-angular-note-count" role="status">
      تعداد نویسه‌ها: {{ note().length.toLocaleString('fa') }} از {{ maxLength.toLocaleString('fa') }}
    </p>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&_(t,{className:"TextareaExampleComponent",filePath:"examples/docs-forms/textarea.component.ts",lineNumber:22});export{t as TextareaExampleComponent};
