import {defineComponent, h, ref} from 'vue';
import {BaftImageGallery} from '../../vue/display';
import {BaftEmptyState} from '../../vue/feedback';
import {demoGalleryImages} from '../gallery-art';

export function imageGalleryDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl', images = demoGalleryImages(english);
  const label = english ? 'Order photos' : 'تصاویر سفارش';
  return {
    component: defineComponent({setup: () => () => h('div', {dir, lang}, [h(BaftImageGallery, {label, images, locale: lang})])}),
    code: `<script setup lang="ts">
import {BaftImageGallery} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

// Replace these example paths with your own image URLs.
const images = ${JSON.stringify(images, null, 2)};
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftImageGallery label="${label}" :images="images" locale="${lang}" />
  </div>
</template>`,
  };
}
export function emptyStateDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const title = english ? 'No orders yet' : 'هنوز سفارشی ثبت نشده';
  const description = english ? 'Create an order to start tracking deliveries.' : 'برای پیگیری ارسال، یک سفارش بسازید.';
  const action = english ? 'Create order' : 'ساخت سفارش', done = english ? 'Order created' : 'سفارش ساخته شد';
  return {
    component: defineComponent({setup() {
      const created = ref(false);
      return () => h('div', {lang, dir}, [created.value ? h('p', {role: 'status'}, done)
        : h(BaftEmptyState, {title, description, primary: {label: action}, onPrimaryAction: () => {created.value = true;}})]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftEmptyState} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const created = ref(false);
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <p v-if="created" role="status">${done}</p>
    <BaftEmptyState v-else title="${title}" description="${description}"
      :primary="{label: '${action}'}" @primary-action="created = true" />
  </div>
</template>`,
  };
}
