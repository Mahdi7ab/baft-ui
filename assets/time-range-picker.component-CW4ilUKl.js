import{e as u,aF as d,R as c,h as f,aw as _}from"./exact-amount.directive-CvmfXmQG.js";import{f as g,h as a,G as C,o as v,m as l,p as r,H as b,u as x,a as k,y as T,z as y,k as i,t as p}from"./_dom_renderer-chunk-B9S79-rk.js";function R(n,o){if(n&1&&(a(0,"bdi",3),i(1),l(),i(2," – "),a(3,"bdi",3),i(4),l()),n&2){const e=o;r(),p(e.from),r(3),p(e.to)}}function D(n,o){n&1&&(a(0,"code",3),i(1,"null"),l())}class t{range=new u({from:"09:00",to:"17:00"});static ɵfac=function(e){return new(e||t)};static ɵcmp=g({type:t,selectors:[["app-time-range-picker-example"]],decls:5,vars:2,consts:[["lang","fa","dir","rtl"],["label","بازهٔ کاری","clearable","","min","08:00","max","20:00",3,"formControl"],["role","status"],["dir","ltr"]],template:function(e,m){if(e&1&&(a(0,"div",0),C(1,"baft-time-range-picker",1),a(2,"p",2),v(3,R,5,2)(4,D,2,0,"code",3),l()()),e&2){let s;r(),b("formControl",m.range),r(2),x((s=m.range.value)?3:4,s)}},dependencies:[d,c,f,_],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&k(t,[{type:T,args:[{selector:"app-time-range-picker-example",standalone:!0,imports:[d,c],template:`
    <div lang="fa" dir="rtl">
      <baft-time-range-picker label="بازهٔ کاری" clearable
        min="08:00" max="20:00" [formControl]="range" />
      <p role="status">
        @if (range.value; as value) {
          <bdi dir="ltr">{{ value.from }}</bdi> – <bdi dir="ltr">{{ value.to }}</bdi>
        } @else {
          <code dir="ltr">null</code>
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&y(t,{className:"TimeRangePickerExampleComponent",filePath:"examples/docs-editing/time-range-picker.component.ts",lineNumber:23});export{t as TimeRangePickerExampleComponent};
