import{b as N,d as W}from"./bilingual-pPIYdkgx.js";import{m as z}from"./index-DWfQLfCo.js";import{d as _,o as K,w as q,a as Q,h as t,r as E,n as X,b as Y,s as O,c as Z,e as T}from"./runtime-core.esm-bundler-D_1FNXG4.js";import{u as ee}from"./ids-0VN5Jo64.js";import{ac as ae,ad as te,ae as w,af as A,ag as L,ah as le,ai as re,a0 as oe,aj as ie,ak as ne,al as M,am as de,an as ce,ao as ue,ap as se,aq as me,ar as ve,T as H}from"./index-BYrlZbPZ.js";import{C as fe,d as be}from"./date-calendar-action-bar-T8-3dr0M.js";import"./toolbar-DfyMbQAm.js";import{F as ge,S as pe}from"./forms-C7ywTxsc.js";import"./action-bar-BB5MpTeU.js";import"./widgets-XjAk0LOY.js";import"./typed-slots-Cw9ZSx3P.js";import"./report-locales-CEI7TTaw.js";import"./runtime-dom.esm-bundler-k11NJNRR.js";import"./presentation-DKXvOZYg.js";import"./messages-CLo2Nvjs.js";import"./numeric-format-CBE_Wl02.js";import"./format-va8gPJmy.js";const Be=_({name:"BaftTextEditor",props:{modelValue:String,defaultValue:String,allowRemoteImages:Boolean,toolbar:Array,labels:Object,label:String,ariaLabel:String,placeholder:String,dir:String,readOnly:Boolean,disabled:Boolean,required:Boolean,showToolbar:{type:Boolean,default:!0},showCharacterCount:{type:Boolean,default:!0}},emits:{"update:modelValue":i=>!0,blur:()=>!0},setup(i,{emit:a}){const c=E(null);let e;return K(()=>{const d=z(c.value,k=>{const f=i.modelValue;a("update:modelValue",k),f!==void 0&&X(()=>{e===d&&i.modelValue===f&&d.write(f??"")})},()=>a("blur"));e=d,Y(()=>d.configure(i)),d.write(i.modelValue===void 0?i.defaultValue??"":i.modelValue??"")}),q(()=>i.modelValue,d=>{d!==void 0&&e?.write(d??"")},{flush:"post"}),Q(()=>{e?.destroy(),e=void 0}),()=>t("div",{ref:c})}});function R(i,a,c){return _({name:i,props:{modelValue:{type:c},defaultValue:{type:c},name:String,label:String,calendar:String,locale:String,clearable:Boolean,showCalendar:Boolean,min:String,max:String,disabled:Boolean,firstControlId:String,error:String},emits:{"update:modelValue":e=>!0,blur:()=>!0},setup(e,{emit:d}){const{id:k,anchor:f}=ee(),b=`${k}-error`,P=O(e.defaultValue??null),y=O(null),S=T(()=>e.modelValue!==void 0),s=T(()=>S.value?e.modelValue:P.value),u=T(()=>ue(a,e.min,e.max,e.calendar)),D=T(()=>M(a,s.value,u.value)),B=T(()=>e.error||se(a,D.value,e.locale)),l=T(()=>y.value??me(a,D.value?null:s.value,u.value.calendar)),o=T(()=>D.value?null:s.value),$=T(()=>s.value!=null&&s.value!==""||l.value.some(v=>v!=null)),p=T(()=>ve(a,e.locale));q([S,()=>typeof s.value=="string"||s.value==null?s.value:s.value.from,()=>typeof s.value=="object"?s.value?.to:void 0,()=>e.min,()=>e.max,()=>u.value.calendar],()=>{y.value=null});function F(v,m){if(e.disabled)return;const g=l.value,r=ie(a,g,v,m,u.value);r!==g&&U(r,m!=="")}function U(v,m=!0){const g=ne(a,v,u.value.calendar);if(m&&(!g||M(a,g,u.value))){y.value=v;return}y.value=null,S.value||(P.value=g),d("update:modelValue",g)}function I(v,m){const g=de(a,l.value,v,u.value),r=l.value[m];return t("label",{key:m},[v.label,t("select",{id:m===0?e.firstControlId:void 0,"aria-invalid":!!(D.value||e.error)||void 0,"aria-describedby":B.value?b:void 0,disabled:e.disabled||!g.length,value:String(r??""),onChange(n){const h=n.currentTarget;F(m,h.value),h.value=String(l.value[m]??"")}},[t("option",{value:"",selected:r==null},"—"),...g.map(n=>t("option",{key:n,value:n,selected:r===n},ce(v,n,u.value.calendar,e.locale)))])])}return()=>{const v=e.showCalendar?ae(a):[],m=p.value,g=v.length?t("div",{class:w(a)?"bf-calendar-range__pickers":void 0},v.map((r,n)=>{const h=te(a,l.value,r,u.value),G=w(a)?e.locale==="en"?n?"End date":"Start date":n?"تاریخ پایان":"تاریخ آغاز":e.label??A(a,e.locale),J=w(a)?r+(a==="range"?3:5):m.length,x=m.map((V,j)=>V.group==="time"&&V.offset>=r&&V.offset<J?I(V,j):null),C=w(a)?L(a,e.locale)[n]:void 0;return t("div",{key:r,class:["bf-calendar-grid__endpoint",C&&"bf-calendar-range__section"],role:C?"group":void 0,"aria-label":C?.label},[C?t("p",{class:"bf-calendar-range__heading","aria-hidden":"true"},C.label):null,Z(fe,{calendar:u.value.calendar,locale:e.locale,selected:re(l.value,r,u.value.calendar),...h,label:G,controlId:n===0?e.firstControlId:void 0,invalid:!!(D.value||e.error),errorId:B.value?b:void 0,disabled:e.disabled||u.value.invalid,onSelect(V){if(e.disabled)return;const j=le(a,l.value,r,V,u.value);j!==l.value&&U(j)}}),x.some(Boolean)?t("div",{class:"bf-calendar-parts bf-calendar-time-fields bf-calendar-time-fields--combined"},x):null])})):w(a)?t("div",{class:"bf-calendar-range__pickers"},L(a,e.locale).map(r=>t("div",{key:r.offset,class:"bf-calendar-range__section",role:"group","aria-label":r.label},[t("p",{class:"bf-calendar-range__heading","aria-hidden":"true"},r.label),t("div",{class:"bf-calendar-parts"},m.map((n,h)=>h>=r.offset&&h<r.offset+r.size?I(n,h):null))]))):t("div",{class:"bf-calendar-parts"},m.map(I));return t("fieldset",{...f,class:"bf-calendar",disabled:e.disabled,lang:e.locale,"aria-invalid":!!(D.value||e.error)||void 0,onFocusout(r){const n=r.currentTarget;r.relatedTarget?n.contains(r.relatedTarget)||d("blur"):queueMicrotask(()=>{n.isConnected&&!n.contains(n.ownerDocument.activeElement)&&d("blur")})}},[t("legend",e.label??A(a,e.locale)),g,e.clearable?t("button",{class:"bf-calendar-clear",type:"button","aria-disabled":!$.value||void 0,onClick(){$.value&&F(0,"")}},oe(a,e.locale)):null,B.value?t("p",{class:"bf-calendar-error",id:b},B.value):null,...e.name?w(a)?["from","to"].map(r=>t("input",{key:r,type:"hidden",name:`${e.name}.${r}`,value:typeof o.value=="object"?o.value?.[r]??"":""})):[t("input",{type:"hidden",name:e.name,value:typeof o.value=="string"?o.value:""})]:[]])}}})}const Te=R("BaftDatePicker","date",String),ye=R("BaftTimePicker","time",String),De=R("BaftDateTimePicker","datetime",String),$e=R("BaftDateRangePicker","range",Object),he=R("BaftTimeRangePicker","timerange",Object),ke=R("BaftDateTimeRangePicker","datetimerange",Object),Pe={"مقدار مدل:":"Model value:","آغاز ":"From ","؛ پایان ":"; to ","تاریخ تحویل":"Delivery date","ساعت تحویل":"Delivery time","تقویم نمایشی":"Display calendar","هجری شمسی":"Solar Hijri (Jalali)",میلادی:"Gregorian","هجری قمری (محاسباتی)":"Islamic civil","تاریخ و ساعت تحویل":"Delivery date and time","بازهٔ تاریخ گزارش":"Report date range","بازهٔ کاری":"Working hours","بازهٔ رزرو":"Booking window","یادداشت سفارش":"Order note","خروجی ":"Output: ","<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>":"<p>Delivery is scheduled for the <strong>morning shift</strong>.</p>"},qe=N(i=>{const{t:a,lang:c,dir:e}=W(i,Pe),d="2025-03-21",k="09:30",f=i?"gregorian":"jalali",b=i?"en":void 0,P=b?` locale="${b}"`:"",y=i?` calendar="${f}"${P}`:"",S=`${d}T${k}`,s={from:d,to:"2025-03-25"},u=a("<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>"),D=["bold","italic","link","table"];function B(l,o,$){return _({name:l,setup(){const p=O(o);return()=>t("div",{dir:e,lang:c},[$(p.value,F=>{p.value=F}),t("p",{role:"status"},[a("مقدار مدل: "),p.value&&typeof p.value=="object"?[a("آغاز "),t("bdi",{dir:"ltr"},p.value.from),a("؛ پایان "),t("bdi",{dir:"ltr"},p.value.to)]:t("bdi",{dir:"ltr"},p.value??"null")])])}})}return{"date-calendar":be(i)["date-calendar"],"date-picker":{component:B("DatePickerDemo",d,(l,o)=>t(Te,{label:a("تاریخ تحویل"),calendar:f,locale:b,modelValue:l,"onUpdate:modelValue":o})),code:a(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDatePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const date = ref<string | null>('${d}');
<\/script>

<template>
  <div dir="${e}" lang="${c}">
    <BaftDatePicker v-model="date" label="تاریخ تحویل"${y} />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ date ?? 'null' }}</bdi></p>
  </div>
</template>`)},"time-picker":{component:B("TimePickerDemo",k,(l,o)=>t(ye,{label:a("ساعت تحویل"),locale:b,modelValue:l,"onUpdate:modelValue":o})),code:a(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const time = ref<string | null>('${k}');
<\/script>

<template>
  <div dir="${e}" lang="${c}">
    <BaftTimePicker v-model="time" label="ساعت تحویل"${P} />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ time ?? 'null' }}</bdi></p>
  </div>
</template>`)},"date-time-picker":{component:_({name:"DateTimePickerDemo",setup(){const l=E(f),o=E(S);return()=>t("div",{dir:e,lang:c},[t("div",{class:"ref-docs-calendar-setting"},t(ge,{label:a("تقویم نمایشی")},{default:$=>t(pe,{...$,modelValue:l.value,"onUpdate:modelValue":p=>{l.value=p}},{default:()=>[t("option",{value:"jalali"},a("هجری شمسی")),t("option",{value:"gregorian"},a("میلادی")),t("option",{value:"islamic-civil"},a("هجری قمری (محاسباتی)"))]})})),t(De,{label:a("تاریخ و ساعت تحویل"),calendar:l.value,locale:b,clearable:!0,modelValue:o.value,"onUpdate:modelValue":$=>{o.value=$}}),t("p",{role:"status"},[a("مقدار مدل: "),t("bdi",{dir:"ltr"},o.value??"null")])])}}),code:a(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateTimePicker, FormField, Select, type BaftCalendar} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const calendar = ref<BaftCalendar>('${f}');
const dateTime = ref<string | null>('${S}');
<\/script>

<template>
  <div dir="${e}" lang="${c}">
    <FormField v-slot="field" label="تقویم نمایشی">
      <Select v-bind="field" v-model="calendar">
        <option value="jalali">هجری شمسی</option>
        <option value="gregorian">میلادی</option>
        <option value="islamic-civil">هجری قمری (محاسباتی)</option>
      </Select>
    </FormField>
    <BaftDateTimePicker v-model="dateTime" :calendar="calendar" label="تاریخ و ساعت تحویل"${P} clearable />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ dateTime ?? 'null' }}</bdi></p>
  </div>
</template>`)},"date-range-picker":{component:B("DateRangePickerDemo",s,(l,o)=>t($e,{label:a("بازهٔ تاریخ گزارش"),calendar:f,locale:b,modelValue:l,"onUpdate:modelValue":o})),code:a(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateRangePicker, type BaftDateRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftDateRange | null>({from: '${s.from}', to: '${s.to}'});
<\/script>

<template>
  <div dir="${e}" lang="${c}">
    <BaftDateRangePicker v-model="range" label="بازهٔ تاریخ گزارش"${y} />
    <p role="status">
      مقدار مدل:
      <template v-if="range">آغاز <bdi dir="ltr">{{ range.from }}</bdi>؛ پایان <bdi dir="ltr">{{ range.to }}</bdi></template>
      <bdi v-else dir="ltr">null</bdi>
    </p>
  </div>
</template>`)},"time-range-picker":{component:B("TimeRangePickerDemo",{from:"09:00",to:"17:00"},(l,o)=>t(he,{label:a("بازهٔ کاری"),locale:b,clearable:!0,modelValue:l,"onUpdate:modelValue":o})),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimeRangePicker, type BaftTimeRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftTimeRange | null>({from: '09:00', to: '17:00'});
<\/script>

<template>
  <div dir="${e}" lang="${c}">
    <BaftTimeRangePicker v-model="range" label="${a("بازهٔ کاری")}"${P} clearable />
    <p role="status"><bdi dir="ltr">{{ range?.from ?? '—' }} – {{ range?.to ?? '—' }}</bdi></p>
  </div>
</template>`},"date-time-range-picker":{component:B("DateTimeRangePickerDemo",{from:"2025-03-21T09:00",to:"2025-03-21T17:00"},(l,o)=>t(ke,{label:a("بازهٔ رزرو"),calendar:f,locale:b,showCalendar:!0,clearable:!0,modelValue:l,"onUpdate:modelValue":o})),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateTimeRangePicker, type BaftDateTimeRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftDateTimeRange | null>({from: '2025-03-21T09:00', to: '2025-03-21T17:00'});
<\/script>

<template>
  <div dir="${e}" lang="${c}">
    <BaftDateTimeRangePicker v-model="range" label="${a("بازهٔ رزرو")}"${y} show-calendar clearable />
    <p role="status"><bdi dir="ltr">{{ range?.from ?? '—' }} – {{ range?.to ?? '—' }}</bdi></p>
  </div>
</template>`},"text-editor":{component:_({name:"TextEditorDemo",setup(){const l=E(u);return()=>t("div",{dir:e,lang:c},[t(Be,{label:a("یادداشت سفارش"),toolbar:D,dir:e,labels:i?H:void 0,modelValue:l.value,"onUpdate:modelValue":o=>{l.value=o}}),t("p",[a("خروجی "),t("bdi",{dir:"ltr",lang:"en"},"HTML")]),t("pre",{dir:"ltr",style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}},t("code",l.value))])}}),code:a(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTextEditor, type BaftTextEditorAction} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const html = ref('${u}');
const toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];${i?`
const labels = ${JSON.stringify(H,null,2)};`:""}
<\/script>

<template>
  <div dir="${e}" lang="${c}">
    <BaftTextEditor v-model="html" label="یادداشت سفارش" :toolbar="toolbar" dir="${e}"${i?' :labels="labels"':""} />
    <p>خروجی <bdi dir="ltr" lang="en">HTML</bdi></p>
    <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere"><code>{{ html }}</code></pre>
  </div>
</template>`)}}});export{qe as demos};
