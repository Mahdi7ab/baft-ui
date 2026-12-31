import{e as C,aE as m,R as c,N as v,g as f,h as g,aw as F,o as d}from"./exact-amount.directive-CvmfXmQG.js";import{s as b,f as k,O as A,h as u,k as e,m as n,n as D,G as P,o as E,p as r,H as p,u as T,a as w,y as h,z as x,P as M,$ as y,Q as N,t as S}from"./_dom_renderer-chunk-B9S79-rk.js";function O(i,t){i&1&&(e(0," مقدار مدل: "),u(1,"bdi",10),e(2),n()),i&2&&(r(2),S(t))}function V(i,t){i&1&&(e(0," ساعتی انتخاب نشده است ("),u(1,"code",10),e(2,"null"),n(),e(3,"). "))}class a{presentation=b("responsive",...ngDevMode?[{debugName:"presentation"}]:[]);setPresentation(t){(t==="responsive"||t==="dropdown"||t==="modal"||t==="inline")&&this.presentation.set(t)}time=new C("09:30");static ɵfac=function(l){return new(l||a)};static ɵcmp=k({type:a,selectors:[["app-time-picker-example"]],decls:20,vars:4,consts:[["mode",""],["lang","fa","dir","rtl"],[1,"ref-docs-calendar-setting"],["app-select","",3,"change","value"],["value","responsive"],["value","dropdown"],["value","modal"],["value","inline"],["clearable","","label","ساعت تحویل",3,"presentation","formControl"],["role","status"],["dir","ltr"]],template:function(l,o){if(l&1){const s=A();u(0,"div",1)(1,"p"),e(2,"ساعت و دقیقه را انتخاب کنید و تأیید را بزنید."),n(),u(3,"div",2)(4,"label"),e(5,"نحوهٔ باز شدن "),u(6,"select",3,0),D("change",function(){M(s);const _=y(7);return N(o.setPresentation(_.value))}),u(8,"option",4),e(9,"واکنش‌گرا"),n(),u(10,"option",5),e(11,"بازشو کنار فیلد"),n(),u(12,"option",6),e(13,"مودال"),n(),u(14,"option",7),e(15,"داخل صفحه"),n()()()(),P(16,"baft-time-picker",8),u(17,"p",9),E(18,O,3,1)(19,V,4,0),n()()}if(l&2){let s;r(6),p("value",o.presentation()),r(10),p("presentation",o.presentation())("formControl",o.time),r(2),T((s=o.time.value)?18:19,s)}},dependencies:[m,c,v,f,g,F,d],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&w(a,[{type:h,args:[{selector:"app-time-picker-example",standalone:!0,imports:[m,c,d],template:`
    <div lang="fa" dir="rtl">
      <p>ساعت و دقیقه را انتخاب کنید و تأیید را بزنید.</p>
      <div class="ref-docs-calendar-setting">
        <label>نحوهٔ باز شدن
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">
            <option value="responsive">واکنش‌گرا</option>
            <option value="dropdown">بازشو کنار فیلد</option>
            <option value="modal">مودال</option>
            <option value="inline">داخل صفحه</option>
          </select>
        </label>
      </div>
      <baft-time-picker clearable [presentation]="presentation()" label="ساعت تحویل" [formControl]="time" />
      <p role="status">
        @if (time.value; as value) {
          مقدار مدل: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          ساعتی انتخاب نشده است (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&x(a,{className:"TimePickerExampleComponent",filePath:"examples/docs-editing/time-picker.component.ts",lineNumber:34});export{a as TimePickerExampleComponent};
