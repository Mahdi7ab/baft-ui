import{s as c,J as g,f as k,O as y,h as u,k as a,n as r,m as t,o as T,p as s,H as d,u as D,a as A,y as w,z as F,P as h,$ as _,Q as v,aL as M}from"./_dom_renderer-chunk-C2RZVBWo.js";import{t as b,o as f}from"./exact-amount.directive-DIpGNTPa.js";function E(l,i){if(l&1&&(a(0," آخرین نقطهٔ فعال‌شده: "),u(1,"bdi"),a(2),t()),l&2){const n=i;s(2),M("",n.category," · ",n.series,": ",n.formattedValue)}}function P(l,i){l&1&&a(0," برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید. ")}function N(l,i){l&1&&a(0," انتخاب نقطه خاموش است. ")}class C{categories=["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور"];series=[{label:"ثبت‌شده",values:[24,32,28,41,36,48]},{label:"ارسال‌شده",values:[18,23,25,31,29,42]}];stackedSeries=[{label:"ارسال‌شده",values:[18,23,25,31,29,42]},{label:"در انتظار ارسال",values:[6,9,3,10,7,6]}];type=c("column",...ngDevMode?[{debugName:"type"}]:[]);stacked=g(()=>this.type()==="stacked-column"||this.type()==="stacked-bar",...ngDevMode?[{debugName:"stacked"}]:[]);showTooltip=c(!0,...ngDevMode?[{debugName:"showTooltip"}]:[]);interactive=c(!0,...ngDevMode?[{debugName:"interactive"}]:[]);animated=c(!0,...ngDevMode?[{debugName:"animated"}]:[]);lastPoint=c(void 0,...ngDevMode?[{debugName:"lastPoint"}]:[]);label=g(()=>["pie","donut"].includes(this.type())?"سهم هر ماه از سفارش‌های ثبت‌شده":"سفارش‌های نیمهٔ اول سال",...ngDevMode?[{debugName:"label"}]:[]);setType(i){this.lastPoint.set(void 0),this.type.set(i.target.value)}static ɵfac=function(n){return new(n||C)};static ɵcmp=k({type:C,selectors:[["app-docs-chart-demo"]],decls:42,vars:12,consts:[["tooltip",""],["points",""],["motion",""],["lang","fa","dir","rtl","data-example","chart",1,"ref-docs-chart-example"],["app-select","",3,"change","value"],["value","column"],["value","bar"],["value","line"],["value","area"],["value","stacked-column"],["value","stacked-bar"],["value","step"],["value","pie"],["value","donut"],[1,"ref-docs-chart-controls"],["type","checkbox",3,"change","checked"],["description","دادهٔ آزمایشی · تعداد سفارش",3,"pointClick","label","categories","series","type","showTooltip","interactive","animated"],["role","status",1,"ref-docs-chart-status"]],template:function(n,e){if(n&1){const p=y();u(0,"div",3)(1,"label"),a(2," نوع نمودار "),u(3,"select",4),r("change",function(o){return e.setType(o)}),u(4,"option",5),a(5,"ستونی"),t(),u(6,"option",6),a(7,"میله‌ای افقی"),t(),u(8,"option",7),a(9,"خطی"),t(),u(10,"option",8),a(11,"مساحتی"),t(),u(12,"option",9),a(13,"ستونی انباشته"),t(),u(14,"option",10),a(15,"میله‌ای افقی انباشته"),t(),u(16,"option",11),a(17,"خطی پله‌ای"),t(),u(18,"option",12),a(19,"دایره‌ای"),t(),u(20,"option",13),a(21,"دونات"),t()()(),u(22,"fieldset",14)(23,"legend"),a(24,"رفتار نمودار"),t(),u(25,"label")(26,"input",15,0),r("change",function(){h(p);const o=_(27);return v(e.showTooltip.set(o.checked))}),t(),a(28," نمایش جزئیات با نشانگر"),t(),u(29,"label")(30,"input",15,1),r("change",function(){h(p);const o=_(31);return e.interactive.set(o.checked),v(e.lastPoint.set(void 0))}),t(),a(32," انتخاب نقطه"),t(),u(33,"label")(34,"input",15,2),r("change",function(){h(p);const o=_(35);return v(e.animated.set(o.checked))}),t(),a(36," انیمیشن"),t()(),u(37,"baft-chart",16),r("pointClick",function(o){return e.lastPoint.set(o)}),t(),u(38,"p",17),T(39,E,3,3)(40,P,1,0)(41,N,1,0),t()()}if(n&2){let p;s(3),d("value",e.type()),s(23),d("checked",e.showTooltip()),s(4),d("checked",e.interactive()),s(4),d("checked",e.animated()),s(3),d("label",e.label())("categories",e.categories)("series",e.stacked()?e.stackedSeries:e.series)("type",e.type())("showTooltip",e.showTooltip())("interactive",e.interactive())("animated",e.animated()),s(2),D((p=e.lastPoint())?39:e.interactive()?40:41,p)}},dependencies:[b,f],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&A(C,[{type:w,args:[{selector:"app-docs-chart-demo",standalone:!0,imports:[b,f],template:`
    <div class="ref-docs-chart-example" lang="fa" dir="rtl" data-example="chart">
      <label>
        نوع نمودار
        <select app-select [value]="type()" (change)="setType($event)">
          <option value="column">ستونی</option>
          <option value="bar">میله‌ای افقی</option>
          <option value="line">خطی</option>
          <option value="area">مساحتی</option>
          <option value="stacked-column">ستونی انباشته</option>
          <option value="stacked-bar">میله‌ای افقی انباشته</option>
          <option value="step">خطی پله‌ای</option>
          <option value="pie">دایره‌ای</option>
          <option value="donut">دونات</option>
        </select>
      </label>
      <fieldset class="ref-docs-chart-controls">
        <legend>رفتار نمودار</legend>
        <label><input #tooltip type="checkbox" [checked]="showTooltip()" (change)="showTooltip.set(tooltip.checked)" /> نمایش جزئیات با نشانگر</label>
        <label><input #points type="checkbox" [checked]="interactive()" (change)="interactive.set(points.checked); lastPoint.set(undefined)" /> انتخاب نقطه</label>
        <label><input #motion type="checkbox" [checked]="animated()" (change)="animated.set(motion.checked)" /> انیمیشن</label>
      </fieldset>
      <baft-chart [label]="label()" description="دادهٔ آزمایشی · تعداد سفارش"
        [categories]="categories" [series]="stacked() ? stackedSeries : series" [type]="type()" [showTooltip]="showTooltip()"
        [interactive]="interactive()" [animated]="animated()" (pointClick)="lastPoint.set($event)" />
      <p class="ref-docs-chart-status" role="status">
        @if (lastPoint(); as point) {
          آخرین نقطهٔ فعال‌شده: <bdi>{{point.category}} · {{point.series}}: {{point.formattedValue}}</bdi>
        } @else if (interactive()) {
          برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید.
        } @else { انتخاب نقطه خاموش است. }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&F(C,{className:"ChartDemoComponent",filePath:"examples/docs-display/chart.component.ts",lineNumber:44});export{C as ChartDemoComponent};
