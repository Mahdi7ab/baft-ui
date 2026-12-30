# سازگاری Baft UI با Vue

آداپتور سورس `vue/index.ts` با **Vue 3.0 تا 3.5** آزموده شده است. `3.6.0-rc.17` هم در ماتریس است، اما نسخهٔ پیش‌انتشار محسوب می‌شود. Vue 2 و حالت مهاجرت `@vue/compat` پشتیبانی نمی‌شوند. برای یک پروژهٔ جدید، نسخهٔ پایدار و نگه‌داری‌شدهٔ Vue را انتخاب کنید.

| شاخهٔ Vue | نسخه‌های دقیق آزموده‌شده |
|---|---|
| 3.0 | `3.0.0`، `3.0.11` |
| 3.1 | `3.1.0`، `3.1.5` |
| 3.2 | `3.2.0`، `3.2.47` |
| 3.3 | `3.3.0`، `3.3.13` |
| 3.4 | `3.4.0`، `3.4.38` |
| 3.5 | `3.5.0`، `3.5.46` |
| 3.6 (پیش‌انتشار) | `3.6.0-rc.17` |

در هر نسخه، ماتریس با TypeScript مخزن سورس مصرف‌کننده را بررسی می‌کند، ورودی واقعی Vue را باندل می‌کند و نمونهٔ هر **۱۰۴ کامپوننت** را روی سرور رندر می‌کند. سپس در Chromium، hydration، اتصال label و ARIA، جدایی شناسه‌ها در چند برنامهٔ Vue در یک صفحه، و تعامل فرم، تب و گرید را بررسی می‌کند. این آزمون برای همهٔ patchها، مرورگرها، نسخه‌های TypeScript یا ابزارهای ساخت ادعای پوشش نمی‌کند.

## استفاده در پروژه‌های قدیمی

سورس بافت را کنار برنامه قرار دهید و `styles/vue.css` را در ورودی برنامه وارد کنید. اگر کامپایلر Vue 3.0 یا 3.1 پروژه از `<script setup>` پشتیبانی نمی‌کند، همان کامپوننت‌ها را می‌توانید در یک فایل `.vue` با `setup()` معمولی استفاده کنید:

```vue
<script lang="ts">
import { defineComponent, ref } from 'vue'
import { Button, FormField, Input } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'

export default defineComponent({
  components: { Button, FormField, Input },
  setup() {
    const order = ref('')
    return { order }
  },
})
</script>

<template>
  <div lang="fa" dir="rtl">
    <FormField v-slot="field" label="شمارهٔ سفارش">
      <Input v-bind="field" v-model="order" inputmode="numeric" />
    </FormField>
    <Button :disabled="!order">ادامه</Button>
  </div>
</template>
```

کامپایلر قالب و رندرکنندهٔ SSR را با نسخهٔ Vue پروژه هماهنگ کنید. ساخت **دموی مخزن** به نسخه‌های lockfile و Node 24 نیاز دارد؛ این‌ها حداقل نسخهٔ آداپتور سورس نیستند.

## چند برنامهٔ SSR در یک صفحه

اگر چند برنامهٔ SSR مستقل را در یک صفحه رندر می‌کنید، به هر برنامه یک پیشوند یکتا بدهید و **همان پیشوند** را در سرور و کلاینت استفاده کنید:

```ts
import { createSSRApp } from 'vue'
import { baftIdPrefix } from '../baft-ui/vue'
import Root from './Root.vue'

export const createOrdersApp = () => createSSRApp(Root).provide(baftIdPrefix, 'orders')
```

برای نمونه، برنامهٔ دوم می‌تواند از `inventory` استفاده کند. پیشوند اختیاری است وقتی فقط یک برنامهٔ SSR دارید. هنگام hydration، بافت شناسه‌های تولیدشده را از نشانه‌های `data-baft-id` در HTML سرور بازیابی می‌کند؛ اگر HTML را پس‌پردازش می‌کنید، این ویژگی را حذف نکنید.

## اجرای مجدد ماتریس

```sh
npm ci
npm run test:vue-compat
npm run test:vue-compat -- 3.0.0 3.5.46
```

این فرمان‌ها به Chromium (مسیر اختیاری `CHROME_BIN`) و دسترسی به رجیستری npm نیاز دارند. هر نسخه در یک پوشهٔ موقتی نصب می‌شود؛ `node_modules` و lockfile مخزن عوض نمی‌شوند. `npm test` هم آزمون سازگاری را برای نسخهٔ نصب‌شدهٔ مخزن اجرا می‌کند.
