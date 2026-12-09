import{a as _,aj as d,R as c,f as u,X as f}from"./exact-amount.directive-By-NOZIr.js";import{s as y,f as h,h as i,A as l,k as s,B as C,j as v,n as p,O as g,o as b,a as k,r as x,t as E,y as D,_ as F,P as K}from"./_dom_renderer-chunk-CbJWs_D5.js";function M(o,a){if(o&1&&(l(0),i(1,"bdi",3),l(2),s()),o&2){const e=a,t=D();F(" Selected destination: ",e.label," (",e.province," Province). Key: "),p(2),K(t.destinationKey.value)}}function S(o,a){o&1&&l(0," No destination selected. ")}class n{destinations=[{key:"tehran",label:"Tehran",province:"Tehran"},{key:"rasht",label:"Rasht",province:"Gilan"},{key:"shiraz",label:"Shiraz",province:"Fars"}];destinationKey=new _(null);destination=y(null,...ngDevMode?[{debugName:"destination"}]:[]);static ɵfac=function(e){return new(e||n)};static ɵcmp=h({type:n,selectors:[["app-lookup-example-en"]],decls:7,vars:3,consts:[["dir","ltr","lang","en"],["locale","en","label","Find a destination",3,"entityChange","options","formControl"],["role","status"],["dir","ltr"]],template:function(e,t){if(e&1&&(i(0,"div",0)(1,"p"),l(2,"Search for a city, then select it from the list."),s(),i(3,"baft-lookup",1),C("entityChange",function(m){return t.destination.set(m)}),s(),i(4,"p",2),v(5,M,3,3)(6,S,1,0),s()()),e&2){let r;p(3),g("options",t.destinations)("formControl",t.destinationKey),p(2),b((r=t.destination())?5:6,r)}},dependencies:[d,c,u,f],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&k(n,[{type:x,args:[{selector:"app-lookup-example-en",standalone:!0,imports:[d,c],template:`
    <div dir="ltr" lang="en">
      <p>Search for a city, then select it from the list.</p>
      <baft-lookup locale="en"
        label="Find a destination"
        [options]="destinations"
        [formControl]="destinationKey"
        (entityChange)="destination.set($event)"
      />
      <p role="status">
        @if (destination(); as entity) {
          Selected destination: {{ entity.label }} ({{ entity.province }} Province). Key: <bdi dir="ltr">{{ destinationKey.value }}</bdi>
        } @else { No destination selected. }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&E(n,{className:"LookupEnglishExampleComponent",filePath:"examples/docs-forms/lookup.en.component.ts",lineNumber:31});export{n as LookupEnglishExampleComponent};
