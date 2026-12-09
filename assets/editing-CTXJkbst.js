import{b as j,d as U}from"./bilingual-pPIYdkgx.js";import{m as I}from"./index--913GYoI.js";import{d as S,o as L,w as E,a as O,h as a,r as k,n as H,b as M,s as h,c as b}from"./runtime-core.esm-bundler-B-ubnvtg.js";import{u as A}from"./ids-BkWgLYT0.js";import{a4 as J,a5 as _,a6 as q,a7 as G,a8 as N,a9 as W,aa as x,ab as z,ac as K,ad as Q,ae as F}from"./index-PhTTJ1Sp.js";import"./toolbar-DfyMbQAm.js";import{F as X,S as Y}from"./forms-BKLTdfLf.js";import"./runtime-dom.esm-bundler-grk9dm7P.js";import"./numeric-format-CBE_Wl02.js";import"./format-CQU3ijZI.js";const Z=S({name:"BaftTextEditor",props:{modelValue:String,defaultValue:String,allowRemoteImages:Boolean,toolbar:Array,labels:Object,label:String,ariaLabel:String,placeholder:String,dir:String,readOnly:Boolean,disabled:Boolean,required:Boolean,showToolbar:{type:Boolean,default:!0},showCharacterCount:{type:Boolean,default:!0}},emits:{"update:modelValue":r=>!0,blur:()=>!0},setup(r,{emit:t}){const d=k(null);let e;return L(()=>{const i=I(d.value,p=>{const v=r.modelValue;t("update:modelValue",p),v!==void 0&&H(()=>{e===i&&r.modelValue===v&&i.write(v??"")})},()=>t("blur"));e=i,M(()=>i.configure(r)),i.write(r.modelValue===void 0?r.defaultValue??"":r.modelValue??"")}),E(()=>r.modelValue,i=>{i!==void 0&&e?.write(i??"")},{flush:"post"}),O(()=>{e?.destroy(),e=void 0}),()=>a("div",{ref:d})}});function P(r,t,d){return S({name:r,props:{modelValue:{type:d},defaultValue:{type:d},name:String,label:String,calendar:String,locale:String,clearable:Boolean,min:String,max:String,disabled:Boolean,firstControlId:String,error:String},emits:{"update:modelValue":e=>!0,blur:()=>!0},setup(e,{emit:i}){const{id:p,anchor:v}=A(),T=`${p}-error`,y=h(e.defaultValue??null),g=h(null),D=b(()=>e.modelValue!==void 0),n=b(()=>D.value?e.modelValue:y.value),l=b(()=>z(t,e.min,e.max,e.calendar)),o=b(()=>x(t,n.value,l.value)),s=b(()=>g.value??K(t,o.value?null:n.value,l.value.calendar)),u=b(()=>o.value?null:n.value),V=b(()=>n.value!=null&&n.value!==""||s.value.some(c=>c!=null)),R=b(()=>Q(t,e.locale));E([D,()=>typeof n.value=="string"||n.value==null?n.value:n.value.from,()=>typeof n.value=="object"?n.value?.to:void 0,()=>e.min,()=>e.max,()=>l.value.calendar],()=>{g.value=null});function w(c,f){if(e.disabled)return;const $=s.value,B=N(t,$,c,f,l.value);if(B===$)return;const m=W(t,B,l.value.calendar);if(f&&(!m||x(t,m,l.value))){g.value=B;return}g.value=null,D.value||(y.value=m),i("update:modelValue",m)}return()=>a("fieldset",{...v,class:"bf-calendar",disabled:e.disabled,lang:e.locale,"aria-invalid":!!(o.value||e.error)||void 0,onFocusout(c){c.currentTarget.contains(c.relatedTarget)||i("blur")}},[a("legend",e.label??J(t,e.locale)),a("div",{class:"bf-calendar-parts"},R.value.map((c,f)=>{const $=_(t,s.value,c,l.value),B=s.value[f];return a("label",{key:f},[c.label,a("select",{id:f===0?e.firstControlId:void 0,"aria-invalid":!!(o.value||e.error)||void 0,"aria-describedby":e.error?T:void 0,disabled:e.disabled||!$.length,value:String(B??""),onChange(m){const C=m.currentTarget;w(f,C.value),C.value=String(s.value[f]??"")}},[a("option",{value:"",selected:B==null},"—"),...$.map(m=>a("option",{key:m,value:m,selected:B===m},q(c,m,l.value.calendar,e.locale)))])])})),e.clearable?a("button",{class:"bf-calendar-clear",type:"button","aria-disabled":!V.value||void 0,onClick(){V.value&&w(0,"")}},G(t,e.locale)):null,e.error?a("p",{class:"bf-calendar-error",id:T},e.error):null,...e.name?t==="range"?["from","to"].map(c=>a("input",{key:c,type:"hidden",name:`${e.name}.${c}`,value:typeof u.value=="object"?u.value?.[c]??"":""})):[a("input",{type:"hidden",name:e.name,value:typeof u.value=="string"?u.value:""})]:[]])}})}const ee=P("BaftDatePicker","date",String),ae=P("BaftTimePicker","time",String),te=P("BaftDateTimePicker","datetime",String),le=P("BaftDateRangePicker","range",Object),re={"مقدار مدل:":"Model value:","آغاز ":"From ","؛ پایان ":"; to ","تاریخ تحویل":"Delivery date","ساعت تحویل":"Delivery time","تقویم نمایشی":"Display calendar","هجری شمسی":"Solar Hijri (Jalali)",میلادی:"Gregorian","هجری قمری (محاسباتی)":"Islamic civil","تاریخ و ساعت تحویل":"Delivery date and time","بازهٔ تاریخ گزارش":"Report date range","یادداشت سفارش":"Order note","خروجی ":"Output: ","<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>":"<p>Delivery is scheduled for the <strong>morning shift</strong>.</p>"},be=j(r=>{const{t,lang:d,dir:e}=U(r,re),i="2025-03-21",p="09:30",v=r?"gregorian":"jalali",T=`${i}T${p}`,y={from:i,to:"2025-03-25"},g=t("<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>"),D=["bold","italic","link","table"];function n(l,o,s){return S({name:l,setup(){const u=h(o);return()=>a("div",{dir:e,lang:d},[s(u.value,V=>{u.value=V}),a("p",{role:"status"},[t("مقدار مدل: "),u.value&&typeof u.value=="object"?[t("آغاز "),a("bdi",{dir:"ltr"},u.value.from),t("؛ پایان "),a("bdi",{dir:"ltr"},u.value.to)]:a("bdi",{dir:"ltr"},u.value??"null")])])}})}return{"date-picker":{component:n("DatePickerDemo",i,(l,o)=>a(ee,{label:t("تاریخ تحویل"),calendar:v,modelValue:l,"onUpdate:modelValue":o})),code:t(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDatePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const date = ref<string | null>('${i}');
<\/script>

<template>
  <div dir="${e}" lang="${d}">
    <BaftDatePicker v-model="date" label="تاریخ تحویل"${r?' calendar="gregorian"':""} />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ date ?? 'null' }}</bdi></p>
  </div>
</template>`)},"time-picker":{component:n("TimePickerDemo",p,(l,o)=>a(ae,{label:t("ساعت تحویل"),modelValue:l,"onUpdate:modelValue":o})),code:t(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const time = ref<string | null>('${p}');
<\/script>

<template>
  <div dir="${e}" lang="${d}">
    <BaftTimePicker v-model="time" label="ساعت تحویل" />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ time ?? 'null' }}</bdi></p>
  </div>
</template>`)},"date-time-picker":{component:S({name:"DateTimePickerDemo",setup(){const l=k(v),o=k(T);return()=>a("div",{dir:e,lang:d},[a("div",{class:"ref-docs-calendar-setting"},a(X,{label:t("تقویم نمایشی")},{default:s=>a(Y,{...s,modelValue:l.value,"onUpdate:modelValue":u=>{l.value=u}},{default:()=>[a("option",{value:"jalali"},t("هجری شمسی")),a("option",{value:"gregorian"},t("میلادی")),a("option",{value:"islamic-civil"},t("هجری قمری (محاسباتی)"))]})})),a(te,{label:t("تاریخ و ساعت تحویل"),calendar:l.value,locale:r?"en":void 0,clearable:!0,modelValue:o.value,"onUpdate:modelValue":s=>{o.value=s}}),a("p",{role:"status"},[t("مقدار مدل: "),a("bdi",{dir:"ltr"},o.value??"null")])])}}),code:t(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateTimePicker, FormField, Select, type BaftCalendar} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const calendar = ref<BaftCalendar>('${v}');
const dateTime = ref<string | null>('${T}');
<\/script>

<template>
  <div dir="${e}" lang="${d}">
    <FormField v-slot="field" label="تقویم نمایشی">
      <Select v-bind="field" v-model="calendar">
        <option value="jalali">هجری شمسی</option>
        <option value="gregorian">میلادی</option>
        <option value="islamic-civil">هجری قمری (محاسباتی)</option>
      </Select>
    </FormField>
    <BaftDateTimePicker v-model="dateTime" :calendar="calendar" label="تاریخ و ساعت تحویل"${r?' locale="en"':""} clearable />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ dateTime ?? 'null' }}</bdi></p>
  </div>
</template>`)},"date-range-picker":{component:n("DateRangePickerDemo",y,(l,o)=>a(le,{label:t("بازهٔ تاریخ گزارش"),calendar:v,modelValue:l,"onUpdate:modelValue":o})),code:t(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateRangePicker, type BaftDateRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftDateRange | null>({from: '${y.from}', to: '${y.to}'});
<\/script>

<template>
  <div dir="${e}" lang="${d}">
    <BaftDateRangePicker v-model="range" label="بازهٔ تاریخ گزارش"${r?' calendar="gregorian"':""} />
    <p role="status">
      مقدار مدل:
      <template v-if="range">آغاز <bdi dir="ltr">{{ range.from }}</bdi>؛ پایان <bdi dir="ltr">{{ range.to }}</bdi></template>
      <bdi v-else dir="ltr">null</bdi>
    </p>
  </div>
</template>`)},"text-editor":{component:S({name:"TextEditorDemo",setup(){const l=k(g);return()=>a("div",{dir:e,lang:d},[a(Z,{label:t("یادداشت سفارش"),toolbar:D,dir:e,labels:r?F:void 0,modelValue:l.value,"onUpdate:modelValue":o=>{l.value=o}}),a("p",[t("خروجی "),a("bdi",{dir:"ltr",lang:"en"},"HTML")]),a("pre",{dir:"ltr",style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}},a("code",l.value))])}}),code:t(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTextEditor, type BaftTextEditorAction} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const html = ref('${g}');
const toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];${r?`
const labels = ${JSON.stringify(F,null,2)};`:""}
<\/script>

<template>
  <div dir="${e}" lang="${d}">
    <BaftTextEditor v-model="html" label="یادداشت سفارش" :toolbar="toolbar" dir="${e}"${r?' :labels="labels"':""} />
    <p>خروجی <bdi dir="ltr" lang="en">HTML</bdi></p>
    <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere"><code>{{ html }}</code></pre>
  </div>
</template>`)}}});export{be as demos};
