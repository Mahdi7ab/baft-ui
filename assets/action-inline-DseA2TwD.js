import{u as v}from"./typed-slots-BRgH3cJu.js";import{i as p,c as g,a as y}from"./action-menu-0gBL6oOL.js";import{d as u,o as f,a as m,h as t,s as c,r as b}from"./runtime-core.esm-bundler-D_1FNXG4.js";const _=u({name:"BaftInlineEdit",props:{label:{type:String,required:!0},value:{type:String,required:!0},save:{type:Function,required:!0},required:Boolean,disabled:Boolean,maxLength:Number,locale:{type:String,default:"fa"},errorMessage:String},setup(e){const{id:a,anchor:l}=v(),r=c(null);let i;return f(()=>{i=g(r.value,()=>({value:e.value,save:e.save,required:e.required,disabled:e.disabled,locale:e.locale,errorMessage:e.errorMessage}))}),m(()=>i?.()),()=>{const n=p(e.label,e.locale);return t("div",{ref:r,class:"bf-inline-edit",lang:e.locale,...l},[t("strong",e.label),t("div",{class:"bf-inline-edit__display","data-inline-display":""},[t("bdi",{class:"bf-inline-edit__value"},e.value||n.empty),t("button",{type:"button","data-inline-trigger":"",disabled:e.disabled,"aria-label":n.editName},n.edit)]),t("div",{class:"bf-inline-edit__editor","data-inline-editor":"",hidden:!0},[t("label",{class:"bf-inline-edit__input-label",for:a},e.label),t("input",{id:a,"data-inline-input":"",dir:"auto",maxlength:e.maxLength,"aria-required":e.required||void 0}),t("p",{id:a+"-error",class:"bf-inline-edit__error","data-inline-error":"",role:"alert",hidden:!0}),t("div",{class:"bf-inline-edit__actions"},[t("button",{type:"button","data-inline-save":""},n.save),t("button",{type:"button","data-inline-cancel":""},n.cancel)]),t("span",{class:"bf-inline-edit__status","data-inline-status":"",role:"status"})])])}}}),h=u({name:"BaftActionMenu",props:{label:{type:String,required:!0},actions:{type:Array,required:!0},placement:{type:String,default:"bottom"},disabled:Boolean},emits:["action","openChange"],setup(e,{emit:a}){const{id:l,anchor:r}=v(),i=c(null),n=c(null),s=b(!1);let d;return f(()=>{d=y(i.value,n.value,()=>e.placement,o=>a("action",o),o=>{s.value=o,a("openChange",o)})}),m(()=>d?.()),()=>t("div",{class:"bf-action-menu",...r},[t("button",{ref:i,type:"button",class:"bf-action-menu__trigger",disabled:e.disabled||!e.actions.length,"aria-haspopup":"menu","aria-expanded":s.value,"aria-controls":l},e.label),t("div",{ref:n,id:l,class:"bf-action-menu__panel",role:"menu","aria-label":e.label,tabindex:-1,popover:"auto",hidden:!s.value},e.actions.map(o=>t("button",{key:o.id,type:"button",role:"menuitem",tabindex:-1,disabled:o.disabled,"data-action-id":o.id,"data-danger":o.danger||void 0},[t("bdi",o.label)])))])}});function A(e){const a=e?"en":"fa",l=e?"ltr":"rtl",r=e?"Warehouse name":"نام انبار",i=e?"Central warehouse":"انبار مرکزی";return{component:u({name:"InlineEditDemo",setup(){const n=b(i);return()=>t("div",{lang:a,dir:l},[t(_,{label:r,locale:a,value:n.value,required:!0,maxLength:80,save:s=>{n.value=s}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftInlineEdit} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const value = ref('${i}');
function save(next: string) {value.value = next;}
<\/script>

<template>
  <div lang="${a}" dir="${l}">
    <BaftInlineEdit label="${r}" locale="${a}" :value="value" :save="save" :max-length="80" required />
  </div>
</template>`}}function $(e){const a=e?"en":"fa",l=e?"ltr":"rtl",r=e?"Warehouse actions":"عملیات انبار",i=e?[{id:"view",label:"View details"},{id:"rename",label:"Rename"},{id:"archive",label:"Archive",disabled:!0},{id:"delete",label:"Delete",danger:!0}]:[{id:"view",label:"مشاهدهٔ جزئیات"},{id:"rename",label:"تغییر نام"},{id:"archive",label:"بایگانی",disabled:!0},{id:"delete",label:"حذف",danger:!0}],n=e?"No action selected":"هنوز عملیاتی انتخاب نشده است";return{component:u({name:"ActionMenuDemo",setup(){const s=b("");return()=>t("div",{lang:a,dir:l},[t(h,{label:r,actions:i,onAction:d=>{s.value=d}}),t("p",{role:"status"},i.find(d=>d.id===s.value)?.label??n)])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftActionMenu, type BaftMenuAction} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const actions: readonly BaftMenuAction[] = ${JSON.stringify(i,null,2)};
const selection = ref('');
<\/script>

<template>
  <div lang="${a}" dir="${l}">
    <BaftActionMenu label="${r}" :actions="actions" @action="selection = $event" />
    <p role="status">{{ actions.find(action => action.id === selection)?.label ?? '${n}' }}</p>
  </div>
</template>`}}export{$ as a,A as i};
