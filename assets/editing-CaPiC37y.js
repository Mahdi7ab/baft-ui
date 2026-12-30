import{b as Z,d as ee}from"./bilingual-pPIYdkgx.js";import{m as ae}from"./index-DWfQLfCo.js";import{d as R,o as te,w as J,a as le,h as e,r as V,n as W,b as re,e as S,s as j,c as ie}from"./runtime-core.esm-bundler-D_1FNXG4.js";import{u as Y}from"./ids-0VN5Jo64.js";import{aa as ne,ab as O,ac as oe,ad as q,ae as A,af as K,ag as L,ah as de,ai as ce,aj as ue,ak as se,al as x,am as G,an as H,ao as me,ap as ve,aq as fe,ar as be,as as ge,at as N,au as pe,av as ye,aw as he,ax as Be,ay as Te,az as ke,T as z}from"./index-CJ05Fcrj.js";import"./toolbar-DfyMbQAm.js";import{F as De,S as $e}from"./forms-DTFN1sFq.js";import"./runtime-dom.esm-bundler-k11NJNRR.js";import"./presentation-DKXvOZYg.js";import"./typed-slots-Cw9ZSx3P.js";import"./messages-CLo2Nvjs.js";import"./numeric-format-CBE_Wl02.js";import"./format-CIC5CzNt.js";const Se=R({name:"BaftTextEditor",props:{modelValue:String,defaultValue:String,allowRemoteImages:Boolean,toolbar:Array,labels:Object,label:String,ariaLabel:String,placeholder:String,dir:String,readOnly:Boolean,disabled:Boolean,required:Boolean,showToolbar:{type:Boolean,default:!0},showCharacterCount:{type:Boolean,default:!0}},emits:{"update:modelValue":t=>!0,blur:()=>!0},setup(t,{emit:l}){const v=V(null);let a;return te(()=>{const m=ae(v.value,D=>{const y=t.modelValue;l("update:modelValue",D),y!==void 0&&W(()=>{a===m&&t.modelValue===y&&m.write(y??"")})},()=>l("blur"));a=m,re(()=>m.configure(t)),m.write(t.modelValue===void 0?t.defaultValue??"":t.modelValue??"")}),J(()=>t.modelValue,m=>{m!==void 0&&a?.write(m??"")},{flush:"post"}),le(()=>{a?.destroy(),a=void 0}),()=>e("div",{ref:v})}}),we=R({name:"BaftCalendarGrid",props:{calendar:{type:String,required:!0},locale:String,selected:{type:String,default:null},min:{type:String,required:!0},max:{type:String,required:!0},label:{type:String,required:!0},controlId:String,errorId:String,invalid:Boolean,disabled:Boolean},emits:{select:t=>!0},setup(t,{emit:l}){const{id:v}=Y(),a=V(!1),m=V(t.min),D=V(null),y=V(null),g=S(()=>L(m.value,t.min,t.max));function $(){W(()=>y.value?.querySelector('button[tabindex="0"]')?.focus({preventScroll:!0}))}function T(){a.value=!1,D.value?.focus()}function w(){if(a.value){T();return}m.value=L(t.selected??q(),t.min,t.max),a.value=!0,$()}function p(u){if(u.altKey||u.ctrlKey||u.metaKey)return;const d=getComputedStyle(u.currentTarget).direction==="rtl",r=de(t.calendar,g.value,u.key,u.shiftKey,d,t.min,t.max);r&&(u.preventDefault(),m.value=r,$())}function f(u,d){m.value=ce(t.calendar,g.value,u,d,t.min,t.max)}return()=>{const u=t.locale==="en",d=ne(t.calendar,g.value,t.min,t.max,t.locale),r=O(t.calendar,t.min),i=O(t.calendar,t.max),k=d.year===r[0]?r[1]:1,B=d.year===i[0]?i[1]:12,_=t.selected?oe(t.selected,t.calendar,t.locale):u?"Choose date":"انتخاب تاریخ",E=q();return e("div",{class:"bf-calendar-disclosure"},[e("button",{ref:D,id:t.controlId,type:"button",class:"bf-date-picker__trigger",disabled:t.disabled,"aria-expanded":a.value&&!t.disabled,"aria-controls":a.value&&!t.disabled?v:void 0,"aria-label":`${t.label}: ${_}`,"aria-invalid":t.invalid||void 0,"aria-describedby":t.errorId,onClick:w},[e("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":1.7,"aria-hidden":"true",focusable:"false"},[e("rect",{x:3,y:5,width:18,height:16,rx:2}),e("path",{d:"M7 3v4m10-4v4M3 10h18"})]),e("bdi",_)]),a.value&&!t.disabled?e("div",{ref:y,id:v,class:"bf-date-picker__panel",onKeydown(o){o.key==="Escape"&&(o.preventDefault(),o.stopPropagation(),T())}},[e("div",{class:"bf-calendar-grid__period"},[e("select",{"aria-label":u?"Month":"ماه",value:d.month,onChange:o=>f(d.year,+o.target.value)},Array.from({length:B-k+1},(o,s)=>k+s).map(o=>e("option",{key:o,value:o},A(t.calendar,o,t.locale)))),e("select",{"aria-label":u?"Year":"سال",value:d.year,onChange(o){const s=+o.target.value;f(s,Math.min(s===i[0]?i[1]:12,Math.max(s===r[0]?r[1]:1,d.month)))}},Array.from({length:i[0]-r[0]+1},(o,s)=>r[0]+s).map(o=>e("option",{key:o,value:o},K("date",2,o,t.calendar,t.locale))))]),e("table",{class:"bf-date-picker__days","aria-label":`${A(t.calendar,d.month,t.locale)} ${K("date",2,d.year,t.calendar,t.locale)}`,"aria-describedby":`${v}-help`,onKeydown:p},[e("thead",e("tr",d.weekdays.map(o=>e("th",{key:o.name,scope:"col","aria-label":o.name},o.short)))),e("tbody",d.rows.map((o,s)=>e("tr",{key:s},o.map((c,h)=>e("td",{key:h},[c?e("button",{type:"button",tabindex:c.iso===g.value?0:-1,disabled:c.disabled,"aria-label":c.label,"aria-pressed":c.iso===t.selected,"aria-current":c.iso===E?"date":void 0,onClick(){l("select",c.iso),T()}},c.number):null])))))]),e("p",{class:"bf-calendar-grid__help",id:`${v}-help`},u?"Use arrow keys to move between days.":"برای جابه‌جایی بین روزها از کلیدهای جهت‌نما استفاده کنید.")]):null])}}});function F(t,l,v){return R({name:t,props:{modelValue:{type:v},defaultValue:{type:v},name:String,label:String,calendar:String,locale:String,clearable:Boolean,showCalendar:Boolean,min:String,max:String,disabled:Boolean,firstControlId:String,error:String},emits:{"update:modelValue":a=>!0,blur:()=>!0},setup(a,{emit:m}){const{id:D,anchor:y}=Y(),g=`${D}-error`,$=j(a.defaultValue??null),T=j(null),w=S(()=>a.modelValue!==void 0),p=S(()=>w.value?a.modelValue:$.value),f=S(()=>he(l,a.min,a.max,a.calendar)),u=S(()=>N(l,p.value,f.value)),d=S(()=>a.error||Be(l,u.value,a.locale)),r=S(()=>T.value??Te(l,u.value?null:p.value,f.value.calendar)),i=S(()=>u.value?null:p.value),k=S(()=>p.value!=null&&p.value!==""||r.value.some(s=>s!=null)),B=S(()=>ke(l,a.locale));J([w,()=>typeof p.value=="string"||p.value==null?p.value:p.value.from,()=>typeof p.value=="object"?p.value?.to:void 0,()=>a.min,()=>a.max,()=>f.value.calendar],()=>{T.value=null});function _(s,c){if(a.disabled)return;const h=r.value,n=be(l,h,s,c,f.value);n!==h&&E(n,c!=="")}function E(s,c=!0){const h=ge(l,s,f.value.calendar);if(c&&(!h||N(l,h,f.value))){T.value=s;return}T.value=null,w.value||($.value=h),m("update:modelValue",h)}function o(s,c){const h=pe(l,r.value,s,f.value),n=r.value[c];return e("label",{key:c},[s.label,e("select",{id:c===0?a.firstControlId:void 0,"aria-invalid":!!(u.value||a.error)||void 0,"aria-describedby":d.value?g:void 0,disabled:a.disabled||!h.length,value:String(n??""),onChange(b){const P=b.currentTarget;_(c,P.value),P.value=String(r.value[c]??"")}},[e("option",{value:"",selected:n==null},"—"),...h.map(b=>e("option",{key:b,value:b,selected:n===b},ye(s,b,f.value.calendar,a.locale)))])])}return()=>{const s=a.showCalendar?ue(l):[],c=B.value,h=s.length?e("div",{class:x(l)?"bf-calendar-range__pickers":void 0},s.map((n,b)=>{const P=se(l,r.value,n,f.value),Q=x(l)?a.locale==="en"?b?"End date":"Start date":b?"تاریخ پایان":"تاریخ آغاز":a.label??G(l,a.locale),X=x(l)?n+(l==="range"?3:5):c.length,U=c.map((C,I)=>C.group==="time"&&C.offset>=n&&C.offset<X?o(C,I):null),M=x(l)?H(l,a.locale)[b]:void 0;return e("div",{key:n,class:["bf-calendar-grid__endpoint",M&&"bf-calendar-range__section"],role:M?"group":void 0,"aria-label":M?.label},[M?e("p",{class:"bf-calendar-range__heading","aria-hidden":"true"},M.label):null,ie(we,{calendar:f.value.calendar,locale:a.locale,selected:ve(r.value,n,f.value.calendar),...P,label:Q,controlId:b===0?a.firstControlId:void 0,invalid:!!(u.value||a.error),errorId:d.value?g:void 0,disabled:a.disabled||f.value.invalid,onSelect(C){if(a.disabled)return;const I=me(l,r.value,n,C,f.value);I!==r.value&&E(I)}}),U.some(Boolean)?e("div",{class:"bf-calendar-parts bf-calendar-time-fields bf-calendar-time-fields--combined"},U):null])})):x(l)?e("div",{class:"bf-calendar-range__pickers"},H(l,a.locale).map(n=>e("div",{key:n.offset,class:"bf-calendar-range__section",role:"group","aria-label":n.label},[e("p",{class:"bf-calendar-range__heading","aria-hidden":"true"},n.label),e("div",{class:"bf-calendar-parts"},c.map((b,P)=>P>=n.offset&&P<n.offset+n.size?o(b,P):null))]))):e("div",{class:"bf-calendar-parts"},c.map(o));return e("fieldset",{...y,class:"bf-calendar",disabled:a.disabled,lang:a.locale,"aria-invalid":!!(u.value||a.error)||void 0,onFocusout(n){const b=n.currentTarget;n.relatedTarget?b.contains(n.relatedTarget)||m("blur"):queueMicrotask(()=>{b.isConnected&&!b.contains(b.ownerDocument.activeElement)&&m("blur")})}},[e("legend",a.label??G(l,a.locale)),h,a.clearable?e("button",{class:"bf-calendar-clear",type:"button","aria-disabled":!k.value||void 0,onClick(){k.value&&_(0,"")}},fe(l,a.locale)):null,d.value?e("p",{class:"bf-calendar-error",id:g},d.value):null,...a.name?x(l)?["from","to"].map(n=>e("input",{key:n,type:"hidden",name:`${a.name}.${n}`,value:typeof i.value=="object"?i.value?.[n]??"":""})):[e("input",{type:"hidden",name:a.name,value:typeof i.value=="string"?i.value:""})]:[]])}}})}const Pe=F("BaftDatePicker","date",String),Ve=F("BaftTimePicker","time",String),_e=F("BaftDateTimePicker","datetime",String),Ce=F("BaftDateRangePicker","range",Object),xe=F("BaftTimeRangePicker","timerange",Object),Re=F("BaftDateTimeRangePicker","datetimerange",Object),Fe={"مقدار مدل:":"Model value:","آغاز ":"From ","؛ پایان ":"; to ","تاریخ تحویل":"Delivery date","ساعت تحویل":"Delivery time","تقویم نمایشی":"Display calendar","هجری شمسی":"Solar Hijri (Jalali)",میلادی:"Gregorian","هجری قمری (محاسباتی)":"Islamic civil","تاریخ و ساعت تحویل":"Delivery date and time","بازهٔ تاریخ گزارش":"Report date range","بازهٔ کاری":"Working hours","بازهٔ رزرو":"Booking window","یادداشت سفارش":"Order note","خروجی ":"Output: ","<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>":"<p>Delivery is scheduled for the <strong>morning shift</strong>.</p>"},ze=Z(t=>{const{t:l,lang:v,dir:a}=ee(t,Fe),m="2025-03-21",D="09:30",y=t?"gregorian":"jalali",g=t?"en":void 0,$=g?` locale="${g}"`:"",T=t?` calendar="${y}"${$}`:"",w=`${m}T${D}`,p={from:m,to:"2025-03-25"},f=l("<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>"),u=["bold","italic","link","table"];function d(r,i,k){return R({name:r,setup(){const B=j(i);return()=>e("div",{dir:a,lang:v},[k(B.value,_=>{B.value=_}),e("p",{role:"status"},[l("مقدار مدل: "),B.value&&typeof B.value=="object"?[l("آغاز "),e("bdi",{dir:"ltr"},B.value.from),l("؛ پایان "),e("bdi",{dir:"ltr"},B.value.to)]:e("bdi",{dir:"ltr"},B.value??"null")])])}})}return{"date-picker":{component:d("DatePickerDemo",m,(r,i)=>e(Pe,{label:l("تاریخ تحویل"),calendar:y,locale:g,modelValue:r,"onUpdate:modelValue":i})),code:l(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDatePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const date = ref<string | null>('${m}');
<\/script>

<template>
  <div dir="${a}" lang="${v}">
    <BaftDatePicker v-model="date" label="تاریخ تحویل"${T} />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ date ?? 'null' }}</bdi></p>
  </div>
</template>`)},"time-picker":{component:d("TimePickerDemo",D,(r,i)=>e(Ve,{label:l("ساعت تحویل"),locale:g,modelValue:r,"onUpdate:modelValue":i})),code:l(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const time = ref<string | null>('${D}');
<\/script>

<template>
  <div dir="${a}" lang="${v}">
    <BaftTimePicker v-model="time" label="ساعت تحویل"${$} />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ time ?? 'null' }}</bdi></p>
  </div>
</template>`)},"date-time-picker":{component:R({name:"DateTimePickerDemo",setup(){const r=V(y),i=V(w);return()=>e("div",{dir:a,lang:v},[e("div",{class:"ref-docs-calendar-setting"},e(De,{label:l("تقویم نمایشی")},{default:k=>e($e,{...k,modelValue:r.value,"onUpdate:modelValue":B=>{r.value=B}},{default:()=>[e("option",{value:"jalali"},l("هجری شمسی")),e("option",{value:"gregorian"},l("میلادی")),e("option",{value:"islamic-civil"},l("هجری قمری (محاسباتی)"))]})})),e(_e,{label:l("تاریخ و ساعت تحویل"),calendar:r.value,locale:g,clearable:!0,modelValue:i.value,"onUpdate:modelValue":k=>{i.value=k}}),e("p",{role:"status"},[l("مقدار مدل: "),e("bdi",{dir:"ltr"},i.value??"null")])])}}),code:l(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateTimePicker, FormField, Select, type BaftCalendar} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const calendar = ref<BaftCalendar>('${y}');
const dateTime = ref<string | null>('${w}');
<\/script>

<template>
  <div dir="${a}" lang="${v}">
    <FormField v-slot="field" label="تقویم نمایشی">
      <Select v-bind="field" v-model="calendar">
        <option value="jalali">هجری شمسی</option>
        <option value="gregorian">میلادی</option>
        <option value="islamic-civil">هجری قمری (محاسباتی)</option>
      </Select>
    </FormField>
    <BaftDateTimePicker v-model="dateTime" :calendar="calendar" label="تاریخ و ساعت تحویل"${$} clearable />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ dateTime ?? 'null' }}</bdi></p>
  </div>
</template>`)},"date-range-picker":{component:d("DateRangePickerDemo",p,(r,i)=>e(Ce,{label:l("بازهٔ تاریخ گزارش"),calendar:y,locale:g,modelValue:r,"onUpdate:modelValue":i})),code:l(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateRangePicker, type BaftDateRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftDateRange | null>({from: '${p.from}', to: '${p.to}'});
<\/script>

<template>
  <div dir="${a}" lang="${v}">
    <BaftDateRangePicker v-model="range" label="بازهٔ تاریخ گزارش"${T} />
    <p role="status">
      مقدار مدل:
      <template v-if="range">آغاز <bdi dir="ltr">{{ range.from }}</bdi>؛ پایان <bdi dir="ltr">{{ range.to }}</bdi></template>
      <bdi v-else dir="ltr">null</bdi>
    </p>
  </div>
</template>`)},"time-range-picker":{component:d("TimeRangePickerDemo",{from:"09:00",to:"17:00"},(r,i)=>e(xe,{label:l("بازهٔ کاری"),locale:g,clearable:!0,modelValue:r,"onUpdate:modelValue":i})),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimeRangePicker, type BaftTimeRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftTimeRange | null>({from: '09:00', to: '17:00'});
<\/script>

<template>
  <div dir="${a}" lang="${v}">
    <BaftTimeRangePicker v-model="range" label="${l("بازهٔ کاری")}"${$} clearable />
    <p role="status"><bdi dir="ltr">{{ range?.from ?? '—' }} – {{ range?.to ?? '—' }}</bdi></p>
  </div>
</template>`},"date-time-range-picker":{component:d("DateTimeRangePickerDemo",{from:"2025-03-21T09:00",to:"2025-03-21T17:00"},(r,i)=>e(Re,{label:l("بازهٔ رزرو"),calendar:y,locale:g,showCalendar:!0,clearable:!0,modelValue:r,"onUpdate:modelValue":i})),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateTimeRangePicker, type BaftDateTimeRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftDateTimeRange | null>({from: '2025-03-21T09:00', to: '2025-03-21T17:00'});
<\/script>

<template>
  <div dir="${a}" lang="${v}">
    <BaftDateTimeRangePicker v-model="range" label="${l("بازهٔ رزرو")}"${T} show-calendar clearable />
    <p role="status"><bdi dir="ltr">{{ range?.from ?? '—' }} – {{ range?.to ?? '—' }}</bdi></p>
  </div>
</template>`},"text-editor":{component:R({name:"TextEditorDemo",setup(){const r=V(f);return()=>e("div",{dir:a,lang:v},[e(Se,{label:l("یادداشت سفارش"),toolbar:u,dir:a,labels:t?z:void 0,modelValue:r.value,"onUpdate:modelValue":i=>{r.value=i}}),e("p",[l("خروجی "),e("bdi",{dir:"ltr",lang:"en"},"HTML")]),e("pre",{dir:"ltr",style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}},e("code",r.value))])}}),code:l(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTextEditor, type BaftTextEditorAction} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const html = ref('${f}');
const toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];${t?`
const labels = ${JSON.stringify(z,null,2)};`:""}
<\/script>

<template>
  <div dir="${a}" lang="${v}">
    <BaftTextEditor v-model="html" label="یادداشت سفارش" :toolbar="toolbar" dir="${a}"${t?' :labels="labels"':""} />
    <p>خروجی <bdi dir="ltr" lang="en">HTML</bdi></p>
    <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere"><code>{{ html }}</code></pre>
  </div>
</template>`)}}});export{ze as demos};
