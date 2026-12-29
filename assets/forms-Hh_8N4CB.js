import{b as N,d as M}from"./bilingual-pPIYdkgx.js";import{a as T,b as V,c as U,G as O,P,d as w,S as A,T as G,I as g,F as J,B as L,C as q}from"./forms-Cfo-Us2k.js";import{d,h as t,s as m}from"./runtime-core.esm-bundler-BlLSn97R.js";import"./runtime-dom.esm-bundler-CpSsLE96.js";import"./ids-D4X0Zd5m.js";import"./presentation-CyM1sklo.js";import"./typed-slots-Cw9ZSx3P.js";import"./messages-CLo2Nvjs.js";import"./numeric-format-CBE_Wl02.js";import"./format-DqfWZt3D.js";import"./index-B_MtQ9Yu.js";const z={تهران:"Tehran",شیراز:"Shiraz",تبریز:"Tabriz","مقدار: ":"Value: ","شماره سفارش":"Order number","مثلاً ۱۰۲۴":"For example, 1024","افزایش شمارنده":"Increase counter",بافت:"Baft",عنوان:"Title",یادداشت:"Note",شهر:"City",شهرها:"Cities","ارسال پیامک":"Send a text message","شماره همراه":"Mobile number",قیمت:"Price",مبلغ:"Amount",پیوست:"Attachment"},_=N(I=>{const{t:e,lang:u,dir:r}=M(I,z),s=I?"en":void 0,c=s?` locale="${s}"`:"",v=[{key:1,label:e("تهران")},{key:2,label:e("شیراز")},{key:3,label:e("تبریز"),disabled:!0}],b=l=>t("p",{role:"status"},[e("مقدار: "),t("bdi",{dir:"auto"},JSON.stringify(l))]),f=l=>`<p role="status">مقدار: <bdi dir="auto">{{ ${l} }}</bdi></p>`,p=(l,a,n)=>`<script setup lang="ts">
import { ref } from 'vue'
import { ${l} } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'

${a}
<\/script>

<template>
  <div lang="${u}" dir="${r}">
    ${n.replaceAll(`
`,`
  `)}
  </div>
</template>`;function h(l,a,n,B,$=i=>i){return d({setup(){const i=m(a);return()=>t("div",{lang:u,dir:r},[t(l,{...n,modelValue:i.value,"onUpdate:modelValue":k=>{i.value=k}},B),b($(i.value))])}})}function o(l,a,n,B,$,i,k=`const value = ref(${JSON.stringify(n)})`,F){return{component:h(a,n,B,i,F?.live),code:e(p(l,k,`${$}
  ${f(`JSON.stringify(${F?.expression??"value"})`)}`))}}const x=d({setup(){const l=m("");return()=>t(J,{lang:u,dir:r,label:e("شماره سفارش"),hint:e("مثلاً ۱۰۲۴"),required:!0},{default:a=>t(g,{...a,modelValue:l.value,"onUpdate:modelValue":n=>{l.value=String(n)}})})}}),C=d({setup(){const l=m(0);return()=>t("div",{lang:u,dir:r},[t(L,{onClick:()=>l.value++},()=>e("افزایش شمارنده")),b(l.value)])}}),y=d({setup(){const l=m(!1);return()=>t("div",{lang:u,dir:r},[t("label",[t(q,{modelValue:l.value,"onUpdate:modelValue":a=>{l.value=a===!0}}),e("ارسال پیامک")]),b(l.value)])}}),S=`const options = ${JSON.stringify(v)};`;return{button:{component:C,code:e(p("Button","const count = ref(0)",`<Button @click="count++">افزایش شمارنده</Button>
  ${f("count")}`))},input:o("Input",g,e("بافت"),{"aria-label":e("عنوان")},'<Input v-model="value" aria-label="عنوان" />'),textarea:o("Textarea",G,e("یادداشت"),{"aria-label":e("یادداشت"),rows:3},'<Textarea v-model="value" aria-label="یادداشت" :rows="3" />'),select:o("Select",A,e("تهران"),{"aria-label":e("شهر")},`<Select v-model="value" aria-label="شهر">
    <option>تهران</option><option>شیراز</option>
  </Select>`,()=>[e("تهران"),e("شیراز")].map(l=>t("option",{key:l},l))),choice:{component:y,code:e(p("Choice","const value = ref(false)",`<label>
    <Choice v-model="value" /> ارسال پیامک
  </label>
  `+f("value")))},"form-field":{component:x,code:e(p("FormField, Input","const value = ref('')",`<FormField v-slot="field" label="شماره سفارش" hint="مثلاً ۱۰۲۴" required>
    <Input v-bind="field" v-model="value" />
  </FormField>`))},"masked-input":o("BaftMaskedInput",w,"09121234567",{mask:"mobile","aria-label":e("شماره همراه")},'<BaftMaskedInput v-model="value" mask="mobile" aria-label="شماره همراه" />'),"price-input":o("PriceInput",P,12e3,{"aria-label":e("قیمت")},'<PriceInput v-model="value" aria-label="قیمت" />',void 0,"const value = ref<number | null>(12000)"),"grouped-number-input":o("GroupedNumberInput",O,-4500,{"aria-label":e("مبلغ")},'<GroupedNumberInput v-model="value" aria-label="مبلغ" />',void 0,"const value = ref<number | null>(-4500)"),"file-upload":o("BaftFileUpload",U,[],{locale:s,label:e("پیوست"),maxFiles:2},`<BaftFileUpload v-model="value"${c} label="پیوست" :max-files="2" />`,void 0,"const value = ref<File[]>([])",{live:l=>l.map(a=>a.name),expression:"value.map(file => file.name)"}),"multi-select":o("BaftMultiSelect",V,[1],{locale:s,label:e("شهرها"),options:v},`<BaftMultiSelect v-model="value"${c} label="شهرها" :options="options" />`,void 0,`const value = ref<(number | string)[]>([1])
${S}`),lookup:o("BaftLookup",T,1,{locale:s,label:e("شهر"),options:v},`<BaftLookup v-model="value"${c} label="شهر" :options="options" />`,void 0,`const value = ref<number | string | null>(1)
${S}`)}});export{_ as demos};
