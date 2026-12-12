import{a as p}from"./exact-amount.directive-C3dV1G-S.js";import{s as d,f as u,h as o,k as r,n as m,m as s,p as l,H as c,a2 as g,a as x,y as f,z as _}from"./_dom_renderer-chunk-Xs1qB9r1.js";class t{maxLength=120;note=d("",...ngDevMode?[{debugName:"note"}]:[]);updateNote(a){a.currentTarget instanceof HTMLTextAreaElement&&this.note.set(a.currentTarget.value)}static ɵfac=function(n){return new(n||t)};static ɵcmp=u({type:t,selectors:[["app-docs-textarea-example-en"]],hostAttrs:["lang","en","dir","ltr"],decls:5,vars:4,consts:[["app-input","","rows","3","aria-describedby","baft-docs-angular-note-count",2,"box-sizing","border-box",3,"input","maxLength","value"],["id","baft-docs-angular-note-count","role","status"]],template:function(n,e){n&1&&(o(0,"label"),r(1," Order note "),o(2,"textarea",0),m("input",function(i){return e.updateNote(i)}),s()(),o(3,"p",1),r(4),s()),n&2&&(l(2),c("maxLength",e.maxLength)("value",e.note()),l(2),g(" Characters: ",e.note().length.toLocaleString("en-US")," of ",e.maxLength.toLocaleString("en-US")," "))},dependencies:[p],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&x(t,[{type:f,args:[{selector:"app-docs-textarea-example-en",standalone:!0,imports:[p],host:{lang:"en",dir:"ltr"},template:`
    <label>
      Order note
      <textarea app-input rows="3" aria-describedby="baft-docs-angular-note-count"
        style="box-sizing: border-box" [maxLength]="maxLength" [value]="note()"
        (input)="updateNote($event)"></textarea>
    </label>
    <p id="baft-docs-angular-note-count" role="status">
      Characters: {{ note().length.toLocaleString('en-US') }} of {{ maxLength.toLocaleString('en-US') }}
    </p>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&_(t,{className:"TextareaEnglishExampleComponent",filePath:"examples/docs-forms/textarea.en.component.ts",lineNumber:22});export{t as TextareaEnglishExampleComponent};
