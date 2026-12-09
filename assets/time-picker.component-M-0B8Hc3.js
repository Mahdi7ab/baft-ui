import{F as C,y as m,R as p,t as c,u as d}from"./exact-amount.directive-DsiAmuzb.js";import{ɵ as _,a as o,c as u,d as n,k as f,r as A,f as l,e as F,u as v,h as k,C as g,i as x,t as E}from"./_dom_renderer-chunk-D3pxycAf.js";function b(t,a){t&1&&(u(0," مقدار مدل: "),o(1,"bdi",3),u(2),n()),t&2&&(l(2),E(a))}function D(t,a){t&1&&(u(0," ساعتی انتخاب نشده است ("),o(1,"code",3),u(2,"null"),n(),u(3,"). "))}class e{time=new C("09:30");static ɵfac=function(i){return new(i||e)};static ɵcmp=_({type:e,selectors:[["app-time-picker-example"]],decls:7,vars:2,consts:[["lang","fa","dir","rtl"],["label","ساعت تحویل",3,"formControl"],["role","status"],["dir","ltr"]],template:function(i,r){if(i&1&&(o(0,"div",0)(1,"p"),u(2,"ساعت و دقیقهٔ تحویل را در قالب ۲۴ ساعته انتخاب کنید. برای پاک‌کردن، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید."),n(),f(3,"baft-time-picker",1),o(4,"p",2),A(5,b,3,1)(6,D,4,0),n()()),i&2){let s;l(3),F("formControl",r.time),l(2),v((s=r.time.value)?5:6,s)}},dependencies:[m,p,c,d],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&k(e,[{type:g,args:[{selector:"app-time-picker-example",standalone:!0,imports:[m,p],template:`
    <div lang="fa" dir="rtl">
      <p>ساعت و دقیقهٔ تحویل را در قالب ۲۴ ساعته انتخاب کنید. برای پاک‌کردن، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>
      <baft-time-picker label="ساعت تحویل" [formControl]="time" />
      <p role="status">
        @if (time.value; as value) {
          مقدار مدل: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          ساعتی انتخاب نشده است (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&x(e,{className:"TimePickerExampleComponent",filePath:"examples/docs-editing/time-picker.component.ts",lineNumber:24});export{e as TimePickerExampleComponent};
