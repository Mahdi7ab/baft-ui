import{b as x,d as C}from"./bilingual-pPIYdkgx.js";import{a as y,b as N,c as M,G as T,P as O,d as P,C as U,S as V,T as w,I as S,F as G,B as J}from"./forms-BKLTdfLf.js";import{d as v,h as o,s as b}from"./runtime-core.esm-bundler-B-ubnvtg.js";import"./runtime-dom.esm-bundler-grk9dm7P.js";import"./ids-BkWgLYT0.js";import"./numeric-format-CBE_Wl02.js";import"./format-CQU3ijZI.js";const L={تهران:"Tehran",شیراز:"Shiraz",تبریز:"Tabriz","مقدار: ":"Value: ","شماره سفارش":"Order number","مثلاً ۱۰۲۴":"For example, 1024","افزایش شمارنده":"Increase counter",بافت:"Baft",عنوان:"Title",یادداشت:"Note",شهر:"City",شهرها:"Cities","ارسال پیامک":"Send a text message","شماره همراه":"Mobile number",قیمت:"Price",مبلغ:"Amount",پیوست:"Attachment"},H=x(F=>{const{t:e,lang:u,dir:r}=C(F,L),s=[{key:1,label:e("تهران")},{key:2,label:e("شیراز")},{key:3,label:e("تبریز"),disabled:!0}],f=a=>o("p",{role:"status"},[e("مقدار: "),o("bdi",{dir:"auto"},JSON.stringify(a))]),B=a=>`<p role="status">مقدار: <bdi dir="auto">{{ ${a} }}</bdi></p>`,p=(a,t,i)=>`<script setup lang="ts">
import { ref } from 'vue'
import { ${a} } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'

${t}
<\/script>

<template>
  <div lang="${u}" dir="${r}">
    ${i.replaceAll(`
`,`
  `)}
  </div>
</template>`;function $(a,t,i,d,m=n=>n){return v({setup(){const n=b(t);return()=>o("div",{lang:u,dir:r},[o(a,{...i,modelValue:n.value,"onUpdate:modelValue":c=>{n.value=c}},d),f(m(n.value))])}})}function l(a,t,i,d,m,n,c=`const value = ref(${JSON.stringify(i)})`,I){return{component:$(t,i,d,n,I?.live),code:e(p(a,c,`${m}
  ${B(`JSON.stringify(${I?.expression??"value"})`)}`))}}const g=v({setup(){const a=b("");return()=>o(G,{lang:u,dir:r,label:e("شماره سفارش"),hint:e("مثلاً ۱۰۲۴"),required:!0},{default:t=>o(S,{...t,modelValue:a.value,"onUpdate:modelValue":i=>{a.value=String(i)}})})}}),h=v({setup(){const a=b(0);return()=>o("div",{lang:u,dir:r},[o(J,{onClick:()=>a.value++},()=>e("افزایش شمارنده")),f(a.value)])}}),k=`const options = ${JSON.stringify(s)};`;return{button:{component:h,code:e(p("Button","const count = ref(0)",`<Button @click="count++">افزایش شمارنده</Button>
  ${B("count")}`))},input:l("Input",S,e("بافت"),{"aria-label":e("عنوان")},'<Input v-model="value" aria-label="عنوان" />'),textarea:l("Textarea",w,e("یادداشت"),{"aria-label":e("یادداشت"),rows:3},'<Textarea v-model="value" aria-label="یادداشت" :rows="3" />'),select:l("Select",V,e("تهران"),{"aria-label":e("شهر")},`<Select v-model="value" aria-label="شهر">
    <option>تهران</option><option>شیراز</option>
  </Select>`,()=>[e("تهران"),e("شیراز")].map(a=>o("option",{key:a},a))),choice:l("Choice",U,!1,{"aria-label":e("ارسال پیامک")},'<Choice v-model="value" aria-label="ارسال پیامک" />'),"form-field":{component:g,code:e(p("FormField, Input","const value = ref('')",`<FormField v-slot="field" label="شماره سفارش" hint="مثلاً ۱۰۲۴" required>
    <Input v-bind="field" v-model="value" />
  </FormField>`))},"masked-input":l("BaftMaskedInput",P,"09121234567",{mask:"mobile","aria-label":e("شماره همراه")},'<BaftMaskedInput v-model="value" mask="mobile" aria-label="شماره همراه" />'),"price-input":l("PriceInput",O,12e3,{"aria-label":e("قیمت")},'<PriceInput v-model="value" aria-label="قیمت" />',void 0,"const value = ref<number | null>(12000)"),"grouped-number-input":l("GroupedNumberInput",T,-4500,{"aria-label":e("مبلغ")},'<GroupedNumberInput v-model="value" aria-label="مبلغ" />',void 0,"const value = ref<number | null>(-4500)"),"file-upload":l("BaftFileUpload",M,[],{label:e("پیوست"),maxFiles:2},'<BaftFileUpload v-model="value" label="پیوست" :max-files="2" />',void 0,"const value = ref<File[]>([])",{live:a=>a.map(t=>t.name),expression:"value.map(file => file.name)"}),"multi-select":l("BaftMultiSelect",N,[1],{label:e("شهرها"),options:s},'<BaftMultiSelect v-model="value" label="شهرها" :options="options" />',void 0,`const value = ref<(number | string)[]>([1])
${k}`),lookup:l("BaftLookup",y,1,{label:e("شهر"),options:s},'<BaftLookup v-model="value" label="شهر" :options="options" />',void 0,`const value = ref<number | string | null>(1)
${k}`)}});export{H as demos};
