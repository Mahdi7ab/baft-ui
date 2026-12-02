import { defineComponent, h, onBeforeUnmount, ref, type VNode, type VNodeChild } from 'vue';
import {
  BaftBusyIndicator, BaftDialog, BaftErrorSummary, BaftLoadingBar, BaftMessageBox, BaftNotification,
  BaftNotificationOutlet, BaftSkeleton, BaftSplash, BaftToastQueue, ConfirmDialog, DataState,
  NotificationDetailsDialog, SelectPublicProductDialog, SetupPrerequisiteDialog,
  type ConfirmDialogData, type MessageAction, type NotificationDetailsItem, type PublicProduct, type ToastMessage,
} from '../../vue/feedback';

const action = (label: string, click: () => void) => h('button', { type: 'button', class: 'bf-button', onClick: click }, label);
const status = (text: string) => h('p', { role: 'status' }, text);
const demo = (name: string, setup: () => () => VNodeChild) => defineComponent({
  name,
  setup() {
    const render = setup();
    return () => h('div', { lang: 'fa', dir: 'rtl' }, [render()]);
  },
});

function modalDemo(name: string, opener: string, modal: (finish: (message: string) => void) => VNode) {
  return demo(name, () => {
    const open = ref(false);
    const result = ref('');
    return () => [
      action(opener, () => { open.value = true; }),
      status(result.value),
      open.value ? modal(message => { result.value = message; open.value = false; }) : null,
    ];
  });
}

function snippet(components: string, markup: string, setup = '', vueImports = '') {
  return `<script setup lang="ts">
${vueImports ? `import { ${vueImports} } from 'vue';\n` : ''}import { ${components} } from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';${setup ? `\n\n${setup}` : ''}
</script>

<template>
  <div lang="fa" dir="rtl">
    ${markup}
  </div>
</template>`;
}

function modalSnippet(component: string, opener: string, markup: string, extraSetup = '') {
  return snippet(component, `<button type="button" class="bf-button" @click="open = true">${opener}</button>
    <p role="status">{{ result }}</p>
    ${markup}`, `const open = ref(false);
const result = ref('');
function finish(message: string) {
  result.value = message;
  open.value = false;
}${extraSetup ? `\n${extraSetup}` : ''}`, 'ref');
}

const fieldError = { fieldId: 'demo-feedback-email', message: 'نشانی ایمیل را وارد کنید.' };
const notice: ToastMessage = { id: 1, variant: 'success', title: 'ثبت شد', message: 'تغییرات سفارش ذخیره شد.' };
const messageActions: readonly MessageAction[] = [{ value: 'retry', label: 'تلاش دوباره' }, { value: 'later', label: 'بعداً' }];
const confirmData: ConfirmDialogData = {
  title: 'حذف پیش‌نویس', message: 'این پیش‌نویس حذف شود؟', confirmLabel: 'حذف پیش‌نویس',
};
const details: NotificationDetailsItem = {
  id: 'shipment-1', title: 'آمادهٔ ارسال', message: 'سفارش آمادهٔ تحویل به پیک است.',
  isRead: false, workspaceName: 'انبار مرکزی', time: '۱۰:۳۰', targetUrl: '/shipments',
};
const products: readonly PublicProduct[] = [
  { id: 1, name: 'کاغذ چاپ', code: 'A-10', vendorKey: 'office', vendorName: 'تأمین دفتر', categoryName: 'کاغذ', unitName: 'بسته' },
  { id: 2, name: 'پوشه بایگانی', code: 'B-20', vendorKey: 'office', vendorName: 'تأمین دفتر', categoryName: 'بایگانی', unitName: 'عدد' },
  { id: 3, name: 'خودکار آبی', code: 'C-30', vendorKey: 'pen', vendorName: 'نوشت‌افزار پارس', categoryName: 'نوشت‌افزار', unitName: 'عدد' },
];

export const demos = {
  'splash': {
    component: demo('SplashDemo', () => () => h(BaftSplash, { style: { minBlockSize: '10rem' } }, {
      default: () => 'در حال آماده‌سازی میز کار…',
    })),
    code: snippet('BaftSplash', '<BaftSplash style="min-block-size: 10rem">در حال آماده‌سازی میز کار…</BaftSplash>'),
  },
  'loading-bar': {
    component: demo('LoadingBarDemo', () => {
      const loading = ref(true);
      const completed = ref<number | null>(null);
      const total = 3;
      const advance = () => { completed.value = completed.value === null || completed.value === total ? 0 : completed.value + 1; };
      return () => [
        action(loading.value ? 'توقف بارگذاری' : 'شروع بارگذاری', () => { loading.value = !loading.value; }),
        loading.value ? h(BaftLoadingBar, { label: 'در حال دریافت سفارش‌ها' }) : status('بارگذاری متوقف شد.'),
        h('fieldset', { class: 'bf-widget bf-body bf-stack', style: { margin: 'var(--ui-space-3) 0', alignItems: 'start' } }, [
          h('legend', { style: { paddingInline: 'var(--ui-space-2)' } }, 'ثبت سه مرسوله با تعداد مشخص'),
          action(completed.value === null ? 'شروع ثبت مرسوله‌ها' : completed.value === total ? 'شروع دوبارهٔ ثبت' : 'ثبت یک مرسوله', advance),
          completed.value !== null ? h(BaftLoadingBar, { label: 'پیشرفت ثبت مرسوله‌ها', value: completed.value, max: total }) : null,
          h('p', { class: 'bf-support', role: 'status' }, completed.value === null ? 'ثبت هنوز شروع نشده است.' : `${completed.value.toLocaleString('fa')} از ${total.toLocaleString('fa')} مرسوله ثبت شد.`),
        ]),
      ];
    }),
    code: snippet('BaftLoadingBar', `<button type="button" class="bf-button" @click="loading = !loading">
      {{ loading ? 'توقف بارگذاری' : 'شروع بارگذاری' }}
    </button>
    <BaftLoadingBar v-if="loading" label="در حال دریافت سفارش‌ها" />
    <p v-else role="status">بارگذاری متوقف شد.</p>
    <fieldset class="bf-widget bf-body bf-stack" style="margin: var(--ui-space-3) 0; align-items: start">
      <legend style="padding-inline: var(--ui-space-2)">ثبت سه مرسوله با تعداد مشخص</legend>
      <button type="button" class="bf-button" @click="advance">
        {{ completed === null ? 'شروع ثبت مرسوله‌ها' : completed === total ? 'شروع دوبارهٔ ثبت' : 'ثبت یک مرسوله' }}
      </button>
      <BaftLoadingBar v-if="completed !== null" label="پیشرفت ثبت مرسوله‌ها" :value="completed" :max="total" />
      <p class="bf-support" role="status">{{ completed === null ? 'ثبت هنوز شروع نشده است.' : completed.toLocaleString('fa') + ' از ' + total.toLocaleString('fa') + ' مرسوله ثبت شد.' }}</p>
    </fieldset>`, `const loading = ref(true);
const completed = ref<number | null>(null);
const total = 3;
function advance() {
  completed.value = completed.value === null || completed.value === total ? 0 : completed.value + 1;
}`, 'ref'),
  },
  'skeleton': {
    component: demo('SkeletonDemo', () => {
      const loading = ref(true);
      return () => [
        action(loading.value ? 'نمایش اطلاعات دریافت‌شده' : 'بارگیری دوبارهٔ نمونه', () => { loading.value = !loading.value; }),
        h('section', { 'aria-busy': loading.value, style: 'display: grid; gap: var(--ui-space-3); margin-block: var(--ui-space-3); overflow-wrap: anywhere;' }, [
          h('strong', 'اطلاعات ارسال سفارش ۱۰۴۲'),
          h('div', { style: 'display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: center; gap: var(--ui-space-2);' }, loading.value ? [
            h(BaftSkeleton, { variant: 'avatar' }), h(BaftSkeleton, { variant: 'text', lines: 2 }),
          ] : [
            h('span', { 'aria-hidden': 'true', style: 'display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted);' }, 'ت'),
            h('div', [h('strong', 'گروه ارسال تهران'), h('div', '۳ بسته کاغذ')]),
          ]),
          h('div', { style: 'inline-size: min(100%, 16rem);' }, [loading.value ? h(BaftSkeleton, { variant: 'media' }) :
            h('div', { style: 'display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md);' }, [h('span', 'برچسب مقصد'), h('strong', 'تهران، ونک')])]),
        ]),
        status(loading.value ? 'در حال دریافت اطلاعات ارسال…' : 'اطلاعات ارسال آماده است.'),
      ];
    }),
    code: snippet('BaftSkeleton', `<button type="button" class="bf-button" @click="loading = !loading">
      {{ loading ? 'نمایش اطلاعات دریافت‌شده' : 'بارگیری دوبارهٔ نمونه' }}
    </button>
    <section :aria-busy="loading" style="display: grid; gap: var(--ui-space-3); margin-block: var(--ui-space-3); overflow-wrap: anywhere;">
      <strong>اطلاعات ارسال سفارش ۱۰۴۲</strong>
      <div style="display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: center; gap: var(--ui-space-2);">
        <template v-if="loading">
          <BaftSkeleton variant="avatar" /><BaftSkeleton variant="text" :lines="2" />
        </template>
        <template v-else>
          <span aria-hidden="true" style="display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted);">ت</span>
          <div><strong>گروه ارسال تهران</strong><div>۳ بسته کاغذ</div></div>
        </template>
      </div>
      <div style="inline-size: min(100%, 16rem);">
        <BaftSkeleton v-if="loading" variant="media" />
        <div v-else style="display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md);"><span>برچسب مقصد</span><strong>تهران، ونک</strong></div>
      </div>
    </section>
    <p role="status">{{ loading ? 'در حال دریافت اطلاعات ارسال…' : 'اطلاعات ارسال آماده است.' }}</p>`, 'const loading = ref(true);', 'ref'),
  },
  'busy-indicator': {
    component: demo('BusyIndicatorDemo', () => {
      const busy = ref(true);
      return () => [
        action(busy.value ? 'اتمام پردازش' : 'شروع پردازش', () => { busy.value = !busy.value; }),
        h(BaftBusyIndicator, { busy: busy.value, label: 'در حال ذخیرهٔ یادداشت' }, {
          default: () => h('label', ['یادداشت سفارش ', h('input', { class: 'bf-input', placeholder: 'نشانی تحویل' })]),
        }),
      ];
    }),
    code: snippet('BaftBusyIndicator', `<button type="button" class="bf-button" @click="busy = !busy">
      {{ busy ? 'اتمام پردازش' : 'شروع پردازش' }}
    </button>
    <BaftBusyIndicator :busy="busy" label="در حال ذخیرهٔ یادداشت">
      <label>یادداشت سفارش <input class="bf-input" placeholder="نشانی تحویل" /></label>
    </BaftBusyIndicator>`, 'const busy = ref(true);', 'ref'),
  },
  'data-state': {
    component: demo('DataStateDemo', () => {
      const state = ref<'error' | 'empty'>('error');
      return () => h(DataState, {
        state: state.value, description: state.value === 'error' ? 'دریافت سفارش‌ها کامل نشد.' : 'سفارش جدیدی ثبت نشده است.',
        onRetry: () => { state.value = 'empty'; },
      });
    }),
    code: snippet('DataState', `<DataState
      :state="state"
      :description="state === 'error' ? 'دریافت سفارش‌ها کامل نشد.' : 'سفارش جدیدی ثبت نشده است.'"
      @retry="state = 'empty'"
    />`, "const state = ref<'error' | 'empty'>('error');", 'ref'),
  },
  'error-summary': {
    component: demo('ErrorSummaryDemo', () => {
      const email = ref('');
      return () => [
        h(BaftErrorSummary, { errors: email.value.trim() ? [] : [fieldError] }),
        h('label', { for: fieldError.fieldId }, 'ایمیل'),
        h('input', {
          id: fieldError.fieldId, class: 'bf-input', type: 'email', dir: 'ltr', value: email.value,
          'aria-invalid': !email.value.trim(), onInput: (e: Event) => { email.value = (e.currentTarget as HTMLInputElement).value; },
        }),
      ];
    }),
    code: snippet('BaftErrorSummary', `<BaftErrorSummary :errors="email.trim() ? [] : errors" />
    <label for="demo-feedback-email">ایمیل</label>
    <input id="demo-feedback-email" v-model="email" class="bf-input" type="email" dir="ltr" :aria-invalid="!email.trim()" />`,
    `const email = ref('');\nconst errors = ${JSON.stringify([fieldError])};`, 'ref'),
  },
  'notification': {
    component: demo('NotificationDemo', () => {
      const visible = ref(true);
      return () => visible.value ? h(BaftNotification, { item: notice, onDismiss: () => { visible.value = false; } })
        : action('نمایش دوبارهٔ اعلان', () => { visible.value = true; });
    }),
    code: snippet('BaftNotification, type ToastMessage', `<BaftNotification v-if="visible" :item="notice" @dismiss="visible = false" />
    <button v-else type="button" class="bf-button" @click="visible = true">نمایش دوبارهٔ اعلان</button>`,
    `const visible = ref(true);\nconst notice: ToastMessage = ${JSON.stringify(notice, null, 2)};`, 'ref'),
  },
  'notification-outlet': {
    component: demo('NotificationOutletDemo', () => {
      const queue = new BaftToastQueue();
      const result = ref('');
      onBeforeUnmount(() => queue.clear());
      return () => [action('نمایش اعلان لغو تغییر', () => {
        result.value = '';
        queue.notify('برچسب سفارش تغییر کرد.', { action: { label: 'برگرداندن', run: () => { result.value = 'تغییر برگردانده شد.'; } } });
      }), h(BaftNotificationOutlet, { queue }), status(result.value)];
    }),
    code: snippet('BaftNotificationOutlet, BaftToastQueue', `<button type="button" class="bf-button" @click="notify">نمایش اعلان لغو تغییر</button>
    <BaftNotificationOutlet :queue="queue" />
    <p role="status">{{ result }}</p>`, `const queue = new BaftToastQueue();
const result = ref('');
onBeforeUnmount(() => queue.clear());
function notify() {
  result.value = '';
  queue.notify('برچسب سفارش تغییر کرد.', {
    action: { label: 'برگرداندن', run: () => { result.value = 'تغییر برگردانده شد.'; } },
  });
}`, 'ref, onBeforeUnmount'),
  },
  'dialog': {
    component: modalDemo('DialogDemo', 'نمایش جزئیات سفارش', finish => h(BaftDialog, {
      title: 'جزئیات سفارش', onDismiss: () => finish('جزئیات بسته شد.'),
    }, { default: () => h('p', 'سفارش در انتظار تأیید انبار است.') })),
    code: modalSnippet('BaftDialog', 'نمایش جزئیات سفارش', `<BaftDialog v-if="open" title="جزئیات سفارش" @dismiss="finish('جزئیات بسته شد.')">
      <p>سفارش در انتظار تأیید انبار است.</p>
    </BaftDialog>`),
  },
  'message-box': {
    component: modalDemo('MessageBoxDemo', 'بررسی ارسال ناموفق', finish => h(BaftMessageBox, {
      title: 'ارسال ناموفق', message: 'ارسال دوباره انجام شود؟', actions: messageActions,
      onResult: value => finish(value === 'retry' ? 'تلاش دوباره ثبت شد.' : 'ارسال دوباره انجام نشد.'),
    })),
    code: modalSnippet('BaftMessageBox', 'بررسی ارسال ناموفق', `<BaftMessageBox
      v-if="open" title="ارسال ناموفق" message="ارسال دوباره انجام شود؟"
      :actions="actions" @result="value => finish(value === 'retry' ? 'تلاش دوباره ثبت شد.' : 'ارسال دوباره انجام نشد.')"
    />`, `const actions = ${JSON.stringify(messageActions, null, 2)};`),
  },
  'confirm-dialog': {
    component: modalDemo('ConfirmDialogDemo', 'بررسی حذف پیش‌نویس', finish => h(ConfirmDialog, {
      data: confirmData, onResult: confirmed => finish(confirmed ? 'پیش‌نویس حذف شد.' : 'پیش‌نویس باقی ماند.'),
    })),
    code: modalSnippet('ConfirmDialog', 'بررسی حذف پیش‌نویس', `<ConfirmDialog
      v-if="open" :data="data" @result="confirmed => finish(confirmed ? 'پیش‌نویس حذف شد.' : 'پیش‌نویس باقی ماند.')"
    />`, `const data = ${JSON.stringify(confirmData, null, 2)};`),
  },
  'notification-details-dialog': {
    component: modalDemo('NotificationDetailsDialogDemo', 'خواندن جزئیات اعلان', finish => h(NotificationDetailsDialog, {
      item: details, onDismiss: () => finish('اعلان بسته شد.'), onNavigate: () => finish('بخش ارسال برای پیگیری انتخاب شد.'),
    })),
    code: modalSnippet('NotificationDetailsDialog', 'خواندن جزئیات اعلان', `<NotificationDetailsDialog
      v-if="open" :item="item" @dismiss="finish('اعلان بسته شد.')"
      @navigate="finish('بخش ارسال برای پیگیری انتخاب شد.')"
    />`, `const item = ${JSON.stringify(details, null, 2)};`),
  },
  'setup-prerequisite-dialog': {
    component: modalDemo('SetupPrerequisiteDialogDemo', 'بررسی پیش‌نیاز ارسال', finish => h(SetupPrerequisiteDialog, {
      detail: 'برای ثبت ارسال، ابتدا نشانی انبار را ثبت کنید.', requiredStep: 'نشانی انبار',
      onDismiss: () => finish('راه‌اندازی به بعد موکول شد.'), onSetup: step => finish(`مرحلهٔ انتخاب‌شده: ${step}`),
    })),
    code: modalSnippet('SetupPrerequisiteDialog', 'بررسی پیش‌نیاز ارسال', `<SetupPrerequisiteDialog
      v-if="open" detail="برای ثبت ارسال، ابتدا نشانی انبار را ثبت کنید." required-step="نشانی انبار"
      @dismiss="finish('راه‌اندازی به بعد موکول شد.')" @setup="step => finish('مرحلهٔ انتخاب‌شده: ' + step)"
    />`),
  },
  'select-public-product-dialog': {
    component: modalDemo('SelectPublicProductDialogDemo', 'انتخاب محصول عمومی', finish => h(SelectPublicProductDialog, {
      products, onDismiss: () => finish('محصولی انتخاب نشد.'), onSelect: (product: PublicProduct) => finish(`محصول انتخاب‌شده: ${product.name}`),
    })),
    code: modalSnippet('SelectPublicProductDialog, type PublicProduct', 'انتخاب محصول عمومی', `<SelectPublicProductDialog
      v-if="open" :products="products" @dismiss="finish('محصولی انتخاب نشد.')" @select="selectProduct"
    />`, `const products: readonly PublicProduct[] = ${JSON.stringify(products, null, 2)};
function selectProduct(product: PublicProduct) {
  finish('محصول انتخاب‌شده: ' + product.name);
}`),
  },
};
