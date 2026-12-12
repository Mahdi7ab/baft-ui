import{b as j,d as U}from"./bilingual-pPIYdkgx.js";import{m as I}from"./index--913GYoI.js";import{d as h,o as L,w as R,a as O,h as a,r as P,n as A,b as H,s as C,c as g}from"./runtime-core.esm-bundler-B-ubnvtg.js";import{u as M}from"./ids-BkWgLYT0.js";import{a5 as J,a6 as _,a7 as q,a8 as G,a9 as N,aa as Q,ab as F,ac as W,ad as z,ae as K,Q as E}from"./index-ByWtEOaI.js";import"./toolbar-DfyMbQAm.js";import{F as X,S as Y}from"./forms-B3k8Ebpv.js";import"./runtime-dom.esm-bundler-grk9dm7P.js";import"./presentation-BcYMMRwo.js";import"./typed-slots-Cw9ZSx3P.js";import"./messages-Dtp-ZUyi.js";import"./numeric-format-CBE_Wl02.js";import"./format-DXibpa_-.js";const Z=h({name:"BaftTextEditor",props:{modelValue:String,defaultValue:String,allowRemoteImages:Boolean,toolbar:Array,labels:Object,label:String,ariaLabel:String,placeholder:String,dir:String,readOnly:Boolean,disabled:Boolean,required:Boolean,showToolbar:{type:Boolean,default:!0},showCharacterCount:{type:Boolean,default:!0}},emits:{"update:modelValue":r=>!0,blur:()=>!0},setup(r,{emit:t}){const u=P(null);let e;return L(()=>{const o=I(u.value,B=>{const s=r.modelValue;t("update:modelValue",B),s!==void 0&&A(()=>{e===o&&r.modelValue===s&&o.write(s??"")})},()=>t("blur"));e=o,H(()=>o.configure(r)),o.write(r.modelValue===void 0?r.defaultValue??"":r.modelValue??"")}),R(()=>r.modelValue,o=>{o!==void 0&&e?.write(o??"")},{flush:"post"}),O(()=>{e?.destroy(),e=void 0}),()=>a("div",{ref:u})}});function w(r,t,u){return h({name:r,props:{modelValue:{type:u},defaultValue:{type:u},name:String,label:String,calendar:String,locale:String,clearable:Boolean,min:String,max:String,disabled:Boolean,firstControlId:String,error:String},emits:{"update:modelValue":e=>!0,blur:()=>!0},setup(e,{emit:o}){const{id:B,anchor:s}=M(),f=`${B}-error`,D=C(e.defaultValue??null),y=C(null),S=g(()=>e.modelValue!==void 0),d=g(()=>S.value?e.modelValue:D.value),m=g(()=>W(t,e.min,e.max,e.calendar)),V=g(()=>F(t,d.value,m.value)),b=g(()=>y.value??z(t,V.value?null:d.value,m.value.calendar)),l=g(()=>V.value?null:d.value),i=g(()=>d.value!=null&&d.value!==""||b.value.some(n=>n!=null)),$=g(()=>K(t,e.locale));R([S,()=>typeof d.value=="string"||d.value==null?d.value:d.value.from,()=>typeof d.value=="object"?d.value?.to:void 0,()=>e.min,()=>e.max,()=>m.value.calendar],()=>{y.value=null});function c(n,p){if(e.disabled)return;const k=b.value,T=N(t,k,n,p,m.value);if(T===k)return;const v=Q(t,T,m.value.calendar);if(p&&(!v||F(t,v,m.value))){y.value=T;return}y.value=null,S.value||(D.value=v),o("update:modelValue",v)}return()=>a("fieldset",{...s,class:"bf-calendar",disabled:e.disabled,lang:e.locale,"aria-invalid":!!(V.value||e.error)||void 0,onFocusout(n){n.currentTarget.contains(n.relatedTarget)||o("blur")}},[a("legend",e.label??J(t,e.locale)),a("div",{class:"bf-calendar-parts"},$.value.map((n,p)=>{const k=_(t,b.value,n,m.value),T=b.value[p];return a("label",{key:p},[n.label,a("select",{id:p===0?e.firstControlId:void 0,"aria-invalid":!!(V.value||e.error)||void 0,"aria-describedby":e.error?f:void 0,disabled:e.disabled||!k.length,value:String(T??""),onChange(v){const x=v.currentTarget;c(p,x.value),x.value=String(b.value[p]??"")}},[a("option",{value:"",selected:T==null},"—"),...k.map(v=>a("option",{key:v,value:v,selected:T===v},q(n,v,m.value.calendar,e.locale)))])])})),e.clearable?a("button",{class:"bf-calendar-clear",type:"button","aria-disabled":!i.value||void 0,onClick(){i.value&&c(0,"")}},G(t,e.locale)):null,e.error?a("p",{class:"bf-calendar-error",id:f},e.error):null,...e.name?t==="range"?["from","to"].map(n=>a("input",{key:n,type:"hidden",name:`${e.name}.${n}`,value:typeof l.value=="object"?l.value?.[n]??"":""})):[a("input",{type:"hidden",name:e.name,value:typeof l.value=="string"?l.value:""})]:[]])}})}const ee=w("BaftDatePicker","date",String),ae=w("BaftTimePicker","time",String),te=w("BaftDateTimePicker","datetime",String),le=w("BaftDateRangePicker","range",Object),re={"مقدار مدل:":"Model value:","آغاز ":"From ","؛ پایان ":"; to ","تاریخ تحویل":"Delivery date","ساعت تحویل":"Delivery time","تقویم نمایشی":"Display calendar","هجری شمسی":"Solar Hijri (Jalali)",میلادی:"Gregorian","هجری قمری (محاسباتی)":"Islamic civil","تاریخ و ساعت تحویل":"Delivery date and time","بازهٔ تاریخ گزارش":"Report date range","یادداشت سفارش":"Order note","خروجی ":"Output: ","<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>":"<p>Delivery is scheduled for the <strong>morning shift</strong>.</p>"},Be=j(r=>{const{t,lang:u,dir:e}=U(r,re),o="2025-03-21",B="09:30",s=r?"gregorian":"jalali",f=r?"en":void 0,D=f?` locale="${f}"`:"",y=r?` calendar="${s}"${D}`:"",S=`${o}T${B}`,d={from:o,to:"2025-03-25"},m=t("<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>"),V=["bold","italic","link","table"];function b(l,i,$){return h({name:l,setup(){const c=C(i);return()=>a("div",{dir:e,lang:u},[$(c.value,n=>{c.value=n}),a("p",{role:"status"},[t("مقدار مدل: "),c.value&&typeof c.value=="object"?[t("آغاز "),a("bdi",{dir:"ltr"},c.value.from),t("؛ پایان "),a("bdi",{dir:"ltr"},c.value.to)]:a("bdi",{dir:"ltr"},c.value??"null")])])}})}return{"date-picker":{component:b("DatePickerDemo",o,(l,i)=>a(ee,{label:t("تاریخ تحویل"),calendar:s,locale:f,modelValue:l,"onUpdate:modelValue":i})),code:t(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDatePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const date = ref<string | null>('${o}');
<\/script>

<template>
  <div dir="${e}" lang="${u}">
    <BaftDatePicker v-model="date" label="تاریخ تحویل"${y} />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ date ?? 'null' }}</bdi></p>
  </div>
</template>`)},"time-picker":{component:b("TimePickerDemo",B,(l,i)=>a(ae,{label:t("ساعت تحویل"),locale:f,modelValue:l,"onUpdate:modelValue":i})),code:t(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const time = ref<string | null>('${B}');
<\/script>

<template>
  <div dir="${e}" lang="${u}">
    <BaftTimePicker v-model="time" label="ساعت تحویل"${D} />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ time ?? 'null' }}</bdi></p>
  </div>
</template>`)},"date-time-picker":{component:h({name:"DateTimePickerDemo",setup(){const l=P(s),i=P(S);return()=>a("div",{dir:e,lang:u},[a("div",{class:"ref-docs-calendar-setting"},a(X,{label:t("تقویم نمایشی")},{default:$=>a(Y,{...$,modelValue:l.value,"onUpdate:modelValue":c=>{l.value=c}},{default:()=>[a("option",{value:"jalali"},t("هجری شمسی")),a("option",{value:"gregorian"},t("میلادی")),a("option",{value:"islamic-civil"},t("هجری قمری (محاسباتی)"))]})})),a(te,{label:t("تاریخ و ساعت تحویل"),calendar:l.value,locale:f,clearable:!0,modelValue:i.value,"onUpdate:modelValue":$=>{i.value=$}}),a("p",{role:"status"},[t("مقدار مدل: "),a("bdi",{dir:"ltr"},i.value??"null")])])}}),code:t(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateTimePicker, FormField, Select, type BaftCalendar} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const calendar = ref<BaftCalendar>('${s}');
const dateTime = ref<string | null>('${S}');
<\/script>

<template>
  <div dir="${e}" lang="${u}">
    <FormField v-slot="field" label="تقویم نمایشی">
      <Select v-bind="field" v-model="calendar">
        <option value="jalali">هجری شمسی</option>
        <option value="gregorian">میلادی</option>
        <option value="islamic-civil">هجری قمری (محاسباتی)</option>
      </Select>
    </FormField>
    <BaftDateTimePicker v-model="dateTime" :calendar="calendar" label="تاریخ و ساعت تحویل"${D} clearable />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ dateTime ?? 'null' }}</bdi></p>
  </div>
</template>`)},"date-range-picker":{component:b("DateRangePickerDemo",d,(l,i)=>a(le,{label:t("بازهٔ تاریخ گزارش"),calendar:s,locale:f,modelValue:l,"onUpdate:modelValue":i})),code:t(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateRangePicker, type BaftDateRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftDateRange | null>({from: '${d.from}', to: '${d.to}'});
<\/script>

<template>
  <div dir="${e}" lang="${u}">
    <BaftDateRangePicker v-model="range" label="بازهٔ تاریخ گزارش"${y} />
    <p role="status">
      مقدار مدل:
      <template v-if="range">آغاز <bdi dir="ltr">{{ range.from }}</bdi>؛ پایان <bdi dir="ltr">{{ range.to }}</bdi></template>
      <bdi v-else dir="ltr">null</bdi>
    </p>
  </div>
</template>`)},"text-editor":{component:h({name:"TextEditorDemo",setup(){const l=P(m);return()=>a("div",{dir:e,lang:u},[a(Z,{label:t("یادداشت سفارش"),toolbar:V,dir:e,labels:r?E:void 0,modelValue:l.value,"onUpdate:modelValue":i=>{l.value=i}}),a("p",[t("خروجی "),a("bdi",{dir:"ltr",lang:"en"},"HTML")]),a("pre",{dir:"ltr",style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}},a("code",l.value))])}}),code:t(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTextEditor, type BaftTextEditorAction} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const html = ref('${m}');
const toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];${r?`
const labels = ${JSON.stringify(E,null,2)};`:""}
<\/script>

<template>
  <div dir="${e}" lang="${u}">
    <BaftTextEditor v-model="html" label="یادداشت سفارش" :toolbar="toolbar" dir="${e}"${r?' :labels="labels"':""} />
    <p>خروجی <bdi dir="ltr" lang="en">HTML</bdi></p>
    <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere"><code>{{ html }}</code></pre>
  </div>
</template>`)}}});export{Be as demos};
