import{B as K}from"./password-input-CF2JKY8J.js";import{p as L,d as k,a as z,b as T}from"./availability-picker-CK6L9sXC.js";import{d as y,o as N,h as a,r as v,w as R,e as Z,n as U,c as j}from"./runtime-dom.esm-bundler-BamTb3pq.js";import"./toolbar-DfyMbQAm.js";import{ay as p,az as x,aA as G,as as $,at as O,aB as q,aC as A,aD as E,aE as J,a0 as Y}from"./index-DVBAIjbM.js";import{u as S}from"./typed-slots-oC2SFvth.js";import{B as F}from"./action-bar-B0P-e4bn.js";import"./widgets-CrPCorvv.js";import"./report-locales-CEI7TTaw.js";const H=y({name:"BaftPasswordRequirements",props:{value:{type:String,required:!0},policy:{type:Object,default:()=>({})},label:String,descriptionId:String,locale:{type:String,default:"fa"},dir:String},setup(e){const i=v(!1);return N(()=>{i.value=!0}),()=>{const l=L(i.value?e.value:"",e.policy,e.locale);return a("div",{class:"bf-password-requirements",id:e.descriptionId,lang:e.locale,dir:e.dir},[a("p",[a("strong",e.label||l.text.title)]),l.error!==null?a("p",{role:"status"},l.error):[a("span",{class:"bf-password-requirements__summary",role:"status","aria-atomic":"true"},l.summary),a("progress",{value:l.met,max:l.checks.length,"aria-hidden":"true"}),a("ul",l.checks.map(o=>a("li",{key:o.id,"data-met":o.met},[a("i",{"aria-hidden":"true"},o.met?"✓":"○"),a("span",o.label),a("small",o.met?l.text.met:l.text.pending)])))]])}}}),Q=y({name:"BaftCalendarGrid",props:{calendar:{type:String,required:!0},locale:String,selected:{type:String,default:null},min:{type:String,required:!0},max:{type:String,required:!0},label:{type:String,required:!0},controlId:String,errorId:String,invalid:Boolean,disabled:Boolean,inline:Boolean},emits:{select:e=>!0},setup(e,{emit:i}){const{id:l}=S(),o=v(!1),n=v(e.inline?p(e.selected??x(),e.min,e.max):e.min);R(()=>[e.inline,e.selected,e.min,e.max],([s,c,m,g])=>{s&&(n.value=p(c??x(),m,g))});const r=v(null),d=v(null),u=Z(()=>p(n.value,e.min,e.max));function B(){U(()=>d.value?.querySelector('button[tabindex="0"]')?.focus({preventScroll:!0}))}function w(){o.value=!1,r.value?.focus()}function V(){if(o.value){w();return}n.value=p(e.selected??x(),e.min,e.max),o.value=!0,B()}function D(s){if(s.defaultPrevented||s.isComposing||s.keyCode===229||s.altKey||s.ctrlKey||s.metaKey)return;const c=getComputedStyle(s.currentTarget).direction==="rtl",m=E(e.calendar,u.value,s.key,s.shiftKey,c,e.min,e.max);m&&(s.preventDefault(),n.value=m,B())}function h(s,c){n.value=J(e.calendar,u.value,s,c,e.min,e.max)}return()=>{const s=e.locale==="en",c=G(e.calendar,u.value,e.min,e.max,e.locale),m=$(e.calendar,e.min),g=$(e.calendar,e.max),_=c.year===m[0]?m[1]:1,P=c.year===g[0]?g[1]:12,C=e.selected?O(e.selected,e.calendar,e.locale):s?"Choose date":"انتخاب تاریخ",I=x();return a("div",{class:"bf-calendar-disclosure"},[!e.inline&&a("button",{ref:r,id:e.controlId,type:"button",class:"bf-date-picker__trigger",disabled:e.disabled,"aria-expanded":o.value&&!e.disabled,"aria-controls":o.value&&!e.disabled?l:void 0,"aria-label":`${e.label}: ${C}`,"aria-invalid":e.invalid||void 0,"aria-describedby":e.errorId,onClick:V},[a("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":1.7,"aria-hidden":"true",focusable:"false"},[a("rect",{x:3,y:5,width:18,height:16,rx:2}),a("path",{d:"M7 3v4m10-4v4M3 10h18"})]),a("bdi",C)]),e.inline||o.value&&!e.disabled?a("div",{ref:d,id:l,class:e.inline?"bf-date-picker__panel bf-date-calendar__panel":"bf-date-picker__panel",onKeydown(t){!e.inline&&t.key==="Escape"&&!t.defaultPrevented&&!t.isComposing&&t.keyCode!==229&&!t.shiftKey&&!t.altKey&&!t.ctrlKey&&!t.metaKey&&(t.preventDefault(),t.stopPropagation(),w())}},[a("div",{class:"bf-calendar-grid__period"},[a("select",{disabled:e.disabled,"aria-label":s?"Month":"ماه",value:c.month,onChange:t=>h(c.year,+t.target.value)},Array.from({length:P-_+1},(t,b)=>_+b).map(t=>a("option",{key:t,value:t},q(e.calendar,t,e.locale)))),a("select",{disabled:e.disabled,"aria-label":s?"Year":"سال",value:c.year,onChange(t){const b=+t.target.value;h(b,Math.min(b===g[0]?g[1]:12,Math.max(b===m[0]?m[1]:1,c.month)))}},Array.from({length:g[0]-m[0]+1},(t,b)=>m[0]+b).map(t=>a("option",{key:t,value:t},A("date",2,t,e.calendar,e.locale))))]),a("table",{class:"bf-date-picker__days","aria-label":`${q(e.calendar,c.month,e.locale)} ${A("date",2,c.year,e.calendar,e.locale)}`,"aria-describedby":`${l}-help`,onKeydown:D},[a("thead",a("tr",c.weekdays.map(t=>a("th",{key:t.name,scope:"col","aria-label":t.name},t.short)))),a("tbody",c.rows.map((t,b)=>a("tr",{key:b},t.map((f,M)=>a("td",{key:M},[f?a("button",{type:"button",tabindex:f.iso===u.value?0:-1,disabled:e.disabled||f.disabled,"aria-label":f.label,"aria-pressed":f.iso===e.selected,"aria-current":f.iso===I?"date":void 0,onClick(){e.inline&&(n.value=f.iso),i("select",f.iso),e.inline||w()}},f.number):null])))))]),a("p",{class:"bf-calendar-grid__help",id:`${l}-help`},s?"Use arrow keys to move between days.":"برای جابه‌جایی بین روزها از کلیدهای جهت‌نما استفاده کنید.")]):null])}}}),W=y({name:"BaftDateCalendar",props:{modelValue:{type:String,default:null},label:String,calendar:String,locale:String,min:String,max:String,disabled:Boolean,clearable:Boolean,name:String},emits:{"update:modelValue":e=>!0},setup(e,{emit:i}){const{id:l,anchor:o}=S();function n(r){!e.disabled&&!k(e.modelValue,e.min,e.max,e.calendar,e.locale).invalidBounds&&r!==e.modelValue&&i("update:modelValue",r)}return()=>{const r=k(e.modelValue,e.min,e.max,e.calendar,e.locale),d=e.label||z(e.locale);return a("fieldset",{...o,class:"bf-calendar bf-date-calendar",disabled:e.disabled,lang:e.locale??"fa","aria-invalid":r.message?"true":void 0,"aria-describedby":r.message?l:void 0},[a("legend",d),!r.invalidBounds&&j(Q,{inline:!0,calendar:r.calendar,locale:e.locale,selected:r.selected,min:r.min,max:r.max,label:d,disabled:e.disabled,onSelect:n}),e.clearable&&a("button",{type:"button",class:"bf-calendar-clear","aria-disabled":!e.modelValue||void 0,onClick:()=>{e.modelValue&&n(null)}},Y("date",e.locale)),r.message&&a("p",{class:"bf-calendar-error",id:l,role:"status"},r.message),e.name&&a("input",{type:"hidden",name:e.name,value:r.selected??"",disabled:e.disabled})])}}}),X=y({name:"BaftAvailabilityPicker",props:{label:{type:String,required:!0},slots:{type:Array,required:!0},modelValue:{type:String,default:null},name:String,locale:{type:String,default:"fa"},calendar:String,dir:String,timeZoneLabel:String,disabled:Boolean,required:Boolean},emits:["update:modelValue"],setup(e,{emit:i}){const{id:l,anchor:o}=S();return()=>{const n=T(e.slots,e.modelValue,e.locale,e.calendar);return a("fieldset",{...o,class:"bf-availability",lang:e.locale,dir:e.dir,disabled:e.disabled,"aria-describedby":e.timeZoneLabel?l+"-zone":void 0},[a("legend",e.label),e.timeZoneLabel?a("p",{id:l+"-zone",class:"bf-availability__zone"},[n.text.zone+" ",a("bdi",e.timeZoneLabel)]):null,n.error!==null?a("p",{role:"status"},n.error):[n.unavailable?a("p",{class:"bf-availability__warning",role:"status"},n.text.unavailable):null,n.noneAvailable?a("p",{role:"status"},n.text.empty):null,n.groups.length?a("div",{class:"bf-availability__days"},n.groups.map(r=>a("div",{class:"bf-availability__day",key:r.date},[a("p",[a("strong",r.label)]),a("div",{class:"bf-availability__slots"},r.slots.map(d=>a("label",{class:"bf-availability__slot",key:d.id},[a("input",{type:"radio",name:e.name||l,value:d.id,checked:n.selected===d.id,disabled:d.disabled,required:e.required,"aria-label":d.accessible,onChange:()=>{!e.disabled&&!d.disabled&&i("update:modelValue",d.id)}}),a("bdi",d.label)])))]))):a("p",n.text.empty)]])}}});function se(e){const i=e?"en":"fa",l=e?"ltr":"rtl",o=e?"Password":"رمز عبور",n=e?"Available appointments":"نوبت‌های آزاد",r=e?"Tehran":"تهران",d=[{id:"morning",date:"2026-04-06",time:"09:00"},{id:"noon",date:"2026-04-06",time:"11:30",disabled:!0},{id:"next",date:"2026-04-07",time:"14:00"}];return{"password-requirements":{component:y({setup(){const u=v("");return()=>a("div",{lang:i,dir:l},[a(K,{label:o,locale:i,autoComplete:"new-password",describedBy:"vue-example-password-policy",modelValue:u.value,"onUpdate:modelValue":B=>{u.value=B}}),a(H,{value:u.value,policy:{minLength:10,requireNumber:!0},descriptionId:"vue-example-password-policy",locale:i})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftPasswordInput, BaftPasswordRequirements} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const password = ref('');
<\/script>

<template>
  <div lang="${i}" dir="${l}">
    <BaftPasswordInput v-model="password" label="${o}" locale="${i}"
      auto-complete="new-password" described-by="example-password-policy" />
    <BaftPasswordRequirements :value="password" :policy="{minLength: 10, requireNumber: true}"
      description-id="example-password-policy" locale="${i}" />
  </div>
</template>`},"availability-picker":{component:y({setup(){const u=v(null);return()=>a("div",{lang:i,dir:l},[a(X,{label:n,locale:i,timeZoneLabel:r,slots:d,name:"appointment",modelValue:u.value,"onUpdate:modelValue":B=>{u.value=B}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftAvailabilityPicker, type BaftAvailabilitySlot} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const selected = ref<string | null>(null);
const slots: BaftAvailabilitySlot[] = [
  {id: 'morning', date: '2026-04-06', time: '09:00'},
  {id: 'noon', date: '2026-04-06', time: '11:30', disabled: true},
  {id: 'next', date: '2026-04-07', time: '14:00'},
];
<\/script>

<template>
  <div lang="${i}" dir="${l}">
    <BaftAvailabilityPicker v-model="selected" :slots="slots" label="${n}"
      locale="${i}" time-zone-label="${r}" name="appointment" />
  </div>
</template>`}}}function ce(e){const i=e?"en":"fa",l=e?"ltr":"rtl",o=e?"Delivery date":"تاریخ تحویل",n=e?"Order actions":"عملیات سفارش",r=[{id:"save",label:e?"Save":"ذخیره",tone:"primary"},{id:"cancel",label:e?"Cancel":"انصراف"},{id:"sync",label:e?"Sync":"همگام‌سازی",busy:!0}];return{"date-calendar":{component:y({name:"DateCalendarDemo",setup(){const d=v("2025-03-21");return()=>a("div",{dir:l,lang:i},[a(W,{modelValue:d.value,"onUpdate:modelValue":u=>{d.value=u},label:o,locale:i,calendar:e?"gregorian":"jalali",min:"2025-03-01",max:"2025-04-30",clearable:!0}),a("p",{role:"status"},[e?"Model value ":"مقدار مدل ",a("bdi",{dir:"ltr"},d.value??"null")])])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateCalendar} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const date = ref<string | null>('2025-03-21');
<\/script>

<template>
  <div lang="${i}" dir="${l}">
    <BaftDateCalendar v-model="date" label="${o}" locale="${i}" calendar="${e?"gregorian":"jalali"}" min="2025-03-01" max="2025-04-30" clearable />
    <p role="status">{{ date ?? 'null' }}</p>
  </div>
</template>`},"action-bar":{component:y({name:"ActionBarDemo",setup(){const d=v("");return()=>a("div",{dir:l,lang:i},[a(F,{actions:r,label:n,locale:i,onAction:u=>{d.value=u}}),a("p",{role:"status"},d.value)])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftActionBar, type BaftActionBarItem} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const actions: BaftActionBarItem[] = ${JSON.stringify(r,null,2)};
const last = ref('');
<\/script>

<template>
  <div lang="${i}" dir="${l}">
    <BaftActionBar :actions="actions" label="${n}" locale="${i}" @action="last = $event" />
    <p role="status">{{ last }}</p>
  </div>
</template>`}}}export{Q as C,se as a,ce as d};
