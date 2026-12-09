import{s as c,d as f,f as y,z as T,h as u,A as a,B as r,k as t,j as D,n as l,O as d,o as k,a as w,r as A,t as F,F as _,X as h,G as v,aG as M}from"./_dom_renderer-chunk-CbJWs_D5.js";import{t as g,o as b}from"./exact-amount.directive-By-NOZIr.js";function P(s,i){if(s&1&&(a(0," آخرین نقطهٔ فعال‌شده: "),u(1,"bdi"),a(2),t()),s&2){const o=i;l(2),M("",o.category," · ",o.series,": ",o.formattedValue)}}function E(s,i){s&1&&a(0," برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید. ")}function N(s,i){s&1&&a(0," انتخاب نقطه خاموش است. ")}class C{categories=["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور"];series=[{label:"ثبت‌شده",values:[24,32,28,41,36,48]},{label:"ارسال‌شده",values:[18,23,25,31,29,42]}];type=c("column",...ngDevMode?[{debugName:"type"}]:[]);showTooltip=c(!0,...ngDevMode?[{debugName:"showTooltip"}]:[]);interactive=c(!0,...ngDevMode?[{debugName:"interactive"}]:[]);animated=c(!0,...ngDevMode?[{debugName:"animated"}]:[]);lastPoint=c(void 0,...ngDevMode?[{debugName:"lastPoint"}]:[]);label=f(()=>["pie","donut"].includes(this.type())?"سهم هر ماه از سفارش‌های ثبت‌شده":"سفارش‌های نیمهٔ اول سال",...ngDevMode?[{debugName:"label"}]:[]);setType(i){this.lastPoint.set(void 0),this.type.set(i.target.value)}static ɵfac=function(o){return new(o||C)};static ɵcmp=y({type:C,selectors:[["app-docs-chart-demo"]],decls:36,vars:12,consts:[["tooltip",""],["points",""],["motion",""],["lang","fa","dir","rtl","data-example","chart"],["app-select","",3,"change","value"],["value","column"],["value","bar"],["value","line"],["value","area"],["value","pie"],["value","donut"],["type","checkbox",3,"change","checked"],["description","دادهٔ آزمایشی · تعداد سفارش",3,"pointClick","label","categories","series","type","showTooltip","interactive","animated"],["role","status"]],template:function(o,e){if(o&1){const p=T();u(0,"div",3)(1,"label"),a(2," نوع نمودار "),u(3,"select",4),r("change",function(n){return e.setType(n)}),u(4,"option",5),a(5,"ستونی"),t(),u(6,"option",6),a(7,"میله‌ای افقی"),t(),u(8,"option",7),a(9,"خطی"),t(),u(10,"option",8),a(11,"مساحتی"),t(),u(12,"option",9),a(13,"دایره‌ای"),t(),u(14,"option",10),a(15,"دونات"),t()()(),u(16,"fieldset")(17,"legend"),a(18,"رفتار نمودار"),t(),u(19,"label")(20,"input",11,0),r("change",function(){_(p);const n=h(21);return v(e.showTooltip.set(n.checked))}),t(),a(22," نمایش جزئیات با نشانگر"),t(),u(23,"label")(24,"input",11,1),r("change",function(){_(p);const n=h(25);return e.interactive.set(n.checked),v(e.lastPoint.set(void 0))}),t(),a(26," انتخاب نقطه"),t(),u(27,"label")(28,"input",11,2),r("change",function(){_(p);const n=h(29);return v(e.animated.set(n.checked))}),t(),a(30," انیمیشن"),t()(),u(31,"baft-chart",12),r("pointClick",function(n){return e.lastPoint.set(n)}),t(),u(32,"p",13),D(33,P,3,3)(34,E,1,0)(35,N,1,0),t()()}if(o&2){let p;l(3),d("value",e.type()),l(17),d("checked",e.showTooltip()),l(4),d("checked",e.interactive()),l(4),d("checked",e.animated()),l(3),d("label",e.label())("categories",e.categories)("series",e.series)("type",e.type())("showTooltip",e.showTooltip())("interactive",e.interactive())("animated",e.animated()),l(2),k((p=e.lastPoint())?33:e.interactive()?34:35,p)}},dependencies:[g,b],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&w(C,[{type:A,args:[{selector:"app-docs-chart-demo",standalone:!0,imports:[g,b],template:`
    <div lang="fa" dir="rtl" data-example="chart">
      <label>
        نوع نمودار
        <select app-select [value]="type()" (change)="setType($event)">
          <option value="column">ستونی</option>
          <option value="bar">میله‌ای افقی</option>
          <option value="line">خطی</option>
          <option value="area">مساحتی</option>
          <option value="pie">دایره‌ای</option>
          <option value="donut">دونات</option>
        </select>
      </label>
      <fieldset>
        <legend>رفتار نمودار</legend>
        <label><input #tooltip type="checkbox" [checked]="showTooltip()" (change)="showTooltip.set(tooltip.checked)" /> نمایش جزئیات با نشانگر</label>
        <label><input #points type="checkbox" [checked]="interactive()" (change)="interactive.set(points.checked); lastPoint.set(undefined)" /> انتخاب نقطه</label>
        <label><input #motion type="checkbox" [checked]="animated()" (change)="animated.set(motion.checked)" /> انیمیشن</label>
      </fieldset>
      <baft-chart [label]="label()" description="دادهٔ آزمایشی · تعداد سفارش"
        [categories]="categories" [series]="series" [type]="type()" [showTooltip]="showTooltip()"
        [interactive]="interactive()" [animated]="animated()" (pointClick)="lastPoint.set($event)" />
      <p role="status">
        @if (lastPoint(); as point) {
          آخرین نقطهٔ فعال‌شده: <bdi>{{point.category}} · {{point.series}}: {{point.formattedValue}}</bdi>
        } @else if (interactive()) {
          برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید.
        } @else { انتخاب نقطه خاموش است. }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&F(C,{className:"ChartDemoComponent",filePath:"examples/docs-display/chart.component.ts",lineNumber:41});export{C as ChartDemoComponent};
