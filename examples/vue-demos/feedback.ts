import {bilingualDemos, demoLocale} from './bilingual';
import {emptyStateDemo} from './media';
import {extraDemo} from './controls-extra';
import {moreDemo} from './controls-more';
import {drawerDemo} from './carousel-drawer';
import {popoverDemo} from './combobox-popover';
import {filterBarDemo} from './transfer-filter';
import {syncStatusDemo} from './sync-slope';
import {notificationInboxDemo} from './inbox-dumbbell';
import { defineComponent, h, onBeforeUnmount, ref, type VNode, type VNodeChild } from 'vue';
import {
  BaftBusyIndicator, BaftDialog, BaftErrorSummary, BaftLoadingBar, BaftMessageBox, BaftNotification,
  BaftNotificationOutlet, BaftSkeleton, BaftSplash, BaftToastQueue, ConfirmDialog, DataState,
  NotificationDetailsDialog, SelectPublicProductDialog, SetupPrerequisiteDialog,
  type ConfirmDialogData, type MessageAction, type NotificationDetailsItem, type PublicProduct, type ToastMessage,
} from '../../vue/feedback';

const translations = {
  'نشانی ایمیل را وارد کنید.': 'Enter an email address.',
  'ثبت شد': 'Saved',
  'تغییرات سفارش ذخیره شد.': 'Order changes were saved.',
  'تلاش دوباره': 'Try again',
  'بعداً': 'Later',
  'حذف پیش‌نویس': 'Delete draft',
  'این پیش‌نویس حذف شود؟': 'Delete this draft?',
  'آمادهٔ ارسال': 'Ready to ship',
  'سفارش آمادهٔ تحویل به پیک است.': 'The order is ready for courier pickup.',
  'انبار مرکزی': 'Central Warehouse',
  '۱۰:۳۰': '10:30 AM',
  'کاغذ چاپ': 'Printer paper',
  'تأمین دفتر': 'Office Supply Co.',
  'کاغذ': 'Paper',
  'بسته': 'pack',
  'پوشه بایگانی': 'File folder',
  'بایگانی': 'Filing',
  'عدد': 'each',
  'خودکار آبی': 'Blue pen',
  'نوشت‌افزار پارس': 'Pars Stationery',
  'نوشت‌افزار': 'Stationery',
  'در حال آماده‌سازی میز کار…': 'Preparing your workspace…',
  'توقف بارگذاری': 'Stop loading',
  'شروع بارگذاری': 'Start loading',
  'در حال دریافت سفارش‌ها': 'Loading orders',
  'بارگذاری متوقف شد.': 'Loading stopped.',
  'ثبت سه مرسوله با تعداد مشخص': 'Track progress for three shipments',
  'شروع ثبت مرسوله‌ها': 'Start recording shipments',
  'شروع دوبارهٔ ثبت': 'Restart shipment recording',
  'ثبت یک مرسوله': 'Record one shipment',
  'پیشرفت ثبت مرسوله‌ها': 'Shipment recording progress',
  'ثبت هنوز شروع نشده است.': 'No shipments recorded yet.',
  ' از ': ' of ',
  ' مرسوله ثبت شد.': ' shipments recorded.',
  'نمایش اطلاعات دریافت‌شده': 'Show loaded information',
  'بارگیری دوبارهٔ نمونه': 'Reload sample',
  'اطلاعات ارسال سفارش ۱۰۴۲': 'Shipping information for order 1042',
  'گروه ارسال تهران': 'Tehran Shipping Team',
  '۳ بسته کاغذ': 'Three packs of paper',
  'برچسب مقصد': 'Destination label',
  'تهران، ونک': 'Vanak, Tehran',
  'در حال دریافت اطلاعات ارسال…': 'Loading shipping information…',
  'اطلاعات ارسال آماده است.': 'Shipping information is ready.',
  'اتمام پردازش': 'Finish processing',
  'شروع پردازش': 'Start processing',
  'در حال ذخیرهٔ یادداشت': 'Saving note',
  'یادداشت سفارش': 'Order note',
  'نشانی تحویل': 'Delivery address',
  'دریافت سفارش‌ها کامل نشد.': 'Orders could not be loaded.',
  'سفارش جدیدی ثبت نشده است.': 'No new orders have been placed.',
  'ایمیل': 'Email',
  'نمایش دوبارهٔ اعلان': 'Show notification again',
  'نمایش اعلان لغو تغییر': 'Show notification with undo',
  'برچسب سفارش تغییر کرد.': 'The order label changed.',
  'برگرداندن': 'Undo',
  'تغییر برگردانده شد.': 'Change undone.',
  'نمایش جزئیات سفارش': 'Show order details',
  'جزئیات سفارش': 'Order details',
  'جزئیات بسته شد.': 'Details closed.',
  'سفارش در انتظار تأیید انبار است.': 'The order is awaiting warehouse approval.',
  'بررسی ارسال ناموفق': 'Review failed delivery',
  'ارسال ناموفق': 'Delivery failed',
  'ارسال دوباره انجام شود؟': 'Retry delivery?',
  'تلاش دوباره ثبت شد.': 'A retry was requested.',
  'ارسال دوباره انجام نشد.': 'Delivery was not retried.',
  'بررسی حذف پیش‌نویس': 'Review draft deletion',
  'پیش‌نویس حذف شد.': 'Draft deleted.',
  'پیش‌نویس باقی ماند.': 'Draft kept.',
  'خواندن جزئیات اعلان': 'Read notification details',
  'اعلان بسته شد.': 'Notification closed.',
  'بخش ارسال برای پیگیری انتخاب شد.': 'Shipping selected for follow-up.',
  'بررسی پیش‌نیاز ارسال': 'Check shipping prerequisite',
  'برای ثبت ارسال، ابتدا نشانی انبار را ثبت کنید.': 'Add a warehouse address before recording a shipment.',
  'نشانی انبار': 'Warehouse address',
  'راه‌اندازی به بعد موکول شد.': 'Setup postponed.',
  'مرحلهٔ انتخاب‌شده: ': 'Selected step: ',
  'انتخاب محصول عمومی': 'Select a catalog product',
  'محصولی انتخاب نشد.': 'No product selected.',
  'محصول انتخاب‌شده: ': 'Selected product: ',
};

export const demos = bilingualDemos(english => {
  const {t, lang, dir} = demoLocale(english, translations);
  const action = (label: string, click: () => void) => h('button', { type: 'button', class: 'bf-button', onClick: click }, label);
  const status = (text: string) => h('p', { role: 'status' }, text);
  const demo = (name: string, setup: () => () => VNodeChild) => defineComponent({
    name,
    setup() {
      const render = setup();
      return () => h('div', { lang, dir }, [render()]);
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
  <div lang="${lang}" dir="${dir}">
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

  const fieldError = { fieldId: 'demo-feedback-email', message: t('نشانی ایمیل را وارد کنید.') };
  const notice: ToastMessage = { id: 1, variant: 'success', title: t('ثبت شد'), message: t('تغییرات سفارش ذخیره شد.') };
  const messageActions: readonly MessageAction[] = [{ value: 'retry', label: t('تلاش دوباره') }, { value: 'later', label: t('بعداً') }];
  const confirmData: ConfirmDialogData = {
    title: t('حذف پیش‌نویس'), cancelLabel: english ? 'Cancel' : undefined, message: t('این پیش‌نویس حذف شود؟'), confirmLabel: t('حذف پیش‌نویس'),
  };
  const details: NotificationDetailsItem = {
    id: 'shipment-1', title: t('آمادهٔ ارسال'), message: t('سفارش آمادهٔ تحویل به پیک است.'),
    isRead: false, workspaceName: t('انبار مرکزی'), time: t('۱۰:۳۰'), targetUrl: '/shipments',
  };
  const products: readonly PublicProduct[] = [
    { id: 1, name: t('کاغذ چاپ'), code: 'A-10', vendorKey: 'office', vendorName: t('تأمین دفتر'), categoryName: t('کاغذ'), unitName: t('بسته') },
    { id: 2, name: t('پوشه بایگانی'), code: 'B-20', vendorKey: 'office', vendorName: t('تأمین دفتر'), categoryName: t('بایگانی'), unitName: t('عدد') },
    { id: 3, name: t('خودکار آبی'), code: 'C-30', vendorKey: 'pen', vendorName: t('نوشت‌افزار پارس'), categoryName: t('نوشت‌افزار'), unitName: t('عدد') },
  ];

  return {
    'sync-status': syncStatusDemo(english),
    'notification-inbox': notificationInboxDemo(english),
    'progress-ring': extraDemo('progress-ring', english),
    'empty-state': emptyStateDemo(english),
    alert: moreDemo('alert', english),
    'splash': {
      component: demo('SplashDemo', () => () => h(BaftSplash, { style: { minBlockSize: '10rem' } }, {
        default: () => t('در حال آماده‌سازی میز کار…'),
      })),
      code: t(snippet('BaftSplash', '<BaftSplash style="min-block-size: 10rem">در حال آماده‌سازی میز کار…</BaftSplash>')),
    },
    'loading-bar': {
      component: demo('LoadingBarDemo', () => {
        const loading = ref(true);
        const completed = ref<number | null>(null);
        const total = 3;
        const advance = () => { completed.value = completed.value === null || completed.value === total ? 0 : completed.value + 1; };
        return () => [
          action(loading.value ? t('توقف بارگذاری') : t('شروع بارگذاری'), () => { loading.value = !loading.value; }),
          loading.value ? h(BaftLoadingBar, { label: t('در حال دریافت سفارش‌ها') }) : status(t('بارگذاری متوقف شد.')),
          h('fieldset', { class: 'bf-widget bf-body bf-stack', style: { margin: 'var(--ui-space-3) 0', alignItems: 'start' } }, [
            h('legend', { style: { paddingInline: 'var(--ui-space-2)' } }, t('ثبت سه مرسوله با تعداد مشخص')),
            action(completed.value === null ? t('شروع ثبت مرسوله‌ها') : completed.value === total ? t('شروع دوبارهٔ ثبت') : t('ثبت یک مرسوله'), advance),
            completed.value !== null ? h(BaftLoadingBar, { label: t('پیشرفت ثبت مرسوله‌ها'), value: completed.value, max: total }) : null,
            h('p', { class: 'bf-support', role: 'status' }, completed.value === null ? t('ثبت هنوز شروع نشده است.') : `${completed.value.toLocaleString(lang)}${t(' از ')}${total.toLocaleString(lang)}${t(' مرسوله ثبت شد.')}`),
          ]),
        ];
      }),
      code: t(snippet('BaftLoadingBar', `<button type="button" class="bf-button" @click="loading = !loading">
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
      <p class="bf-support" role="status">{{ completed === null ? 'ثبت هنوز شروع نشده است.' : completed.toLocaleString('${lang}') + ' از ' + total.toLocaleString('${lang}') + ' مرسوله ثبت شد.' }}</p>
    </fieldset>`, `const loading = ref(true);
const completed = ref<number | null>(null);
const total = 3;
function advance() {
  completed.value = completed.value === null || completed.value === total ? 0 : completed.value + 1;
}`, 'ref')),
    },
    'skeleton': {
      component: demo('SkeletonDemo', () => {
        const loading = ref(true);
        return () => [
          action(loading.value ? t('نمایش اطلاعات دریافت‌شده') : t('بارگیری دوبارهٔ نمونه'), () => { loading.value = !loading.value; }),
          h('section', { 'aria-busy': loading.value, style: 'display: grid; gap: var(--ui-space-3); margin-block: var(--ui-space-3); overflow-wrap: anywhere;' }, [
            h('strong', t('اطلاعات ارسال سفارش ۱۰۴۲')),
            h('div', { style: 'display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: center; gap: var(--ui-space-2);' }, loading.value ? [
              h(BaftSkeleton, { variant: 'avatar' }), h(BaftSkeleton, { variant: 'text', lines: 2 }),
            ] : [
              h('span', { 'aria-hidden': 'true', style: 'display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted);' }, english ? 'T' : 'ت'),
              h('div', [h('strong', t('گروه ارسال تهران')), h('div', t('۳ بسته کاغذ'))]),
            ]),
            h('div', { style: 'inline-size: min(100%, 16rem);' }, [loading.value ? h(BaftSkeleton, { variant: 'media' }) :
              h('div', { style: 'display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md);' }, [h('span', t('برچسب مقصد')), h('strong', t('تهران، ونک'))])]),
          ]),
          status(loading.value ? t('در حال دریافت اطلاعات ارسال…') : t('اطلاعات ارسال آماده است.')),
        ];
      }),
      code: t(snippet('BaftSkeleton', `<button type="button" class="bf-button" @click="loading = !loading">
      {{ loading ? 'نمایش اطلاعات دریافت‌شده' : 'بارگیری دوبارهٔ نمونه' }}
    </button>
    <section :aria-busy="loading" style="display: grid; gap: var(--ui-space-3); margin-block: var(--ui-space-3); overflow-wrap: anywhere;">
      <strong>اطلاعات ارسال سفارش ۱۰۴۲</strong>
      <div style="display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: center; gap: var(--ui-space-2);">
        <template v-if="loading">
          <BaftSkeleton variant="avatar" /><BaftSkeleton variant="text" :lines="2" />
        </template>
        <template v-else>
          <span aria-hidden="true" style="display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted);">${english ? 'T' : 'ت'}</span>
          <div><strong>گروه ارسال تهران</strong><div>۳ بسته کاغذ</div></div>
        </template>
      </div>
      <div style="inline-size: min(100%, 16rem);">
        <BaftSkeleton v-if="loading" variant="media" />
        <div v-else style="display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md);"><span>برچسب مقصد</span><strong>تهران، ونک</strong></div>
      </div>
    </section>
    <p role="status">{{ loading ? 'در حال دریافت اطلاعات ارسال…' : 'اطلاعات ارسال آماده است.' }}</p>`, 'const loading = ref(true);', 'ref')),
    },
    'busy-indicator': {
      component: demo('BusyIndicatorDemo', () => {
        const busy = ref(true);
        return () => [
          action(busy.value ? t('اتمام پردازش') : t('شروع پردازش'), () => { busy.value = !busy.value; }),
          h(BaftBusyIndicator, { busy: busy.value, label: t('در حال ذخیرهٔ یادداشت') }, {
            default: () => h('label', [t('یادداشت سفارش '), h('input', { class: 'bf-input', placeholder: t('نشانی تحویل') })]),
          }),
        ];
      }),
      code: t(snippet('BaftBusyIndicator', `<button type="button" class="bf-button" @click="busy = !busy">
      {{ busy ? 'اتمام پردازش' : 'شروع پردازش' }}
    </button>
    <BaftBusyIndicator :busy="busy" label="در حال ذخیرهٔ یادداشت">
      <label>یادداشت سفارش <input class="bf-input" placeholder="نشانی تحویل" /></label>
    </BaftBusyIndicator>`, 'const busy = ref(true);', 'ref')),
    },
    'data-state': {
      component: demo('DataStateDemo', () => {
        const state = ref<'error' | 'empty'>('error');
        return () => h(DataState, {
          state: state.value, stateTitle: english ? (state.value === 'error' ? 'Loading failed' : 'No orders') : undefined,
          retryLabel: english ? 'Try again' : undefined, description: state.value === 'error' ? t('دریافت سفارش‌ها کامل نشد.') : t('سفارش جدیدی ثبت نشده است.'),
          onRetry: () => { state.value = 'empty'; },
        });
      }),
      code: t(snippet('DataState', `<DataState
      :state="state"${english ? `
      :state-title="state === 'error' ? 'Loading failed' : 'No orders'" retry-label="Try again"` : ''}
      :description="state === 'error' ? 'دریافت سفارش‌ها کامل نشد.' : 'سفارش جدیدی ثبت نشده است.'"
      @retry="state = 'empty'"
    />`, "const state = ref<'error' | 'empty'>('error');", 'ref')),
    },
    'error-summary': {
      component: demo('ErrorSummaryDemo', () => {
        const email = ref('');
        return () => [
          h(BaftErrorSummary, { heading: english ? 'Correct the following errors' : undefined, errors: email.value.trim() ? [] : [fieldError] }),
          h('label', { for: fieldError.fieldId }, t('ایمیل')),
          h('input', {
            id: fieldError.fieldId, class: 'bf-input', type: 'email', dir: 'ltr', value: email.value,
            'aria-invalid': !email.value.trim(), onInput: (e: Event) => { email.value = (e.currentTarget as HTMLInputElement).value; },
          }),
        ];
      }),
      code: t(snippet('BaftErrorSummary', `<BaftErrorSummary${english ? ' heading="Correct the following errors"' : ''} :errors="email.trim() ? [] : errors" />
    <label for="demo-feedback-email">ایمیل</label>
    <input id="demo-feedback-email" v-model="email" class="bf-input" type="email" dir="ltr" :aria-invalid="!email.trim()" />`,
      `const email = ref('');\nconst errors = ${JSON.stringify([fieldError])};`, 'ref')),
    },
    'notification': {
      component: demo('NotificationDemo', () => {
        const visible = ref(true);
        return () => visible.value ? h(BaftNotification, { item: notice, dismissLabel: english ? 'Dismiss' : undefined, onDismiss: () => { visible.value = false; } })
          : action(t('نمایش دوبارهٔ اعلان'), () => { visible.value = true; });
      }),
      code: t(snippet('BaftNotification, type ToastMessage', `<BaftNotification v-if="visible"${english ? ' dismiss-label="Dismiss"' : ''} :item="notice" @dismiss="visible = false" />
    <button v-else type="button" class="bf-button" @click="visible = true">نمایش دوبارهٔ اعلان</button>`,
      `const visible = ref(true);\nconst notice: ToastMessage = ${JSON.stringify(notice, null, 2)};`, 'ref')),
    },
    'notification-outlet': {
      component: demo('NotificationOutletDemo', () => {
        const queue = new BaftToastQueue();
        const result = ref('');
        onBeforeUnmount(() => queue.clear());
        return () => [action(t('نمایش اعلان لغو تغییر'), () => {
          result.value = '';
          queue.notify(t('برچسب سفارش تغییر کرد.'), { action: { label: t('برگرداندن'), run: () => { result.value = t('تغییر برگردانده شد.'); } } });
        }), h(BaftNotificationOutlet, { queue, dismissLabel: english ? 'Dismiss' : undefined }), status(result.value)];
      }),
      code: t(snippet('BaftNotificationOutlet, BaftToastQueue', `<button type="button" class="bf-button" @click="notify">نمایش اعلان لغو تغییر</button>
    <BaftNotificationOutlet :queue="queue"${english ? ' dismiss-label="Dismiss"' : ''} />
    <p role="status">{{ result }}</p>`, `const queue = new BaftToastQueue();
const result = ref('');
onBeforeUnmount(() => queue.clear());
function notify() {
  result.value = '';
  queue.notify('برچسب سفارش تغییر کرد.', {
    action: { label: 'برگرداندن', run: () => { result.value = 'تغییر برگردانده شد.'; } },
  });
}`, 'ref, onBeforeUnmount')),
    },
    'dialog': {
      component: modalDemo('DialogDemo', t('نمایش جزئیات سفارش'), finish => h(BaftDialog, {
        title: t('جزئیات سفارش'), closeLabel: english ? 'Close' : undefined, onDismiss: () => finish(t('جزئیات بسته شد.')),
      }, { default: () => h('p', t('سفارش در انتظار تأیید انبار است.')) })),
      code: t(modalSnippet('BaftDialog', 'نمایش جزئیات سفارش', `<BaftDialog v-if="open"${english ? ' close-label="Close"' : ''} title="جزئیات سفارش" @dismiss="finish('جزئیات بسته شد.')">
      <p>سفارش در انتظار تأیید انبار است.</p>
    </BaftDialog>`)),
    },
    'message-box': {
      component: modalDemo('MessageBoxDemo', t('بررسی ارسال ناموفق'), finish => h(BaftMessageBox, {
        title: t('ارسال ناموفق'), message: t('ارسال دوباره انجام شود؟'), actions: messageActions,
        onResult: value => finish(value === 'retry' ? t('تلاش دوباره ثبت شد.') : t('ارسال دوباره انجام نشد.')),
      })),
      code: t(modalSnippet('BaftMessageBox', 'بررسی ارسال ناموفق', `<BaftMessageBox
      v-if="open" title="ارسال ناموفق" message="ارسال دوباره انجام شود؟"
      :actions="actions" @result="value => finish(value === 'retry' ? 'تلاش دوباره ثبت شد.' : 'ارسال دوباره انجام نشد.')"
    />`, `const actions = ${JSON.stringify(messageActions, null, 2)};`)),
    },
    'confirm-dialog': {
      component: modalDemo('ConfirmDialogDemo', t('بررسی حذف پیش‌نویس'), finish => h(ConfirmDialog, {
        locale: english ? 'en' : 'fa', data: confirmData, onResult: confirmed => finish(confirmed ? t('پیش‌نویس حذف شد.') : t('پیش‌نویس باقی ماند.')),
      })),
      code: t(modalSnippet('ConfirmDialog', 'بررسی حذف پیش‌نویس', `<ConfirmDialog
      v-if="open"${english ? ' locale="en"' : ''} :data="data" @result="confirmed => finish(confirmed ? 'پیش‌نویس حذف شد.' : 'پیش‌نویس باقی ماند.')"
    />`, `const data = ${JSON.stringify(confirmData, null, 2)};`)),
    },
    drawer: drawerDemo(english),
    popover: popoverDemo(english),
    'filter-bar': filterBarDemo(english),
    'notification-details-dialog': {
      component: modalDemo('NotificationDetailsDialogDemo', t('خواندن جزئیات اعلان'), finish => h(NotificationDetailsDialog, {
        item: details, closeLabel: english ? 'Close' : undefined, targetLabel: english ? 'View shipping' : undefined, onDismiss: () => finish(t('اعلان بسته شد.')), onNavigate: () => finish(t('بخش ارسال برای پیگیری انتخاب شد.')),
      })),
      code: t(modalSnippet('NotificationDetailsDialog', 'خواندن جزئیات اعلان', `<NotificationDetailsDialog
      v-if="open" :item="item"${english ? ' close-label="Close" target-label="View shipping"' : ''} @dismiss="finish('اعلان بسته شد.')"
      @navigate="finish('بخش ارسال برای پیگیری انتخاب شد.')"
    />`, `const item = ${JSON.stringify(details, null, 2)};`)),
    },
    'setup-prerequisite-dialog': {
      component: modalDemo('SetupPrerequisiteDialogDemo', t('بررسی پیش‌نیاز ارسال'), finish => h(SetupPrerequisiteDialog, {
        locale: english ? 'en' : 'fa', title: english ? 'Setup is incomplete' : undefined, detail: t('برای ثبت ارسال، ابتدا نشانی انبار را ثبت کنید.'), requiredStep: t('نشانی انبار'),
        onDismiss: () => finish(t('راه‌اندازی به بعد موکول شد.')), onSetup: step => finish(`${t('مرحلهٔ انتخاب‌شده: ')}${step}`),
      })),
      code: t(modalSnippet('SetupPrerequisiteDialog', 'بررسی پیش‌نیاز ارسال', `<SetupPrerequisiteDialog
      v-if="open"${english ? ' locale="en" title="Setup is incomplete"' : ''} detail="برای ثبت ارسال، ابتدا نشانی انبار را ثبت کنید." required-step="نشانی انبار"
      @dismiss="finish('راه‌اندازی به بعد موکول شد.')" @setup="step => finish('مرحلهٔ انتخاب‌شده: ' + step)"
    />`)),
    },
    'select-public-product-dialog': {
      component: modalDemo('SelectPublicProductDialogDemo', t('انتخاب محصول عمومی'), finish => h(SelectPublicProductDialog, {
        products, locale: english ? 'en' : 'fa', title: english ? 'Select a product' : undefined, onDismiss: () => finish(t('محصولی انتخاب نشد.')), onSelect: (product: PublicProduct) => finish(`${t('محصول انتخاب‌شده: ')}${product.name}`),
      })),
      code: t(modalSnippet('SelectPublicProductDialog, type PublicProduct', 'انتخاب محصول عمومی', `<SelectPublicProductDialog
      v-if="open"${english ? ' locale="en" title="Select a product"' : ''} :products="products" @dismiss="finish('محصولی انتخاب نشد.')" @select="selectProduct"
    />`, `const products: readonly PublicProduct[] = ${JSON.stringify(products, null, 2)};
function selectProduct(product: PublicProduct) {
  finish('محصول انتخاب‌شده: ' + product.name);
}`)),
    },
  };
});
