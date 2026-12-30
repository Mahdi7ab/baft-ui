import{b as T,d as V}from"./bilingual-pPIYdkgx.js";import{e as g}from"./controls-extra-CdpPa4Fd.js";import{m as x}from"./controls-more-BHm9sMi2.js";import{a as w,b as U,c as O,G as P,P as A,d as D,S as G,T as J,I as h,F as L,B as q,C as z}from"./forms-BmEeLoho.js";import{d,h as o,s as c}from"./runtime-core.esm-bundler-BlLSn97R.js";import"./progress-ring-CGgpVCwT.js";import"./control-locale-BDvF_iUQ.js";import"./index-qqhVGVyR.js";import"./ids-D4X0Zd5m.js";import"./tooltip-CaOK0ejC.js";import"./runtime-dom.esm-bundler-CpSsLE96.js";import"./presentation-CyM1sklo.js";import"./typed-slots-Cw9ZSx3P.js";import"./messages-CLo2Nvjs.js";import"./numeric-format-CBE_Wl02.js";import"./format-SbfrUh7_.js";const R={تهران:"Tehran",شیراز:"Shiraz",تبریز:"Tabriz","مقدار: ":"Value: ","شماره سفارش":"Order number","مثلاً ۱۰۲۴":"For example, 1024","افزایش شمارنده":"Increase counter",بافت:"Baft",عنوان:"Title",یادداشت:"Note",شهر:"City",شهرها:"Cities","ارسال پیامک":"Send a text message","شماره همراه":"Mobile number",قیمت:"Price",مبلغ:"Amount",پیوست:"Attachment"},ne=T(r=>{const{t:e,lang:u,dir:s}=V(r,R),p=r?"en":void 0,v=p?` locale="${p}"`:"",b=[{key:1,label:e("تهران")},{key:2,label:e("شیراز")},{key:3,label:e("تبریز"),disabled:!0}],f=t=>o("p",{role:"status"},[e("مقدار: "),o("bdi",{dir:"auto"},JSON.stringify(t))]),B=t=>`<p role="status">مقدار: <bdi dir="auto">{{ ${t} }}</bdi></p>`,m=(t,l,i)=>`<script setup lang="ts">
import { ref } from 'vue'
import { ${t} } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'

${l}
<\/script>

<template>
  <div lang="${u}" dir="${s}">
    ${i.replaceAll(`
`,`
  `)}
  </div>
</template>`;function C(t,l,i,$,k=n=>n){return d({setup(){const n=c(l);return()=>o("div",{lang:u,dir:s},[o(t,{...i,modelValue:n.value,"onUpdate:modelValue":I=>{n.value=I}},$),f(k(n.value))])}})}function a(t,l,i,$,k,n,I=`const value = ref(${JSON.stringify(i)})`,F){return{component:C(l,i,$,n,F?.live),code:e(m(t,I,`${k}
  ${B(`JSON.stringify(${F?.expression??"value"})`)}`))}}const y=d({setup(){const t=c("");return()=>o(L,{lang:u,dir:s,label:e("شماره سفارش"),hint:e("مثلاً ۱۰۲۴"),required:!0},{default:l=>o(h,{...l,modelValue:t.value,"onUpdate:modelValue":i=>{t.value=String(i)}})})}}),N=d({setup(){const t=c(0);return()=>o("div",{lang:u,dir:s},[o(q,{onClick:()=>t.value++},()=>e("افزایش شمارنده")),f(t.value)])}}),M=d({setup(){const t=c(!1);return()=>o("div",{lang:u,dir:s},[o("label",[o(z,{modelValue:t.value,"onUpdate:modelValue":l=>{t.value=l===!0}}),e("ارسال پیامک")]),f(t.value)])}}),S=`const options = ${JSON.stringify(b)};`;return{switch:g("switch",r),slider:g("slider",r),"segmented-control":x("segmented-control",r),"tag-input":x("tag-input",r),button:{component:N,code:e(m("Button","const count = ref(0)",`<Button @click="count++">افزایش شمارنده</Button>
  ${B("count")}`))},input:a("Input",h,e("بافت"),{"aria-label":e("عنوان")},'<Input v-model="value" aria-label="عنوان" />'),textarea:a("Textarea",J,e("یادداشت"),{"aria-label":e("یادداشت"),rows:3},'<Textarea v-model="value" aria-label="یادداشت" :rows="3" />'),select:a("Select",G,e("تهران"),{"aria-label":e("شهر")},`<Select v-model="value" aria-label="شهر">
    <option>تهران</option><option>شیراز</option>
  </Select>`,()=>[e("تهران"),e("شیراز")].map(t=>o("option",{key:t},t))),choice:{component:M,code:e(m("Choice","const value = ref(false)",`<label>
    <Choice v-model="value" /> ارسال پیامک
  </label>
  `+B("value")))},"form-field":{component:y,code:e(m("FormField, Input","const value = ref('')",`<FormField v-slot="field" label="شماره سفارش" hint="مثلاً ۱۰۲۴" required>
    <Input v-bind="field" v-model="value" />
  </FormField>`))},"masked-input":a("BaftMaskedInput",D,"09121234567",{mask:"mobile","aria-label":e("شماره همراه")},'<BaftMaskedInput v-model="value" mask="mobile" aria-label="شماره همراه" />'),"price-input":a("PriceInput",A,12e3,{"aria-label":e("قیمت")},'<PriceInput v-model="value" aria-label="قیمت" />',void 0,"const value = ref<number | null>(12000)"),"grouped-number-input":a("GroupedNumberInput",P,-4500,{"aria-label":e("مبلغ")},'<GroupedNumberInput v-model="value" aria-label="مبلغ" />',void 0,"const value = ref<number | null>(-4500)"),"file-upload":a("BaftFileUpload",O,[],{locale:p,label:e("پیوست"),maxFiles:2},`<BaftFileUpload v-model="value"${v} label="پیوست" :max-files="2" />`,void 0,"const value = ref<File[]>([])",{live:t=>t.map(l=>l.name),expression:"value.map(file => file.name)"}),"multi-select":a("BaftMultiSelect",U,[1],{locale:p,label:e("شهرها"),options:b},`<BaftMultiSelect v-model="value"${v} label="شهرها" :options="options" />`,void 0,`const value = ref<(number | string)[]>([1])
${S}`),lookup:a("BaftLookup",w,1,{locale:p,label:e("شهر"),options:b},`<BaftLookup v-model="value"${v} label="شهر" :options="options" />`,void 0,`const value = ref<number | string | null>(1)
${S}`)}});export{ne as demos};
