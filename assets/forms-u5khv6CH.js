import{b as T,d as V}from"./bilingual-pPIYdkgx.js";import{e as x}from"./controls-extra-bjuj8Yuy.js";import{m as g}from"./controls-more-Ccq9pgya.js";import{c as w}from"./compact-components-CFbcZTAh.js";import{a as U,b as D,c as O,G as P,P as A,d as G,S as J,T as L,I as C,F as q,B as z,C as R}from"./forms-vnTakLrY.js";import{d,h as o,s as c}from"./runtime-core.esm-bundler-BlLSn97R.js";import"./progress-ring-HwDpDtmh.js";import"./control-locale-BDvF_iUQ.js";import"./index-Co7Claz1.js";import"./ids-D4X0Zd5m.js";import"./tooltip-CaOK0ejC.js";import"./widgets-DtvR4_1R.js";import"./typed-slots-Cw9ZSx3P.js";import"./status-ACyUjiZV.js";import"./number-stepper-DShgJdHS.js";import"./clipboard-eHCfDiAZ.js";import"./runtime-dom.esm-bundler-CpSsLE96.js";import"./presentation-CyM1sklo.js";import"./messages-CLo2Nvjs.js";import"./numeric-format-CBE_Wl02.js";import"./format-C-ECBABG.js";const j={تهران:"Tehran",شیراز:"Shiraz",تبریز:"Tabriz","مقدار: ":"Value: ","شماره سفارش":"Order number","مثلاً ۱۰۲۴":"For example, 1024","افزایش شمارنده":"Increase counter",بافت:"Baft",عنوان:"Title",یادداشت:"Note",شهر:"City",شهرها:"Cities","ارسال پیامک":"Send a text message","شماره همراه":"Mobile number",قیمت:"Price",مبلغ:"Amount",پیوست:"Attachment"},de=T(r=>{const{t:e,lang:u,dir:s}=V(r,j),m=r?"en":void 0,v=m?` locale="${m}"`:"",f=[{key:1,label:e("تهران")},{key:2,label:e("شیراز")},{key:3,label:e("تبریز"),disabled:!0}],b=t=>o("p",{role:"status"},[e("مقدار: "),o("bdi",{dir:"auto"},JSON.stringify(t))]),B=t=>`<p role="status">مقدار: <bdi dir="auto">{{ ${t} }}</bdi></p>`,p=(t,a,i)=>`<script setup lang="ts">
import { ref } from 'vue'
import { ${t} } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'

${a}
<\/script>

<template>
  <div lang="${u}" dir="${s}">
    ${i.replaceAll(`
`,`
  `)}
  </div>
</template>`;function h(t,a,i,$,k=n=>n){return d({setup(){const n=c(a);return()=>o("div",{lang:u,dir:s},[o(t,{...i,modelValue:n.value,"onUpdate:modelValue":F=>{n.value=F}},$),b(k(n.value))])}})}function l(t,a,i,$,k,n,F=`const value = ref(${JSON.stringify(i)})`,S){return{component:h(a,i,$,n,S?.live),code:e(p(t,F,`${k}
  ${B(`JSON.stringify(${S?.expression??"value"})`)}`))}}const y=d({setup(){const t=c("");return()=>o(q,{lang:u,dir:s,label:e("شماره سفارش"),hint:e("مثلاً ۱۰۲۴"),required:!0},{default:a=>o(C,{...a,modelValue:t.value,"onUpdate:modelValue":i=>{t.value=String(i)}})})}}),N=d({setup(){const t=c(0);return()=>o("div",{lang:u,dir:s},[o(z,{onClick:()=>t.value++},()=>e("افزایش شمارنده")),b(t.value)])}}),M=d({setup(){const t=c(!1);return()=>o("div",{lang:u,dir:s},[o("label",[o(R,{modelValue:t.value,"onUpdate:modelValue":a=>{t.value=a===!0}}),e("ارسال پیامک")]),b(t.value)])}}),I=`const options = ${JSON.stringify(f)};`;return{...w(r),switch:x("switch",r),slider:x("slider",r),"segmented-control":g("segmented-control",r),"tag-input":g("tag-input",r),button:{component:N,code:e(p("Button","const count = ref(0)",`<Button @click="count++">افزایش شمارنده</Button>
  ${B("count")}`))},input:l("Input",C,e("بافت"),{"aria-label":e("عنوان")},'<Input v-model="value" aria-label="عنوان" />'),textarea:l("Textarea",L,e("یادداشت"),{"aria-label":e("یادداشت"),rows:3},'<Textarea v-model="value" aria-label="یادداشت" :rows="3" />'),select:l("Select",J,e("تهران"),{"aria-label":e("شهر")},`<Select v-model="value" aria-label="شهر">
    <option>تهران</option><option>شیراز</option>
  </Select>`,()=>[e("تهران"),e("شیراز")].map(t=>o("option",{key:t},t))),choice:{component:M,code:e(p("Choice","const value = ref(false)",`<label>
    <Choice v-model="value" /> ارسال پیامک
  </label>
  `+B("value")))},"form-field":{component:y,code:e(p("FormField, Input","const value = ref('')",`<FormField v-slot="field" label="شماره سفارش" hint="مثلاً ۱۰۲۴" required>
    <Input v-bind="field" v-model="value" />
  </FormField>`))},"masked-input":l("BaftMaskedInput",G,"09121234567",{mask:"mobile","aria-label":e("شماره همراه")},'<BaftMaskedInput v-model="value" mask="mobile" aria-label="شماره همراه" />'),"price-input":l("PriceInput",A,12e3,{"aria-label":e("قیمت")},'<PriceInput v-model="value" aria-label="قیمت" />',void 0,"const value = ref<number | null>(12000)"),"grouped-number-input":l("GroupedNumberInput",P,-4500,{"aria-label":e("مبلغ")},'<GroupedNumberInput v-model="value" aria-label="مبلغ" />',void 0,"const value = ref<number | null>(-4500)"),"file-upload":l("BaftFileUpload",O,[],{locale:m,label:e("پیوست"),maxFiles:2},`<BaftFileUpload v-model="value"${v} label="پیوست" :max-files="2" />`,void 0,"const value = ref<File[]>([])",{live:t=>t.map(a=>a.name),expression:"value.map(file => file.name)"}),"multi-select":l("BaftMultiSelect",D,[1],{locale:m,label:e("شهرها"),options:f},`<BaftMultiSelect v-model="value"${v} label="شهرها" :options="options" />`,void 0,`const value = ref<(number | string)[]>([1])
${I}`),lookup:l("BaftLookup",U,1,{locale:m,label:e("شهر"),options:f},`<BaftLookup v-model="value"${v} label="شهر" :options="options" />`,void 0,`const value = ref<number | string | null>(1)
${I}`)}});export{de as demos};
