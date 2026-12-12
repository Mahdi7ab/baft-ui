import{j as e,b as n,R as o}from"./index-ByWtEOaI.js";import{V as u}from"./vue-mount-DWfz0nrP.js";import{F as a,I as m,B as c}from"./forms-B3k8Ebpv.js";import{d as p,h as r,r as d}from"./runtime-core.esm-bundler-B-ubnvtg.js";import"./runtime-dom.esm-bundler-grk9dm7P.js";import"./ids-BkWgLYT0.js";import"./presentation-BcYMMRwo.js";import"./typed-slots-Cw9ZSx3P.js";import"./messages-Dtp-ZUyi.js";import"./numeric-format-CBE_Wl02.js";import"./format-DXibpa_-.js";const f=`<script setup lang="ts">\r
import { ref } from 'vue'\r
import { Button, FormField, Input } from '../baft-ui/vue'\r
import '../baft-ui/styles/vue.css'\r
\r
const order = ref('')\r
const submitted = ref('')\r
<\/script>\r
\r
<template>\r
  <form @submit.prevent="submitted = order">\r
    <FormField v-slot="field" label="شمارهٔ سفارش" hint="مثلاً ۱۰۲۴" required>\r
      <Input v-bind="field" v-model="order" name="order"\r
        inputmode="numeric" @input="submitted = ''" />\r
    </FormField>\r
    <Button type="submit">ثبت شماره</Button>\r
    <p role="status">{{ submitted && \`شمارهٔ واردشده: \${submitted}\` }}</p>\r
  </form>\r
</template>\r
`,h=p({name:"VueOrderSearch",setup(){const i=d(""),t=d("");return()=>r("form",{onSubmit:s=>{s.preventDefault(),t.value=i.value}},[r(a,{label:"شمارهٔ سفارش",hint:"مثلاً ۱۰۲۴",required:!0},{default:s=>r(m,{...s,name:"order",inputmode:"numeric",modelValue:i.value,"onUpdate:modelValue":l=>{i.value=String(l),t.value=""}})}),r(c,{type:"submit"},()=>"ثبت شماره"),r("p",{role:"status"},t.value&&`شمارهٔ واردشده: ${t.value}`)])}});function N(){return e.jsxs("div",{className:"ref-guide",children:[e.jsx("p",{className:"ref-lead",children:"کامپوننت‌های بافت با Vue 3.0 تا 3.5 و TypeScript آزموده شده‌اند. Vue 2 پشتیبانی نمی‌شود."}),e.jsxs("section",{"aria-labelledby":"vue-install",children:[e.jsx("h2",{id:"vue-install",children:"راه‌اندازی در Vue"}),e.jsxs("p",{children:["سورس بافت را کنار برنامه قرار دهید و مسیرهای نمونه را متناسب با پروژه تغییر دهید. فایل ",e.jsx("code",{dir:"ltr",children:"styles/vue.css"})," توکن‌ها و استایل‌های مشترک را بارگذاری می‌کند. برای رابط فارسی، ",e.jsx("code",{dir:"ltr",children:'lang="fa" dir="rtl"'})," را روی ریشهٔ برنامه بگذارید."]}),e.jsxs("p",{children:["اگر ابزار ساخت پروژهٔ قدیمی شما ",e.jsx("code",{dir:"ltr",children:"<script setup>"})," را نمی‌شناسد، از ",e.jsx("code",{dir:"ltr",children:"defineComponent"})," و ",e.jsx("code",{dir:"ltr",children:"setup()"})," در یک ",e.jsx("code",{dir:"ltr",children:"<script>"})," معمولی استفاده کنید."]}),e.jsx("pre",{dir:"ltr",lang:"en",children:e.jsx("code",{children:f})})]}),e.jsxs("section",{"aria-labelledby":"vue-first-form",children:[e.jsx("h2",{id:"vue-first-form",children:"پیش‌نمایش زندهٔ فرم"}),e.jsx("div",{className:"ref-guide-preview",children:e.jsx(u,{component:h,id:"vue-order-form"})}),e.jsx("p",{children:e.jsx("a",{href:n("docs"),children:"دیدن کاتالوگ کامپوننت‌ها"})})]}),e.jsx("p",{className:"ref-guide-back",children:e.jsxs("a",{className:"ref-icon-label",href:n("get-started"),children:[e.jsx(o,{name:"previous",directional:!0}),"بازگشت به شروع کار"]})})]})}export{N as VueQuickStart};
