import{e as v,af as m,R as c,N as f,g,h as C,aa as h,o as _}from"./exact-amount.directive-DOyq8uQ9.js";import{s as b,f as k,O as D,h as n,k as e,m as o,n as M,G as y,o as E,p,H as d,u as P,a as w,y as T,z as N,P as x,$ as S,Q as F,t as I}from"./_dom_renderer-chunk-BDgSXz_Y.js";function R(l,t){l&1&&(e(0," Model value: "),n(1,"bdi",10),e(2),o()),l&2&&(p(2),I(t))}function O(l,t){l&1&&(e(0," No time selected ("),n(1,"code",10),e(2,"null"),o(),e(3,"). "))}class i{presentation=b("responsive",...ngDevMode?[{debugName:"presentation"}]:[]);setPresentation(t){(t==="responsive"||t==="dropdown"||t==="modal"||t==="inline")&&this.presentation.set(t)}time=new v("09:30");static ɵfac=function(s){return new(s||i)};static ɵcmp=k({type:i,selectors:[["app-time-picker-example-en"]],decls:20,vars:4,consts:[["mode",""],["lang","en","dir","ltr"],[1,"ref-docs-calendar-setting"],["app-select","",3,"change","value"],["value","responsive"],["value","dropdown"],["value","modal"],["value","inline"],["clearable","","locale","en","label","Delivery time",3,"presentation","formControl"],["role","status"],["dir","ltr"]],template:function(s,a){if(s&1){const r=D();n(0,"div",1)(1,"p"),e(2,"Choose the hour and minute, then select Apply."),o(),n(3,"div",2)(4,"label"),e(5,"Calendar presentation "),n(6,"select",3,0),M("change",function(){x(r);const u=S(7);return F(a.setPresentation(u.value))}),n(8,"option",4),e(9,"Responsive"),o(),n(10,"option",5),e(11,"Dropdown"),o(),n(12,"option",6),e(13,"Modal"),o(),n(14,"option",7),e(15,"Inline"),o()()()(),y(16,"baft-time-picker",8),n(17,"p",9),E(18,R,3,1)(19,O,4,0),o()()}if(s&2){let r;p(6),d("value",a.presentation()),p(10),d("presentation",a.presentation())("formControl",a.time),p(2),P((r=a.time.value)?18:19,r)}},dependencies:[m,c,f,g,C,h,_],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&w(i,[{type:T,args:[{selector:"app-time-picker-example-en",standalone:!0,imports:[m,c,_],template:`
    <div lang="en" dir="ltr">
      <p>Choose the hour and minute, then select Apply.</p>
      <div class="ref-docs-calendar-setting">
        <label>Calendar presentation
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">
            <option value="responsive">Responsive</option>
            <option value="dropdown">Dropdown</option>
            <option value="modal">Modal</option>
            <option value="inline">Inline</option>
          </select>
        </label>
      </div>
      <baft-time-picker clearable [presentation]="presentation()" locale="en" label="Delivery time" [formControl]="time" />
      <p role="status">
        @if (time.value; as value) {
          Model value: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          No time selected (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&N(i,{className:"TimePickerEnglishExampleComponent",filePath:"examples/docs-editing/time-picker.en.component.ts",lineNumber:34});export{i as TimePickerEnglishExampleComponent};
