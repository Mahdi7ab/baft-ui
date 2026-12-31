import{b as H,d as G}from"./widgets-CrPCorvv.js";import{m as J}from"./index-DWfQLfCo.js";import{d as B,o as Y,w as W,a as K,h as e,r as w,n as Q,b as X,s as E,c as ee,e as h}from"./runtime-dom.esm-bundler-BamTb3pq.js";import{u as q}from"./typed-slots-oC2SFvth.js";import{ac as ae,ad as te,ae as C,af as O,ag as Z,ah as le,ai as re,a0 as oe,aj as ie,ak as ne,al as L,am as de,an as se,ao as ue,ap as ce,aq as me,ar as fe,T as M}from"./index-DVBAIjbM.js";import{C as ve,d as be,a as pe}from"./date-calendar-action-bar-ZuDmtafQ.js";import"./toolbar-DfyMbQAm.js";import{F as ge,S as ye}from"./forms-Cef0eGsY.js";import{f as Be,d as ke,t as Te,b as De,a as he,w as Pe,c as $e,e as Se,r as Ve}from"./scheduling-inputs-Ch7NmY1G.js";import"./password-input-CF2JKY8J.js";import"./password-input-asmjCM2x.js";import"./control-locale-D8vC6jRV.js";import"./availability-picker-CK6L9sXC.js";import"./action-bar-B0P-e4bn.js";import"./action-bar-CB0B_UbI.js";import"./report-locales-CEI7TTaw.js";import"./messages-CLo2Nvjs.js";import"./numeric-format-CBE_Wl02.js";import"./format-Duav9m_K.js";const we=B({name:"BaftTextEditor",props:{modelValue:String,defaultValue:String,allowRemoteImages:Boolean,toolbar:Array,labels:Object,label:String,ariaLabel:String,placeholder:String,dir:String,readOnly:Boolean,disabled:Boolean,required:Boolean,showToolbar:{type:Boolean,default:!0},showCharacterCount:{type:Boolean,default:!0}},emits:{"update:modelValue":t=>!0,blur:()=>!0},setup(t,{emit:l}){const o=w(null);let a;return Y(()=>{const r=J(o.value,i=>{const n=t.modelValue;l("update:modelValue",i),n!==void 0&&Q(()=>{a===r&&t.modelValue===n&&r.write(n??"")})},()=>l("blur"));a=r,X(()=>r.configure(t)),r.write(t.modelValue===void 0?t.defaultValue??"":t.modelValue??"")}),W(()=>t.modelValue,r=>{r!==void 0&&a?.write(r??"")},{flush:"post"}),K(()=>{a?.destroy(),a=void 0}),()=>e("div",{ref:o})}});function _(t,l,o){return B({name:t,props:{modelValue:{type:o},defaultValue:{type:o},name:String,label:String,calendar:String,locale:String,clearable:Boolean,showCalendar:Boolean,min:String,max:String,disabled:Boolean,firstControlId:String,error:String},emits:{"update:modelValue":a=>!0,blur:()=>!0},setup(a,{emit:r}){const{id:i,anchor:n}=q(),c=`${i}-error`,v=E(a.defaultValue??null),g=E(null),P=h(()=>a.modelValue!==void 0),b=h(()=>P.value?a.modelValue:v.value),f=h(()=>ue(l,a.min,a.max,a.calendar)),$=h(()=>L(l,b.value,f.value)),D=h(()=>a.error||ce(l,$.value,a.locale)),d=h(()=>g.value??me(l,$.value?null:b.value,f.value.calendar)),u=h(()=>$.value?null:b.value),S=h(()=>b.value!=null&&b.value!==""||d.value.some(y=>y!=null)),T=h(()=>fe(l,a.locale));W([P,()=>typeof b.value=="string"||b.value==null?b.value:b.value.from,()=>typeof b.value=="object"?b.value?.to:void 0,()=>a.min,()=>a.max,()=>f.value.calendar],()=>{g.value=null});function A(y,p){if(a.disabled)return;const k=d.value,s=ie(l,k,y,p,f.value);s!==k&&F(s,p!=="")}function F(y,p=!0){const k=ne(l,y,f.value.calendar);if(p&&(!k||L(l,k,f.value))){g.value=y;return}g.value=null,P.value||(v.value=k),r("update:modelValue",k)}function j(y,p){const k=de(l,d.value,y,f.value),s=d.value[p];return e("label",{key:p},[y.label,e("select",{id:p===0?a.firstControlId:void 0,"aria-invalid":!!($.value||a.error)||void 0,"aria-describedby":D.value?c:void 0,disabled:a.disabled||!k.length,value:String(s??""),onChange(m){const V=m.currentTarget;A(p,V.value),V.value=String(d.value[p]??"")}},[e("option",{value:"",selected:s==null},"—"),...k.map(m=>e("option",{key:m,value:m,selected:s===m},se(y,m,f.value.calendar,a.locale)))])])}return()=>{const y=a.showCalendar?ae(l):[],p=T.value,k=y.length?e("div",{class:C(l)?"bf-calendar-range__pickers":void 0},y.map((s,m)=>{const V=te(l,d.value,s,f.value),z=C(l)?a.locale==="en"?m?"End date":"Start date":m?"تاریخ پایان":"تاریخ آغاز":a.label??O(l,a.locale),N=C(l)?s+(l==="range"?3:5):p.length,I=p.map((R,U)=>R.group==="time"&&R.offset>=s&&R.offset<N?j(R,U):null),x=C(l)?Z(l,a.locale)[m]:void 0;return e("div",{key:s,class:["bf-calendar-grid__endpoint",x&&"bf-calendar-range__section"],role:x?"group":void 0,"aria-label":x?.label},[x?e("p",{class:"bf-calendar-range__heading","aria-hidden":"true"},x.label):null,ee(ve,{calendar:f.value.calendar,locale:a.locale,selected:re(d.value,s,f.value.calendar),...V,label:z,controlId:m===0?a.firstControlId:void 0,invalid:!!($.value||a.error),errorId:D.value?c:void 0,disabled:a.disabled||f.value.invalid,onSelect(R){if(a.disabled)return;const U=le(l,d.value,s,R,f.value);U!==d.value&&F(U)}}),I.some(Boolean)?e("div",{class:"bf-calendar-parts bf-calendar-time-fields bf-calendar-time-fields--combined"},I):null])})):C(l)?e("div",{class:"bf-calendar-range__pickers"},Z(l,a.locale).map(s=>e("div",{key:s.offset,class:"bf-calendar-range__section",role:"group","aria-label":s.label},[e("p",{class:"bf-calendar-range__heading","aria-hidden":"true"},s.label),e("div",{class:"bf-calendar-parts"},p.map((m,V)=>V>=s.offset&&V<s.offset+s.size?j(m,V):null))]))):e("div",{class:"bf-calendar-parts"},p.map(j));return e("fieldset",{...n,class:"bf-calendar",disabled:a.disabled,lang:a.locale,"aria-invalid":!!($.value||a.error)||void 0,onFocusout(s){const m=s.currentTarget;s.relatedTarget?m.contains(s.relatedTarget)||r("blur"):queueMicrotask(()=>{m.isConnected&&!m.contains(m.ownerDocument.activeElement)&&r("blur")})}},[e("legend",a.label??O(l,a.locale)),k,a.clearable?e("button",{class:"bf-calendar-clear",type:"button","aria-disabled":!S.value||void 0,onClick(){S.value&&A(0,"")}},oe(l,a.locale)):null,D.value?e("p",{class:"bf-calendar-error",id:c},D.value):null,...a.name?C(l)?["from","to"].map(s=>e("input",{key:s,type:"hidden",name:`${a.name}.${s}`,value:typeof u.value=="object"?u.value?.[s]??"":""})):[e("input",{type:"hidden",name:a.name,value:typeof u.value=="string"?u.value:""})]:[]])}}})}const Re=_("BaftDatePicker","date",String),Ce=_("BaftTimePicker","time",String),_e=_("BaftDateTimePicker","datetime",String),xe=_("BaftDateRangePicker","range",Object),Ae=_("BaftTimeRangePicker","timerange",Object),Ue=_("BaftDateTimeRangePicker","datetimerange",Object),qe=B({name:"BaftDateRangePresets",props:{label:{type:String,required:!0},today:{type:String,required:!0},modelValue:{type:String,default:null},presets:{type:Array,default:()=>Be},calendar:String,min:String,max:String,locale:{type:String,default:"fa"},dir:String,name:String,disabled:Boolean},emits:["update:modelValue","range-change"],setup(t,{emit:l}){const{id:o,anchor:a}=q();return()=>{const r=ke(t.today,t.modelValue,t.calendar,t.locale,t.presets,t.min,t.max);return e("fieldset",{...a,class:"bf-range-presets",lang:t.locale,dir:t.dir,disabled:t.disabled},[e("legend",t.label),r.error!==null?e("p",{role:"status"},r.error):[r.unavailable?e("p",{role:"status"},r.text.current):null,r.options.length?e("div",{class:"bf-range-presets__options"},r.options.map(i=>e("label",{key:i.id,class:"bf-range-presets__option"},[e("input",{type:"radio",name:t.name||o,value:i.id,checked:r.selected===i.id,disabled:i.disabled,onChange:()=>{!t.disabled&&!i.disabled&&i.range&&(l("update:modelValue",i.id),l("range-change",i.range))}}),e("span",[e("strong",i.label),e("small",i.description),i.disabled?e("small",r.text.unavailable):null])]))):e("p",r.text.empty)]])}}}),je=B({name:"BaftTimeZonePicker",props:{label:{type:String,required:!0},timeZones:{type:Array,required:!0},modelValue:{type:String,default:null},referenceTime:Number,name:String,locale:{type:String,default:"fa"},dir:String,disabled:Boolean,required:Boolean},emits:["update:modelValue"],setup(t,{emit:l}){const{id:o,anchor:a}=q();return()=>{const r=Te(t.timeZones,t.modelValue,t.locale,t.referenceTime),i=r.error===null&&[r.reference&&o+"-reference",r.unavailable&&o+"-warning"].filter(Boolean).join(" ")||void 0;return e("div",{...a,class:"bf-time-zone",lang:t.locale,dir:t.dir},[e("label",{for:o},t.label),r.error!==null?[e("select",{id:o,disabled:!0,"aria-describedby":o+"-error"},[e("option",r.text.placeholder)]),e("p",{id:o+"-error",role:"status"},r.error)]:[e("select",{id:o,name:t.name,dir:"auto",value:r.selected,disabled:t.disabled||!r.groups.length,required:t.required,"aria-describedby":i,onChange:n=>{t.disabled||l("update:modelValue",n.target.value||null)}},[e("option",{value:"",selected:!r.selected},r.text.placeholder),...r.groups.map(n=>e("optgroup",{key:n.region,label:n.region},n.items.map(c=>e("option",{key:c.id,value:c.id,selected:r.selected===c.id},c.label))))]),r.groups.length?null:e("p",{role:"status"},r.text.empty),r.reference?e("p",{id:o+"-reference",class:"bf-time-zone__hint"},[r.text.offsets+" ",e("bdi",r.reference)]):null,r.unavailable?e("p",{id:o+"-warning",role:"status"},r.text.unavailable):null]])}}}),Ee=B({name:"BaftWeekdayPicker",props:{label:{type:String,required:!0},modelValue:{type:Array,default:()=>[]},weekStartsOn:Number,locale:{type:String,default:"fa"},dir:String,name:String,disabled:Boolean,showActions:{type:Boolean,default:!0}},emits:["update:modelValue"],setup(t,{emit:l}){const o=a=>{t.disabled||l("update:modelValue",a)};return()=>{const a=Pe(t.modelValue,t.locale,t.weekStartsOn);return e("fieldset",{class:"bf-weekdays",lang:t.locale,dir:t.dir,disabled:t.disabled},[e("legend",t.label),e("div",{class:"bf-weekdays__options"},a.days.map(({day:r,label:i,checked:n})=>e("label",{key:r,class:"bf-weekdays__option"},[e("input",{type:"checkbox",name:t.name,value:r,checked:n,onChange:()=>o($e(a.selected,r))}),e("span",i)]))),e("div",{class:"bf-weekdays__footer"},[e("span",{role:"status"},a.invalid?a.text.invalid:a.text.count(a.selected.length)),t.showActions?e("button",{type:"button",disabled:t.disabled,"aria-disabled":a.selected.length===7||void 0,onClick:()=>{a.selected.length!==7&&o([...Se])}},a.text.all):null,t.showActions?e("button",{type:"button",disabled:t.disabled,"aria-disabled":!a.selected.length||void 0,onClick:()=>{a.selected.length&&o([])}},a.text.clear):null])])}}}),Fe=B({name:"BaftDurationPicker",props:{label:{type:String,required:!0},modelValue:{type:Number,default:null},options:{type:Array,default:()=>De},locale:{type:String,default:"fa"},dir:String,name:String,disabled:Boolean,required:Boolean},emits:["update:modelValue"],setup(t,{emit:l}){const{id:o,anchor:a}=q();return()=>{const r=he(t.options,t.modelValue,t.locale);return e("div",{...a,class:"bf-duration",lang:t.locale,dir:t.dir},[e("label",{for:o},t.label),e("select",{id:o,name:t.name,value:r.selected??"",disabled:t.disabled||r.invalid||!r.items.length,required:t.required,"aria-describedby":r.invalid||!r.items.length||r.unavailable?o+"-status":void 0,onChange:i=>{const n=i.target.value;!t.disabled&&!r.invalid&&l("update:modelValue",n===""?null:Number(n))}},[e("option",{value:"",selected:r.selected===null},r.text.placeholder),...r.items.map(i=>e("option",{key:i.seconds,value:i.seconds,selected:r.selected===i.seconds},i.label))]),r.invalid||!r.items.length||r.unavailable?e("p",{id:o+"-status",role:"status"},r.invalid?r.text.invalid:r.items.length?r.text.unavailable:r.text.empty):null])}}});function Ie(t){const l=t?"en":"fa",o=t?"ltr":"rtl",a=t?"gregorian":"jalali",r=t?"Reporting period":"بازهٔ گزارش",i=t?"Time zone":"منطقهٔ زمانی",n=["UTC","Asia/Tehran","Europe/London","America/New_York"],c=Date.UTC(2026,3,6,9);return{"date-range-presets":{component:B({setup(){const v=w("last-7-days");return()=>{const g=v.value&&Ve(v.value,"2026-04-06",a);return e("div",{lang:l,dir:o},[e(qe,{label:r,today:"2026-04-06",calendar:a,locale:l,modelValue:v.value,"onUpdate:modelValue":P=>{v.value=P}}),e("p",{role:"status"},[g?e("bdi",{dir:"ltr"},g.from+" – "+g.to):null])])}}}),code:`<script setup lang="ts">
import {computed, ref} from 'vue';
import {BaftDateRangePresets, resolveDateRangePreset, type BaftDateRangePreset} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const preset = ref<BaftDateRangePreset | null>('last-7-days');
const range = computed(() => preset.value && resolveDateRangePreset(preset.value, '2026-04-06', '${a}'));
<\/script>

<template>
  <div lang="${l}" dir="${o}">
    <BaftDateRangePresets v-model="preset" label="${r}" today="2026-04-06" calendar="${a}" locale="${l}" />
    <p role="status"><bdi v-if="range" dir="ltr">{{ range.from }} – {{ range.to }}</bdi></p>
  </div>
</template>`},"time-zone-picker":{component:B({setup(){const v=w("Asia/Tehran");return()=>e("div",{lang:l,dir:o},[e(je,{label:i,timeZones:n,referenceTime:c,locale:l,modelValue:v.value,"onUpdate:modelValue":g=>{v.value=g}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimeZonePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const zone = ref<string | null>('Asia/Tehran');
const timeZones = ['UTC', 'Asia/Tehran', 'Europe/London', 'America/New_York'];
const referenceTime = Date.UTC(2026, 3, 6, 9);
<\/script>

<template>
  <div lang="${l}" dir="${o}">
    <BaftTimeZonePicker v-model="zone" label="${i}" :time-zones="timeZones" :reference-time="referenceTime" locale="${l}" />
  </div>
</template>`}}}function Oe(t){const l=t?"en":"fa",o=t?"ltr":"rtl",a=t?"Recurring days":"روزهای تکرار",r=t?"Session duration":"مدت جلسه";return{"weekday-picker":{component:B({setup(){const i=w([1,3,5]);return()=>e("div",{lang:l,dir:o},[e(Ee,{label:a,locale:l,modelValue:i.value,"onUpdate:modelValue":n=>{i.value=n}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftWeekdayPicker, type BaftWeekday} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const days = ref<BaftWeekday[]>([1, 3, 5]);
<\/script>

<template>
  <div lang="${l}" dir="${o}">
    <BaftWeekdayPicker v-model="days" label="${a}" locale="${l}" />
  </div>
</template>`},"duration-picker":{component:B({setup(){const i=w(1800);return()=>e("div",{lang:l,dir:o},[e(Fe,{label:r,locale:l,modelValue:i.value,"onUpdate:modelValue":n=>{i.value=n}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDurationPicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const seconds = ref<number | null>(1800);
<\/script>

<template>
  <div lang="${l}" dir="${o}">
    <BaftDurationPicker v-model="seconds" label="${r}" locale="${l}" />
  </div>
</template>`}}}const Ze={"مقدار مدل:":"Model value:","آغاز ":"From ","؛ پایان ":"; to ","تاریخ تحویل":"Delivery date","ساعت تحویل":"Delivery time","تقویم نمایشی":"Display calendar","هجری شمسی":"Solar Hijri (Jalali)",میلادی:"Gregorian","هجری قمری (محاسباتی)":"Islamic civil","تاریخ و ساعت تحویل":"Delivery date and time","بازهٔ تاریخ گزارش":"Report date range","بازهٔ کاری":"Working hours","بازهٔ رزرو":"Booking window","یادداشت سفارش":"Order note","خروجی ":"Output: ","<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>":"<p>Delivery is scheduled for the <strong>morning shift</strong>.</p>"},na=H(t=>{const{t:l,lang:o,dir:a}=G(t,Ze),r="2025-03-21",i="09:30",n=t?"gregorian":"jalali",c=t?"en":void 0,v=c?` locale="${c}"`:"",g=t?` calendar="${n}"${v}`:"",P=`${r}T${i}`,b={from:r,to:"2025-03-25"},f=l("<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>"),$=["bold","italic","link","table"];function D(d,u,S){return B({name:d,setup(){const T=E(u);return()=>e("div",{dir:a,lang:o},[S(T.value,A=>{T.value=A}),e("p",{role:"status"},[l("مقدار مدل: "),T.value&&typeof T.value=="object"?[l("آغاز "),e("bdi",{dir:"ltr"},T.value.from),l("؛ پایان "),e("bdi",{dir:"ltr"},T.value.to)]:e("bdi",{dir:"ltr"},T.value??"null")])])}})}return{"availability-picker":pe(t)["availability-picker"],...Ie(t),...Oe(t),"date-calendar":be(t)["date-calendar"],"date-picker":{component:D("DatePickerDemo",r,(d,u)=>e(Re,{label:l("تاریخ تحویل"),calendar:n,locale:c,modelValue:d,"onUpdate:modelValue":u})),code:l(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDatePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const date = ref<string | null>('${r}');
<\/script>

<template>
  <div dir="${a}" lang="${o}">
    <BaftDatePicker v-model="date" label="تاریخ تحویل"${g} />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ date ?? 'null' }}</bdi></p>
  </div>
</template>`)},"time-picker":{component:D("TimePickerDemo",i,(d,u)=>e(Ce,{label:l("ساعت تحویل"),locale:c,modelValue:d,"onUpdate:modelValue":u})),code:l(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const time = ref<string | null>('${i}');
<\/script>

<template>
  <div dir="${a}" lang="${o}">
    <BaftTimePicker v-model="time" label="ساعت تحویل"${v} />
    <p role="status">مقدار مدل: <bdi dir="ltr">{{ time ?? 'null' }}</bdi></p>
  </div>
</template>`)},"date-time-picker":{component:B({name:"DateTimePickerDemo",setup(){const d=w(n),u=w(P);return()=>e("div",{dir:a,lang:o},[e("div",{class:"ref-docs-calendar-setting"},e(ge,{label:l("تقویم نمایشی")},{default:S=>e(ye,{...S,modelValue:d.value,"onUpdate:modelValue":T=>{d.value=T}},{default:()=>[e("option",{value:"jalali"},l("هجری شمسی")),e("option",{value:"gregorian"},l("میلادی")),e("option",{value:"islamic-civil"},l("هجری قمری (محاسباتی)"))]})})),e(_e,{label:l("تاریخ و ساعت تحویل"),calendar:d.value,locale:c,clearable:!0,modelValue:u.value,"onUpdate:modelValue":S=>{u.value=S}}),e("p",{role:"status"},[l("مقدار مدل: "),e("bdi",{dir:"ltr"},u.value??"null")])])}}),code:l(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateTimePicker, FormField, Select, type BaftCalendar} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const calendar = ref<BaftCalendar>('${n}');
const dateTime = ref<string | null>('${P}');
<\/script>

<template>
  <div dir="${a}" lang="${o}">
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
</template>`)},"date-range-picker":{component:D("DateRangePickerDemo",b,(d,u)=>e(xe,{label:l("بازهٔ تاریخ گزارش"),calendar:n,locale:c,modelValue:d,"onUpdate:modelValue":u})),code:l(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateRangePicker, type BaftDateRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftDateRange | null>({from: '${b.from}', to: '${b.to}'});
<\/script>

<template>
  <div dir="${a}" lang="${o}">
    <BaftDateRangePicker v-model="range" label="بازهٔ تاریخ گزارش"${g} />
    <p role="status">
      مقدار مدل:
      <template v-if="range">آغاز <bdi dir="ltr">{{ range.from }}</bdi>؛ پایان <bdi dir="ltr">{{ range.to }}</bdi></template>
      <bdi v-else dir="ltr">null</bdi>
    </p>
  </div>
</template>`)},"time-range-picker":{component:D("TimeRangePickerDemo",{from:"09:00",to:"17:00"},(d,u)=>e(Ae,{label:l("بازهٔ کاری"),locale:c,clearable:!0,modelValue:d,"onUpdate:modelValue":u})),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimeRangePicker, type BaftTimeRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftTimeRange | null>({from: '09:00', to: '17:00'});
<\/script>

<template>
  <div dir="${a}" lang="${o}">
    <BaftTimeRangePicker v-model="range" label="${l("بازهٔ کاری")}"${v} clearable />
    <p role="status"><bdi dir="ltr">{{ range?.from ?? '—' }} – {{ range?.to ?? '—' }}</bdi></p>
  </div>
</template>`},"date-time-range-picker":{component:D("DateTimeRangePickerDemo",{from:"2025-03-21T09:00",to:"2025-03-21T17:00"},(d,u)=>e(Ue,{label:l("بازهٔ رزرو"),calendar:n,locale:c,showCalendar:!0,clearable:!0,modelValue:d,"onUpdate:modelValue":u})),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateTimeRangePicker, type BaftDateTimeRange} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const range = ref<BaftDateTimeRange | null>({from: '2025-03-21T09:00', to: '2025-03-21T17:00'});
<\/script>

<template>
  <div dir="${a}" lang="${o}">
    <BaftDateTimeRangePicker v-model="range" label="${l("بازهٔ رزرو")}"${g} show-calendar clearable />
    <p role="status"><bdi dir="ltr">{{ range?.from ?? '—' }} – {{ range?.to ?? '—' }}</bdi></p>
  </div>
</template>`},"text-editor":{component:B({name:"TextEditorDemo",setup(){const d=w(f);return()=>e("div",{dir:a,lang:o},[e(we,{label:l("یادداشت سفارش"),toolbar:$,dir:a,labels:t?M:void 0,modelValue:d.value,"onUpdate:modelValue":u=>{d.value=u}}),e("p",[l("خروجی "),e("bdi",{dir:"ltr",lang:"en"},"HTML")]),e("pre",{dir:"ltr",style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}},e("code",d.value))])}}),code:l(`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTextEditor, type BaftTextEditorAction} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const html = ref('${f}');
const toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];${t?`
const labels = ${JSON.stringify(M,null,2)};`:""}
<\/script>

<template>
  <div dir="${a}" lang="${o}">
    <BaftTextEditor v-model="html" label="یادداشت سفارش" :toolbar="toolbar" dir="${a}"${t?' :labels="labels"':""} />
    <p>خروجی <bdi dir="ltr" lang="en">HTML</bdi></p>
    <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere"><code>{{ html }}</code></pre>
  </div>
</template>`)}}});export{na as demos};
