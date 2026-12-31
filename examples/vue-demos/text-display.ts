import {defineComponent, h} from 'vue';
import {BaftRelativeTime, BaftExpandableText} from '../../vue/display';

export function textDisplayDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const text = english ? 'The order is ready for pickup. The courier can collect the packages from the central warehouse entrance.'
    : 'سفارش برای تحویل آماده است. پیک می‌تواند بسته‌ها را از ورودی انبار مرکزی دریافت کند.';
  const code = (name: string, tag: string) => `<script setup lang="ts">
import {${name}} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    ${tag}
  </div>
</template>`;
  const demo = (view: () => ReturnType<typeof h>) => defineComponent({setup: () => () => h('div', {dir, lang}, [view()])});
  return {
    'relative-time': {
      component: demo(() => h(BaftRelativeTime, {value: '2026-04-06T09:00:00Z', now: Date.UTC(2026, 3, 6, 9, 5),
        locale: lang, timeZone: 'Asia/Tehran', showAbsolute: true})),
      code: code('BaftRelativeTime', `<BaftRelativeTime value="2026-04-06T09:00:00Z" :now="Date.UTC(2026, 3, 6, 9, 5)" time-zone="Asia/Tehran" locale="${lang}" show-absolute />`),
    },
    'expandable-text': {
      component: demo(() => h(BaftExpandableText, {text, maxWords: 8, locale: lang})),
      code: code('BaftExpandableText', `<BaftExpandableText text="${text}" :max-words="8" locale="${lang}" />`),
    },
  };
}
