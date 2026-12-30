import{s as C,J as d,f as r,h as a,n as p,k as n,m as s,p as m,q as g,a as c,y as F,z as f}from"./_dom_renderer-chunk-BDgSXz_Y.js";import{U as o,a3 as i}from"./exact-amount.directive-Bs1x72lJ.js";const h=new Intl.NumberFormat("fa-IR");class u{reads=C(0,...ngDevMode?[{debugName:"reads"}]:[]);readCount=d(()=>h.format(this.reads()),...ngDevMode?[{debugName:"readCount"}]:[]);readReport(){this.reads.update(t=>t+1)}static ɵfac=function(e){return new(e||u)};static ɵcmp=r({type:u,selectors:[["app-docs-widget-shell-demo"]],decls:8,vars:1,consts:[["lang","fa","dir","rtl","data-example","widget-shell",2,"min-inline-size","0","overflow-wrap","anywhere","line-height","1.65"],["title","گزارش آماده‌سازی مرسوله‌ها برای تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران","subtitle","در این گزارش آزمایشی، بسته‌های آمادهٔ تحویل و بسته‌های منتظر بازبینی جداگانه نشان داده می‌شوند تا تیم ارسال پیش از رسیدن پیک بداند کدام مرسوله‌ها هنوز به پیگیری نیاز دارند."],["widget-actions","","app-button","","variant","secondary","size","lg",3,"click"],[2,"margin","0"],["widget-footer","","role","status",2,"margin","0","color","var(--ui-text-muted)","font-size","0.875rem"]],template:function(e,l){e&1&&(a(0,"div",0)(1,"app-widget-shell",1)(2,"button",2),p("click",function(){return l.readReport()}),n(3,"بازخوانی گزارش نمونه"),s(),a(4,"p",3),n(5,"۳ بسته آمادهٔ تحویل‌اند و ۲ بسته هنوز به بازبینی برچسب مقصد نیاز دارند."),s(),a(6,"p",4),n(7),s()()()),e&2&&(m(7),g(" تعداد بازخوانی‌های محلی: ",l.readCount()," "))},dependencies:[o,i],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&c(u,[{type:F,args:[{selector:"app-docs-widget-shell-demo",standalone:!0,imports:[o,i],template:`
    <div lang="fa" dir="rtl" data-example="widget-shell" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <app-widget-shell
        title="گزارش آماده‌سازی مرسوله‌ها برای تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران"
        subtitle="در این گزارش آزمایشی، بسته‌های آمادهٔ تحویل و بسته‌های منتظر بازبینی جداگانه نشان داده می‌شوند تا تیم ارسال پیش از رسیدن پیک بداند کدام مرسوله‌ها هنوز به پیگیری نیاز دارند."
      >
        <button widget-actions app-button variant="secondary" size="lg" (click)="readReport()">بازخوانی گزارش نمونه</button>
        <p style="margin: 0">۳ بسته آمادهٔ تحویل‌اند و ۲ بسته هنوز به بازبینی برچسب مقصد نیاز دارند.</p>
        <p widget-footer role="status" style="margin: 0; color: var(--ui-text-muted); font-size: 0.875rem">
          تعداد بازخوانی‌های محلی: {{ readCount() }}
        </p>
      </app-widget-shell>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&f(u,{className:"WidgetShellDemo",filePath:"examples/docs-display/widget-shell.component.ts",lineNumber:26});export{u as WidgetShellDemo};
