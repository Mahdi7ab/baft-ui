import"./widgets-DOhz3AYf.js";import{c as p,b as m,a as b,e as g,d as v}from"./drawer-BNeiGTHg.js";import{d,r as u,h as l,o as y,a as h,s as w,c as f}from"./runtime-core.esm-bundler-D_1FNXG4.js";import"./index-CiUkMM5x.js";const _=d({name:"BaftCarousel",props:{label:{type:String,required:!0},slides:{type:Array,required:!0},modelValue:Number,defaultIndex:{type:Number,default:0},loop:Boolean,locale:{type:String,default:"fa"}},emits:{"update:modelValue":e=>!0},setup(e,{emit:r}){const i=u(e.defaultIndex);function s(o){const a=p(e.modelValue??i.value,e.slides.length),t=g(a,e.slides.length,o,e.loop);t!==a&&(e.modelValue===void 0&&(i.value=t),r("update:modelValue",t))}return()=>{const o=p(e.modelValue??i.value,e.slides.length),a=e.slides[o],t=m(e.locale);return l("section",{class:"bf-carousel",lang:e.locale,"aria-label":e.label,"aria-roledescription":t.carousel},a?[l("div",{class:"bf-carousel__slide",role:"group","aria-roledescription":t.slide,"aria-label":t.position(o+1,e.slides.length)},[a.image?l("img",{class:"bf-carousel__image",src:a.image.src,alt:a.image.alt}):null,l("div",{class:"bf-carousel__content"},[l("h3",a.title),a.description?l("p",a.description):null])]),e.slides.length>1?l("nav",{class:"bf-carousel__nav","aria-label":t.navigation,onKeydown(n){if(n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const c=b(n.key,getComputedStyle(n.currentTarget).direction==="rtl");c&&(n.preventDefault(),s(c))}},[l("button",{type:"button","aria-disabled":!e.loop&&o===0||void 0,onClick:()=>s("previous")},t.previous),l("span",{class:"bf-carousel__count","aria-hidden":"true"},t.count(o+1,e.slides.length)),l("button",{type:"button","aria-disabled":!e.loop&&o===e.slides.length-1||void 0,onClick:()=>s("next")},t.next)]):null,l("span",{class:"bf-carousel__status",role:"status","aria-atomic":"true"},`${t.position(o+1,e.slides.length)}. ${a.title}`)]:[l("p",{class:"bf-carousel__empty"},t.empty)])}}}),C=d({name:"BaftDrawer",props:{title:{type:String,required:!0},side:{type:String,default:"end"},locale:{type:String,default:"fa"},closeLabel:String,showClose:{type:Boolean,default:!0}},emits:{dismiss:()=>!0},setup(e,{slots:r,emit:i}){const s=w(null);let o=!1,a=null;return y(()=>{const t=s.value;a=t.ownerDocument.activeElement,t.showModal()}),h(()=>{o=!0;const t=s.value;t?.open&&t.close(),t?.ownerDocument.activeElement===t?.ownerDocument.body&&a?.isConnected&&a.focus()}),()=>l("dialog",{ref:s,class:["baft-pattern-dialog","bf-drawer",`bf-drawer--${e.side}`],lang:e.locale,"aria-label":e.title,"aria-modal":"true",onCancel(t){t.preventDefault(),i("dismiss")},onClose(){!o&&!s.value?.open&&i("dismiss")}},[l("header",{class:"bf-drawer__header"},[l("h2",e.title),e.showClose?l("button",{type:"button",class:"bf-drawer__close",onClick:()=>i("dismiss")},e.closeLabel??v(e.locale)):null]),l("div",{class:"bf-drawer__body"},r.default?.())])}});function x(e){const r=e?"en":"fa",i=e?"ltr":"rtl",s=e?"Shipping updates":"پیگیری ارسال",o=e?[{id:"placed",title:"Order placed",description:"The order was received."},{id:"packed",title:"Preparing",description:"Items are being packed."},{id:"shipped",title:"Shipped",description:"The courier has the order."}]:[{id:"placed",title:"ثبت سفارش",description:"سفارش دریافت شد."},{id:"packed",title:"آماده‌سازی",description:"کالاها در حال بسته‌بندی هستند."},{id:"shipped",title:"ارسال",description:"سفارش به پیک تحویل شد."}];return{component:d({name:"CarouselDemo",setup(){const a=u(0);return()=>l("div",{dir:i,lang:r,"data-example":"carousel"},[f(_,{label:s,slides:o,locale:r,modelValue:a.value,"onUpdate:modelValue":t=>{a.value=t}})])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftCarousel, type BaftCarouselSlide} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const index = ref(0);
const slides: readonly BaftCarouselSlide[] = ${JSON.stringify(o,null,2)};
<\/script>

<template>
  <div lang="${r}" dir="${i}">
    <BaftCarousel v-model="index" label="${s}" locale="${r}" :slides="slides" />
  </div>
</template>`}}function k(e){const r=e?"en":"fa",i=e?"ltr":"rtl",s=e?"Order details":"جزئیات سفارش",o=e?"Show order details":"نمایش جزئیات سفارش",a=e?"The order is ready to ship.":"سفارش آمادهٔ ارسال است.";return{component:d({name:"DrawerDemo",setup(){const t=u(!1);return()=>l("div",{lang:r,dir:i},[l("button",{type:"button",class:"bf-button","aria-haspopup":"dialog",onClick:()=>{t.value=!0}},o),t.value?f(C,{title:s,locale:r,onDismiss:()=>{t.value=!1}},{default:()=>l("p",a)}):null])}}),code:`<script setup lang="ts">
import {ref} from 'vue';
import {BaftDrawer} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const open = ref(false);
<\/script>

<template>
  <div lang="${r}" dir="${i}">
    <button type="button" class="bf-button" aria-haspopup="dialog" @click="open = true">${o}</button>
    <BaftDrawer v-if="open" title="${s}" locale="${r}" @dismiss="open = false">
      <p>${a}</p>
    </BaftDrawer>
  </div>
</template>`}}export{x as c,k as d};
