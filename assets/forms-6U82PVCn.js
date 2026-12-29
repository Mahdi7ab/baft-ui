import{b as y,d as N}from"./bilingual-pPIYdkgx.js";import{a as M,b as T,c as O,G as P,P as U,d as V,C as w,S as A,T as G,I as g,F as J,B as L}from"./forms-BjkX57H8.js";import{d as f,h as o,s as B}from"./runtime-core.esm-bundler-B-ubnvtg.js";import"./runtime-dom.esm-bundler-grk9dm7P.js";import"./ids-BkWgLYT0.js";import"./presentation-KqeQEOqZ.js";import"./typed-slots-Cw9ZSx3P.js";import"./messages-CC5eC-QA.js";import"./numeric-format-CBE_Wl02.js";import"./format-Bf1sBy4k.js";import"./index-DLEJgOXt.js";const q={تهران:"Tehran",شیراز:"Shiraz",تبریز:"Tabriz","مقدار: ":"Value: ","شماره سفارش":"Order number","مثلاً ۱۰۲۴":"For example, 1024","افزایش شمارنده":"Increase counter",بافت:"Baft",عنوان:"Title",یادداشت:"Note",شهر:"City",شهرها:"Cities","ارسال پیامک":"Send a text message","شماره همراه":"Mobile number",قیمت:"Price",مبلغ:"Amount",پیوست:"Attachment"},Z=y($=>{const{t:e,lang:u,dir:s}=N($,q),r=$?"en":void 0,p=r?` locale="${r}"`:"",d=[{key:1,label:e("تهران")},{key:2,label:e("شیراز")},{key:3,label:e("تبریز"),disabled:!0}],k=l=>o("p",{role:"status"},[e("مقدار: "),o("bdi",{dir:"auto"},JSON.stringify(l))]),I=l=>`<p role="status">مقدار: <bdi dir="auto">{{ ${l} }}</bdi></p>`,m=(l,a,i)=>`<script setup lang="ts">
import { ref } from 'vue'
import { ${l} } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'

${a}
<\/script>

<template>
  <div lang="${u}" dir="${s}">
    ${i.replaceAll(`
`,`
  `)}
  </div>
</template>`;function x(l,a,i,c,v=n=>n){return f({setup(){const n=B(a);return()=>o("div",{lang:u,dir:s},[o(l,{...i,modelValue:n.value,"onUpdate:modelValue":b=>{n.value=b}},c),k(v(n.value))])}})}function t(l,a,i,c,v,n,b=`const value = ref(${JSON.stringify(i)})`,F){return{component:x(a,i,c,n,F?.live),code:e(m(l,b,`${v}
  ${I(`JSON.stringify(${F?.expression??"value"})`)}`))}}const h=f({setup(){const l=B("");return()=>o(J,{lang:u,dir:s,label:e("شماره سفارش"),hint:e("مثلاً ۱۰۲۴"),required:!0},{default:a=>o(g,{...a,modelValue:l.value,"onUpdate:modelValue":i=>{l.value=String(i)}})})}}),C=f({setup(){const l=B(0);return()=>o("div",{lang:u,dir:s},[o(L,{onClick:()=>l.value++},()=>e("افزایش شمارنده")),k(l.value)])}}),S=`const options = ${JSON.stringify(d)};`;return{button:{component:C,code:e(m("Button","const count = ref(0)",`<Button @click="count++">افزایش شمارنده</Button>
  ${I("count")}`))},input:t("Input",g,e("بافت"),{"aria-label":e("عنوان")},'<Input v-model="value" aria-label="عنوان" />'),textarea:t("Textarea",G,e("یادداشت"),{"aria-label":e("یادداشت"),rows:3},'<Textarea v-model="value" aria-label="یادداشت" :rows="3" />'),select:t("Select",A,e("تهران"),{"aria-label":e("شهر")},`<Select v-model="value" aria-label="شهر">
    <option>تهران</option><option>شیراز</option>
  </Select>`,()=>[e("تهران"),e("شیراز")].map(l=>o("option",{key:l},l))),choice:t("Choice",w,!1,{"aria-label":e("ارسال پیامک")},'<Choice v-model="value" aria-label="ارسال پیامک" />'),"form-field":{component:h,code:e(m("FormField, Input","const value = ref('')",`<FormField v-slot="field" label="شماره سفارش" hint="مثلاً ۱۰۲۴" required>
    <Input v-bind="field" v-model="value" />
  </FormField>`))},"masked-input":t("BaftMaskedInput",V,"09121234567",{mask:"mobile","aria-label":e("شماره همراه")},'<BaftMaskedInput v-model="value" mask="mobile" aria-label="شماره همراه" />'),"price-input":t("PriceInput",U,12e3,{"aria-label":e("قیمت")},'<PriceInput v-model="value" aria-label="قیمت" />',void 0,"const value = ref<number | null>(12000)"),"grouped-number-input":t("GroupedNumberInput",P,-4500,{"aria-label":e("مبلغ")},'<GroupedNumberInput v-model="value" aria-label="مبلغ" />',void 0,"const value = ref<number | null>(-4500)"),"file-upload":t("BaftFileUpload",O,[],{locale:r,label:e("پیوست"),maxFiles:2},`<BaftFileUpload v-model="value"${p} label="پیوست" :max-files="2" />`,void 0,"const value = ref<File[]>([])",{live:l=>l.map(a=>a.name),expression:"value.map(file => file.name)"}),"multi-select":t("BaftMultiSelect",T,[1],{locale:r,label:e("شهرها"),options:d},`<BaftMultiSelect v-model="value"${p} label="شهرها" :options="options" />`,void 0,`const value = ref<(number | string)[]>([1])
${S}`),lookup:t("BaftLookup",M,1,{locale:r,label:e("شهر"),options:d},`<BaftLookup v-model="value"${p} label="شهر" :options="options" />`,void 0,`const value = ref<number | string | null>(1)
${S}`)}});export{Z as demos};
