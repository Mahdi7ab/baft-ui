import{e as u,a7 as p,R as c,h as f,a4 as _}from"./exact-amount.directive-Bs1x72lJ.js";import{f as g,h as a,G as v,o as C,m as i,p as l,H as b,u as x,a as k,y as D,z as T,k as r,t as d}from"./_dom_renderer-chunk-BDgSXz_Y.js";function y(n,o){if(n&1&&(a(0,"bdi",3),r(1),i(),r(2," – "),a(3,"bdi",3),r(4),i()),n&2){const e=o;l(),d(e.from),l(3),d(e.to)}}function R(n,o){n&1&&(a(0,"code",3),r(1,"null"),i())}class t{range=new u({from:"2025-03-21T09:00",to:"2025-03-21T17:00"});static ɵfac=function(e){return new(e||t)};static ɵcmp=g({type:t,selectors:[["app-date-time-range-picker-example"]],decls:5,vars:2,consts:[["lang","fa","dir","rtl"],["label","بازهٔ رزرو","calendar","gregorian","clearable","","min","2025-03-20","max","2025-03-26",3,"formControl"],["role","status"],["dir","ltr"]],template:function(e,m){if(e&1&&(a(0,"div",0),v(1,"baft-date-time-range-picker",1),a(2,"p",2),C(3,y,5,2)(4,R,2,0,"code",3),i()()),e&2){let s;l(),b("formControl",m.range),l(2),x((s=m.range.value)?3:4,s)}},dependencies:[p,c,f,_],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&k(t,[{type:D,args:[{selector:"app-date-time-range-picker-example",standalone:!0,imports:[p,c],template:`
    <div lang="fa" dir="rtl">
      <baft-date-time-range-picker label="بازهٔ رزرو" calendar="gregorian" clearable
        min="2025-03-20" max="2025-03-26" [formControl]="range" />
      <p role="status">
        @if (range.value; as value) {
          <bdi dir="ltr">{{ value.from }}</bdi> – <bdi dir="ltr">{{ value.to }}</bdi>
        } @else {
          <code dir="ltr">null</code>
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&T(t,{className:"DateTimeRangePickerExampleComponent",filePath:"examples/docs-editing/date-time-range-picker.component.ts",lineNumber:23});export{t as DateTimeRangePickerExampleComponent};
