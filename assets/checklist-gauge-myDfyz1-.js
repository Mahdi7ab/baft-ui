import"./widgets-CrPCorvv.js";import{t as w,h as D,m as I,o as V,s as N,a as q,w as R,v as L,z as O,c as _,e as A,d as T,q as F,u as P,n as M,b as z,x as G,y as h,i as U,j as J,k as W,l as j,r as E,p as K,f as v,g as H}from"./copy-field-YI0Dzesi.js";import{d as u,h as a,w as S,a as B,r as p,e as $}from"./runtime-dom.esm-bundler-BamTb3pq.js";import{a as X,c as k}from"./clipboard-BakZGZ_t.js";import"./index-DVBAIjbM.js";import{B as Q}from"./password-input-CF2JKY8J.js";import"./toolbar-DfyMbQAm.js";import"./report-locales-CEI7TTaw.js";import{f as Y}from"./forms-Cef0eGsY.js";import{u as x}from"./typed-slots-oC2SFvth.js";const Z=u({name:"BaftDiffViewer",props:{before:{type:String,required:!0},after:{type:String,required:!0},label:String,locale:{type:String,default:"fa"},maxLines:Number},setup(e){return()=>{const l=w(e.before,e.after,e.maxLines),t=D(e.locale);return a("section",{class:"bf-diff-viewer",lang:e.locale,"aria-label":e.label||t.title},[a("header",[a("strong",e.label||t.title),a("span",t.summary(l.added,l.removed))]),l.truncated&&a("p",{class:"bf-diff-viewer__note"},t.truncated),l.coarse&&a("p",{class:"bf-diff-viewer__note"},t.coarse),l.lines.length?a("div",{class:"bf-diff-viewer__scroll",tabindex:0,role:"region","aria-label":t.table},[a("table",[a("caption",{class:"bf-visually-hidden"},t.table),a("thead",[a("tr",[t.before,t.after,t.change,t.text].map(r=>a("th",{scope:"col"},r)))]),a("tbody",l.lines.map((r,s)=>a("tr",{key:s,"data-kind":r.kind},[a("td",{class:"bf-diff-viewer__number",dir:"ltr"},r.before),a("td",{class:"bf-diff-viewer__number",dir:"ltr"},r.after),a("td",{class:"bf-diff-viewer__kind"},[a("span",{"aria-hidden":"true"},r.kind==="added"?"+":r.kind==="removed"?"−":"·"),a("span",{class:"bf-visually-hidden"},t[r.kind])]),a("td",[a("code",{dir:"auto"},r.text)])])))])]):a("p",{class:"bf-diff-viewer__note"},t.empty)])}}}),ee=u({name:"BaftAvatarGroup",props:{members:{type:Array,required:!0},maxVisible:Number,label:String,locale:{type:String,default:"fa"}},setup(e){return()=>{const l=I(e.locale),t=V(e.maxVisible),r=e.members.slice(t);return a("section",{class:"bf-avatar-group",lang:e.locale,"aria-label":e.label||l.title},[e.members.length?a("div",{class:"bf-avatar-group__row"},[a("ul",{class:"bf-avatar-group__faces"},e.members.slice(0,t).map(s=>a("li",{key:s.id,title:s.name},[a(Y,{name:s.name,imageUrl:s.imageUrl})]))),!!r.length&&a("details",{class:"bf-avatar-group__more"},[a("summary",{"aria-label":l.more(r.length)},[a("bdi",l.count(r.length))]),a("ul",r.map(s=>a("li",{key:s.id},[a("bdi",s.name)])))])]):a("p",{class:"bf-avatar-group__empty"},l.empty)])}}}),ae=u({name:"BaftSparkline",props:{label:{type:String,required:!0},values:{type:Array,required:!0},locale:{type:String,default:"fa"}},setup:e=>()=>{const l=N(e.values),t=q(l,e.locale);return a("figure",{class:"bf-sparkline"},[a("figcaption",[a("span",e.label),a("span",{class:"bf-sparkline-value","aria-hidden":"true"},t.value)]),l.count?a("svg",{viewBox:"0 0 160 44",preserveAspectRatio:"none","aria-hidden":"true"},[a("path",{d:l.path}),...l.dots.map((r,s)=>a("circle",{key:s,cx:r.x,cy:r.y,r:2}))]):null,a("span",{class:"bf-compact-sr"},t.summary)])}}),te=u({name:"BaftCopyButton",props:{text:{type:String,required:!0},label:String,locale:{type:String,default:"fa"},disabled:Boolean},setup:e=>{const l=p("idle"),t=p(!1);let r=0;S([()=>e.text,()=>e.locale],()=>{r++,t.value=!1,l.value="idle"},{flush:"sync"}),B(()=>{r++});async function s(){if(e.disabled||t.value)return;const i=++r;t.value=!0,l.value="idle";const n=await k(e.text);i===r&&(t.value=!1,l.value=n?"copied":"failed")}return()=>{const i=X(e.locale);return a("span",{class:"bf-copy-control",lang:e.locale},[a("button",{class:"bf-copy-button",type:"button",disabled:e.disabled,"aria-busy":t.value?"true":void 0,"aria-disabled":t.value?"true":void 0,onClick:s},[a("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},[a("rect",{x:8,y:8,width:12,height:12,rx:2}),a("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"})]),e.label||i.copy]),a("span",{class:"bf-copy-status",role:"status"},l.value==="idle"?"":l.value==="copied"?i.copied:i.failed+" "+i.manual),l.value==="failed"?a("textarea",{class:"bf-copy-fallback",readonly:!0,dir:"auto",rows:3,"aria-label":i.source,value:e.text,onFocus:n=>n.currentTarget.select()}):null])}}}),le=u({name:"BaftWaterfallChart",props:{label:{type:String,required:!0},items:{type:Array,required:!0},description:String,locale:{type:String,default:"fa"},dir:String},setup(e){return()=>{const l=R(e.items,e.locale);return a("figure",{class:"bf-waterfall",lang:e.locale,dir:e.dir},[a("figcaption",[a("strong",e.label),e.description?a("span",e.description):null]),l.error?a("p",{class:"bf-waterfall__empty"},l.error):a("ol",{class:"bf-waterfall__rows",role:"list"},l.rows.map((t,r)=>a("li",{key:r,class:"bf-waterfall__row","data-kind":t.kind},[a("div",{class:"bf-waterfall__heading"},[a("strong",a("bdi",t.label)),a("span",[l.text[t.kind]+" ",a("bdi",t.value)])]),a("div",{class:"bf-waterfall__track","aria-hidden":"true"},[a("i",{class:"bf-waterfall__zero",style:{insetInlineStart:`${l.zero}%`}}),a("i",{class:"bf-waterfall__bar",style:{insetInlineStart:`${t.offset}%`,inlineSize:`${t.width}%`}})]),a("span",{class:"bf-waterfall__balance"},[l.text.balance+" ",a("bdi",t.balance)])])))])}}}),re=u({name:"BaftGaugeChart",props:{label:{type:String,required:!0},value:{type:Number,required:!0},min:{type:Number,default:0},max:{type:Number,default:100},target:Number,unit:String,description:String,locale:{type:String,default:"fa"},dir:String},setup(e){return()=>{const l=L(e),t=(r,s)=>a("div",[a("dt",r),a("dd",[a("bdi",s)])]);return a("figure",{class:"bf-gauge",lang:e.locale,dir:e.dir},[a("figcaption",[a("strong",e.label),e.description?a("span",e.description):null]),l.error!==null?a("p",l.error):[a("svg",{class:"bf-gauge__dial",viewBox:"0 0 220 125","aria-hidden":"true",focusable:"false"},[a("path",{class:"bf-gauge__track",d:"M20 110 A90 90 0 0 1 200 110",pathLength:100}),a("path",{class:"bf-gauge__fill",d:"M20 110 A90 90 0 0 1 200 110",pathLength:100,"stroke-dasharray":l.percent+" 100"}),a("circle",{class:"bf-gauge__end",cx:l.end.x,cy:l.end.y,r:4}),l.targetInner&&l.targetOuter?a("line",{class:"bf-gauge__target",x1:l.targetInner.x,y1:l.targetInner.y,x2:l.targetOuter.x,y2:l.targetOuter.y}):null]),a("dl",{class:"bf-gauge__values"},[t(l.text.value,l.value),l.target?t(l.text.target,l.target):null,t(l.text.scale,l.min+" – "+l.max)])]])}}}),se=u({name:"BaftRatingDistribution",props:{label:{type:String,required:!0},counts:{type:Array,required:!0},locale:{type:String,default:"fa"},selectable:Boolean,selectedRating:{type:Number,default:null},dir:String},emits:{"update:selectedRating":e=>!0},setup(e,{emit:l}){return()=>{const t=O(e.counts,e.locale);return a("section",{class:"bf-rating-distribution",lang:e.locale,dir:e.dir},[a("strong",{class:"bf-rating-distribution__title"},e.label),t.error?a("p",{class:"bf-rating-distribution__empty"},t.error):[a("p",{class:"bf-rating-distribution__summary"},[a("bdi",`${t.average} / ${t.max}`),a("span",t.totalLabel)]),a("ul",{role:"list",class:"bf-rating-distribution__list"},t.rows.map(r=>{const s=[a("span",{class:"bf-rating-distribution__label"},[r.label,e.selectable&&e.selectedRating===r.rating?a("span",{"aria-hidden":"true"}," ✓"):null]),a("span",{class:"bf-rating-distribution__track","aria-hidden":"true"},[a("span",{style:{inlineSize:`${r.width}%`}})]),a("span",{class:"bf-rating-distribution__values"},[a("bdi",[r.countText,a("span",{class:"bf-visually-hidden"},` ${r.countUnit}`)]),a("bdi",r.percentText)])];return a("li",{key:r.rating},[e.selectable?a("button",{type:"button",class:"bf-rating-distribution__row","aria-pressed":e.selectedRating===r.rating,onClick:()=>l("update:selectedRating",e.selectedRating===r.rating?null:r.rating)},s):a("div",{class:"bf-rating-distribution__row"},s)])}))]])}}}),ie=u({name:"BaftImageCompare",props:{label:{type:String,required:!0},before:{type:Object,required:!0},after:{type:Object,required:!0},value:Number,defaultValue:{type:Number,default:50},locale:{type:String,default:"fa"},disabled:Boolean},emits:{"update:value":e=>!0},setup(e,{emit:l}){const t=p(e.defaultValue),r=p(new Set),s=p(null),i=$(()=>T(e.value??t.value));function n(o){e.disabled||o===i.value||(e.value===void 0&&(t.value=o),l("update:value",o))}function c(o){const m=o.currentTarget,y=m.getBoundingClientRect();n(A(o.clientX,y.left,y.width,getComputedStyle(m).direction==="rtl"))}function d(o){e.disabled||!o.isPrimary||o.button!==0||(o.currentTarget.setPointerCapture(o.pointerId),s.value?.focus({preventScroll:!0}),c(o))}function f(o){!e.disabled&&o.currentTarget.hasPointerCapture(o.pointerId)&&c(o)}function b(o){return r.value.has(o.src)?a("span",{class:"bf-image-compare__failed"},_(e.locale).failed+(o.alt?` · ${o.alt}`:"")):a("img",{src:o.src,alt:o.alt,draggable:"false",onError:()=>{r.value=new Set(r.value).add(o.src)}})}return()=>{const o=_(e.locale);return a("figure",{class:"bf-image-compare","aria-label":e.label},[a("figcaption",e.label),a("div",{class:"bf-image-compare__labels"},[a("span",e.before.label),a("span",e.after.label)]),a("div",{class:"bf-image-compare__stage",style:{"--bf-compare-value":`${i.value}%`},onPointerdown:d,onPointermove:f},[a("div",{class:"bf-image-compare__image"},[b(e.after)]),a("div",{class:"bf-image-compare__image bf-image-compare__before"},[b(e.before)]),a("span",{class:"bf-image-compare__divider","aria-hidden":"true"},[a("span","↔")])]),a("label",{class:"bf-image-compare__range"},[o.position,a("input",{ref:s,type:"range",min:0,max:100,step:1,value:i.value,disabled:e.disabled,"aria-valuetext":o.value(i.value,e.before.label),onInput:m=>n(Number(m.currentTarget.value))})])])}}}),oe=u({name:"BaftChecklist",props:{label:{type:String,required:!0},items:{type:Array,required:!0},checkedIds:{type:Array,required:!0},selectAll:{type:Boolean,default:!0},disabled:Boolean,locale:{type:String,default:"fa"},dir:String},emits:{"update:checkedIds":e=>!0},setup(e,{emit:l}){return()=>{const t=F(e.items,e.checkedIds,e.locale),r=(s,i)=>{if(e.disabled||t.error)return;const n=s.target;n.checked=i===void 0?t.allChecked:!!t.items.find(d=>d.id===i)?.checked,i===void 0&&(n.indeterminate=t.mixed);const c=P(e.items,e.checkedIds,i);c&&l("update:checkedIds",c)};return a("fieldset",{class:"bf-checklist",lang:e.locale,dir:e.dir,disabled:e.disabled},[a("legend",e.label),t.error?a("p",t.error):t.total?[a("p",{class:"bf-checklist__progress","aria-live":"polite"},t.progress),e.selectAll?a("label",{class:"bf-checklist__all"},[a("input",{type:"checkbox",checked:t.allChecked,indeterminate:t.mixed,disabled:!t.canSelectAll,onChange:s=>r(s)}),t.text.all]):null,a("ul",t.items.map(s=>a("li",{key:s.id,"data-checked":s.checked||void 0},[a("label",[a("input",{type:"checkbox",checked:s.checked,disabled:s.disabled,onChange:i=>r(i,s.id)}),a("span",[s.label,s.description?a("small",s.description):null])])])))]:a("p",t.text.empty)])}}}),ne=u({name:"BaftNumberStepper",props:{label:{type:String,required:!0},modelValue:{type:Number,required:!0},min:{type:Number,default:0},max:Number,step:{type:Number,default:1},disabled:Boolean,locale:{type:String,default:"fa"},name:String},emits:{"update:modelValue":e=>!0},setup:(e,{emit:l})=>()=>{const t=M(e.modelValue,e.min,e.max,e.step),r=z(t.current,e.label,e.locale),s=i=>{!e.disabled&&i!==t.current&&l("update:modelValue",i)};return a("div",{class:"bf-number-stepper",role:"group","aria-label":e.label},[a("span",{class:"bf-stepper-label"},e.label),a("div",{class:"bf-stepper-controls"},[a("button",{type:"button",disabled:e.disabled,"aria-label":r.decrease,"aria-disabled":t.previous===t.current?"true":void 0,onClick:()=>s(t.previous)},[a("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},[a("path",{d:"M5 12h14"})])]),a("output",{"aria-live":"polite"},r.value),a("button",{type:"button",disabled:e.disabled,"aria-label":r.increase,"aria-disabled":t.next===t.current?"true":void 0,onClick:()=>s(t.next)},[a("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},[a("path",{d:"M5 12h14M12 5v14"})])])]),e.name?a("input",{type:"hidden",name:e.name,value:t.current,disabled:e.disabled}):null])}}),ue=u({name:"BaftSearchInput",props:{label:{type:String,required:!0},modelValue:{type:String,default:""},placeholder:String,hint:String,name:String,locale:{type:String,default:"fa"},disabled:Boolean},emits:{"update:modelValue":e=>!0},setup(e,{emit:l}){const{id:t,anchor:r}=x(),s=p(null),i=()=>{!e.disabled&&e.modelValue&&(s.value?.focus(),l("update:modelValue",""))},n=(c,d=!1)=>a("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},[d?a("circle",{cx:10.5,cy:10.5,r:6.5}):null,a("path",{d:c})]);return()=>a("div",{...r,class:"bf-search-input",lang:e.locale},[a("label",{for:t},e.label),a("div",{class:"bf-search-input__control"},[n("m15.5 15.5 5 5",!0),a("input",{ref:s,id:t,type:"search",name:e.name,value:e.modelValue,placeholder:e.placeholder,disabled:e.disabled,"aria-describedby":e.hint?`${t}-hint`:void 0,onInput:c=>l("update:modelValue",c.currentTarget.value),onKeydown:c=>{G(c,e.modelValue)&&l("update:modelValue","")}}),e.modelValue?a("button",{type:"button",disabled:e.disabled,"aria-label":h(e.locale).clear,title:h(e.locale).clear,onClick:i},[n("m6 6 12 12M18 6 6 18")]):null]),e.hint?a("small",{id:`${t}-hint`},e.hint):null])}}),ce=u({name:"BaftFileList",props:{items:{type:Array,required:!0},label:String,locale:{type:String,default:"fa"},removable:Boolean,retryable:Boolean,disabled:Boolean},emits:["remove","retry"],setup(e,{emit:l}){return()=>{const t=U(e.locale);return a("section",{class:"bf-file-status-list",lang:e.locale,tabindex:-1,"aria-label":e.label||t.title},[a("strong",{class:"bf-file-status-list__title"},e.label||t.title),e.items.length?a("ul",e.items.map(r=>{const s=J(r.progress);return a("li",{key:r.id,tabindex:-1},[a("div",{class:"bf-file-status-list__body"},[a("bdi",{class:"bf-file-status-list__name"},r.name),a("div",{class:"bf-file-status-list__meta"},[a("span",{role:"status","data-status":r.status},[a("span",{class:"bf-visually-hidden"},`${r.name}: `),t.status[r.status]]),t.size(r.size)&&a("span",t.size(r.size))]),r.status==="uploading"&&a("div",{class:"bf-file-status-list__progress"},[a("progress",{max:100,value:s,"aria-label":t.progressName(r.name)}),s!==void 0&&a("span",{"aria-hidden":"true"},t.percent(s))]),r.status==="error"&&r.error&&a("p",{class:"bf-file-status-list__error"},r.error)]),(e.removable||e.retryable&&r.status==="error")&&a("div",{class:"bf-file-status-list__actions"},[e.retryable&&r.status==="error"&&a("button",{type:"button","data-action":"retry",disabled:e.disabled,"aria-label":t.retryName(r.name),onClick:i=>{e.disabled||(W(i.currentTarget),l("retry",r.id))}},t.retry),e.removable&&a("button",{type:"button","data-action":"remove",disabled:e.disabled,"aria-label":t.removeName(r.name),onClick:i=>{e.disabled||(j(i.currentTarget),l("remove",r.id))}},t.remove)])])})):a("p",{class:"bf-file-status-list__empty"},t.empty)])}}}),de=u({name:"BaftRangeSlider",props:{label:{type:String,required:!0},modelValue:Object,min:{type:Number,default:0},max:{type:Number,default:100},step:{type:Number,default:1},locale:{type:String,default:"fa"},name:String,disabled:Boolean,fromLabel:String,toLabel:String},emits:{"update:modelValue":e=>!0},setup(e,{emit:l}){return()=>{const t=E(e.modelValue,e.min,e.max,e.step,e.locale);return a("fieldset",{class:"bf-range-slider",disabled:e.disabled,lang:e.locale},[a("legend",e.label),...["from","to"].map(r=>a("label",{key:r,class:"bf-range-slider__handle"},[a("span",[a("strong",r==="from"?e.fromLabel||t.fromLabel:e.toLabel||t.toLabel),a("bdi",{"aria-hidden":"true"},r==="from"?t.fromText:t.toText)]),a("input",{type:"range",name:e.name?`${e.name}.${r}`:void 0,min:t.min,max:t.max,step:t.step,value:t[r],"aria-valuemin":r==="to"?t.from:t.min,"aria-valuemax":r==="from"?t.to:t.max,"aria-valuetext":r==="from"?t.fromText:t.toText,onInput:s=>{const i=s.target,n=K(t,r,i.valueAsNumber);i.value=String(n?.[r]??t[r]),n&&!e.disabled&&l("update:modelValue",n)}})]))])}}}),fe=u({name:"BaftCopyField",props:{label:{type:String,required:!0},value:{type:String,required:!0},locale:{type:String,default:"fa"},copyLabel:String},setup(e){const{id:l,anchor:t}=x(),r=p(null),s=p(""),i=p(!1);let n=0;S([()=>e.value,()=>e.locale],()=>{n++,s.value="",i.value=!1},{flush:"sync"}),B(()=>{n++});async function c(){if(i.value)return;const d=r.value?.ownerDocument.activeElement??null,f=++n;i.value=!0,s.value="";const b=await k(e.value);if(f!==n)return;const o=!b&&H(r.value,d);i.value=!1;const m=v(e.locale);s.value=b?m.copied:o?m.selected:m.manual}return()=>a("div",{...t,class:"bf-copy-field"},[a("label",{for:l},e.label),a("div",{class:"bf-copy-field__control"},[a("input",{ref:r,id:l,value:e.value,readonly:!0,dir:"auto"}),a("button",{type:"button","aria-label":`${e.copyLabel||v(e.locale).copy} · ${e.label}`,"aria-busy":i.value||void 0,"aria-disabled":i.value||void 0,onClick:c},e.copyLabel||v(e.locale).copy)]),a("span",{class:"bf-copy-field__status",role:"status"},s.value)])}});function g(e,l,t,r=""){return`<script setup lang="ts">
${r.includes("ref(")?`import {ref} from 'vue';
`:""}import {${e}} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
${r}<\/script>

<template>
  <div lang="${l}" dir="${l==="fa"?"rtl":"ltr"}">
    ${t}
  </div>
</template>`}function $e(e){const l=e?"en":"fa",t=e?"ltr":"rtl",r=e?"Daily visits":"بازدید روزانه",s=e?"Copy ID":"کپی شناسه",i=[12,16,null,14,21,19,26];return{sparkline:{component:u({name:"SparklineDemo",setup:()=>()=>a("div",{dir:t,lang:l,"data-example":"sparkline"},[a(ae,{label:r,locale:l,values:i})])}),code:g("BaftSparkline",l,`<BaftSparkline label="${r}" locale="${l}" :values="values" />`,`const values = ${JSON.stringify(i)};
`)},"copy-button":{component:u({name:"CopyButtonDemo",setup:()=>()=>a("div",{dir:t,lang:l,"data-example":"copy-button"},[a(te,{label:s,locale:l,text:"ORD-1042"})])}),code:g("BaftCopyButton",l,`<BaftCopyButton label="${s}" locale="${l}" text="ORD-1042" />`)}}}function ke(e){const l=e?"en":"fa",t=e?"ltr":"rtl",r=e?"Item quantity":"تعداد کالا";return{"number-stepper":{component:u({name:"NumberStepperDemo",setup(){const s=p(3);return()=>a("div",{dir:t,lang:l,"data-example":"number-stepper"},[a(ne,{label:r,locale:l,modelValue:s.value,min:0,max:10,"onUpdate:modelValue":i=>{s.value=i}})])}}),code:g("BaftNumberStepper",l,`<BaftNumberStepper v-model="value" label="${r}" locale="${l}" :min="0" :max="10" />`,`const value = ref(3);
`)}}}function xe(e){const l=e?"en":"fa",t=e?"ltr":"rtl",r=e?"Password":"رمز عبور",s=e?"Use the button to show or hide your password.":"برای نمایش یا پنهان کردن رمز از دکمه استفاده کنید.",i=e?"Order note changes":"تغییرات یادداشت سفارش",n=e?`Delivery in the morning
Call on arrival`:`تحویل در نوبت صبح
هنگام رسیدن تماس بگیرید`,c=e?`Delivery in the afternoon
Call on arrival`:`تحویل در نوبت عصر
هنگام رسیدن تماس بگیرید`;return{"password-input":{component:u({name:"PasswordInputDemo",setup(){const d=p("");return()=>a("div",{dir:t,lang:l},[a(Q,{label:r,hint:s,locale:l,autoComplete:"new-password",modelValue:d.value,"onUpdate:modelValue":f=>{d.value=f}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftPasswordInput} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const value = ref('');
<\/script>

<template>
  <div lang="${l}" dir="${t}">
    <BaftPasswordInput v-model="value" label="${r}" hint="${s}" locale="${l}" auto-complete="new-password" />
  </div>
</template>`},"diff-viewer":{component:u({name:"DiffViewerDemo",setup(){return()=>a("div",{dir:t,lang:l},[a(Z,{label:i,locale:l,before:n,after:c})])}}),code:`<script setup lang="ts">
import {BaftDiffViewer} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const before = ${JSON.stringify(n)};
const after = ${JSON.stringify(c)};
<\/script>

<template>
  <div lang="${l}" dir="${t}">
    <BaftDiffViewer label="${i}" locale="${l}" :before="before" :after="after" />
  </div>
</template>`}}}function Ce(e){const l=e?"en":"fa",t=e?"ltr":"rtl",r=e?"File status":"وضعیت فایل‌ها",s=e?"Team members":"اعضای تیم",i=e?["Sara Rezaei","Amir Karimi","Mina Ahmadi","Ali Nouri"]:["سارا رضایی","امیر کریمی","مینا احمدی","علی نوری"],n=[{id:"1",name:"invoice.pdf",size:245e3,status:"uploading",progress:64},{id:"2",name:"receipt.pdf",size:82e3,status:"error",error:e?"Connection lost.":"ارتباط قطع شد."}],c=i.map((d,f)=>({id:String(f+1),name:d}));return{"file-list":{component:u({name:"FileListDemo",setup(){const d=p(n.map(o=>({...o}))),f=o=>{d.value=d.value.filter(m=>m.id!==o)},b=o=>{d.value=d.value.map(m=>m.id===o?{...m,status:"uploading",progress:0,error:void 0}:m)};return()=>a("div",{dir:t,lang:l},[a(ce,{items:d.value,label:r,locale:l,removable:!0,retryable:!0,onRemove:f,onRetry:b})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftFileList, type BaftFileListItem} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const files = ref<BaftFileListItem[]>(${JSON.stringify(n,null,2)});
function remove(id: string) {files.value = files.value.filter(file => file.id !== id);}
function retry(id: string) {files.value = files.value.map(file => file.id === id ? {...file, status: 'uploading', progress: 0, error: undefined} : file);}
<\/script>

<template>
  <div dir="${t}" lang="${l}">
    <BaftFileList :items="files" label="${r}" locale="${l}" removable retryable @remove="remove" @retry="retry" />
  </div>
</template>`},"avatar-group":{component:u({name:"AvatarGroupDemo",setup(){return()=>a("div",{dir:t,lang:l},[a(ee,{members:c,maxVisible:3,label:s,locale:l})])}}),code:`<script setup lang="ts">
import {BaftAvatarGroup} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const members = ${JSON.stringify(c,null,2)};
<\/script>

<template>
  <div dir="${t}" lang="${l}">
    <BaftAvatarGroup :members="members" :max-visible="3" label="${s}" locale="${l}" />
  </div>
</template>`}}}function we(e){const l=e?"en":"fa",t=e?"ltr":"rtl",r=e?"Price range":"بازهٔ قیمت",s=e?"Stock movement":"تغییر موجودی",i=[{label:e?"Opening stock":"موجودی آغاز",value:100,kind:"total"},{label:e?"Received":"دریافت",value:30},{label:e?"Shipped":"ارسال",value:-15},{label:e?"Closing stock":"موجودی پایان",value:115,kind:"total"}];return{"range-slider":{component:u({name:"RangeSliderDemo",setup(){const n=p({from:20,to:70});return()=>a("div",{dir:t,lang:l},[a(de,{label:r,locale:l,step:5,modelValue:n.value,"onUpdate:modelValue":c=>{n.value=c}}),a("p",{role:"status"},a("bdi",`${n.value.from} – ${n.value.to}`))])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftRangeSlider, type BaftRangeSliderValue} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const value = ref<BaftRangeSliderValue>({from: 20, to: 70});
<\/script>

<template>
  <div dir="${t}" lang="${l}">
    <BaftRangeSlider v-model="value" label="${r}" locale="${l}" :step="5" />
    <p role="status"><bdi>{{ value.from }} – {{ value.to }}</bdi></p>
  </div>
</template>`},"waterfall-chart":{component:u({name:"WaterfallChartDemo",setup:()=>()=>a("div",{dir:t,lang:l},[a(le,{label:s,locale:l,items:i})])}),code:`<script setup lang="ts">
import {BaftWaterfallChart, type BaftWaterfallItem} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const items: BaftWaterfallItem[] = ${JSON.stringify(i,null,2)};
<\/script>

<template>
  <div dir="${t}" lang="${l}">
    <BaftWaterfallChart :items="items" label="${s}" locale="${l}" />
  </div>
</template>`}}}function De(e){const l=e?"en":"fa",t=e?"ltr":"rtl",r=e?"Search orders":"جست‌وجوی سفارش",s=e?"Press Escape to clear the search.":"برای پاک کردن جست‌وجو، کلید گریز را بزنید.",i=e?"Order number":"شماره سفارش",n=e?"No matching orders.":"سفارشی پیدا نشد.",c=e?["Order 1042","Order 1043","Order 1048"]:["سفارش ۱۰۴۲","سفارش ۱۰۴۳","سفارش ۱۰۴۸"],d=e?"Customer ratings":"امتیازهای مشتریان";return{"search-input":{component:u({name:"SearchInputDemo",setup(){const f=p(""),b=$(()=>c.filter(o=>o.includes(f.value.trim())));return()=>a("div",{dir:t,lang:l,"data-example":"search-input"},[a(ue,{label:r,locale:l,hint:s,placeholder:i,modelValue:f.value,"onUpdate:modelValue":o=>{f.value=o}}),b.value.length?a("ul",b.value.map(o=>a("li",{key:o},[a("bdi",o)]))):a("p",{role:"status"},n)])}}),code:`<script setup lang="ts">
import {computed, ref} from 'vue';
import {BaftSearchInput} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const query = ref('');
const orders = ${JSON.stringify(c)};
const results = computed(() => orders.filter(order => order.includes(query.value.trim())));
<\/script>

<template>
  <div lang="${l}" dir="${t}">
    <BaftSearchInput v-model="query" label="${r}" locale="${l}" placeholder="${i}" hint="${s}" />
    <ul v-if="results.length"><li v-for="order in results" :key="order"><bdi>{{ order }}</bdi></li></ul>
    <p v-else role="status">${n}</p>
  </div>
</template>`},"rating-distribution":{component:u({name:"RatingDistributionDemo",setup(){const f=p(null);return()=>a("div",{dir:t,lang:l,"data-example":"rating-distribution"},[a(se,{label:d,locale:l,counts:[2,4,7,18,29],selectable:!0,selectedRating:f.value,"onUpdate:selectedRating":b=>{f.value=b}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftRatingDistribution} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const selected = ref<number | null>(null);
<\/script>

<template>
  <div lang="${l}" dir="${t}">
    <BaftRatingDistribution v-model:selected-rating="selected" label="${d}" locale="${l}" :counts="[2, 4, 7, 18, 29]" selectable />
  </div>
</template>`}}}function C(e,l,t,r,s=""){return`<script setup lang="ts">
import {${t}} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';${s?`

${s}`:""}
<\/script>

<template>
  <div lang="${e}" dir="${l}">
    ${r}
  </div>
</template>`}function Ie(e){const l=e?"en":"fa",t=e?"ltr":"rtl",r=e?"Packaging comparison":"مقایسهٔ بسته‌بندی",s={src:"./assets/gallery-art/parcel-before.svg",alt:e?"Open parcel":"بستهٔ باز",label:e?"Before":"قبل"},i={src:"./assets/gallery-art/parcel.svg",alt:e?"Sealed parcel":"بستهٔ مهروموم‌شده",label:e?"After":"بعد"};return{component:u({setup:()=>()=>a("div",{dir:t,lang:l},[a(ie,{label:r,before:s,after:i,locale:l})])}),code:C(l,t,"BaftImageCompare",`<BaftImageCompare label="${r}" locale="${l}" :before="before" :after="after" />`,`const before = ${JSON.stringify(s)};
const after = ${JSON.stringify(i)};`)}}function Ve(e){const l=e?"en":"fa",t=e?"ltr":"rtl",r=e?"Order ID":"شناسهٔ سفارش";return{component:u({setup:()=>()=>a("div",{dir:t,lang:l},[a(fe,{label:r,value:"ORD-1042",locale:l})])}),code:C(l,t,"BaftCopyField",`<BaftCopyField label="${r}" value="ORD-1042" locale="${l}" />`)}}function Ne(e){const l=e?"en":"fa",t=e?"ltr":"rtl",r=e?"Order preparation":"آماده‌سازی سفارش",s=e?"Delivery performance":"عملکرد تحویل",i=[{id:"address",label:e?"Verify address":"بررسی نشانی"},{id:"pack",label:e?"Pack items":"بسته‌بندی کالاها"},{id:"ship",label:e?"Dispatch":"ارسال"}];return{checklist:{component:u({setup(){const n=p(["address"]);return()=>a("div",{dir:t,lang:l,"data-example":"checklist"},[a(oe,{label:r,locale:l,items:i,checkedIds:n.value,"onUpdate:checkedIds":c=>{n.value=c}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue'
import {BaftChecklist, type BaftChecklistItem} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const items: BaftChecklistItem[] = ${JSON.stringify(i,null,2)}
const checkedIds = ref(['address'])
<\/script>
<template>
  <BaftChecklist lang="${l}" dir="${t}" locale="${l}" label="${r}" :items="items" v-model:checked-ids="checkedIds" />
</template>`},"gauge-chart":{component:u({setup:()=>()=>a("div",{dir:t,lang:l,"data-example":"gauge-chart"},[a(re,{label:s,locale:l,value:72,target:80,unit:"%"})])}),code:`<script setup lang="ts">
import {BaftGaugeChart} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
<\/script>
<template>
  <BaftGaugeChart lang="${l}" dir="${t}" locale="${l}" label="${s}" :value="72" :target="80" unit="%" />
</template>`}}}export{Ve as a,ke as b,Ne as c,$e as d,Ce as f,Ie as i,xe as p,we as r,De as s};
