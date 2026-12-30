import{s as p,J as f,f as C,O as y,h as a,k as o,n as d,m as t,o as T,p as s,H as u,u as D,a as S,y as w,z as P,P as _,$ as v,Q as b,aL as M}from"./_dom_renderer-chunk-BDgSXz_Y.js";import{t as g,o as k}from"./exact-amount.directive-Bs1x72lJ.js";function N(r,l){if(r&1&&(o(0," Last point activated: "),a(1,"bdi"),o(2),t()),r&2){const i=l;s(2),M("",i.category," · ",i.series,": ",i.formattedValue)}}function A(r,l){r&1&&o(0," To select a point, tap or click it, or press Tab to focus it and then press Enter. ")}function z(r,l){r&1&&o(0," Point selection is off. ")}class h{categories=["Farvardin","Ordibehesht","Khordad","Tir","Mordad","Shahrivar"];series=[{label:"Placed",values:[24,32,28,41,36,48]},{label:"Shipped",values:[18,23,25,31,29,42]}];stackedSeries=[{label:"Shipped",values:[18,23,25,31,29,42]},{label:"Pending",values:[6,9,3,10,7,6]}];type=p("column",...ngDevMode?[{debugName:"type"}]:[]);stacked=f(()=>this.type()==="stacked-column"||this.type()==="stacked-bar",...ngDevMode?[{debugName:"stacked"}]:[]);showTooltip=p(!0,...ngDevMode?[{debugName:"showTooltip"}]:[]);interactive=p(!0,...ngDevMode?[{debugName:"interactive"}]:[]);animated=p(!0,...ngDevMode?[{debugName:"animated"}]:[]);lastPoint=p(void 0,...ngDevMode?[{debugName:"lastPoint"}]:[]);label=f(()=>["pie","donut"].includes(this.type())?"Share of orders placed by month":"Orders in the first half of the Persian year",...ngDevMode?[{debugName:"label"}]:[]);setType(l){this.lastPoint.set(void 0),this.type.set(l.target.value)}static ɵfac=function(i){return new(i||h)};static ɵcmp=C({type:h,selectors:[["app-docs-chart-demo"]],decls:42,vars:12,consts:[["tooltip",""],["points",""],["motion",""],["lang","en","dir","ltr","data-example","chart",1,"ref-docs-chart-example"],["app-select","",3,"change","value"],["value","column"],["value","bar"],["value","line"],["value","area"],["value","stacked-column"],["value","stacked-bar"],["value","step"],["value","pie"],["value","donut"],[1,"ref-docs-chart-controls"],["type","checkbox",3,"change","checked"],["locale","en-US","description","Sample data · Order count",3,"pointClick","label","categories","series","type","showTooltip","interactive","animated"],["role","status",1,"ref-docs-chart-status"]],template:function(i,e){if(i&1){const c=y();a(0,"div",3)(1,"label"),o(2," Chart type "),a(3,"select",4),d("change",function(n){return e.setType(n)}),a(4,"option",5),o(5,"Column"),t(),a(6,"option",6),o(7,"Horizontal bar"),t(),a(8,"option",7),o(9,"Line"),t(),a(10,"option",8),o(11,"Area"),t(),a(12,"option",9),o(13,"Stacked column"),t(),a(14,"option",10),o(15,"Stacked horizontal bar"),t(),a(16,"option",11),o(17,"Step line"),t(),a(18,"option",12),o(19,"Pie"),t(),a(20,"option",13),o(21,"Donut"),t()()(),a(22,"fieldset",14)(23,"legend"),o(24,"Chart behavior"),t(),a(25,"label")(26,"input",15,0),d("change",function(){_(c);const n=v(27);return b(e.showTooltip.set(n.checked))}),t(),o(28," Show tooltips"),t(),a(29,"label")(30,"input",15,1),d("change",function(){_(c);const n=v(31);return e.interactive.set(n.checked),b(e.lastPoint.set(void 0))}),t(),o(32," Allow point selection"),t(),a(33,"label")(34,"input",15,2),d("change",function(){_(c);const n=v(35);return b(e.animated.set(n.checked))}),t(),o(36," Animate chart"),t()(),a(37,"baft-chart",16),d("pointClick",function(n){return e.lastPoint.set(n)}),t(),a(38,"p",17),T(39,N,3,3)(40,A,1,0)(41,z,1,0),t()()}if(i&2){let c;s(3),u("value",e.type()),s(23),u("checked",e.showTooltip()),s(4),u("checked",e.interactive()),s(4),u("checked",e.animated()),s(3),u("label",e.label())("categories",e.categories)("series",e.stacked()?e.stackedSeries:e.series)("type",e.type())("showTooltip",e.showTooltip())("interactive",e.interactive())("animated",e.animated()),s(2),D((c=e.lastPoint())?39:e.interactive()?40:41,c)}},dependencies:[g,k],encapsulation:2})}(typeof ngDevMode>"u"||ngDevMode)&&S(h,[{type:w,args:[{selector:"app-docs-chart-demo",standalone:!0,imports:[g,k],template:`
    <div class="ref-docs-chart-example" lang="en" dir="ltr" data-example="chart">
      <label>
        Chart type
        <select app-select [value]="type()" (change)="setType($event)">
          <option value="column">Column</option>
          <option value="bar">Horizontal bar</option>
          <option value="line">Line</option>
          <option value="area">Area</option>
          <option value="stacked-column">Stacked column</option>
          <option value="stacked-bar">Stacked horizontal bar</option>
          <option value="step">Step line</option>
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
        [categories]="categories" [series]="stacked() ? stackedSeries : series" [type]="type()" [showTooltip]="showTooltip()"
        [interactive]="interactive()" [animated]="animated()" (pointClick)="lastPoint.set($event)" />
      <p class="ref-docs-chart-status" role="status">
        @if (lastPoint(); as point) {
          Last point activated: <bdi>{{point.category}} · {{point.series}}: {{point.formattedValue}}</bdi>
        } @else if (interactive()) {
          To select a point, tap or click it, or press Tab to focus it and then press Enter.
        } @else { Point selection is off. }
      </p>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&P(h,{className:"ChartDemoComponent",filePath:"examples/docs-display/chart.en.component.ts",lineNumber:44});export{h as ChartDemoComponent};
