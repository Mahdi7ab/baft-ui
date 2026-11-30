import {computed, defineComponent, h, onMounted, onUnmounted, ref, type VNodeChild} from 'vue';
import type {CatalogComponent} from '../component-catalog';
import {
  BaftAppShell, BaftBreadcrumb, BaftMenu, BaftStepbar, BaftTabs, BaftThemeToggle, CartMenu, GlobalSearch,
  NotificationMenu, PlatformAdminPageShell, QuickAccessMenu, SmartGuideAssistant, WorkspaceMenu, baftMenuIcons,
  type BaftMenuGroup, type BaftMenuMode, type BaftThemeMode, type GuideStep,
} from '../../vue/navigation';

const preview = (children: VNodeChild[]) => h('div', {lang: 'fa', dir: 'rtl'}, children);
const button = (text: string, onClick: () => void) => h('button', {type: 'button', onClick}, text);
const status = (message: string) => h('p', {role: 'status'}, message);
function demo(name: string, setup: () => () => ReturnType<typeof h>, code: string) {
  return {
    component: defineComponent({name, setup}),
    code: code.replace("from '../baft-ui/vue'", "from '../baft-ui/vue'\nimport '../baft-ui/styles/vue.css'"),
  };
}

const pages = [
  {href: '#vue-nav-home', label: 'نمای کلی', icon: baftMenuIcons.home},
  {href: '#vue-nav-orders', label: 'سفارش‌ها', icon: baftMenuIcons.list, badge: '۳'},
];
const groups = [{label: 'عملیات انبار', links: pages}];
const number = new Intl.NumberFormat('fa-IR');
const price = (amount: number) => `${number.format(amount)} تومان`;

export const demos = {
  tabs: demo('VueTabsDemo', () => {
    const selected = ref(0);
    const tabs = [
      {label: 'ارسال امروز', content: h('p', '۳ بسته آمادهٔ تحویل به پیک است.')},
      {label: 'ارسال فردا', content: h('p', '۲ سفارش در صف بسته‌بندی است.')},
      {label: 'بایگانی', disabled: true},
    ];
    return () => preview([h(BaftTabs, {tabs, selectedIndex: selected.value, 'onUpdate:selectedIndex': index => { selected.value = index; }})]);
  }, `<script setup lang="ts">
import { ref } from 'vue'
import { BaftTabs } from '../baft-ui/vue'
const selected = ref(0)
const tabs = [{ label: 'ارسال امروز', content: '۳ بسته آمادهٔ ارسال است.' },
  { label: 'ارسال فردا', content: '۲ سفارش در صف بسته‌بندی است.' }, { label: 'بایگانی', disabled: true }]
</script>
<template>
  <BaftTabs v-model:selected-index="selected" :tabs="tabs" />
</template>`),

  stepbar: demo('VueStepbarDemo', () => {
    const selected = ref(0), completed = ref(1);
    const labels = ['ثبت سفارش', 'بازبینی', 'ارسال'];
    const steps = computed(() => labels.map((label, i) => ({label, completed: i < completed.value})));
    return () => preview([
      h(BaftStepbar, {steps: steps.value, selectedIndex: selected.value, 'onUpdate:selectedIndex': i => { selected.value = i; }}),
      status(`مرحلهٔ جاری: ${labels[selected.value]}`),
      selected.value === 1 && completed.value < 2 ? button('تأیید بازبینی', () => { completed.value = 2; }) : null,
    ]);
  }, `<script setup lang="ts">
import { computed, ref } from 'vue'
import { BaftStepbar } from '../baft-ui/vue'
const selected = ref(0), reviewed = ref(false)
const steps = computed(() => [{ label: 'ثبت سفارش', completed: true },
  { label: 'بازبینی', completed: reviewed.value }, { label: 'ارسال' }])
</script>
<template>
  <BaftStepbar v-model:selected-index="selected" :steps="steps" />
  <button v-if="selected === 1 && !reviewed" type="button" @click="reviewed = true">تأیید بازبینی</button>
</template>`),

  breadcrumb: demo('VueBreadcrumbDemo', () => {
    const location = ref('پروندهٔ ۱۰۲۴');
    const items = [{label: 'انبار', link: '#vue-warehouse'}, {label: 'سفارش‌ها', link: '#vue-order-list'}, {label: 'پروندهٔ ۱۰۲۴'}];
    return () => preview([
      h(BaftBreadcrumb, {items, onItemClick: (item, event) => { event.preventDefault(); location.value = item.label; }}),
      status(`مقصد نمونه: ${location.value}`),
    ]);
  }, `<script setup lang="ts">
import { ref } from 'vue'
import { BaftBreadcrumb, type BaftBreadcrumbItem } from '../baft-ui/vue'
const destination = ref('پروندهٔ ۱۰۲۴')
const items = [{ label: 'انبار', link: '#warehouse' }, { label: 'سفارش‌ها', link: '#orders' }, { label: destination.value }]
function follow(item: BaftBreadcrumbItem, event: MouseEvent) {
  event.preventDefault()
  destination.value = item.label
}
</script>
<template>
  <BaftBreadcrumb :items="items" @item-click="follow" />
  <p role="status">مقصد نمونه: {{ destination }}</p>
</template>`),

  menu: demo('VueMenuDemo', () => {
    const mode = ref<BaftMenuMode>('open'), current = ref(pages[0].href);
    const nested: readonly BaftMenuGroup[] = [{...groups[0], links: [pages[0]], groups: [
      {label: 'پیگیری', icon: baftMenuIcons.list, defaultOpen: false, links: [pages[1]]},
    ]}];
    return () => preview([
      h('label', ['نمایش منو: ', h('select', {value: mode.value, onChange: (event: Event) => {
        mode.value = (event.target as HTMLSelectElement).value as BaftMenuMode;
      }}, [h('option', {value: 'open'}, 'متن و آیکن'), h('option', {value: 'icons'}, 'فقط آیکن'), h('option', {value: 'closed'}, 'بسته')])]),
      h(BaftMenu, {label: 'ناوبری انبار', groups: nested, mode: mode.value, currentHref: current.value,
        onLinkClick: (link, event) => { event.preventDefault(); current.value = link.href; }}),
    ]);
  }, `<script setup lang="ts">
import { ref } from 'vue'
import { BaftMenu, baftMenuIcons, type BaftMenuGroup, type BaftMenuLink, type BaftMenuMode } from '../baft-ui/vue'
const mode = ref<BaftMenuMode>('open'), current = ref('#home')
const groups: BaftMenuGroup[] = [{ label: 'عملیات انبار', icon: baftMenuIcons.folder,
  links: [{ label: 'نمای کلی', href: '#home', icon: baftMenuIcons.home }],
  groups: [{ label: 'پیگیری', icon: baftMenuIcons.list, defaultOpen: false,
    links: [{ label: 'سفارش‌ها', href: '#orders', badge: '۳' }] }],
}]
function follow(link: BaftMenuLink, event: MouseEvent) {
  event.preventDefault()
  current.value = link.href
}
</script>
<template>
  <label>نمایش منو
    <select v-model="mode"><option value="open">متن و آیکن</option><option value="icons">فقط آیکن</option><option value="closed">بسته</option></select>
  </label>
  <BaftMenu label="ناوبری انبار" :groups="groups" :mode="mode" :current-href="current" @link-click="follow" />
</template>`),

  'cart-menu': demo('VueCartMenuDemo', () => {
    const initial = [{id: 'box', name: 'جعبهٔ متوسط', quantity: 2, amount: 85000}, {id: 'tape', name: 'چسب بسته‌بندی', quantity: 1, amount: 60000}];
    const items = ref(initial), message = ref('برای دیدن اقلام، سبد خرید را باز کنید.');
    const total = computed(() => price(items.value.reduce((sum, item) => sum + item.quantity * item.amount, 0)));
    return () => preview([
      h(CartMenu, {items: items.value.map(item => ({...item, price: price(item.amount)})), total: total.value,
        onRemove: id => { items.value = items.value.filter(item => item.id !== id); message.value = 'کالا از سبد حذف شد.'; },
        onCheckout: () => { message.value = `جمع سبد نمونه: ${total.value}`; }}),
      status(message.value), button('بازنشانی سبد', () => { items.value = initial; message.value = 'سبد به حالت اولیه برگشت.'; }),
    ]);
  }, `<script setup lang="ts">
import { computed, ref } from 'vue'
import { CartMenu } from '../baft-ui/vue'
const items = ref([{ id: 'box', name: 'جعبهٔ متوسط', quantity: 2, price: '۸۵٬۰۰۰ تومان' }])
const total = computed(() => items.value.length ? '۱۷۰٬۰۰۰ تومان' : '۰ تومان')
const message = ref('')
function remove(id: string) { items.value = items.value.filter(item => item.id !== id) }
</script>
<template>
  <CartMenu :items="items" :total="total" @remove="remove" @checkout="message = total" />
  <p role="status">{{ message }}</p>
</template>`),

  'quick-access-menu': demo('VueQuickAccessDemo', () => {
    const message = ref('میان‌برهای انبار را باز کنید.');
    return () => preview([
      h(QuickAccessMenu, {items: [{id: 'refresh', label: 'به‌روزرسانی وضعیت'}, {id: 'reports', label: 'گزارش ماهانه', disabled: true}],
        onAction: action => { message.value = `«${action.label}» در نمونه اجرا شد.`; }}),
      status(message.value),
    ]);
  }, `<script setup lang="ts">
import { ref } from 'vue'
import { QuickAccessMenu } from '../baft-ui/vue'
const message = ref('')
const items = [{ id: 'refresh', label: 'به‌روزرسانی وضعیت' }, { id: 'reports', label: 'گزارش ماهانه', disabled: true }]
</script>
<template>
  <QuickAccessMenu :items="items" @action="message = $event.label" />
  <p role="status">{{ message }}</p>
</template>`),

  'notification-menu': demo('VueNotificationMenuDemo', () => {
    const items = ref([
      {id: 'dispatch', title: 'آمادهٔ تحویل به پیک', message: 'سفارش ۱۰۲۴ بسته‌بندی شد.', isRead: false},
      {id: 'stock', title: 'موجودی کم است', message: 'فقط ۸ حلقه چسب باقی مانده است.', isRead: false},
    ]);
    const message = ref('برای خواندن اعلان‌ها، منو را باز کنید.');
    return () => preview([h(NotificationMenu, {items: items.value,
      onSelectItem: selected => {
        items.value = items.value.map(item => item.id === selected.id ? {...item, isRead: true} : item);
        message.value = selected.message;
      }, onMarkAllRead: () => {
        items.value = items.value.map(item => ({...item, isRead: true}));
        message.value = 'همهٔ اعلان‌ها خوانده شدند.';
      }}), status(message.value)]);
  }, `<script setup lang="ts">
import { ref } from 'vue'
import { NotificationMenu, type NotificationItem } from '../baft-ui/vue'
const items = ref([{ id: 'dispatch', title: 'آمادهٔ تحویل به پیک', message: 'سفارش بسته‌بندی شد.', isRead: false }])
function mark(item?: NotificationItem) {
  items.value = items.value.map(entry => !item || item.id === entry.id ? { ...entry, isRead: true } : entry)
}
</script>
<template>
  <NotificationMenu :items="items" @select-item="mark" @mark-all-read="mark()" />
</template>`),

  'global-search': demo('VueGlobalSearchDemo', () => {
    const query = ref(''), open = ref(false), result = ref('');
    const inventory = [{id: 'box', label: 'جعبهٔ متوسط', detail: 'انبار مرکزی'}, {id: 'tape', label: 'چسب بسته‌بندی', detail: 'انبار کرج'}];
    const matches = computed(() => inventory.filter(item => item.label.includes(query.value.trim())));
    return () => preview([
      h(GlobalSearch, {query: query.value, open: open.value, prompt: 'مثلاً «جعبه» یا «چسب» را جست‌وجو کنید.',
        'onUpdate:query': value => { query.value = value; }, 'onUpdate:open': value => { open.value = value; },
        groups: [{id: 'inventory', label: 'کالاهای انبار', results: matches.value}],
        onSelectResult: selection => { result.value = `انتخاب شد: ${selection.result.label}`; }}),
      status(result.value),
    ]);
  }, `<script setup lang="ts">
import { computed, ref } from 'vue'
import { GlobalSearch } from '../baft-ui/vue'
const query = ref(''), open = ref(false), selected = ref('')
const inventory = [{ id: 'box', label: 'جعبهٔ متوسط' }, { id: 'tape', label: 'چسب بسته‌بندی' }]
const results = computed(() => inventory.filter(item => item.label.includes(query.value.trim())))
</script>
<template>
  <GlobalSearch v-model:query="query" v-model:open="open" :groups="[{ id: 'inventory', label: 'کالاها', results }]"
    @select-result="selected = $event.result.label" />
  <p role="status">{{ selected }}</p>
</template>`),

  'smart-guide-assistant': demo('VueSmartGuideDemo', () => {
    const steps = [{title: 'سفارش را باز کنید', description: 'از نمای سفارش‌ها یک سفارش را انتخاب کنید.'},
      {title: 'زمان ارسال را بررسی کنید', description: 'زمان تحویل به پیک را در خلاصهٔ سفارش ببینید.'}];
    const position = ref(0), command = ref(''), message = ref('');
    const step = computed<GuideStep | undefined>(() => position.value ? {...steps[position.value - 1], total: steps.length, position: position.value} : undefined);
    return () => h('div', {lang: 'fa', dir: 'rtl', class: 'vue-navigation-guide-demo'}, [
      h('style', '.vue-navigation-guide-demo .ui-nav > .ui-nav-panel { position: static; inline-size: 100%; max-block-size: none; margin-block-start: var(--ui-space-2); }'),
      h(SmartGuideAssistant, {welcome: 'راهنمای دو مرحله‌ای ارسال را امتحان کنید.',
        actions: [{id: 'tour', label: 'شروع راهنمای ارسال'}], step: step.value, command: command.value, message: message.value,
        'onUpdate:command': value => { command.value = value; }, onAction: () => { position.value = 1; },
        onNextStep: () => { position.value += 1; }, onEndTour: () => { position.value = 0; message.value = 'راهنمای ارسال پایان یافت.'; },
        onSendCommand: value => { message.value = `فرمان نمونه دریافت شد: ${value}`; command.value = ''; }}),
    ]);
  }, `<script setup lang="ts">
import { ref } from 'vue'
import { SmartGuideAssistant } from '../baft-ui/vue'
const command = ref(''), message = ref('')
const actions = [{ id: 'shipping', label: 'راهنمای ارسال' }]
</script>
<template>
  <SmartGuideAssistant v-model:command="command" :message="message" :actions="actions"
    @action="message = $event.label" @send-command="message = $event; command = ''" />
</template>`),

  'workspace-menu': demo('VueWorkspaceMenuDemo', () => {
    const allowed = ref(false), message = ref('');
    return () => preview([
      h('label', [h('input', {type: 'checkbox', checked: allowed.value, onChange: (event: Event) => {
        allowed.value = (event.target as HTMLInputElement).checked;
      }}), ' دسترسی مدیریت انبار']),
      h(WorkspaceMenu, {allowed: allowed.value}, {default: () => button('مدیریت انبار', () => { message.value = 'میان‌بر مدیریت انبار انتخاب شد.'; })}),
      status(message.value),
    ]);
  }, `<script setup lang="ts">
import { ref } from 'vue'
import { WorkspaceMenu } from '../baft-ui/vue'
const allowed = ref(false), message = ref('')
</script>
<template>
  <label><input type="checkbox" v-model="allowed" /> دسترسی مدیریت انبار</label>
  <WorkspaceMenu :allowed="allowed">
    <button type="button" @click="message = 'مدیریت انبار انتخاب شد.'">مدیریت انبار</button>
  </WorkspaceMenu>
  <p role="status">{{ message }}</p>
</template>`),

  'theme-toggle': demo('VueThemeToggleDemo', () => {
    const mode = ref<BaftThemeMode>('system');
    const dark = ref(false);
    let media: MediaQueryList | undefined;
    const sync = () => { dark.value = media?.matches ?? false; };
    onMounted(() => {
      media = window.matchMedia('(prefers-color-scheme: dark)');
      sync();
      media.addEventListener('change', sync);
    });
    onUnmounted(() => media?.removeEventListener('change', sync));
    return () => h('div', {dir: 'rtl', lang: 'fa', class: 'ref-theme-sample', 'data-theme': mode.value === 'system' ? (dark.value ? 'dark' : 'light') : mode.value}, [
      h(BaftThemeToggle, {modelValue: mode.value, 'onUpdate:modelValue': value => { mode.value = value; }}),
      h('p', 'این انتخاب فقط در همین نمونه اعمال می‌شود.'),
    ]);
  }, `<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { BaftThemeToggle, type BaftThemeMode } from '../baft-ui/vue'

const mode = ref<BaftThemeMode>('system')
const dark = ref(false)
let media: MediaQueryList | undefined
const sync = () => { dark.value = media?.matches ?? false }
onMounted(() => {
  media = window.matchMedia('(prefers-color-scheme: dark)')
  sync()
  media.addEventListener('change', sync)
})
onUnmounted(() => media?.removeEventListener('change', sync))
const theme = computed(() => mode.value === 'system' ? (dark.value ? 'dark' : 'light') : mode.value)
</script>
<template>
  <div dir="rtl" lang="fa" :data-theme="theme">
    <BaftThemeToggle v-model="mode" />
  </div>
</template>`),
  'app-shell': demo('VueAppShellDemo', () => {
    const current = ref(pages[0].href);
    return () => h('div', {dir: 'rtl', lang: 'fa', class: 'vue-navigation-demo-shell', onClick: (event: MouseEvent) => {
      const link = (event.target as Element).closest('.bf-shell-side a');
      if (!link) return;
      event.preventDefault();
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      current.value = link.getAttribute('href') ?? current.value;
      (event.currentTarget as HTMLElement).querySelector('main')?.focus();
    }}, [
      h('style', '.vue-navigation-demo-shell .bf-shell-layout { min-block-size: 15rem; }'),
      h(BaftAppShell, {groups, currentRoute: current.value, collapsibleNavigation: true}, {
        brand: () => h('strong', 'میز عملیات ارسال'), toolbar: () => h('span', 'انبار تهران'),
        default: () => [h('h2', pages.find(page => page.href === current.value)?.label), h('p', current.value === pages[0].href
          ? '۳ سفارش آمادهٔ تحویل به پیک است.' : 'سفارش ۱۰۲۴ در صف ارسال است.')],
      }),
    ]);
  }, `<script setup lang="ts">
import { ref } from 'vue'
import { BaftAppShell, baftMenuIcons } from '../baft-ui/vue'
const theme = ref<'light' | 'dark'>('light')
const groups = [{ label: 'انبار', links: [{ label: 'نمای کلی', href: '/warehouse', icon: baftMenuIcons.home }] }]
</script>
<template>
  <BaftAppShell :groups="groups" current-route="/warehouse" collapsible-navigation v-model:theme="theme">
    <template #brand><strong>میز عملیات ارسال</strong></template>
    <template #toolbar>انبار تهران</template>
    <p>۳ سفارش آمادهٔ تحویل به پیک است.</p>
  </BaftAppShell>
</template>`),

  'platform-admin-page-shell': demo('VuePlatformAdminPageDemo', () => {
    const workspaces = ref(2);
    return () => preview([h(PlatformAdminPageShell, {title: 'فضاهای کاری', description: 'فهرست فضاهای کاری پلتفرم'}, {
      actions: () => button('افزودن فضای نمونه', () => { workspaces.value += 1; }),
      default: () => status(`${number.format(workspaces.value)} فضای کاری در این نمونه`),
    })]);
  }, `<script setup lang="ts">
import { ref } from 'vue'
import { PlatformAdminPageShell } from '../baft-ui/vue'
const count = ref(2)
</script>
<template>
  <PlatformAdminPageShell title="فضاهای کاری" description="فهرست فضاهای کاری پلتفرم">
    <template #actions><button type="button" @click="count++">افزودن فضای نمونه</button></template>
    <p role="status">{{ count }} فضای کاری در این نمونه</p>
  </PlatformAdminPageShell>
</template>`),
} satisfies Record<Extract<CatalogComponent, {category: 'navigation'}>['id'], ReturnType<typeof demo>>;
