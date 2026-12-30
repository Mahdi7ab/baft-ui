import{e as g,ag as c,R as d,h as _,aa as u}from"./exact-amount.directive-DOyq8uQ9.js";import{f,h as a,G as v,o as C,m as i,p as r,H as b,u as k,a as x,y as h,z as E,k as l,t as p}from"./_dom_renderer-chunk-BDgSXz_Y.js";function T(t,o){if(t&1&&(a(0,"bdi",3),l(1),i(),l(2," – "),a(3,"bdi",3),l(4),i()),t&2){const e=o;r(),p(e.from),r(3),p(e.to)}}function y(t,o){t&1&&(a(0,"code",3),l(1,"null"),i())}class n{range=new g({from:"09:00",to:"17:00"});static ɵfac=function(e){return new(e||n)};static ɵcmp=f({type:n,selectors:[["app-time-range-picker-example-en"]],decls:5,vars:2,consts:[["lang","en","dir","ltr"],["locale","en","label","Working hours","clearable","","min","08:00","max","20:00",3,"formControl"],["role","status"],["dir","ltr"]],template:function(e,s){if(e&1&&(a(0,"div",0),v(1,"baft-time-range-picker",1),a(2,"p",2),C(3,T,5,2)(4,y,2,0,"code",3),i()()),e&2){let m;r(),b("formControl",s.range),r(2),k((m=s.range.value)?3:4,m)}},dependencies:[c,d,_,u],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&x(n,[{type:h,args:[{selector:"app-time-range-picker-example-en",standalone:!0,imports:[c,d],template:`
    <div lang="en" dir="ltr">
      <baft-time-range-picker locale="en" label="Working hours" clearable
        min="08:00" max="20:00" [formControl]="range" />
      <p role="status">
        @if (range.value; as value) {
          <bdi dir="ltr">{{ value.from }}</bdi> – <bdi dir="ltr">{{ value.to }}</bdi>
        } @else {
          <code dir="ltr">null</code>
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&E(n,{className:"TimeRangePickerExampleEnglishComponent",filePath:"examples/docs-editing/time-range-picker.en.component.ts",lineNumber:23});export{n as TimeRangePickerExampleEnglishComponent};
