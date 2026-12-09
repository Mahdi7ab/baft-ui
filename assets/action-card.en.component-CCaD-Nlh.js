import{s as r,d as i,f as d,h as n,B as p,k as s,A as l,n as m,P as u,a as h,r as f,t as v}from"./_dom_renderer-chunk-CbJWs_D5.js";import{z as c}from"./exact-amount.directive-By-NOZIr.js";const g=new Intl.NumberFormat("en-US");class e{checks=r(0,...ngDevMode?[{debugName:"checks"}]:[]);status=i(()=>this.checks()===0?"No check has been run yet.":`All three packages are ready. Checks run: ${g.format(this.checks())}`,...ngDevMode?[{debugName:"status"}]:[]);activate(){this.checks.update(a=>a+1)}static ɵfac=function(t){return new(t||e)};static ɵcmp=d({type:e,selectors:[["app-docs-action-card-demo"]],decls:4,vars:1,consts:[["lang","en","dir","ltr","data-example","action-card",2,"min-inline-size","0","overflow-wrap","anywhere","line-height","1.65"],["title","Check whether order 1042 is ready for afternoon pickup","description","Select this card to check three packages of paper. The check uses sample data: it does not book a courier or change the order status.","icon","",3,"activated"],["role","status",2,"margin","var(--ui-space-3) 0 0","color","var(--ui-text-muted)"]],template:function(t,o){t&1&&(n(0,"div",0)(1,"app-action-card",1),p("activated",function(){return o.activate()}),s(),n(2,"p",2),l(3),s()()),t&2&&(m(3),u(o.status()))},dependencies:[c],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&h(e,[{type:f,args:[{selector:"app-docs-action-card-demo",standalone:!0,imports:[c],template:`
    <div lang="en" dir="ltr" data-example="action-card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <app-action-card
        title="Check whether order 1042 is ready for afternoon pickup"
        description="Select this card to check three packages of paper. The check uses sample data: it does not book a courier or change the order status."
        icon=""
        (activated)="activate()"
      />
      <p role="status" style="margin: var(--ui-space-3) 0 0; color: var(--ui-text-muted)">{{ status() }}</p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&v(e,{className:"ActionCardDemo",filePath:"examples/docs-display/action-card.en.component.ts",lineNumber:23});export{e as ActionCardDemo};
