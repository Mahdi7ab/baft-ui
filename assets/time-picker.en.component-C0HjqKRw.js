import{F as d,y as p,R as c,t as u,u as _}from"./exact-amount.directive-DsiAmuzb.js";import{ɵ as f,a as l,c as e,d as a,k as v,r as h,f as r,e as C,u as g,h as k,C as b,i as y,t as x}from"./_dom_renderer-chunk-D3pxycAf.js";function T(i,o){i&1&&(e(0," Model value: "),l(1,"bdi",3),e(2),a()),i&2&&(r(2),x(o))}function E(i,o){i&1&&(e(0," No time selected ("),l(1,"code",3),e(2,"null"),a(),e(3,"). "))}class t{time=new d("09:30");static ɵfac=function(n){return new(n||t)};static ɵcmp=f({type:t,selectors:[["app-time-picker-example-en"]],decls:7,vars:2,consts:[["lang","en","dir","ltr"],["locale","en","label","Delivery time",3,"formControl"],["role","status"],["dir","ltr"]],template:function(n,s){if(n&1&&(l(0,"div",0)(1,"p"),e(2,"Choose the delivery hour and minute in 24-hour format. To clear the time, select the blank option in either list."),a(),v(3,"baft-time-picker",1),l(4,"p",2),h(5,T,3,1)(6,E,4,0),a()()),n&2){let m;r(3),C("formControl",s.time),r(2),g((m=s.time.value)?5:6,m)}},dependencies:[p,c,u,_],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&k(t,[{type:b,args:[{selector:"app-time-picker-example-en",standalone:!0,imports:[p,c],template:`
    <div lang="en" dir="ltr">
      <p>Choose the delivery hour and minute in 24-hour format. To clear the time, select the blank option in either list.</p>
      <baft-time-picker locale="en" label="Delivery time" [formControl]="time" />
      <p role="status">
        @if (time.value; as value) {
          Model value: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          No time selected (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&y(t,{className:"TimePickerEnglishExampleComponent",filePath:"examples/docs-editing/time-picker.en.component.ts",lineNumber:24});export{t as TimePickerEnglishExampleComponent};
