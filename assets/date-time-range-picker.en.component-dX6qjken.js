import{e as g,ad as p,R as c,h as _,aa as f}from"./exact-amount.directive-DOyq8uQ9.js";import{f as u,h as a,G as v,o as C,m as l,p as r,H as b,u as k,a as x,y as D,z as T,k as i,t as d}from"./_dom_renderer-chunk-BDgSXz_Y.js";function E(t,o){if(t&1&&(a(0,"bdi",3),i(1),l(),i(2," – "),a(3,"bdi",3),i(4),l()),t&2){const e=o;r(),d(e.from),r(3),d(e.to)}}function h(t,o){t&1&&(a(0,"code",3),i(1,"null"),l())}class n{range=new g({from:"2025-03-21T09:00",to:"2025-03-21T17:00"});static ɵfac=function(e){return new(e||n)};static ɵcmp=u({type:n,selectors:[["app-date-time-range-picker-example-en"]],decls:5,vars:2,consts:[["lang","en","dir","ltr"],["locale","en","label","Booking window","calendar","gregorian","clearable","","min","2025-03-20","max","2025-03-26",3,"formControl"],["role","status"],["dir","ltr"]],template:function(e,s){if(e&1&&(a(0,"div",0),v(1,"baft-date-time-range-picker",1),a(2,"p",2),C(3,E,5,2)(4,h,2,0,"code",3),l()()),e&2){let m;r(),b("formControl",s.range),r(2),k((m=s.range.value)?3:4,m)}},dependencies:[p,c,_,f],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&x(n,[{type:D,args:[{selector:"app-date-time-range-picker-example-en",standalone:!0,imports:[p,c],template:`
    <div lang="en" dir="ltr">
      <baft-date-time-range-picker locale="en" label="Booking window" calendar="gregorian" clearable
        min="2025-03-20" max="2025-03-26" [formControl]="range" />
      <p role="status">
        @if (range.value; as value) {
          <bdi dir="ltr">{{ value.from }}</bdi> – <bdi dir="ltr">{{ value.to }}</bdi>
        } @else {
          <code dir="ltr">null</code>
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&T(n,{className:"DateTimeRangePickerExampleEnglishComponent",filePath:"examples/docs-editing/date-time-range-picker.en.component.ts",lineNumber:23});export{n as DateTimeRangePickerExampleEnglishComponent};
