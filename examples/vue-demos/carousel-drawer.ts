import {defineComponent, h, ref, createVNode} from 'vue';
import {BaftCarousel, type BaftCarouselSlide} from '../../vue/display';
import {BaftDrawer} from '../../vue/feedback';

export function carouselDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const label = english ? 'Shipping updates' : 'پیگیری ارسال';
  const slides: readonly BaftCarouselSlide[] = english
    ? [{id: 'placed', title: 'Order placed', description: 'The order was received.'},
      {id: 'packed', title: 'Preparing', description: 'Items are being packed.'},
      {id: 'shipped', title: 'Shipped', description: 'The courier has the order.'}]
    : [{id: 'placed', title: 'ثبت سفارش', description: 'سفارش دریافت شد.'},
      {id: 'packed', title: 'آماده‌سازی', description: 'کالاها در حال بسته‌بندی هستند.'},
      {id: 'shipped', title: 'ارسال', description: 'سفارش به پیک تحویل شد.'}];
  return {
    component: defineComponent({name: 'CarouselDemo', setup() {
      const index = ref(0);
      return () => h('div', {dir, lang, 'data-example': 'carousel'}, [createVNode(BaftCarousel, {
        label, slides, locale: lang, modelValue: index.value, 'onUpdate:modelValue': (next: number) => { index.value = next; },
      })]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftCarousel, type BaftCarouselSlide} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const index = ref(0);
const slides: readonly BaftCarouselSlide[] = ${JSON.stringify(slides, null, 2)};
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftCarousel v-model="index" label="${label}" locale="${lang}" :slides="slides" />
  </div>
</template>`,
  };
}

export function drawerDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const title = english ? 'Order details' : 'جزئیات سفارش';
  const trigger = english ? 'Show order details' : 'نمایش جزئیات سفارش';
  const message = english ? 'The order is ready to ship.' : 'سفارش آمادهٔ ارسال است.';
  return {
    component: defineComponent({name: 'DrawerDemo', setup() {
      const open = ref(false);
      return () => h('div', {lang, dir}, [
        h('button', {type: 'button', class: 'bf-button', 'aria-haspopup': 'dialog', onClick: () => { open.value = true; }}, trigger),
        open.value ? createVNode(BaftDrawer, {title, locale: lang, onDismiss: () => { open.value = false; }},
          {default: () => h('p', message)}) : null,
      ]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftDrawer} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const open = ref(false);
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <button type="button" class="bf-button" aria-haspopup="dialog" @click="open = true">${trigger}</button>
    <BaftDrawer v-if="open" title="${title}" locale="${lang}" @dismiss="open = false">
      <p>${message}</p>
    </BaftDrawer>
  </div>
</template>`,
  };
}
