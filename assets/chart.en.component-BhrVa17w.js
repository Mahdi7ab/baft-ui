import{s as c,J as C,f as y,O as T,h as o,k as a,n as d,m as t,o as k,p as s,H as h,u as D,a as w,y as P,z as M,P as _,$ as f,Q as v,aL as S}from"./_dom_renderer-chunk-B3N5YBgk.js";import{t as b,o as g}from"./exact-amount.directive-c7NhbtHQ.js";function N(r,l){if(r&1&&(a(0," Last point activated: "),o(1,"bdi"),a(2),t()),r&2){const i=l;s(2),S("",i.category," · ",i.series,": ",i.formattedValue)}}function A(r,l){r&1&&a(0," To select a point, tap or click it, or press Tab to focus it and then press Enter. ")}function L(r,l){r&1&&a(0," Point selection is off. ")}class u{categories=["Farvardin","Ordibehesht","Khordad","Tir","Mordad","Shahrivar"];series=[{label:"Placed",values:[24,32,28,41,36,48]},{label:"Shipped",values:[18,23,25,31,29,42]}];type=c("column",...ngDevMode?[{debugName:"type"}]:[]);showTooltip=c(!0,...ngDevMode?[{debugName:"showTooltip"}]:[]);interactive=c(!0,...ngDevMode?[{debugName:"interactive"}]:[]);animated=c(!0,...ngDevMode?[{debugName:"animated"}]:[]);lastPoint=c(void 0,...ngDevMode?[{debugName:"lastPoint"}]:[]);label=C(()=>["pie","donut"].includes(this.type())?"Share of orders placed by month":"Orders in the first half of the Persian year",...ngDevMode?[{debugName:"label"}]:[]);setType(l){this.lastPoint.set(void 0),this.type.set(l.target.value)}static ɵfac=function(i){return new(i||u)};static ɵcmp=y({type:u,selectors:[["app-docs-chart-demo"]],decls:36,vars:12,consts:[["tooltip",""],["points",""],["motion",""],["lang","en","dir","ltr","data-example","chart",1,"ref-docs-chart-example"],["app-select","",3,"change","value"],["value","column"],["value","bar"],["value","line"],["value","area"],["value","pie"],["value","donut"],[1,"ref-docs-chart-controls"],["type","checkbox",3,"change","checked"],["locale","en-US","description","Sample data · Order count",3,"pointClick","label","categories","series","type","showTooltip","interactive","animated"],["role","status",1,"ref-docs-chart-status"]],template:function(i,e){if(i&1){const p=T();o(0,"div",3)(1,"label"),a(2," Chart type "),o(3,"select",4),d("change",function(n){return e.setType(n)}),o(4,"option",5),a(5,"Column"),t(),o(6,"option",6),a(7,"Horizontal bar"),t(),o(8,"option",7),a(9,"Line"),t(),o(10,"option",8),a(11,"Area"),t(),o(12,"option",9),a(13,"Pie"),t(),o(14,"option",10),a(15,"Donut"),t()()(),o(16,"fieldset",11)(17,"legend"),a(18,"Chart behavior"),t(),o(19,"label")(20,"input",12,0),d("change",function(){_(p);const n=f(21);return v(e.showTooltip.set(n.checked))}),t(),a(22," Show tooltips"),t(),o(23,"label")(24,"input",12,1),d("change",function(){_(p);const n=f(25);return e.interactive.set(n.checked),v(e.lastPoint.set(void 0))}),t(),a(26," Allow point selection"),t(),o(27,"label")(28,"input",12,2),d("change",function(){_(p);const n=f(29);return v(e.animated.set(n.checked))}),t(),a(30," Animate chart"),t()(),o(31,"baft-chart",13),d("pointClick",function(n){return e.lastPoint.set(n)}),t(),o(32,"p",14),k(33,N,3,3)(34,A,1,0)(35,L,1,0),t()()}if(i&2){let p;s(3),h("value",e.type()),s(17),h("checked",e.showTooltip()),s(4),h("checked",e.interactive()),s(4),h("checked",e.animated()),s(3),h("label",e.label())("categories",e.categories)("series",e.series)("type",e.type())("showTooltip",e.showTooltip())("interactive",e.interactive())("animated",e.animated()),s(2),D((p=e.lastPoint())?33:e.interactive()?34:35,p)}},dependencies:[b,g],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&w(u,[{type:P,args:[{selector:"app-docs-chart-demo",standalone:!0,imports:[b,g],template:`
    <div class="ref-docs-chart-example" lang="en" dir="ltr" data-example="chart">
      <label>
        Chart type
        <select app-select [value]="type()" (change)="setType($event)">
          <option value="column">Column</option>
          <option value="bar">Horizontal bar</option>
          <option value="line">Line</option>
          <option value="area">Area</option>
          <option value="pie">Pie</option>
          <option value="donut">Donut</option>
        </select>
      </label>
      <fieldset class="ref-docs-chart-controls">
        <legend>Chart behavior</legend>
        <label><input #tooltip type="checkbox" [checked]="showTooltip()" (change)="showTooltip.set(tooltip.checked)" /> Show tooltips</label>
        <label><input #points type="checkbox" [checked]="interactive()" (change)="interactive.set(points.checked); lastPoint.set(undefined)" /> Allow point selection</label>
        <label><input #motion type="checkbox" [checked]="animated()" (change)="animated.set(motion.checked)" /> Animate chart</label>
      </fieldset>
      <baft-chart [label]="label()" locale="en-US" description="Sample data · Order count"
        [categories]="categories" [series]="series" [type]="type()" [showTooltip]="showTooltip()"
        [interactive]="interactive()" [animated]="animated()" (pointClick)="lastPoint.set($event)" />
      <p class="ref-docs-chart-status" role="status">
        @if (lastPoint(); as point) {
          Last point activated: <bdi>{{point.category}} · {{point.series}}: {{point.formattedValue}}</bdi>
        } @else if (interactive()) {
          To select a point, tap or click it, or press Tab to focus it and then press Enter.
        } @else { Point selection is off. }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&M(u,{className:"ChartDemoComponent",filePath:"examples/docs-display/chart.en.component.ts",lineNumber:41});export{u as ChartDemoComponent};
