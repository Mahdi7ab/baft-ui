import{e as k,aL as b,R as A,N as D,g as y,h,aJ as R,U as F,o as E}from"./exact-amount.directive-B-xzPC1-.js";import{s as g,f as P,O as w,h as e,k as u,m as n,n as p,G as x,o as M,p as l,H as d,u as N,a as T,y as I,z as S,P as m,$ as _,Q as v,t as f}from"./_dom_renderer-chunk-CD_ZKNXk.js";function j(r,a){r&1&&u(0," بازهٔ نامعتبری بارگذاری شد. ")}function z(r,a){if(r&1&&(u(0," مقدار مدل: آغاز "),e(1,"bdi",16),u(2),n(),u(3,"؛ پایان "),e(4,"bdi",16),u(5),n()),r&2){const o=a;l(2),f(o.from),l(3),f(o.to)}}function B(r,a){r&1&&(u(0," بازهٔ کاملی ثبت نشده است ("),e(1,"code",16),u(2,"null"),n(),u(3,"). "))}class s{range=new k({from:"2025-03-21",to:"2025-03-25"});calendar=g("jalali",...ngDevMode?[{debugName:"calendar"}]:[]);presentation=g("responsive",...ngDevMode?[{debugName:"presentation"}]:[]);setCalendar(a){(a==="jalali"||a==="gregorian"||a==="islamic-civil")&&this.calendar.set(a)}setPresentation(a){(a==="responsive"||a==="dropdown"||a==="modal"||a==="inline")&&this.presentation.set(a)}loadInvalidRange(){this.range.setValue({from:"2025-03-25",to:"2025-03-21"})}static ɵfac=function(o){return new(o||s)};static ɵcmp=P({type:s,selectors:[["app-date-range-picker-example"]],decls:36,vars:7,consts:[["display",""],["mode",""],["lang","fa","dir","rtl"],[1,"ref-docs-calendar-setting"],["app-select","",3,"change","value"],["value","jalali"],["value","gregorian"],["value","islamic-civil"],["value","responsive"],["value","dropdown"],["value","modal"],["value","inline"],[1,"range-example-actions"],["app-button","","type","button","variant","secondary","size","lg",3,"click"],["label","بازهٔ تاریخ گزارش","firstControlId","report-range-start","showCalendar","","clearable","",3,"formControl","calendar","presentation","error"],["role","status"],["dir","ltr"]],template:function(o,t){if(o&1){const i=w();e(0,"div",2)(1,"p"),u(2,"تقویم آغاز یا پایان گزارش را باز کنید. با کلیدهای جهت‌نما بین روزها جابه‌جا شوید و با Enter روز را انتخاب کنید. تا هر دو تاریخ کامل نشوند، مدل تغییر نمی‌کند."),n(),e(3,"div",3)(4,"label"),u(5,"تقویم نمایشی "),e(6,"select",4,0),p("change",function(){m(i);const c=_(7);return v(t.setCalendar(c.value))}),e(8,"option",5),u(9,"هجری شمسی"),n(),e(10,"option",6),u(11,"میلادی"),n(),e(12,"option",7),u(13,"هجری قمری (محاسباتی)"),n()()(),e(14,"label"),u(15,"نحوهٔ باز شدن تقویم "),e(16,"select",4,1),p("change",function(){m(i);const c=_(17);return v(t.setPresentation(c.value))}),e(18,"option",8),u(19,"واکنش‌گرا"),n(),e(20,"option",9),u(21,"بازشو کنار فیلد"),n(),e(22,"option",10),u(23,"مودال"),n(),e(24,"option",11),u(25,"داخل صفحه"),n()()()(),e(26,"div",12)(27,"button",13),p("click",function(){return t.loadInvalidRange()}),u(28,"بارگذاری نمونهٔ نامعتبر"),n(),e(29,"button",13),p("click",function(){return t.range.reset()}),u(30,"بازنشانی بازه"),n()(),x(31,"baft-date-range-picker",14),e(32,"p",15),M(33,j,1,0)(34,z,6,2)(35,B,4,0),n()()}if(o&2){let i;l(6),d("value",t.calendar()),l(10),d("value",t.presentation()),l(15),d("formControl",t.range)("calendar",t.calendar())("presentation",t.presentation())("error",t.range.hasError("dateRange")?"هر دو تاریخ باید معتبر باشند و تاریخ آغاز نباید بعد از تاریخ پایان باشد.":void 0),l(2),N(t.range.hasError("dateRange")?33:(i=t.range.value)?34:35,i)}},dependencies:[b,A,D,y,h,R,F,E],styles:[".range-example-actions[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }"]})}(typeof ngDevMode>"u"||ngDevMode)&&T(s,[{type:I,args:[{selector:"app-date-range-picker-example",standalone:!0,imports:[b,A,F,E],template:`
    <div lang="fa" dir="rtl">
      <p>تقویم آغاز یا پایان گزارش را باز کنید. با کلیدهای جهت‌نما بین روزها جابه‌جا شوید و با Enter روز را انتخاب کنید. تا هر دو تاریخ کامل نشوند، مدل تغییر نمی‌کند.</p>
      <div class="ref-docs-calendar-setting">
        <label>تقویم نمایشی
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">
            <option value="jalali">هجری شمسی</option>
            <option value="gregorian">میلادی</option>
            <option value="islamic-civil">هجری قمری (محاسباتی)</option>
          </select>
        </label>
        <label>نحوهٔ باز شدن تقویم
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">
            <option value="responsive">واکنش‌گرا</option>
            <option value="dropdown">بازشو کنار فیلد</option>
            <option value="modal">مودال</option>
            <option value="inline">داخل صفحه</option>
          </select>
        </label>
      </div>
      <div class="range-example-actions">
        <button app-button type="button" variant="secondary" size="lg" (click)="loadInvalidRange()">بارگذاری نمونهٔ نامعتبر</button>
        <button app-button type="button" variant="secondary" size="lg" (click)="range.reset()">بازنشانی بازه</button>
      </div>
      <baft-date-range-picker label="بازهٔ تاریخ گزارش" firstControlId="report-range-start" showCalendar clearable [formControl]="range"
        [calendar]="calendar()" [presentation]="presentation()"
        [error]="range.hasError('dateRange') ? 'هر دو تاریخ باید معتبر باشند و تاریخ آغاز نباید بعد از تاریخ پایان باشد.' : undefined" />
      <p role="status">
        @if (range.hasError('dateRange')) {
          بازهٔ نامعتبری بارگذاری شد.
        } @else if (range.value; as value) {
          مقدار مدل: آغاز <bdi dir="ltr">{{ value.from }}</bdi>؛ پایان <bdi dir="ltr">{{ value.to }}</bdi>
        } @else {
          بازهٔ کاملی ثبت نشده است (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `,styles:[".range-example-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }"]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&S(s,{className:"DateRangePickerExampleComponent",filePath:"examples/docs-editing/date-range-picker.component.ts",lineNumber:50});export{s as DateRangePickerExampleComponent};
