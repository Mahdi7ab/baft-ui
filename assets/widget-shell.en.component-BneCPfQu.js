import{s as d,b5 as p,ɵ as c,a as s,b as h,c as r,d as n,f as m,g as u,h as g,C as f,i as w}from"./_dom_renderer-chunk-D3pxycAf.js";import{U as l,r as o}from"./exact-amount.directive-DsiAmuzb.js";const b=new Intl.NumberFormat("en-US");class e{reads=d(0,...ngDevMode?[{debugName:"reads"}]:[]);readCount=p(()=>b.format(this.reads()),...ngDevMode?[{debugName:"readCount"}]:[]);readReport(){this.reads.update(a=>a+1)}static ɵfac=function(t){return new(t||e)};static ɵcmp=c({type:e,selectors:[["app-docs-widget-shell-demo"]],decls:8,vars:1,consts:[["lang","en","dir","ltr","data-example","widget-shell",2,"min-inline-size","0","overflow-wrap","anywhere","line-height","1.65"],["title","Afternoon pickup readiness at the central Tehran warehouse","subtitle","This sample report shows which parcels are ready and which still need checking before the courier arrives."],["widget-actions","","app-button","","variant","secondary","size","lg",3,"click"],[2,"margin","0"],["widget-footer","","role","status",2,"margin","0","color","var(--ui-text-muted)","font-size","0.875rem"]],template:function(t,i){t&1&&(s(0,"div",0)(1,"app-widget-shell",1)(2,"button",2),h("click",function(){return i.readReport()}),r(3,"Refresh sample report"),n(),s(4,"p",3),r(5,"3 parcels are ready for pickup and 2 still need their destination labels checked."),n(),s(6,"p",4),r(7),n()()()),t&2&&(m(7),u(" Local refreshes: ",i.readCount()," "))},dependencies:[l,o],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&g(e,[{type:f,args:[{selector:"app-docs-widget-shell-demo",standalone:!0,imports:[l,o],template:`
    <div lang="en" dir="ltr" data-example="widget-shell" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <app-widget-shell
        title="Afternoon pickup readiness at the central Tehran warehouse"
        subtitle="This sample report shows which parcels are ready and which still need checking before the courier arrives."
      >
        <button widget-actions app-button variant="secondary" size="lg" (click)="readReport()">Refresh sample report</button>
        <p style="margin: 0">3 parcels are ready for pickup and 2 still need their destination labels checked.</p>
        <p widget-footer role="status" style="margin: 0; color: var(--ui-text-muted); font-size: 0.875rem">
          Local refreshes: {{ readCount() }}
        </p>
      </app-widget-shell>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&w(e,{className:"WidgetShellDemo",filePath:"examples/docs-display/widget-shell.en.component.ts",lineNumber:26});export{e as WidgetShellDemo};
