import"./widgets-XjAk0LOY.js";import{t as g,d as B,h as w,i as _,s as x,a as h,n as S,b as $,p as k,f as D,c as N,e as V,g as C}from"./file-list-BVpULj7z.js";import{d as n,h as a,a as A,r as c,o as L,w as q}from"./runtime-core.esm-bundler-D_1FNXG4.js";import{c as v,a as I}from"./clipboard-Ct6lHPKV.js";import{u as F}from"./ids-0VN5Jo64.js";import"./toolbar-DfyMbQAm.js";import"./index-BYrlZbPZ.js";import"./report-locales-CEI7TTaw.js";import{a as O}from"./presentation-DKXvOZYg.js";const T=n({name:"BaftDiffViewer",props:{before:{type:String,required:!0},after:{type:String,required:!0},label:String,locale:{type:String,default:"fa"},maxLines:Number},setup(e){return()=>{const r=g(e.before,e.after,e.maxLines),t=B(e.locale);return a("section",{class:"bf-diff-viewer",lang:e.locale,"aria-label":e.label||t.title},[a("header",[a("strong",e.label||t.title),a("span",t.summary(r.added,r.removed))]),r.truncated&&a("p",{class:"bf-diff-viewer__note"},t.truncated),r.coarse&&a("p",{class:"bf-diff-viewer__note"},t.coarse),r.lines.length?a("div",{class:"bf-diff-viewer__scroll",tabindex:0,role:"region","aria-label":t.table},[a("table",[a("caption",{class:"bf-visually-hidden"},t.table),a("thead",[a("tr",[t.before,t.after,t.change,t.text].map(l=>a("th",{scope:"col"},l)))]),a("tbody",r.lines.map((l,s)=>a("tr",{key:s,"data-kind":l.kind},[a("td",{class:"bf-diff-viewer__number",dir:"ltr"},l.before),a("td",{class:"bf-diff-viewer__number",dir:"ltr"},l.after),a("td",{class:"bf-diff-viewer__kind"},[a("span",{"aria-hidden":"true"},l.kind==="added"?"+":l.kind==="removed"?"−":"·"),a("span",{class:"bf-visually-hidden"},t[l.kind])]),a("td",[a("code",{dir:"auto"},l.text)])])))])]):a("p",{class:"bf-diff-viewer__note"},t.empty)])}}}),M=n({name:"BaftAvatarGroup",props:{members:{type:Array,required:!0},maxVisible:Number,label:String,locale:{type:String,default:"fa"}},setup(e){return()=>{const r=w(e.locale),t=_(e.maxVisible),l=e.members.slice(t);return a("section",{class:"bf-avatar-group",lang:e.locale,"aria-label":e.label||r.title},[e.members.length?a("div",{class:"bf-avatar-group__row"},[a("ul",{class:"bf-avatar-group__faces"},e.members.slice(0,t).map(s=>a("li",{key:s.id,title:s.name},[a(O,{name:s.name,imageUrl:s.imageUrl})]))),!!l.length&&a("details",{class:"bf-avatar-group__more"},[a("summary",{"aria-label":r.more(l.length)},[a("bdi",r.count(l.length))]),a("ul",l.map(s=>a("li",{key:s.id},[a("bdi",s.name)])))])]):a("p",{class:"bf-avatar-group__empty"},r.empty)])}}}),R=n({name:"BaftSparkline",props:{label:{type:String,required:!0},values:{type:Array,required:!0},locale:{type:String,default:"fa"}},setup:e=>()=>{const r=x(e.values),t=h(r,e.locale);return a("figure",{class:"bf-sparkline"},[a("figcaption",[a("span",e.label),a("span",{class:"bf-sparkline-value","aria-hidden":"true"},t.value)]),r.count?a("svg",{viewBox:"0 0 160 44",preserveAspectRatio:"none","aria-hidden":"true"},[a("path",{d:r.path}),...r.dots.map((l,s)=>a("circle",{key:s,cx:l.x,cy:l.y,r:2}))]):null,a("span",{class:"bf-compact-sr"},t.summary)])}}),z=n({name:"BaftCopyButton",props:{text:{type:String,required:!0},label:String,locale:{type:String,default:"fa"},disabled:Boolean},setup:e=>{const r=c(""),t=c(!1);let l=!0;A(()=>{l=!1});async function s(){if(e.disabled||t.value)return;t.value=!0,r.value="";const i=await I(e.text);if(l){t.value=!1;const o=v(e.locale);r.value=i?o.copied:o.failed}}return()=>a("span",{class:"bf-copy-control"},[a("button",{class:"bf-copy-button",type:"button",disabled:e.disabled,"aria-busy":t.value?"true":void 0,"aria-disabled":t.value?"true":void 0,onClick:s},[a("svg",{viewBox:"0 0 24 24","aria-hidden":"true"},[a("rect",{x:8,y:8,width:12,height:12,rx:2}),a("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"})]),e.label||v(e.locale).copy]),a("span",{class:"bf-copy-status",role:"status"},r.value)])}}),G=n({name:"BaftNumberStepper",props:{label:{type:String,required:!0},modelValue:{type:Number,required:!0},min:{type:Number,default:0},max:Number,step:{type:Number,default:1},disabled:Boolean,locale:{type:String,default:"fa"},name:String},emits:{"update:modelValue":e=>!0},setup:(e,{emit:r})=>()=>{const t=S(e.modelValue,e.min,e.max,e.step),l=$(t.current,e.label,e.locale),s=i=>{!e.disabled&&i!==t.current&&r("update:modelValue",i)};return a("div",{class:"bf-number-stepper",role:"group","aria-label":e.label},[a("span",{class:"bf-stepper-label"},e.label),a("div",{class:"bf-stepper-controls"},[a("button",{type:"button",disabled:e.disabled,"aria-label":l.decrease,"aria-disabled":t.previous===t.current?"true":void 0,onClick:()=>s(t.previous)},[a("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},[a("path",{d:"M5 12h14"})])]),a("output",{"aria-live":"polite"},l.value),a("button",{type:"button",disabled:e.disabled,"aria-label":l.increase,"aria-disabled":t.next===t.current?"true":void 0,onClick:()=>s(t.next)},[a("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},[a("path",{d:"M5 12h14M12 5v14"})])])]),e.name?a("input",{type:"hidden",name:e.name,value:t.current,disabled:e.disabled}):null])}}),P=n({name:"BaftPasswordInput",props:{label:{type:String,required:!0},modelValue:{type:String,default:""},name:String,locale:{type:String,default:"fa"},autoComplete:{type:String,default:"current-password"},required:Boolean,disabled:Boolean,readOnly:Boolean,hint:String,error:String},emits:["update:modelValue"],setup(e,{emit:r}){const{id:t,anchor:l}=F(),s=c(!1),i=c(!1);return L(()=>{i.value=!0}),q(()=>e.disabled,o=>{o&&(s.value=!1)}),()=>{const o=k(e.locale),d=s.value&&!e.disabled,u=[e.hint&&`${t}-hint`,e.error&&`${t}-error`].filter(Boolean).join(" ")||void 0;return a("div",{...l,class:"bf-password-input",lang:e.locale},[a("label",{for:t},e.label),a("div",{class:"bf-password-input__control"},[a("input",{id:t,type:d?"text":"password",value:i.value?e.modelValue:"",name:e.name,autocomplete:e.autoComplete,required:e.required,disabled:e.disabled,readonly:e.readOnly,"aria-invalid":e.error?!0:void 0,"aria-describedby":u,onInput:f=>r("update:modelValue",f.currentTarget.value)}),a("button",{type:"button",disabled:e.disabled,"aria-controls":t,"aria-label":d?o.hideName(e.label):o.showName(e.label),onClick:()=>{s.value=!d}},d?o.hide:o.show)]),e.hint&&a("small",{id:`${t}-hint`,class:"bf-password-input__hint"},e.hint),e.error&&a("small",{id:`${t}-error`,class:"bf-password-input__error"},e.error)])}}}),U=n({name:"BaftFileList",props:{items:{type:Array,required:!0},label:String,locale:{type:String,default:"fa"},removable:Boolean,retryable:Boolean,disabled:Boolean},emits:["remove","retry"],setup(e,{emit:r}){return()=>{const t=D(e.locale);return a("section",{class:"bf-file-status-list",lang:e.locale,tabindex:-1,"aria-label":e.label||t.title},[a("strong",{class:"bf-file-status-list__title"},e.label||t.title),e.items.length?a("ul",e.items.map(l=>{const s=N(l.progress);return a("li",{key:l.id,tabindex:-1},[a("div",{class:"bf-file-status-list__body"},[a("bdi",{class:"bf-file-status-list__name"},l.name),a("div",{class:"bf-file-status-list__meta"},[a("span",{role:"status","data-status":l.status},[a("span",{class:"bf-visually-hidden"},`${l.name}: `),t.status[l.status]]),t.size(l.size)&&a("span",t.size(l.size))]),l.status==="uploading"&&a("div",{class:"bf-file-status-list__progress"},[a("progress",{max:100,value:s,"aria-label":t.progressName(l.name)}),s!==void 0&&a("span",{"aria-hidden":"true"},t.percent(s))]),l.status==="error"&&l.error&&a("p",{class:"bf-file-status-list__error"},l.error)]),(e.removable||e.retryable&&l.status==="error")&&a("div",{class:"bf-file-status-list__actions"},[e.retryable&&l.status==="error"&&a("button",{type:"button",disabled:e.disabled,"aria-label":t.retryName(l.name),onClick:i=>{e.disabled||(V(i.currentTarget),r("retry",l.id))}},t.retry),e.removable&&a("button",{type:"button",disabled:e.disabled,"aria-label":t.removeName(l.name),onClick:i=>{e.disabled||(C(i.currentTarget),r("remove",l.id))}},t.remove)])])})):a("p",{class:"bf-file-status-list__empty"},t.empty)])}}});function b(e,r,t,l=""){return`<script setup lang="ts">
${l.includes("ref(")?`import {ref} from 'vue';
`:""}import {${e}} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
${l}<\/script>

<template>
  <div lang="${r}" dir="${r==="fa"?"rtl":"ltr"}">
    ${t}
  </div>
</template>`}function Z(e){const r=e?"en":"fa",t=e?"ltr":"rtl",l=e?"Daily visits":"بازدید روزانه",s=e?"Copy ID":"کپی شناسه",i=[12,16,null,14,21,19,26];return{sparkline:{component:n({name:"SparklineDemo",setup:()=>()=>a("div",{dir:t,lang:r,"data-example":"sparkline"},[a(R,{label:l,locale:r,values:i})])}),code:b("BaftSparkline",r,`<BaftSparkline label="${l}" locale="${r}" :values="values" />`,`const values = ${JSON.stringify(i)};
`)},"copy-button":{component:n({name:"CopyButtonDemo",setup:()=>()=>a("div",{dir:t,lang:r,"data-example":"copy-button"},[a(z,{label:s,locale:r,text:"ORD-1042"})])}),code:b("BaftCopyButton",r,`<BaftCopyButton label="${s}" locale="${r}" text="ORD-1042" />`)}}}function ee(e){const r=e?"en":"fa",t=e?"ltr":"rtl",l=e?"Item quantity":"تعداد کالا";return{"number-stepper":{component:n({name:"NumberStepperDemo",setup(){const s=c(3);return()=>a("div",{dir:t,lang:r,"data-example":"number-stepper"},[a(G,{label:l,locale:r,modelValue:s.value,min:0,max:10,"onUpdate:modelValue":i=>{s.value=i}})])}}),code:b("BaftNumberStepper",r,`<BaftNumberStepper v-model="value" label="${l}" locale="${r}" :min="0" :max="10" />`,`const value = ref(3);
`)}}}function ae(e){const r=e?"en":"fa",t=e?"ltr":"rtl",l=e?"Password":"رمز عبور",s=e?"Use the button to show or hide your password.":"برای نمایش یا پنهان کردن رمز از دکمه استفاده کنید.",i=e?"Order note changes":"تغییرات یادداشت سفارش",o=e?`Delivery in the morning
Call on arrival`:`تحویل در نوبت صبح
هنگام رسیدن تماس بگیرید`,d=e?`Delivery in the afternoon
Call on arrival`:`تحویل در نوبت عصر
هنگام رسیدن تماس بگیرید`;return{"password-input":{component:n({name:"PasswordInputDemo",setup(){const u=c("");return()=>a("div",{dir:t,lang:r},[a(P,{label:l,hint:s,locale:r,autoComplete:"new-password",modelValue:u.value,"onUpdate:modelValue":f=>{u.value=f}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftPasswordInput} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const value = ref('');
<\/script>

<template>
  <div lang="${r}" dir="${t}">
    <BaftPasswordInput v-model="value" label="${l}" hint="${s}" locale="${r}" auto-complete="new-password" />
  </div>
</template>`},"diff-viewer":{component:n({name:"DiffViewerDemo",setup(){return()=>a("div",{dir:t,lang:r},[a(T,{label:i,locale:r,before:o,after:d})])}}),code:`<script setup lang="ts">
import {BaftDiffViewer} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const before = ${JSON.stringify(o)};
const after = ${JSON.stringify(d)};
<\/script>

<template>
  <div lang="${r}" dir="${t}">
    <BaftDiffViewer label="${i}" locale="${r}" :before="before" :after="after" />
  </div>
</template>`}}}function te(e){const r=e?"en":"fa",t=e?"ltr":"rtl",l=e?"File status":"وضعیت فایل‌ها",s=e?"Team members":"اعضای تیم",i=e?["Sara Rezaei","Amir Karimi","Mina Ahmadi","Ali Nouri"]:["سارا رضایی","امیر کریمی","مینا احمدی","علی نوری"],o=[{id:"1",name:"invoice.pdf",size:245e3,status:"uploading",progress:64},{id:"2",name:"receipt.pdf",size:82e3,status:"error",error:e?"Connection lost.":"ارتباط قطع شد."}],d=i.map((u,f)=>({id:String(f+1),name:u}));return{"file-list":{component:n({name:"FileListDemo",setup(){const u=c(o.map(p=>({...p}))),f=p=>{u.value=u.value.filter(m=>m.id!==p)},y=p=>{u.value=u.value.map(m=>m.id===p?{...m,status:"uploading",progress:0,error:void 0}:m)};return()=>a("div",{dir:t,lang:r},[a(U,{items:u.value,label:l,locale:r,removable:!0,retryable:!0,onRemove:f,onRetry:y})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftFileList, type BaftFileListItem} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const files = ref<BaftFileListItem[]>(${JSON.stringify(o,null,2)});
function remove(id: string) {files.value = files.value.filter(file => file.id !== id);}
function retry(id: string) {files.value = files.value.map(file => file.id === id ? {...file, status: 'uploading', progress: 0, error: undefined} : file);}
<\/script>

<template>
  <div dir="${t}" lang="${r}">
    <BaftFileList :items="files" label="${l}" locale="${r}" removable retryable @remove="remove" @retry="retry" />
  </div>
</template>`},"avatar-group":{component:n({name:"AvatarGroupDemo",setup(){return()=>a("div",{dir:t,lang:r},[a(M,{members:d,maxVisible:3,label:s,locale:r})])}}),code:`<script setup lang="ts">
import {BaftAvatarGroup} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const members = ${JSON.stringify(d,null,2)};
<\/script>

<template>
  <div dir="${t}" lang="${r}">
    <BaftAvatarGroup :members="members" :max-visible="3" label="${s}" locale="${r}" />
  </div>
</template>`}}}export{Z as a,ee as c,te as f,ae as p};
