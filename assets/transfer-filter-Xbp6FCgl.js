import{d as h,b as $,h as a,f as F,v as O,s as B,r as m,o as P,a as M,c as A}from"./runtime-dom.esm-bundler-BamTb3pq.js";import{u as L}from"./typed-slots-oC2SFvth.js";import{a as R,b as K,c as S,o as I,r as N,t as U,d as E,m as J,h as W,f as j,e as V,g as z,s as G,p as H,i as Q,j as X,k as D,l as T}from"./filter-bar-Ch5ulJGX.js";const Y=h({name:"BaftCombobox",props:{label:{type:String,required:!0},options:{type:Array,required:!0},modelValue:{type:String,default:""},filter:{type:Boolean,default:!0},disabled:Boolean,required:Boolean,name:String,locale:{type:String,default:"fa"},placeholder:String},emits:{"update:modelValue":e=>!0,select:e=>!0},setup(e,{emit:o}){const{id:l,anchor:s}=L(),t=B(null),r=B(null),d=B(null),c=B(null),f=m(!1),i=m(!0),v=m(null),n=()=>{f.value=!1,v.value=null},y=()=>{!e.disabled&&!f.value&&(i.value=!0,f.value=!0)},_=()=>S(e.options,i.value?"":e.modelValue,e.filter),k=()=>f.value&&!e.disabled?_().findIndex(b=>b.id===v.value&&!b.disabled):-1;$(b=>{f.value&&!e.disabled&&d.value&&c.value&&b(I(d.value,c.value))},{flush:"post"}),$(()=>N(r.value,k()),{flush:"post"});function p(b){e.disabled||b.disabled||(o("update:modelValue",b.label),o("select",b),t.value?.focus(),n())}return()=>{const b=_(),x=k(),g=f.value&&!e.disabled,C=R(e.locale);return a("div",{...s,class:"bf-combobox",lang:e.locale,onFocusout(u){u.currentTarget.contains(u.relatedTarget)||n()}},[a("label",{for:l},e.label),a("div",{ref:d,class:"bf-combobox__field"},[F(a("input",{ref:t,id:l,type:"text",role:"combobox",autocomplete:"off",name:e.name,disabled:e.disabled,required:e.required,placeholder:e.placeholder,"aria-autocomplete":"list","aria-expanded":g,"aria-controls":l+"-list","aria-activedescendant":x<0?void 0:l+"-option-"+x,"onUpdate:modelValue":u=>{o("update:modelValue",u),v.value=null,i.value=!1,f.value=!0},onFocus:y,onClick:y,onKeydown(u){u.defaultPrevented||u.isComposing||u.keyCode===229||u.shiftKey||u.altKey||u.ctrlKey||u.metaKey||(u.key==="ArrowDown"||u.key==="ArrowUp"?(u.preventDefault(),g||(i.value=!0),v.value=K(g?b:S(e.options,"",e.filter),g?v.value:null,u.key==="ArrowDown"?1:-1),f.value=!0):u.key==="Enter"&&x>=0?(u.preventDefault(),p(b[x])):u.key==="Escape"&&g&&(u.preventDefault(),u.stopPropagation(),n()))}}),[[O,e.modelValue]]),a("button",{type:"button",tabindex:-1,disabled:e.disabled,"aria-label":C.toggle,"aria-controls":l+"-list","aria-expanded":g,onMousedown:u=>u.preventDefault(),onClick:()=>{g?n():(t.value?.focus(),y())}},[a("svg",{viewBox:"0 0 20 20","aria-hidden":"true",focusable:"false"},[a("path",{d:"m5 7 5 5 5-5"})])]),a("div",{ref:c,class:"bf-combobox__popup",hidden:!g},[a("ul",{ref:r,id:l+"-list",role:"listbox","aria-label":e.label},b.map((u,w)=>a("li",{key:u.id,id:l+"-option-"+w,role:"option","aria-selected":x===w,"aria-disabled":u.disabled||void 0,onMousedown:q=>q.preventDefault(),onClick:()=>p(u)},u.label))),b.length?null:a("p",{role:"status"},C.empty)])])])}}}),Z=h({name:"BaftTransferList",props:{label:{type:String,required:!0},options:{type:Array,required:!0},modelValue:{type:Array,default:()=>[]},disabled:Boolean,locale:{type:String,default:"fa"},name:String},emits:{"update:modelValue":e=>!0},setup(e,{emit:o}){const l=m({available:"",selected:""}),s=m([]),t=m(),r={},d=i=>V(e.options,e.modelValue,i,l.value[i]),c=i=>E(s.value,d(i));function f(i){if(e.disabled)return;const v=c(i),n=J(e.options,e.modelValue,v,i);n.count&&(o("update:modelValue",n.value),s.value=s.value.filter(y=>!v.includes(y)),t.value=W(t.value,n.count),r[i]?.focus())}return()=>{const i=U(e.locale);function v(n){const y=d(n),_=y.filter(p=>!p.disabled),k=!!_.length&&c(n).length===_.length;return a("section",{class:"bf-transfer__side","aria-label":i[n]},[a("strong",[i[n]," ",a("bdi",`(${j(V(e.options,e.modelValue,n).length,e.locale)})`)]),a("label",[i.search+" · "+i[n],a("input",{type:"search",ref:p=>{r[n]=p},value:l.value[n],onInput:p=>{l.value={...l.value,[n]:p.target.value}}})]),a("button",{type:"button",disabled:!_.length,onClick:()=>{s.value=z(s.value,y)}},k?i.unselectAll:i.selectAll),y.length?a("ul",{class:"bf-transfer__list","aria-label":i[n],tabindex:e.disabled?-1:0},y.map(p=>a("li",{key:p.id},[a("label",[a("input",{type:"checkbox",disabled:p.disabled,checked:s.value.includes(p.id),onChange:b=>{s.value=G(s.value,p.id,b.target.checked)}}),a("bdi",p.label)])]))):a("p",{class:"bf-transfer__empty"},l.value[n]?i.noResults:i.empty)])}return a("fieldset",{class:"bf-transfer",disabled:e.disabled,lang:e.locale},[a("legend",e.label),a("div",{class:"bf-transfer__layout"},[v("available"),a("div",{class:"bf-transfer__actions"},["available","selected"].map(n=>a("button",{key:n,type:"button",disabled:!c(n).length,onClick:()=>f(n)},n==="available"?i.add:i.remove))),v("selected")]),a("p",{class:"bf-transfer__status",role:"status","aria-atomic":"true"},t.value?[a("span",{key:t.value.revision},i.moved(t.value.count))]:[]),...e.name?e.modelValue.map(n=>a("input",{key:n,type:"hidden",name:e.name,value:n})):[]])}}}),ee=h({name:"BaftPopover",props:{triggerLabel:{type:String,required:!0},title:{type:String,required:!0},placement:{type:String,default:"bottom"},locale:{type:String,default:"fa"},closeLabel:String},emits:{openChange:e=>!0},setup(e,{slots:o,emit:l}){const{id:s,anchor:t}=L(),r=B(null),d=B(null),c=m(!1);let f;return P(()=>{f=Q(r.value,d.value,()=>e.placement,i=>{c.value=i,l("openChange",i)})}),M(()=>f?.()),()=>a("div",{...t,class:"bf-popover",lang:e.locale},[a("button",{ref:r,type:"button",class:"bf-popover__trigger","aria-haspopup":"dialog","aria-controls":s,"aria-expanded":c.value},e.triggerLabel),a("div",{ref:d,id:s,class:"bf-popover__panel",popover:"auto",hidden:!c.value,role:"dialog","aria-label":e.title,tabindex:-1},[a("header",{class:"bf-popover__header"},[a("h3",e.title),a("button",{type:"button",class:"bf-popover__close"},e.closeLabel??H(e.locale))]),a("div",{class:"bf-popover__body"},o.default?.())])])}}),ae=h({name:"BaftFilterBar",props:{label:{type:String,required:!0},filters:{type:Array,required:!0},disabled:Boolean,locale:{type:String,default:"fa"}},emits:{remove:e=>!0,clear:()=>!0},setup(e,{emit:o}){const l=B(null);return()=>{const s=X(e.locale);return a("section",{ref:l,class:"bf-filter-bar","aria-label":e.label,tabindex:-1,lang:e.locale},[a("strong",e.label),...e.filters.length?[a("ul",{class:"bf-filter-bar__list"},e.filters.map(t=>a("li",{key:t.id},[a("bdi",D(t)),a("button",{type:"button",disabled:e.disabled,"data-filter-remove":t.id,"aria-label":s.remove(D(t)),onClick:r=>{T(l.value,r.currentTarget,t.id),o("remove",t.id)}},[a("svg",{viewBox:"0 0 16 16","aria-hidden":"true",focusable:"false"},[a("path",{d:"M4 4l8 8m0-8-8 8"})])])]))),a("button",{type:"button",disabled:e.disabled,onClick:t=>{T(l.value,t.currentTarget),o("clear")}},s.clear)]:[a("span",{class:"bf-filter-bar__empty"},s.empty)]])}}});function re(e){const o=e?"en":"fa",l=e?"ltr":"rtl",s=e?"Shipping destination":"مقصد ارسال",t=(e?["Central warehouse","West warehouse","East warehouse"]:["انبار مرکزی","انبار غرب","انبار شرق"]).map((r,d)=>({id:String(d+1),label:r}));return{component:h({name:"ComboboxDemo",setup(){const r=m("");return()=>a("div",{lang:o,dir:l},[A(Y,{label:s,options:t,locale:o,modelValue:r.value,"onUpdate:modelValue":d=>{r.value=d}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftCombobox, type BaftComboboxOption} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const value = ref('');
const options: readonly BaftComboboxOption[] = ${JSON.stringify(t,null,2)};
<\/script>

<template>
  <div lang="${o}" dir="${l}">
    <BaftCombobox v-model="value" label="${s}" locale="${o}" :options="options" />
  </div>
</template>`}}function se(e){const o=e?"en":"fa",l=e?"ltr":"rtl",s=e?"Shipping information":"اطلاعات ارسال",t=e?"Delivery window":"بازهٔ تحویل",r=e?"Delivery is available from 9 AM to noon.":"تحویل از ساعت ۹ تا ۱۲ انجام می‌شود.",d=e?"Mark as reviewed":"علامت‌گذاری به‌عنوان بررسی‌شده",c=e?"Reviewed.":"بررسی شد.";return{component:h({name:"PopoverDemo",setup(){const f=m(!1);return()=>a("div",{lang:o,dir:l},[A(ee,{triggerLabel:s,title:t,locale:o},{default:()=>[a("p",r),a("button",{type:"button",class:"bf-popover__close",onClick:()=>{f.value=!0}},d),f.value?a("p",{role:"status"},c):null]})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftPopover} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const reviewed = ref(false);
<\/script>

<template>
  <div lang="${o}" dir="${l}">
    <BaftPopover trigger-label="${s}" title="${t}" locale="${o}">
      <p>${r}</p>
      <button type="button" class="bf-popover__close" @click="reviewed = true">${d}</button>
      <p v-if="reviewed" role="status">${c}</p>
    </BaftPopover>
  </div>
</template>`}}function ie(e){const o=e?"en":"fa",l=e?"ltr":"rtl",s=e?"Team members":"اعضای تیم",t=(e?["Sara Ahmadi","Amir Karimi","Mina Rahimi"]:["سارا احمدی","امیر کریمی","مینا رحیمی"]).map((r,d)=>({id:["sara","amir","mina"][d],label:r}));return{component:h({name:"TransferListDemo",setup(){const r=m(["sara"]);return()=>a("div",{lang:o,dir:l},[a(Z,{label:s,options:t,locale:o,modelValue:r.value,"onUpdate:modelValue":d=>{r.value=d}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftTransferList, type BaftTransferOption} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const value = ref(['sara']);
const options: readonly BaftTransferOption[] = ${JSON.stringify(t,null,2)};
<\/script>

<template>
  <div lang="${o}" dir="${l}">
    <BaftTransferList v-model="value" label="${s}" locale="${o}" :options="options" />
  </div>
</template>`}}function ne(e){const o=e?"en":"fa",l=e?"ltr":"rtl",s=e?"Active filters":"فیلترهای فعال",t=e?[{id:"status",label:"Status",value:"Open"},{id:"region",label:"Region",value:"West"}]:[{id:"status",label:"وضعیت",value:"باز"},{id:"region",label:"منطقه",value:"غرب"}];return{component:h({name:"FilterBarDemo",setup(){const r=m(t);return()=>a("div",{lang:o,dir:l},[a(ae,{label:s,filters:r.value,locale:o,onRemove:d=>{r.value=r.value.filter(c=>c.id!==d)},onClear:()=>{r.value=[]}}),r.value.length?null:a("button",{type:"button",onClick:()=>{r.value=t}},e?"Reset example":"بازنشانی نمونه")])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftFilterBar, type BaftActiveFilter} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const initial: readonly BaftActiveFilter[] = ${JSON.stringify(t,null,2)};
const filters = ref(initial);
function remove(id: string) {filters.value = filters.value.filter(filter => filter.id !== id);}
<\/script>

<template>
  <div lang="${o}" dir="${l}">
    <BaftFilterBar label="${s}" locale="${o}" :filters="filters" @remove="remove" @clear="filters = []" />
    <button v-if="!filters.length" type="button" @click="filters = initial">${e?"Reset example":"بازنشانی نمونه"}</button>
  </div>
</template>`}}export{re as c,ne as f,se as p,ie as t};
