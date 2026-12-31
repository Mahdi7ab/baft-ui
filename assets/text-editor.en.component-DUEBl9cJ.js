import{t as c}from"./rxjs-interop-DuvXLhYy.js";import{e as u,aR as d,R as m,h as f,aJ as g}from"./exact-amount.directive-B-xzPC1-.js";import{f as _,h as n,G as b,k as s,m as r,o as C,p as i,H as h,u as x,a as v,y as w,z as y,t as E}from"./_dom_renderer-chunk-CD_ZKNXk.js";function T(t,o){t&1&&(n(0,"pre",3)(1,"code"),s(2),r()()),t&2&&(i(2),E(o))}function D(t,o){t&1&&(n(0,"p"),s(1,"The output is empty."),r())}const M="<p>Delivery is scheduled for <strong>the morning</strong>.</p>",R={toolbar:"Text formatting",bold:"Bold",italic:"Italic",link:"Insert or edit link",table:"Insert table",url:"URL",apply:"Apply",cancel:"Cancel",invalidUrl:"Enter a valid, supported URL.",addRow:"Add row",addColumn:"Add column",deleteRow:"Delete row",deleteColumn:"Delete column",deleteTable:"Delete table"};class e{labels=R;toolbar=["bold","italic","link","table"];note=new u(M,{nonNullable:!0});html=c(this.note.valueChanges,{initialValue:this.note.value});static ɵfac=function(a){return new(a||e)};static ɵcmp=_({type:e,selectors:[["app-text-editor-example-en"]],decls:7,vars:5,consts:[["dir","ltr","lang","en"],["label","Order note","dir","ltr",3,"labels","toolbar","showCharacterCount","formControl"],[2,"margin-inline","0"],["dir","ltr",2,"white-space","pre-wrap","overflow-wrap","anywhere","text-align","start"]],template:function(a,l){if(a&1&&(n(0,"div",0),b(1,"baft-text-editor",1),n(2,"figure",2)(3,"figcaption"),s(4,"HTML output"),r(),C(5,T,3,1,"pre",3)(6,D,2,0,"p"),r()()),a&2){let p;i(),h("labels",l.labels)("toolbar",l.toolbar)("showCharacterCount",!1)("formControl",l.note),i(4),x((p=l.html())?5:6,p)}},dependencies:[d,m,f,g],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&v(e,[{type:w,args:[{selector:"app-text-editor-example-en",standalone:!0,imports:[d,m],template:`
    <div dir="ltr" lang="en">
      <baft-text-editor
        label="Order note"
        [labels]="labels"
        dir="ltr"
        [toolbar]="toolbar"
        [showCharacterCount]="false"
        [formControl]="note"
      />
      <figure style="margin-inline: 0">
        <figcaption>HTML output</figcaption>
        @if (html(); as value) {
          <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere; text-align: start"><code>{{ value }}</code></pre>
        } @else {
          <p>The output is empty.</p>
        }
      </figure>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&y(e,{className:"TextEditorEnglishExampleComponent",filePath:"examples/docs-editing/text-editor.en.component.ts",lineNumber:41});export{e as TextEditorEnglishExampleComponent};
