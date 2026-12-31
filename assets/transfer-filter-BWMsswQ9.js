import{c as O}from"./runtime-dom.esm-bundler-k11NJNRR.js";import{u as L}from"./typed-slots-BRgH3cJu.js";import{a as M,b as P,c as $,o as R,r as I,t as S,d as K,m as N,f as U,e as V,g as E,s as J,p as W,h as j,i as z,j as D,k as T}from"./filter-bar-DhYeCNdc.js";import{d as h,b as A,h as t,f as G,s as B,r as m,o as H,a as Q,c as q}from"./runtime-core.esm-bundler-D_1FNXG4.js";const X=h({name:"BaftCombobox",props:{label:{type:String,required:!0},options:{type:Array,required:!0},modelValue:{type:String,default:""},filter:{type:Boolean,default:!0},disabled:Boolean,required:Boolean,name:String,locale:{type:String,default:"fa"},placeholder:String},emits:{"update:modelValue":e=>!0,select:e=>!0},setup(e,{emit:l}){const{id:a,anchor:s}=L(),o=B(null),r=B(null),d=B(null),c=B(null),f=m(!1),i=m(!0),v=m(null),n=()=>{f.value=!1,v.value=null},y=()=>{!e.disabled&&!f.value&&(i.value=!0,f.value=!0)},_=()=>$(e.options,i.value?"":e.modelValue,e.filter),k=()=>f.value&&!e.disabled?_().findIndex(p=>p.id===v.value&&!p.disabled):-1;A(p=>{f.value&&!e.disabled&&d.value&&c.value&&p(R(d.value,c.value))},{flush:"post"}),A(()=>I(r.value,k()),{flush:"post"});function b(p){e.disabled||p.disabled||(l("update:modelValue",p.label),l("select",p),o.value?.focus(),n())}return()=>{const p=_(),x=k(),g=f.value&&!e.disabled,C=M(e.locale);return t("div",{...s,class:"bf-combobox",lang:e.locale,onFocusout(u){u.currentTarget.contains(u.relatedTarget)||n()}},[t("label",{for:a},e.label),t("div",{ref:d,class:"bf-combobox__field"},[G(t("input",{ref:o,id:a,type:"text",role:"combobox",autocomplete:"off",name:e.name,disabled:e.disabled,required:e.required,placeholder:e.placeholder,"aria-autocomplete":"list","aria-expanded":g,"aria-controls":a+"-list","aria-activedescendant":x<0?void 0:a+"-option-"+x,"onUpdate:modelValue":u=>{l("update:modelValue",u),v.value=null,i.value=!1,f.value=!0},onFocus:y,onClick:y,onKeydown(u){u.isComposing||u.keyCode===229||u.altKey||u.ctrlKey||u.metaKey||(u.key==="ArrowDown"||u.key==="ArrowUp"?(u.preventDefault(),g||(i.value=!0),v.value=P(g?p:$(e.options,"",e.filter),g?v.value:null,u.key==="ArrowDown"?1:-1),f.value=!0):u.key==="Enter"&&x>=0?(u.preventDefault(),b(p[x])):u.key==="Escape"&&g&&(u.preventDefault(),u.stopPropagation(),n()))}}),[[O,e.modelValue]]),t("button",{type:"button",tabindex:-1,disabled:e.disabled,"aria-label":C.toggle,"aria-controls":a+"-list","aria-expanded":g,onMousedown:u=>u.preventDefault(),onClick:()=>{g?n():(o.value?.focus(),y())}},[t("svg",{viewBox:"0 0 20 20","aria-hidden":"true",focusable:"false"},[t("path",{d:"m5 7 5 5 5-5"})])]),t("div",{ref:c,class:"bf-combobox__popup",hidden:!g},[t("ul",{ref:r,id:a+"-list",role:"listbox","aria-label":e.label},p.map((u,w)=>t("li",{key:u.id,id:a+"-option-"+w,role:"option","aria-selected":x===w,"aria-disabled":u.disabled||void 0,onMousedown:F=>F.preventDefault(),onClick:()=>b(u)},u.label))),p.length?null:t("p",{role:"status"},C.empty)])])])}}}),Y=h({name:"BaftTransferList",props:{label:{type:String,required:!0},options:{type:Array,required:!0},modelValue:{type:Array,default:()=>[]},disabled:Boolean,locale:{type:String,default:"fa"},name:String},emits:{"update:modelValue":e=>!0},setup(e,{emit:l}){const a=m({available:"",selected:""}),s=m([]),o=m(""),r={},d=i=>V(e.options,e.modelValue,i,a.value[i]),c=i=>K(s.value,d(i));function f(i){if(e.disabled)return;const v=c(i),n=N(e.options,e.modelValue,v,i);n.count&&(l("update:modelValue",n.value),s.value=s.value.filter(y=>!v.includes(y)),o.value=S(e.locale).moved(n.count),r[i]?.focus())}return()=>{const i=S(e.locale);function v(n){const y=d(n),_=y.filter(b=>!b.disabled),k=!!_.length&&c(n).length===_.length;return t("section",{class:"bf-transfer__side","aria-label":i[n]},[t("strong",[i[n]," ",t("bdi",`(${U(V(e.options,e.modelValue,n).length,e.locale)})`)]),t("label",[i.search+" · "+i[n],t("input",{type:"search",ref:b=>{r[n]=b},value:a.value[n],onInput:b=>{a.value={...a.value,[n]:b.target.value}}})]),t("button",{type:"button",disabled:!_.length,onClick:()=>{s.value=E(s.value,y)}},k?i.unselectAll:i.selectAll),y.length?t("ul",{class:"bf-transfer__list"},y.map(b=>t("li",{key:b.id},[t("label",[t("input",{type:"checkbox",disabled:b.disabled,checked:s.value.includes(b.id),onChange:p=>{s.value=J(s.value,b.id,p.target.checked)}}),t("bdi",b.label)])]))):t("p",{class:"bf-transfer__empty"},a.value[n]?i.noResults:i.empty)])}return t("fieldset",{class:"bf-transfer",disabled:e.disabled,lang:e.locale},[t("legend",e.label),t("div",{class:"bf-transfer__layout"},[v("available"),t("div",{class:"bf-transfer__actions"},["available","selected"].map(n=>t("button",{key:n,type:"button",disabled:!c(n).length,onClick:()=>f(n)},n==="available"?i.add:i.remove))),v("selected")]),t("p",{class:"bf-transfer__status",role:"status"},o.value),...e.name?e.modelValue.map(n=>t("input",{key:n,type:"hidden",name:e.name,value:n})):[]])}}}),Z=h({name:"BaftPopover",props:{triggerLabel:{type:String,required:!0},title:{type:String,required:!0},placement:{type:String,default:"bottom"},locale:{type:String,default:"fa"},closeLabel:String},emits:{openChange:e=>!0},setup(e,{slots:l,emit:a}){const{id:s,anchor:o}=L(),r=B(null),d=B(null),c=m(!1);let f;return H(()=>{f=j(r.value,d.value,()=>e.placement,i=>{c.value=i,a("openChange",i)})}),Q(()=>f?.()),()=>t("div",{...o,class:"bf-popover",lang:e.locale},[t("button",{ref:r,type:"button",class:"bf-popover__trigger","aria-haspopup":"dialog","aria-controls":s,"aria-expanded":c.value},e.triggerLabel),t("div",{ref:d,id:s,class:"bf-popover__panel",popover:"auto",hidden:!c.value,role:"dialog","aria-label":e.title,tabindex:-1},[t("header",{class:"bf-popover__header"},[t("h3",e.title),t("button",{type:"button",class:"bf-popover__close"},e.closeLabel??W(e.locale))]),t("div",{class:"bf-popover__body"},l.default?.())])])}}),ee=h({name:"BaftFilterBar",props:{label:{type:String,required:!0},filters:{type:Array,required:!0},disabled:Boolean,locale:{type:String,default:"fa"}},emits:{remove:e=>!0,clear:()=>!0},setup(e,{emit:l}){const a=B(null);return()=>{const s=z(e.locale);return t("section",{ref:a,class:"bf-filter-bar","aria-label":e.label,tabindex:-1,lang:e.locale},[t("strong",e.label),...e.filters.length?[t("ul",{class:"bf-filter-bar__list"},e.filters.map(o=>t("li",{key:o.id},[t("bdi",D(o)),t("button",{type:"button",disabled:e.disabled,"data-filter-remove":o.id,"aria-label":s.remove(D(o)),onClick:r=>{T(a.value,r.currentTarget,o.id),l("remove",o.id)}},[t("svg",{viewBox:"0 0 16 16","aria-hidden":"true",focusable:"false"},[t("path",{d:"M4 4l8 8m0-8-8 8"})])])]))),t("button",{type:"button",disabled:e.disabled,onClick:o=>{T(a.value,o.currentTarget),l("clear")}},s.clear)]:[t("span",{class:"bf-filter-bar__empty"},s.empty)]])}}});function re(e){const l=e?"en":"fa",a=e?"ltr":"rtl",s=e?"Shipping destination":"مقصد ارسال",o=(e?["Central warehouse","West warehouse","East warehouse"]:["انبار مرکزی","انبار غرب","انبار شرق"]).map((r,d)=>({id:String(d+1),label:r}));return{component:h({name:"ComboboxDemo",setup(){const r=m("");return()=>t("div",{lang:l,dir:a},[q(X,{label:s,options:o,locale:l,modelValue:r.value,"onUpdate:modelValue":d=>{r.value=d}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftCombobox, type BaftComboboxOption} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const value = ref('');
const options: readonly BaftComboboxOption[] = ${JSON.stringify(o,null,2)};
<\/script>

<template>
  <div lang="${l}" dir="${a}">
    <BaftCombobox v-model="value" label="${s}" locale="${l}" :options="options" />
  </div>
</template>`}}function se(e){const l=e?"en":"fa",a=e?"ltr":"rtl",s=e?"Shipping information":"اطلاعات ارسال",o=e?"Delivery window":"بازهٔ تحویل",r=e?"Delivery is available from 9 AM to noon.":"تحویل از ساعت ۹ تا ۱۲ انجام می‌شود.",d=e?"Mark as reviewed":"علامت‌گذاری به‌عنوان بررسی‌شده",c=e?"Reviewed.":"بررسی شد.";return{component:h({name:"PopoverDemo",setup(){const f=m(!1);return()=>t("div",{lang:l,dir:a},[q(Z,{triggerLabel:s,title:o,locale:l},{default:()=>[t("p",r),t("button",{type:"button",class:"bf-popover__close",onClick:()=>{f.value=!0}},d),f.value?t("p",{role:"status"},c):null]})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftPopover} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const reviewed = ref(false);
<\/script>

<template>
  <div lang="${l}" dir="${a}">
    <BaftPopover trigger-label="${s}" title="${o}" locale="${l}">
      <p>${r}</p>
      <button type="button" class="bf-popover__close" @click="reviewed = true">${d}</button>
      <p v-if="reviewed" role="status">${c}</p>
    </BaftPopover>
  </div>
</template>`}}function ie(e){const l=e?"en":"fa",a=e?"ltr":"rtl",s=e?"Team members":"اعضای تیم",o=(e?["Sara Ahmadi","Amir Karimi","Mina Rahimi"]:["سارا احمدی","امیر کریمی","مینا رحیمی"]).map((r,d)=>({id:["sara","amir","mina"][d],label:r}));return{component:h({name:"TransferListDemo",setup(){const r=m(["sara"]);return()=>t("div",{lang:l,dir:a},[t(Y,{label:s,options:o,locale:l,modelValue:r.value,"onUpdate:modelValue":d=>{r.value=d}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTransferList, type BaftTransferOption} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const value = ref(['sara']);
const options: readonly BaftTransferOption[] = ${JSON.stringify(o,null,2)};
<\/script>

<template>
  <div lang="${l}" dir="${a}">
    <BaftTransferList v-model="value" label="${s}" locale="${l}" :options="options" />
  </div>
</template>`}}function ne(e){const l=e?"en":"fa",a=e?"ltr":"rtl",s=e?"Active filters":"فیلترهای فعال",o=e?[{id:"status",label:"Status",value:"Open"},{id:"region",label:"Region",value:"West"}]:[{id:"status",label:"وضعیت",value:"باز"},{id:"region",label:"منطقه",value:"غرب"}];return{component:h({name:"FilterBarDemo",setup(){const r=m(o);return()=>t("div",{lang:l,dir:a},[t(ee,{label:s,filters:r.value,locale:l,onRemove:d=>{r.value=r.value.filter(c=>c.id!==d)},onClear:()=>{r.value=[]}}),r.value.length?null:t("button",{type:"button",onClick:()=>{r.value=o}},e?"Reset example":"بازنشانی نمونه")])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftFilterBar, type BaftActiveFilter} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const initial: readonly BaftActiveFilter[] = ${JSON.stringify(o,null,2)};
const filters = ref(initial);
function remove(id: string) {filters.value = filters.value.filter(filter => filter.id !== id);}
<\/script>

<template>
  <div lang="${l}" dir="${a}">
    <BaftFilterBar label="${s}" locale="${l}" :filters="filters" @remove="remove" @clear="filters = []" />
    <button v-if="!filters.length" type="button" @click="filters = initial">${e?"Reset example":"بازنشانی نمونه"}</button>
  </div>
</template>`}}export{re as c,ne as f,se as p,ie as t};
