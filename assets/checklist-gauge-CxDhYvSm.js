import"./widgets-DOhz3AYf.js";import{t as h,d as _,h as S,i as k,s as B,a as x,w as $,m as w,q as C,k as D,l as V,n as I,b as N,o as R,p as g,f as q,c as A,e as L,g as O,r as M,j as T}from"./range-slider-CFFiNKGl.js";import{d as o,h as e,a as G,r as m,e as z}from"./runtime-core.esm-bundler-D_1FNXG4.js";import{c as y,a as F}from"./clipboard-eHCfDiAZ.js";import"./index-CiUkMM5x.js";import{B as U}from"./password-input-BPOoRTwC.js";import"./toolbar-DfyMbQAm.js";import"./report-locales-CEI7TTaw.js";import{a as P}from"./presentation-Dm7vgB6x.js";import{u as J}from"./typed-slots-BRgH3cJu.js";const W=o({name:"BaftDiffViewer",props:{before:{type:String,required:!0},after:{type:String,required:!0},label:String,locale:{type:String,default:"fa"},maxLines:Number},setup(t){return()=>{const l=h(t.before,t.after,t.maxLines),a=_(t.locale);return e("section",{class:"bf-diff-viewer",lang:t.locale,"aria-label":t.label||a.title},[e("header",[e("strong",t.label||a.title),e("span",a.summary(l.added,l.removed))]),l.truncated&&e("p",{class:"bf-diff-viewer__note"},a.truncated),l.coarse&&e("p",{class:"bf-diff-viewer__note"},a.coarse),l.lines.length?e("div",{class:"bf-diff-viewer__scroll",tabindex:0,role:"region","aria-label":a.table},[e("table",[e("caption",{class:"bf-visually-hidden"},a.table),e("thead",[e("tr",[a.before,a.after,a.change,a.text].map(r=>e("th",{scope:"col"},r)))]),e("tbody",l.lines.map((r,s)=>e("tr",{key:s,"data-kind":r.kind},[e("td",{class:"bf-diff-viewer__number",dir:"ltr"},r.before),e("td",{class:"bf-diff-viewer__number",dir:"ltr"},r.after),e("td",{class:"bf-diff-viewer__kind"},[e("span",{"aria-hidden":"true"},r.kind==="added"?"+":r.kind==="removed"?"−":"·"),e("span",{class:"bf-visually-hidden"},a[r.kind])]),e("td",[e("code",{dir:"auto"},r.text)])])))])]):e("p",{class:"bf-diff-viewer__note"},a.empty)])}}}),j=o({name:"BaftAvatarGroup",props:{members:{type:Array,required:!0},maxVisible:Number,label:String,locale:{type:String,default:"fa"}},setup(t){return()=>{const l=S(t.locale),a=k(t.maxVisible),r=t.members.slice(a);return e("section",{class:"bf-avatar-group",lang:t.locale,"aria-label":t.label||l.title},[t.members.length?e("div",{class:"bf-avatar-group__row"},[e("ul",{class:"bf-avatar-group__faces"},t.members.slice(0,a).map(s=>e("li",{key:s.id,title:s.name},[e(P,{name:s.name,imageUrl:s.imageUrl})]))),!!r.length&&e("details",{class:"bf-avatar-group__more"},[e("summary",{"aria-label":l.more(r.length)},[e("bdi",l.count(r.length))]),e("ul",r.map(s=>e("li",{key:s.id},[e("bdi",s.name)])))])]):e("p",{class:"bf-avatar-group__empty"},l.empty)])}}}),E=o({name:"BaftSparkline",props:{label:{type:String,required:!0},values:{type:Array,required:!0},locale:{type:String,default:"fa"}},setup:t=>()=>{const l=B(t.values),a=x(l,t.locale);return e("figure",{class:"bf-sparkline"},[e("figcaption",[e("span",t.label),e("span",{class:"bf-sparkline-value","aria-hidden":"true"},a.value)]),l.count?e("svg",{viewBox:"0 0 160 44",preserveAspectRatio:"none","aria-hidden":"true"},[e("path",{d:l.path}),...l.dots.map((r,s)=>e("circle",{key:s,cx:r.x,cy:r.y,r:2}))]):null,e("span",{class:"bf-compact-sr"},a.summary)])}}),K=o({name:"BaftCopyButton",props:{text:{type:String,required:!0},label:String,locale:{type:String,default:"fa"},disabled:Boolean},setup:t=>{const l=m(""),a=m(!1);let r=!0;G(()=>{r=!1});async function s(){if(t.disabled||a.value)return;a.value=!0,l.value="";const i=await F(t.text);if(r){a.value=!1;const n=y(t.locale);l.value=i?n.copied:n.failed}}return()=>e("span",{class:"bf-copy-control"},[e("button",{class:"bf-copy-button",type:"button",disabled:t.disabled,"aria-busy":a.value?"true":void 0,"aria-disabled":a.value?"true":void 0,onClick:s},[e("svg",{viewBox:"0 0 24 24","aria-hidden":"true"},[e("rect",{x:8,y:8,width:12,height:12,rx:2}),e("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"})]),t.label||y(t.locale).copy]),e("span",{class:"bf-copy-status",role:"status"},l.value)])}}),H=o({name:"BaftWaterfallChart",props:{label:{type:String,required:!0},items:{type:Array,required:!0},description:String,locale:{type:String,default:"fa"},dir:String},setup(t){return()=>{const l=$(t.items,t.locale);return e("figure",{class:"bf-waterfall",lang:t.locale,dir:t.dir},[e("figcaption",[e("strong",t.label),t.description?e("span",t.description):null]),l.error?e("p",{class:"bf-waterfall__empty"},l.error):e("ol",{class:"bf-waterfall__rows",role:"list"},l.rows.map((a,r)=>e("li",{key:r,class:"bf-waterfall__row","data-kind":a.kind},[e("div",{class:"bf-waterfall__heading"},[e("strong",e("bdi",a.label)),e("span",[l.text[a.kind]+" ",e("bdi",a.value)])]),e("div",{class:"bf-waterfall__track","aria-hidden":"true"},[e("i",{class:"bf-waterfall__zero",style:{insetInlineStart:`${l.zero}%`}}),e("i",{class:"bf-waterfall__bar",style:{insetInlineStart:`${a.offset}%`,inlineSize:`${a.width}%`}})]),e("span",{class:"bf-waterfall__balance"},[l.text.balance+" ",e("bdi",a.balance)])])))])}}}),Q=o({name:"BaftGaugeChart",props:{label:{type:String,required:!0},value:{type:Number,required:!0},min:{type:Number,default:0},max:{type:Number,default:100},target:Number,unit:String,description:String,locale:{type:String,default:"fa"},dir:String},setup(t){return()=>{const l=w(t),a=(r,s)=>e("div",[e("dt",r),e("dd",[e("bdi",s)])]);return e("figure",{class:"bf-gauge",lang:t.locale,dir:t.dir},[e("figcaption",[e("strong",t.label),t.description?e("span",t.description):null]),l.error!==null?e("p",l.error):[e("svg",{class:"bf-gauge__dial",viewBox:"0 0 220 125","aria-hidden":"true",focusable:"false"},[e("path",{class:"bf-gauge__track",d:"M20 110 A90 90 0 0 1 200 110",pathLength:100}),e("path",{class:"bf-gauge__fill",d:"M20 110 A90 90 0 0 1 200 110",pathLength:100,"stroke-dasharray":l.percent+" 100"}),e("circle",{class:"bf-gauge__end",cx:l.end.x,cy:l.end.y,r:4}),l.targetInner&&l.targetOuter?e("line",{class:"bf-gauge__target",x1:l.targetInner.x,y1:l.targetInner.y,x2:l.targetOuter.x,y2:l.targetOuter.y}):null]),e("dl",{class:"bf-gauge__values"},[a(l.text.value,l.value),l.target?a(l.text.target,l.target):null,a(l.text.scale,l.min+" – "+l.max)])]])}}}),X=o({name:"BaftRatingDistribution",props:{label:{type:String,required:!0},counts:{type:Array,required:!0},locale:{type:String,default:"fa"},selectable:Boolean,selectedRating:{type:Number,default:null},dir:String},emits:{"update:selectedRating":t=>!0},setup(t,{emit:l}){return()=>{const a=C(t.counts,t.locale);return e("section",{class:"bf-rating-distribution",lang:t.locale,dir:t.dir},[e("strong",{class:"bf-rating-distribution__title"},t.label),a.error?e("p",{class:"bf-rating-distribution__empty"},a.error):[e("p",{class:"bf-rating-distribution__summary"},[e("bdi",`${a.average} / ${a.max}`),e("span",a.totalLabel)]),e("ul",{role:"list",class:"bf-rating-distribution__list"},a.rows.map(r=>{const s=[e("span",{class:"bf-rating-distribution__label"},[r.label,t.selectable&&t.selectedRating===r.rating?e("span",{"aria-hidden":"true"}," ✓"):null]),e("span",{class:"bf-rating-distribution__track","aria-hidden":"true"},[e("span",{style:{inlineSize:`${r.width}%`}})]),e("span",{class:"bf-rating-distribution__values"},[e("bdi",[r.countText,e("span",{class:"bf-visually-hidden"},` ${r.countUnit}`)]),e("bdi",r.percentText)])];return e("li",{key:r.rating},[t.selectable?e("button",{type:"button",class:"bf-rating-distribution__row","aria-pressed":t.selectedRating===r.rating,onClick:()=>l("update:selectedRating",t.selectedRating===r.rating?null:r.rating)},s):e("div",{class:"bf-rating-distribution__row"},s)])}))]])}}}),Y=o({name:"BaftChecklist",props:{label:{type:String,required:!0},items:{type:Array,required:!0},checkedIds:{type:Array,required:!0},selectAll:{type:Boolean,default:!0},disabled:Boolean,locale:{type:String,default:"fa"},dir:String},emits:{"update:checkedIds":t=>!0},setup(t,{emit:l}){return()=>{const a=D(t.items,t.checkedIds,t.locale),r=(s,i)=>{if(t.disabled||a.error)return;const n=s.target;n.checked=i===void 0?a.allChecked:!!a.items.find(d=>d.id===i)?.checked,i===void 0&&(n.indeterminate=a.mixed);const u=V(t.items,t.checkedIds,i);u&&l("update:checkedIds",u)};return e("fieldset",{class:"bf-checklist",lang:t.locale,dir:t.dir,disabled:t.disabled},[e("legend",t.label),a.error?e("p",a.error):a.total?[e("p",{class:"bf-checklist__progress","aria-live":"polite"},a.progress),t.selectAll?e("label",{class:"bf-checklist__all"},[e("input",{type:"checkbox",checked:a.allChecked,indeterminate:a.mixed,disabled:!a.canSelectAll,onChange:s=>r(s)}),a.text.all]):null,e("ul",a.items.map(s=>e("li",{key:s.id,"data-checked":s.checked||void 0},[e("label",[e("input",{type:"checkbox",checked:s.checked,disabled:s.disabled,onChange:i=>r(i,s.id)}),e("span",[s.label,s.description?e("small",s.description):null])])])))]:e("p",a.text.empty)])}}}),Z=o({name:"BaftNumberStepper",props:{label:{type:String,required:!0},modelValue:{type:Number,required:!0},min:{type:Number,default:0},max:Number,step:{type:Number,default:1},disabled:Boolean,locale:{type:String,default:"fa"},name:String},emits:{"update:modelValue":t=>!0},setup:(t,{emit:l})=>()=>{const a=I(t.modelValue,t.min,t.max,t.step),r=N(a.current,t.label,t.locale),s=i=>{!t.disabled&&i!==a.current&&l("update:modelValue",i)};return e("div",{class:"bf-number-stepper",role:"group","aria-label":t.label},[e("span",{class:"bf-stepper-label"},t.label),e("div",{class:"bf-stepper-controls"},[e("button",{type:"button",disabled:t.disabled,"aria-label":r.decrease,"aria-disabled":a.previous===a.current?"true":void 0,onClick:()=>s(a.previous)},[e("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},[e("path",{d:"M5 12h14"})])]),e("output",{"aria-live":"polite"},r.value),e("button",{type:"button",disabled:t.disabled,"aria-label":r.increase,"aria-disabled":a.next===a.current?"true":void 0,onClick:()=>s(a.next)},[e("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},[e("path",{d:"M5 12h14M12 5v14"})])])]),t.name?e("input",{type:"hidden",name:t.name,value:a.current,disabled:t.disabled}):null])}}),ee=o({name:"BaftSearchInput",props:{label:{type:String,required:!0},modelValue:{type:String,default:""},placeholder:String,hint:String,name:String,locale:{type:String,default:"fa"},disabled:Boolean},emits:{"update:modelValue":t=>!0},setup(t,{emit:l}){const{id:a,anchor:r}=J(),s=m(null),i=()=>{!t.disabled&&t.modelValue&&(s.value?.focus(),l("update:modelValue",""))},n=(u,d=!1)=>e("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},[d?e("circle",{cx:10.5,cy:10.5,r:6.5}):null,e("path",{d:u})]);return()=>e("div",{...r,class:"bf-search-input",lang:t.locale},[e("label",{for:a},t.label),e("div",{class:"bf-search-input__control"},[n("m15.5 15.5 5 5",!0),e("input",{ref:s,id:a,type:"search",name:t.name,value:t.modelValue,placeholder:t.placeholder,disabled:t.disabled,"aria-describedby":t.hint?`${a}-hint`:void 0,onInput:u=>l("update:modelValue",u.currentTarget.value),onKeydown:u=>{R(u,t.modelValue)&&l("update:modelValue","")}}),t.modelValue?e("button",{type:"button",disabled:t.disabled,"aria-label":g(t.locale).clear,title:g(t.locale).clear,onClick:i},[n("m6 6 12 12M18 6 6 18")]):null]),t.hint?e("small",{id:`${a}-hint`},t.hint):null])}}),te=o({name:"BaftFileList",props:{items:{type:Array,required:!0},label:String,locale:{type:String,default:"fa"},removable:Boolean,retryable:Boolean,disabled:Boolean},emits:["remove","retry"],setup(t,{emit:l}){return()=>{const a=q(t.locale);return e("section",{class:"bf-file-status-list",lang:t.locale,tabindex:-1,"aria-label":t.label||a.title},[e("strong",{class:"bf-file-status-list__title"},t.label||a.title),t.items.length?e("ul",t.items.map(r=>{const s=A(r.progress);return e("li",{key:r.id,tabindex:-1},[e("div",{class:"bf-file-status-list__body"},[e("bdi",{class:"bf-file-status-list__name"},r.name),e("div",{class:"bf-file-status-list__meta"},[e("span",{role:"status","data-status":r.status},[e("span",{class:"bf-visually-hidden"},`${r.name}: `),a.status[r.status]]),a.size(r.size)&&e("span",a.size(r.size))]),r.status==="uploading"&&e("div",{class:"bf-file-status-list__progress"},[e("progress",{max:100,value:s,"aria-label":a.progressName(r.name)}),s!==void 0&&e("span",{"aria-hidden":"true"},a.percent(s))]),r.status==="error"&&r.error&&e("p",{class:"bf-file-status-list__error"},r.error)]),(t.removable||t.retryable&&r.status==="error")&&e("div",{class:"bf-file-status-list__actions"},[t.retryable&&r.status==="error"&&e("button",{type:"button","data-action":"retry",disabled:t.disabled,"aria-label":a.retryName(r.name),onClick:i=>{t.disabled||(L(i.currentTarget),l("retry",r.id))}},a.retry),t.removable&&e("button",{type:"button","data-action":"remove",disabled:t.disabled,"aria-label":a.removeName(r.name),onClick:i=>{t.disabled||(O(i.currentTarget),l("remove",r.id))}},a.remove)])])})):e("p",{class:"bf-file-status-list__empty"},a.empty)])}}}),ae=o({name:"BaftRangeSlider",props:{label:{type:String,required:!0},modelValue:Object,min:{type:Number,default:0},max:{type:Number,default:100},step:{type:Number,default:1},locale:{type:String,default:"fa"},name:String,disabled:Boolean,fromLabel:String,toLabel:String},emits:{"update:modelValue":t=>!0},setup(t,{emit:l}){return()=>{const a=M(t.modelValue,t.min,t.max,t.step,t.locale);return e("fieldset",{class:"bf-range-slider",disabled:t.disabled,lang:t.locale},[e("legend",t.label),...["from","to"].map(r=>e("label",{key:r,class:"bf-range-slider__handle"},[e("span",[e("strong",r==="from"?t.fromLabel||a.fromLabel:t.toLabel||a.toLabel),e("bdi",{"aria-hidden":"true"},r==="from"?a.fromText:a.toText)]),e("input",{type:"range",name:t.name?`${t.name}.${r}`:void 0,min:a.min,max:a.max,step:a.step,value:a[r],"aria-valuemin":r==="to"?a.from:a.min,"aria-valuemax":r==="from"?a.to:a.max,"aria-valuetext":r==="from"?a.fromText:a.toText,onInput:s=>{const i=s.target,n=T(a,r,i.valueAsNumber);i.value=String(n?.[r]??a[r]),n&&!t.disabled&&l("update:modelValue",n)}})]))])}}});function v(t,l,a,r=""){return`<script setup lang="ts">
${r.includes("ref(")?`import {ref} from 'vue';
`:""}import {${t}} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
${r}<\/script>

<template>
  <div lang="${l}" dir="${l==="fa"?"rtl":"ltr"}">
    ${a}
  </div>
</template>`}function me(t){const l=t?"en":"fa",a=t?"ltr":"rtl",r=t?"Daily visits":"بازدید روزانه",s=t?"Copy ID":"کپی شناسه",i=[12,16,null,14,21,19,26];return{sparkline:{component:o({name:"SparklineDemo",setup:()=>()=>e("div",{dir:a,lang:l,"data-example":"sparkline"},[e(E,{label:r,locale:l,values:i})])}),code:v("BaftSparkline",l,`<BaftSparkline label="${r}" locale="${l}" :values="values" />`,`const values = ${JSON.stringify(i)};
`)},"copy-button":{component:o({name:"CopyButtonDemo",setup:()=>()=>e("div",{dir:a,lang:l,"data-example":"copy-button"},[e(K,{label:s,locale:l,text:"ORD-1042"})])}),code:v("BaftCopyButton",l,`<BaftCopyButton label="${s}" locale="${l}" text="ORD-1042" />`)}}}function pe(t){const l=t?"en":"fa",a=t?"ltr":"rtl",r=t?"Item quantity":"تعداد کالا";return{"number-stepper":{component:o({name:"NumberStepperDemo",setup(){const s=m(3);return()=>e("div",{dir:a,lang:l,"data-example":"number-stepper"},[e(Z,{label:r,locale:l,modelValue:s.value,min:0,max:10,"onUpdate:modelValue":i=>{s.value=i}})])}}),code:v("BaftNumberStepper",l,`<BaftNumberStepper v-model="value" label="${r}" locale="${l}" :min="0" :max="10" />`,`const value = ref(3);
`)}}}function be(t){const l=t?"en":"fa",a=t?"ltr":"rtl",r=t?"Password":"رمز عبور",s=t?"Use the button to show or hide your password.":"برای نمایش یا پنهان کردن رمز از دکمه استفاده کنید.",i=t?"Order note changes":"تغییرات یادداشت سفارش",n=t?`Delivery in the morning
Call on arrival`:`تحویل در نوبت صبح
هنگام رسیدن تماس بگیرید`,u=t?`Delivery in the afternoon
Call on arrival`:`تحویل در نوبت عصر
هنگام رسیدن تماس بگیرید`;return{"password-input":{component:o({name:"PasswordInputDemo",setup(){const d=m("");return()=>e("div",{dir:a,lang:l},[e(U,{label:r,hint:s,locale:l,autoComplete:"new-password",modelValue:d.value,"onUpdate:modelValue":c=>{d.value=c}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftPasswordInput} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const value = ref('');
<\/script>

<template>
  <div lang="${l}" dir="${a}">
    <BaftPasswordInput v-model="value" label="${r}" hint="${s}" locale="${l}" auto-complete="new-password" />
  </div>
</template>`},"diff-viewer":{component:o({name:"DiffViewerDemo",setup(){return()=>e("div",{dir:a,lang:l},[e(W,{label:i,locale:l,before:n,after:u})])}}),code:`<script setup lang="ts">
import {BaftDiffViewer} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const before = ${JSON.stringify(n)};
const after = ${JSON.stringify(u)};
<\/script>

<template>
  <div lang="${l}" dir="${a}">
    <BaftDiffViewer label="${i}" locale="${l}" :before="before" :after="after" />
  </div>
</template>`}}}function ve(t){const l=t?"en":"fa",a=t?"ltr":"rtl",r=t?"File status":"وضعیت فایل‌ها",s=t?"Team members":"اعضای تیم",i=t?["Sara Rezaei","Amir Karimi","Mina Ahmadi","Ali Nouri"]:["سارا رضایی","امیر کریمی","مینا احمدی","علی نوری"],n=[{id:"1",name:"invoice.pdf",size:245e3,status:"uploading",progress:64},{id:"2",name:"receipt.pdf",size:82e3,status:"error",error:t?"Connection lost.":"ارتباط قطع شد."}],u=i.map((d,c)=>({id:String(c+1),name:d}));return{"file-list":{component:o({name:"FileListDemo",setup(){const d=m(n.map(f=>({...f}))),c=f=>{d.value=d.value.filter(b=>b.id!==f)},p=f=>{d.value=d.value.map(b=>b.id===f?{...b,status:"uploading",progress:0,error:void 0}:b)};return()=>e("div",{dir:a,lang:l},[e(te,{items:d.value,label:r,locale:l,removable:!0,retryable:!0,onRemove:c,onRetry:p})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftFileList, type BaftFileListItem} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const files = ref<BaftFileListItem[]>(${JSON.stringify(n,null,2)});
function remove(id: string) {files.value = files.value.filter(file => file.id !== id);}
function retry(id: string) {files.value = files.value.map(file => file.id === id ? {...file, status: 'uploading', progress: 0, error: undefined} : file);}
<\/script>

<template>
  <div dir="${a}" lang="${l}">
    <BaftFileList :items="files" label="${r}" locale="${l}" removable retryable @remove="remove" @retry="retry" />
  </div>
</template>`},"avatar-group":{component:o({name:"AvatarGroupDemo",setup(){return()=>e("div",{dir:a,lang:l},[e(j,{members:u,maxVisible:3,label:s,locale:l})])}}),code:`<script setup lang="ts">
import {BaftAvatarGroup} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const members = ${JSON.stringify(u,null,2)};
<\/script>

<template>
  <div dir="${a}" lang="${l}">
    <BaftAvatarGroup :members="members" :max-visible="3" label="${s}" locale="${l}" />
  </div>
</template>`}}}function ge(t){const l=t?"en":"fa",a=t?"ltr":"rtl",r=t?"Price range":"بازهٔ قیمت",s=t?"Stock movement":"تغییر موجودی",i=[{label:t?"Opening stock":"موجودی آغاز",value:100,kind:"total"},{label:t?"Received":"دریافت",value:30},{label:t?"Shipped":"ارسال",value:-15},{label:t?"Closing stock":"موجودی پایان",value:115,kind:"total"}];return{"range-slider":{component:o({name:"RangeSliderDemo",setup(){const n=m({from:20,to:70});return()=>e("div",{dir:a,lang:l},[e(ae,{label:r,locale:l,step:5,modelValue:n.value,"onUpdate:modelValue":u=>{n.value=u}}),e("p",{role:"status"},e("bdi",`${n.value.from} – ${n.value.to}`))])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftRangeSlider, type BaftRangeSliderValue} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const value = ref<BaftRangeSliderValue>({from: 20, to: 70});
<\/script>

<template>
  <div dir="${a}" lang="${l}">
    <BaftRangeSlider v-model="value" label="${r}" locale="${l}" :step="5" />
    <p role="status"><bdi>{{ value.from }} – {{ value.to }}</bdi></p>
  </div>
</template>`},"waterfall-chart":{component:o({name:"WaterfallChartDemo",setup:()=>()=>e("div",{dir:a,lang:l},[e(H,{label:s,locale:l,items:i})])}),code:`<script setup lang="ts">
import {BaftWaterfallChart, type BaftWaterfallItem} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const items: BaftWaterfallItem[] = ${JSON.stringify(i,null,2)};
<\/script>

<template>
  <div dir="${a}" lang="${l}">
    <BaftWaterfallChart :items="items" label="${s}" locale="${l}" />
  </div>
</template>`}}}function ye(t){const l=t?"en":"fa",a=t?"ltr":"rtl",r=t?"Search orders":"جست‌وجوی سفارش",s=t?"Press Escape to clear the search.":"برای پاک کردن جست‌وجو، کلید گریز را بزنید.",i=t?"Order number":"شماره سفارش",n=t?"No matching orders.":"سفارشی پیدا نشد.",u=t?["Order 1042","Order 1043","Order 1048"]:["سفارش ۱۰۴۲","سفارش ۱۰۴۳","سفارش ۱۰۴۸"],d=t?"Customer ratings":"امتیازهای مشتریان";return{"search-input":{component:o({name:"SearchInputDemo",setup(){const c=m(""),p=z(()=>u.filter(f=>f.includes(c.value.trim())));return()=>e("div",{dir:a,lang:l,"data-example":"search-input"},[e(ee,{label:r,locale:l,hint:s,placeholder:i,modelValue:c.value,"onUpdate:modelValue":f=>{c.value=f}}),p.value.length?e("ul",p.value.map(f=>e("li",{key:f},[e("bdi",f)]))):e("p",{role:"status"},n)])}}),code:`<script setup lang="ts">
import {computed, ref} from 'vue';
import {BaftSearchInput} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const query = ref('');
const orders = ${JSON.stringify(u)};
const results = computed(() => orders.filter(order => order.includes(query.value.trim())));
<\/script>

<template>
  <div lang="${l}" dir="${a}">
    <BaftSearchInput v-model="query" label="${r}" locale="${l}" placeholder="${i}" hint="${s}" />
    <ul v-if="results.length"><li v-for="order in results" :key="order"><bdi>{{ order }}</bdi></li></ul>
    <p v-else role="status">${n}</p>
  </div>
</template>`},"rating-distribution":{component:o({name:"RatingDistributionDemo",setup(){const c=m(null);return()=>e("div",{dir:a,lang:l,"data-example":"rating-distribution"},[e(X,{label:d,locale:l,counts:[2,4,7,18,29],selectable:!0,selectedRating:c.value,"onUpdate:selectedRating":p=>{c.value=p}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftRatingDistribution} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const selected = ref<number | null>(null);
<\/script>

<template>
  <div lang="${l}" dir="${a}">
    <BaftRatingDistribution v-model:selected-rating="selected" label="${d}" locale="${l}" :counts="[2, 4, 7, 18, 29]" selectable />
  </div>
</template>`}}}function he(t){const l=t?"en":"fa",a=t?"ltr":"rtl",r=t?"Order preparation":"آماده‌سازی سفارش",s=t?"Delivery performance":"عملکرد تحویل",i=[{id:"address",label:t?"Verify address":"بررسی نشانی"},{id:"pack",label:t?"Pack items":"بسته‌بندی کالاها"},{id:"ship",label:t?"Dispatch":"ارسال"}];return{checklist:{component:o({setup(){const n=m(["address"]);return()=>e("div",{dir:a,lang:l,"data-example":"checklist"},[e(Y,{label:r,locale:l,items:i,checkedIds:n.value,"onUpdate:checkedIds":u=>{n.value=u}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue'
import {BaftChecklist, type BaftChecklistItem} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const items: BaftChecklistItem[] = ${JSON.stringify(i,null,2)}
const checkedIds = ref(['address'])
<\/script>
<template>
  <BaftChecklist lang="${l}" dir="${a}" locale="${l}" label="${r}" :items="items" v-model:checked-ids="checkedIds" />
</template>`},"gauge-chart":{component:o({setup:()=>()=>e("div",{dir:a,lang:l,"data-example":"gauge-chart"},[e(Q,{label:s,locale:l,value:72,target:80,unit:"%"})])}),code:`<script setup lang="ts">
import {BaftGaugeChart} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
<\/script>
<template>
  <BaftGaugeChart lang="${l}" dir="${a}" locale="${l}" label="${s}" :value="72" :target="80" unit="%" />
</template>`}}}export{pe as a,me as b,he as c,ve as f,be as p,ge as r,ye as s};
