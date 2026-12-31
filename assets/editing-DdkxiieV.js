import{b as G,d as J}from"./widgets-DOhz3AYf.js";import{m as W}from"./index-DWfQLfCo.js";import{d as P,o as Y,w as M,a as K,h as e,r as C,n as Q,b as X,s as E,c as ee,e as $}from"./runtime-core.esm-bundler-D_1FNXG4.js";import{u as F}from"./typed-slots-BRgH3cJu.js";import{ac as ae,ad as te,ae as w,af as I,ag as z,ah as le,ai as re,a0 as oe,aj as ie,ak as ne,al as O,am as de,an as se,ao as ue,ap as ce,aq as me,ar as fe,T as L}from"./index-CiUkMM5x.js";import{C as ve,d as be,a as pe}from"./date-calendar-action-bar-BJgVWow_.js";import"./toolbar-DfyMbQAm.js";import{F as ge,S as ye}from"./forms-Cf0Bjsgs.js";import{b as Be,d as Te,t as De,r as $e}from"./time-zone-picker-BYmkm7r6.js";import"./password-input-BPOoRTwC.js";import"./password-input-Bqn8O4Le.js";import"./control-locale-BDvF_iUQ.js";import"./availability-picker-CXPmdro0.js";import"./report-locales-CEI7TTaw.js";import"./runtime-dom.esm-bundler-k11NJNRR.js";import"./presentation-Dm7vgB6x.js";import"./messages-CLo2Nvjs.js";import"./numeric-format-CBE_Wl02.js";import"./format-DvpYcg9X.js";const Pe=P({name:"BaftTextEditor",props:{modelValue:String,defaultValue:String,allowRemoteImages:Boolean,toolbar:Array,labels:Object,label:String,ariaLabel:String,placeholder:String,dir:String,readOnly:Boolean,disabled:Boolean,required:Boolean,showToolbar:{type:Boolean,default:!0},showCharacterCount:{type:Boolean,default:!0}},emits:{"update:modelValue":l=>!0,blur:()=>!0},setup(l,{emit:a}){const o=C(null);let t;return Y(()=>{const r=W(o.value,d=>{const u=l.modelValue;a("update:modelValue",d),u!==void 0&&Q(()=>{t===r&&l.modelValue===u&&r.write(u??"")})},()=>a("blur"));t=r,X(()=>r.configure(l)),r.write(l.modelValue===void 0?l.defaultValue??"":l.modelValue??"")}),M(()=>l.modelValue,r=>{r!==void 0&&t?.write(r??"")},{flush:"post"}),K(()=>{t?.destroy(),t=void 0}),()=>e("div",{ref:o})}});function _(l,a,o){return P({name:l,props:{modelValue:{type:o},defaultValue:{type:o},name:String,label:String,calendar:String,locale:String,clearable:Boolean,showCalendar:Boolean,min:String,max:String,disabled:Boolean,firstControlId:String,error:String},emits:{"update:modelValue":t=>!0,blur:()=>!0},setup(t,{emit:r}){const{id:d,anchor:u}=F(),c=`${d}-error`,v=E(t.defaultValue??null),g=E(null),k=$(()=>t.modelValue!==void 0),b=$(()=>k.value?t.modelValue:v.value),f=$(()=>ue(a,t.min,t.max,t.calendar)),h=$(()=>O(a,b.value,f.value)),D=$(()=>t.error||ce(a,h.value,t.locale)),i=$(()=>g.value??me(a,h.value?null:b.value,f.value.calendar)),s=$(()=>h.value?null:b.value),S=$(()=>b.value!=null&&b.value!==""||i.value.some(y=>y!=null)),T=$(()=>fe(a,t.locale));M([k,()=>typeof b.value=="string"||b.value==null?b.value:b.value.from,()=>typeof b.value=="object"?b.value?.to:void 0,()=>t.min,()=>t.max,()=>f.value.calendar],()=>{g.value=null});function U(y,p){if(t.disabled)return;const B=i.value,n=ie(a,B,y,p,f.value);n!==B&&Z(n,p!=="")}function Z(y,p=!0){const B=ne(a,y,f.value.calendar);if(p&&(!B||O(a,B,f.value))){g.value=y;return}g.value=null,k.value||(v.value=B),r("update:modelValue",B)}function A(y,p){const B=de(a,i.value,y,f.value),n=i.value[p];return e("label",{key:p},[y.label,e("select",{id:p===0?t.firstControlId:void 0,"aria-invalid":!!(h.value||t.error)||void 0,"aria-describedby":D.value?c:void 0,disabled:t.disabled||!B.length,value:String(n??""),onChange(m){const V=m.currentTarget;U(p,V.value),V.value=String(i.value[p]??"")}},[e("option",{value:"",selected:n==null},"—"),...B.map(m=>e("option",{key:m,value:m,selected:n===m},se(y,m,f.value.calendar,t.locale)))])])}return()=>{const y=t.showCalendar?ae(a):[],p=T.value,B=y.length?e("div",{class:w(a)?"bf-calendar-range__pickers":void 0},y.map((n,m)=>{const V=te(a,i.value,n,f.value),N=w(a)?t.locale==="en"?m?"End date":"Start date":m?"تاریخ پایان":"تاریخ آغاز":t.label??I(a,t.locale),H=w(a)?n+(a==="range"?3:5):p.length,q=p.map((R,j)=>R.group==="time"&&R.offset>=n&&R.offset<H?A(R,j):null),x=w(a)?z(a,t.locale)[m]:void 0;return e("div",{key:n,class:["bf-calendar-grid__endpoint",x&&"bf-calendar-range__section"],role:x?"group":void 0,"aria-label":x?.label},[x?e("p",{class:"bf-calendar-range__heading","aria-hidden":"true"},x.label):null,ee(ve,{calendar:f.value.calendar,locale:t.locale,selected:re(i.value,n,f.value.calendar),...V,label:N,controlId:m===0?t.firstControlId:void 0,invalid:!!(h.value||t.error),errorId:D.value?c:void 0,disabled:t.disabled||f.value.invalid,onSelect(R){if(t.disabled)return;const j=le(a,i.value,n,R,f.value);j!==i.value&&Z(j)}}),q.some(Boolean)?e("div",{class:"bf-calendar-parts bf-calendar-time-fields bf-calendar-time-fields--combined"},q):null])})):w(a)?e("div",{class:"bf-calendar-range__pickers"},z(a,t.locale).map(n=>e("div",{key:n.offset,class:"bf-calendar-range__section",role:"group","aria-label":n.label},[e("p",{class:"bf-calendar-range__heading","aria-hidden":"true"},n.label),e("div",{class:"bf-calendar-parts"},p.map((m,V)=>V>=n.offset&&V<n.offset+n.size?A(m,V):null))]))):e("div",{class:"bf-calendar-parts"},p.map(A));return e("fieldset",{...u,class:"bf-calendar",disabled:t.disabled,lang:t.locale,"aria-invalid":!!(h.value||t.error)||void 0,onFocusout(n){const m=n.currentTarget;n.relatedTarget?m.contains(n.relatedTarget)||r("blur"):queueMicrotask(()=>{m.isConnected&&!m.contains(m.ownerDocument.activeElement)&&r("blur")})}},[e("legend",t.label??I(a,t.locale)),B,t.clearable?e("button",{class:"bf-calendar-clear",type:"button","aria-disabled":!S.value||void 0,onClick(){S.value&&U(0,"")}},oe(a,t.locale)):null,D.value?e("p",{class:"bf-calendar-error",id:c},D.value):null,...t.name?w(a)?["from","to"].map(n=>e("input",{key:n,type:"hidden",name:`${t.name}.${n}`,value:typeof s.value=="object"?s.value?.[n]??"":""})):[e("input",{type:"hidden",name:t.name,value:typeof s.value=="string"?s.value:""})]:[]])}}})}const ke=_("BaftDatePicker","date",String),he=_("BaftTimePicker","time",String),Se=_("BaftDateTimePicker","datetime",String),Ve=_("BaftDateRangePicker","range",Object),Re=_("BaftTimeRangePicker","timerange",Object),we=_("BaftDateTimeRangePicker","datetimerange",Object),Ce=P({name:"BaftDateRangePresets",props:{label:{type:String,required:!0},today:{type:String,required:!0},modelValue:{type:String,default:null},presets:{type:Array,default:()=>Be},calendar:String,min:String,max:String,locale:{type:String,default:"fa"},dir:String,name:String,disabled:Boolean},emits:["update:modelValue","range-change"],setup(l,{emit:a}){const{id:o,anchor:t}=F();return()=>{const r=Te(l.today,l.modelValue,l.calendar,l.locale,l.presets,l.min,l.max);return e("fieldset",{...t,class:"bf-range-presets",lang:l.locale,dir:l.dir,disabled:l.disabled},[e("legend",l.label),r.error!==null?e("p",{role:"status"},r.error):[r.unavailable?e("p",{role:"status"},r.text.current):null,r.options.length?e("div",{class:"bf-range-presets__options"},r.options.map(d=>e("label",{key:d.id,class:"bf-range-presets__option"},[e("input",{type:"radio",name:l.name||o,value:d.id,checked:r.selected===d.id,disabled:d.disabled,onChange:()=>{!l.disabled&&!d.disabled&&d.range&&(a("update:modelValue",d.id),a("range-change",d.range))}}),e("span",[e("strong",d.label),e("small",d.description),d.disabled?e("small",r.text.unavailable):null])]))):e("p",r.text.empty)]])}}}),_e=P({name:"BaftTimeZonePicker",props:{label:{type:String,required:!0},timeZones:{type:Array,required:!0},modelValue:{type:String,default:null},referenceTime:Number,name:String,locale:{type:String,default:"fa"},dir:String,disabled:Boolean,required:Boolean},emits:["update:modelValue"],setup(l,{emit:a}){const{id:o,anchor:t}=F();return()=>{const r=De(l.timeZones,l.modelValue,l.locale,l.referenceTime),d=r.error===null&&[r.reference&&o+"-reference",r.unavailable&&o+"-warning"].filter(Boolean).join(" ")||void 0;return e("div",{...t,class:"bf-time-zone",lang:l.locale,dir:l.dir},[e("label",{for:o},l.label),r.error!==null?[e("select",{id:o,disabled:!0,"aria-describedby":o+"-error"},[e("option",r.text.placeholder)]),e("p",{id:o+"-error",role:"status"},r.error)]:[e("select",{id:o,name:l.name,dir:"auto",value:r.selected,disabled:l.disabled||!r.groups.length,required:l.required,"aria-describedby":d,onChange:u=>{l.disabled||a("update:modelValue",u.target.value||null)}},[e("option",{value:"",selected:!r.selected},r.text.placeholder),...r.groups.map(u=>e("optgroup",{key:u.region,label:u.region},u.items.map(c=>e("option",{key:c.id,value:c.id,selected:r.selected===c.id},c.label))))]),r.groups.length?null:e("p",{role:"status"},r.text.empty),r.reference?e("p",{id:o+"-reference",class:"bf-time-zone__hint"},[r.text.offsets+" ",e("bdi",r.reference)]):null,r.unavailable?e("p",{id:o+"-warning",role:"status"},r.text.unavailable):null]])}}});function xe(l){const a=l?"en":"fa",o=l?"ltr":"rtl",t=l?"gregorian":"jalali",r=l?"Reporting period":"بازهٔ گزارش",d=l?"Time zone":"منطقهٔ زمانی",u=["UTC","Asia/Tehran","Europe/London","America/New_York"],c=Date.UTC(2026,3,6,9);return{"date-range-presets":{component:P({setup(){const v=C("last-7-days");return()=>{const g=v.value&&$e(v.value,"2026-04-06",t);return e("div",{lang:a,dir:o},[e(Ce,{label:r,today:"2026-04-06",calendar:t,locale:a,modelValue:v.value,"onUpdate:modelValue":k=>{v.value=k}}),e("p",{role:"status"},[g?e("bdi",{dir:"ltr"},g.from+" – "+g.to):null])])}}}),code:`<script setup lang="ts">
import {computed, ref} from 'vue';
import {BaftDateRangePresets, resolveDateRangePreset, type BaftDateRangePreset} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const preset = ref<BaftDateRangePreset | null>('last-7-days');
const range = computed(() => preset.value && resolveDateRangePreset(preset.value, '2026-04-06', '${t}'));
<\/script>

<template>
  <div lang="${a}" dir="${o}">
    <BaftDateRangePresets v-model="preset" label="${r}" today="2026-04-06" calendar="${t}" locale="${a}" />
    <p role="status"><bdi v-if="range" dir="ltr">{{ range.from }} – {{ range.to }}</bdi></p>
  </div>
</template>`},"time-zone-picker":{component:P({setup(){const v=C("Asia/Tehran");return()=>e("div",{lang:a,dir:o},[e(_e,{label:d,timeZones:u,referenceTime:c,locale:a,modelValue:v.value,"onUpdate:modelValue":g=>{v.value=g}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimeZonePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const zone = ref<string | null>('Asia/Tehran');
const timeZones = ['UTC', 'Asia/Tehran', 'Europe/London', 'America/New_York'];
const referenceTime = Date.UTC(2026, 3, 6, 9);
<\/script>

<template>
  <div lang="${a}" dir="${o}">
    <BaftTimeZonePicker v-model="zone" label="${d}" :time-zones="timeZones" :reference-time="referenceTime" locale="${a}" />
  </div>
</template>`}}}const Ue={"مقدار مدل:":"Model value:","آغاز ":"From ","؛ پایان ":"; to ","تاریخ تحویل":"Delivery date","ساعت تحویل":"Delivery time","تقویم نمایشی":"Display calendar","هجری شمسی":"Solar Hijri (Jalali)",میلادی:"Gregorian","هجری قمری (محاسباتی)":"Islamic civil","تاریخ و ساعت تحویل":"Delivery date and time","بازهٔ تاریخ گزارش":"Report date range","بازهٔ کاری":"Working hours","بازهٔ رزرو":"Booking window","یادداشت سفارش":"Order note","خروجی ":"Output: ","<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>":"<p>Delivery is scheduled for the <strong>morning shift</strong>.</p>"},Xe=G(l=>{const{t:a,lang:o,dir:t}=J(l,Ue),r="2025-03-21",d="09:30",u=l?"gregorian":"jalali",c=l?"en":void 0,v=c?` locale="${c}"`:"",g=l?` calendar="${u}"${v}`:"",k=`${r}T${d}`,b={from:r,to:"2025-03-25"},f=a("<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>"),h=["bold","italic","link","table"];function D(i,s,S){return P({name:i,setup(){const T=E(s);return()=>e("div",{dir:t,lang:o},[S(T.value,U=>{T.value=U}),e("p",{role:"status"},[a("مقدار مدل: "),T.value&&typeof T.value=="object"?[a("آغاز "),e("bdi",{dir:"ltr"},T.value.from),a("؛ پایان "),e("bdi",{dir:"ltr"},T.value.to)]:e("bdi",{dir:"ltr"},T.value??"null")])])}})}return{"availability-picker":pe(l)["availability-picker"],...xe(l),"date-calendar":be(l)["date-calendar"],"date-picker":{component:D("DatePickerDemo",r,(i,s)=>e(ke,{label:a("تاریخ تحویل"),calendar:u,locale:c,modelValue:i,"onUpdate:modelValue":s})),code:a(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDatePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const date = ref<string | null>('${r}');
<\/script>

<template>
  <div dir="${t}" lang="${o}">
    <BaftDatePicker v-model="date" label="تاریخ تحویل"${g} />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ date ?? 'null' }}</bdi></p>
  </div>
</template>`)},"time-picker":{component:D("TimePickerDemo",d,(i,s)=>e(he,{label:a("ساعت تحویل"),locale:c,modelValue:i,"onUpdate:modelValue":s})),code:a(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const time = ref<string | null>('${d}');
<\/script>

<template>
  <div dir="${t}" lang="${o}">
    <BaftTimePicker v-model="time" label="ساعت تحویل"${v} />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ time ?? 'null' }}</bdi></p>
  </div>
</template>`)},"date-time-picker":{component:P({name:"DateTimePickerDemo",setup(){const i=C(u),s=C(k);return()=>e("div",{dir:t,lang:o},[e("div",{class:"ref-docs-calendar-setting"},e(ge,{label:a("تقویم نمایشی")},{default:S=>e(ye,{...S,modelValue:i.value,"onUpdate:modelValue":T=>{i.value=T}},{default:()=>[e("option",{value:"jalali"},a("هجری شمسی")),e("option",{value:"gregorian"},a("میلادی")),e("option",{value:"islamic-civil"},a("هجری قمری (محاسباتی)"))]})})),e(Se,{label:a("تاریخ و ساعت تحویل"),calendar:i.value,locale:c,clearable:!0,modelValue:s.value,"onUpdate:modelValue":S=>{s.value=S}}),e("p",{role:"status"},[a("مقدار مدل: "),e("bdi",{dir:"ltr"},s.value??"null")])])}}),code:a(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateTimePicker, FormField, Select, type BaftCalendar} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const calendar = ref<BaftCalendar>('${u}');
const dateTime = ref<string | null>('${k}');
<\/script>

<template>
  <div dir="${t}" lang="${o}">
    <FormField v-slot="field" label="تقویم نمایشی">
      <Select v-bind="field" v-model="calendar">
        <option value="jalali">هجری شمسی</option>
        <option value="gregorian">میلادی</option>
        <option value="islamic-civil">هجری قمری (محاسباتی)</option>
      </Select>
    </FormField>
    <BaftDateTimePicker v-model="dateTime" :calendar="calendar" label="تاریخ و ساعت تحویل"${v} clearable />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ dateTime ?? 'null' }}</bdi></p>
  </div>
</template>`)},"date-range-picker":{component:D("DateRangePickerDemo",b,(i,s)=>e(Ve,{label:a("بازهٔ تاریخ گزارش"),calendar:u,locale:c,modelValue:i,"onUpdate:modelValue":s})),code:a(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateRangePicker, type BaftDateRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftDateRange | null>({from: '${b.from}', to: '${b.to}'});
<\/script>

<template>
  <div dir="${t}" lang="${o}">
    <BaftDateRangePicker v-model="range" label="بازهٔ تاریخ گزارش"${g} />
    <p role="status">
      مقدار مدل:
      <template v-if="range">آغاز <bdi dir="ltr">{{ range.from }}</bdi>؛ پایان <bdi dir="ltr">{{ range.to }}</bdi></template>
      <bdi v-else dir="ltr">null</bdi>
    </p>
  </div>
</template>`)},"time-range-picker":{component:D("TimeRangePickerDemo",{from:"09:00",to:"17:00"},(i,s)=>e(Re,{label:a("بازهٔ کاری"),locale:c,clearable:!0,modelValue:i,"onUpdate:modelValue":s})),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimeRangePicker, type BaftTimeRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftTimeRange | null>({from: '09:00', to: '17:00'});
<\/script>

<template>
  <div dir="${t}" lang="${o}">
    <BaftTimeRangePicker v-model="range" label="${a("بازهٔ کاری")}"${v} clearable />
    <p role="status"><bdi dir="ltr">{{ range?.from ?? '—' }} – {{ range?.to ?? '—' }}</bdi></p>
  </div>
</template>`},"date-time-range-picker":{component:D("DateTimeRangePickerDemo",{from:"2025-03-21T09:00",to:"2025-03-21T17:00"},(i,s)=>e(we,{label:a("بازهٔ رزرو"),calendar:u,locale:c,showCalendar:!0,clearable:!0,modelValue:i,"onUpdate:modelValue":s})),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateTimeRangePicker, type BaftDateTimeRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftDateTimeRange | null>({from: '2025-03-21T09:00', to: '2025-03-21T17:00'});
<\/script>

<template>
  <div dir="${t}" lang="${o}">
    <BaftDateTimeRangePicker v-model="range" label="${a("بازهٔ رزرو")}"${g} show-calendar clearable />
    <p role="status"><bdi dir="ltr">{{ range?.from ?? '—' }} – {{ range?.to ?? '—' }}</bdi></p>
  </div>
</template>`},"text-editor":{component:P({name:"TextEditorDemo",setup(){const i=C(f);return()=>e("div",{dir:t,lang:o},[e(Pe,{label:a("یادداشت سفارش"),toolbar:h,dir:t,labels:l?L:void 0,modelValue:i.value,"onUpdate:modelValue":s=>{i.value=s}}),e("p",[a("خروجی "),e("bdi",{dir:"ltr",lang:"en"},"HTML")]),e("pre",{dir:"ltr",style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}},e("code",i.value))])}}),code:a(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTextEditor, type BaftTextEditorAction} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const html = ref('${f}');
const toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];${l?`
const labels = ${JSON.stringify(L,null,2)};`:""}
<\/script>

<template>
  <div dir="${t}" lang="${o}">
    <BaftTextEditor v-model="html" label="یادداشت سفارش" :toolbar="toolbar" dir="${t}"${l?' :labels="labels"':""} />
    <p>خروجی <bdi dir="ltr" lang="en">HTML</bdi></p>
    <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere"><code>{{ html }}</code></pre>
  </div>
</template>`)}}});export{Xe as demos};
