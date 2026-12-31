import{e as m,bt as p,R as d,h as c,aJ as u}from"./exact-amount.directive-B-xzPC1-.js";import{f as _,h as s,k as l,m as r,G as f,o as g,p as o,H as y,q as h,u as b,a as C,y as S,z as v,F as x,t as K}from"./_dom_renderer-chunk-CD_ZKNXk.js";function M(n,i){if(n&1&&(s(0,"bdi",3),l(1),r()),n&2){const e=x();o(),K(e.destinationKeys.value.join(", "))}}function E(n,i){n&1&&l(0," None ")}class t{destinations=[{key:"rasht",label:"Rasht",group:"North"},{key:"sari",label:"Sari",group:"North"},{key:"tehran",label:"Tehran",group:"Central"},{key:"isfahan",label:"Isfahan",group:"Central"},{key:"qom",label:"Qom",group:"Central",disabled:!0}];destinationKeys=new m([],{nonNullable:!0});static ɵfac=function(e){return new(e||t)};static ɵcmp=_({type:t,selectors:[["app-multi-select-example-en"]],decls:8,vars:4,consts:[["dir","ltr","lang","en"],["locale","en","label","Shipping destinations",3,"options","formControl"],["role","status"],["dir","ltr"]],template:function(e,a){e&1&&(s(0,"div",0)(1,"p"),l(2,"Search by city or region. Qom cannot be selected in this example."),r(),f(3,"baft-multi-select",1),s(4,"p",2),l(5),g(6,M,2,1,"bdi",3)(7,E,1,0),r()()),e&2&&(o(3),y("options",a.destinations)("formControl",a.destinationKeys),o(2),h(" Selected destinations: ",a.destinationKeys.value.length.toLocaleString("en-US"),". Keys: "),o(),b(a.destinationKeys.value.length?6:7))},dependencies:[p,d,c,u],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&C(t,[{type:S,args:[{selector:"app-multi-select-example-en",standalone:!0,imports:[p,d],template:`
    <div dir="ltr" lang="en">
      <p>Search by city or region. Qom cannot be selected in this example.</p>
      <baft-multi-select locale="en" label="Shipping destinations" [options]="destinations" [formControl]="destinationKeys" />
      <p role="status">
        Selected destinations: {{ destinationKeys.value.length.toLocaleString('en-US') }}. Keys:
        @if (destinationKeys.value.length) {
          <bdi dir="ltr">{{ destinationKeys.value.join(', ') }}</bdi>
        } @else { None }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&v(t,{className:"MultiSelectEnglishExampleComponent",filePath:"examples/docs-forms/multi-select.en.component.ts",lineNumber:23});export{t as MultiSelectEnglishExampleComponent};
