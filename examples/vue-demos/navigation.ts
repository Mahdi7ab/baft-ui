import {bilingualDemos, demoLocale} from './bilingual';
import {newNavigationDemos} from './new-components';
import {extraDemo} from './controls-extra';
import {actionMenuDemo} from './action-inline';
import {commandPaletteDemo} from './schedule-command';
import {treeSelectDemo} from './filter-tree';
import {pageOutlineDemo} from './outline-band';
import {computed, defineComponent, h, onMounted, onUnmounted, ref, type VNodeChild} from 'vue';
import type {CatalogComponent} from '../component-catalog';
import {
  BaftAppShell, BaftBreadcrumb, BaftMenu, BaftStepbar, BaftTabs, BaftThemeToggle, CartMenu, GlobalSearch,
  NotificationMenu, PlatformAdminPageShell, QuickAccessMenu, SmartGuideAssistant, WorkspaceMenu, baftMenuIcons,
  type BaftMenuGroup, type BaftMenuMode, type BaftThemeMode, type GuideStep,
} from '../../vue/navigation';

const translations = {
  'نمای کلی': 'Overview',
  'سفارش‌ها': 'Orders',
  '۳': '3',
  'عملیات انبار': 'Warehouse operations',
  ' تومان': ' tomans',
  'ارسال امروز': 'Shipping today',
  '۳ بسته آمادهٔ تحویل به پیک است.': 'Three packages are ready for courier pickup.',
  'ارسال فردا': 'Shipping tomorrow',
  '۲ سفارش در صف بسته‌بندی است.': 'Two orders are waiting to be packed.',
  'بایگانی': 'Archive',
  'ثبت سفارش': 'Place order',
  'بازبینی': 'Review',
  'ارسال': 'Ship',
  'مرحلهٔ جاری: ': 'Current step: ',
  'تأیید بازبینی': 'Approve review',
  'پروندهٔ ۱۰۲۴': 'Case 1024',
  'انبار': 'Warehouse',
  'مقصد نمونه: ': 'Demo destination: ',
  'پیگیری': 'Tracking',
  'نمایش منو': 'Menu display',
  'متن و آیکن': 'Text and icons',
  'فقط آیکن': 'Icons only',
  'بسته': 'Closed',
  'ناوبری انبار': 'Warehouse navigation',
  'جعبهٔ متوسط': 'Medium box',
  'چسب بسته‌بندی': 'Packing tape',
  'برای دیدن اقلام، سبد خرید را باز کنید.': 'Open the cart to see its items.',
  'کالا از سبد حذف شد.': 'Item removed from the cart.',
  'جمع سبد نمونه: ': 'Sample cart total: ',
  'بازنشانی سبد': 'Reset cart',
  'سبد به حالت اولیه برگشت.': 'Cart reset.',
  'میان‌برهای انبار را باز کنید.': 'Open the warehouse shortcuts.',
  'به‌روزرسانی وضعیت': 'Refresh status',
  'گزارش ماهانه': 'Monthly report',
  '«': '“',
  '» در نمونه اجرا شد.': '” ran in this example.',
  'آمادهٔ تحویل به پیک': 'Ready for courier pickup',
  'سفارش ۱۰۲۴ بسته‌بندی شد.': 'Order 1024 has been packed.',
  'موجودی کم است': 'Low stock',
  'فقط ۸ حلقه چسب باقی مانده است.': 'Only eight rolls of tape remain.',
  'برای خواندن اعلان‌ها، منو را باز کنید.': 'Open the menu to read notifications.',
  'همهٔ اعلان‌ها خوانده شدند.': 'All notifications marked as read.',
  'انبار مرکزی': 'Central Warehouse',
  'انبار کرج': 'Karaj Warehouse',
  'مثلاً «جعبه» یا «چسب» را جست‌وجو کنید.': 'Try searching for “box” or “tape”.',
  'کالاهای انبار': 'Warehouse inventory',
  'انتخاب شد: ': 'Selected: ',
  'سفارش را باز کنید': 'Open an order',
  'از نمای سفارش‌ها یک سفارش را انتخاب کنید.': 'Select an order from the Orders view.',
  'زمان ارسال را بررسی کنید': 'Check the shipping time',
  'زمان تحویل به پیک را در خلاصهٔ سفارش ببینید.': 'Find the courier pickup time in the order summary.',
  'راهنمای دو مرحله‌ای ارسال را امتحان کنید.': 'Try the two-step shipping tour.',
  'شروع راهنمای ارسال': 'Start shipping tour',
  'راهنمای ارسال پایان یافت.': 'Shipping tour ended.',
  'فرمان نمونه دریافت شد: ': 'Sample command received: ',
  ' دسترسی مدیریت انبار': ' Warehouse admin access',
  'مدیریت انبار': 'Warehouse administration',
  'میان‌بر مدیریت انبار انتخاب شد.': 'Warehouse admin shortcut selected.',
  'این انتخاب فقط در همین نمونه اعمال می‌شود.': 'Your choice applies only to this example.',
  'میز عملیات ارسال': 'Shipping workspace',
  'انبار تهران': 'Tehran Warehouse',
  '۳ سفارش آمادهٔ تحویل به پیک است.': 'Three orders are ready for courier pickup.',
  'سفارش ۱۰۲۴ در صف ارسال است.': 'Order 1024 is queued for shipping.',
  'فضاهای کاری': 'Workspaces',
  'فهرست فضاهای کاری پلتفرم': 'Platform workspace list',
  'افزودن فضای نمونه': 'Add a sample workspace',
  ' فضای کاری در این نمونه': ' workspaces in this example',
};

export const demos = bilingualDemos(english => {
  const {t, lang, dir} = demoLocale(english, translations);
  const tabLabels = english ? {label: "Shipping schedule"} : {};
  const stepbarLabels = english ? {label: "Order steps"} : {};
  const breadcrumbLabels = english ? {label: "Breadcrumbs"} : {};
  const cartLabels = english ? {title: "Cart", emptyLabel: "Your cart is empty", removeLabel: "Remove", checkoutLabel: "View cart"} : {};
  const quickAccessLabels = english ? {title: "Quick access", emptyLabel: "No shortcuts"} : {};
  const notificationLabels = english ? {title: "Notifications", markAllLabel: "Mark all as read", unreadLabel: "Unread", emptyLabel: "No notifications", loadingLabel: "Loading…"} : {};
  const searchLabels = english ? {label: "Search", emptyLabel: "No results found", clearLabel: "Clear search", loadingLabel: "Searching…"} : {};
  const guideLabels = english ? {title: "Guide", closeLabel: "Close", nextLabel: "Next step", finishLabel: "Finish", commandLabel: "Assistant command", sendLabel: "Send"} : {};
  const themeLabels = english ? {label: "Appearance", labels: {light: "Light", dark: "Dark", system: "System"}} : {};
  const shellLabels = english ? {navigationLabel: "Navigation", navigationModeLabels: {open: "Open navigation", icons: "Show navigation icons only", closed: "Close navigation"}, themeLabel: "Appearance", themeModeLabels: {light: "Light", dark: "Dark", system: "System"}, skipLabel: "Skip to content"} : {};
  const adminLabels = english ? {eyebrow: "Platform administration"} : {};
  const labelSetup = (labels: object) => english ? `const labels = ${JSON.stringify(labels, null, 2)}\n` : '';
  const labelBinding = () => english ? ' v-bind="labels"' : '';
  const preview = (children: VNodeChild[]) => h('div', {lang, dir}, children);
  const button = (text: string, onClick: () => void) => h('button', {type: 'button', class: 'bf-button', 'data-variant': 'secondary', onClick}, text);
  const status = (message: string) => h('p', {role: 'status'}, message);
  function demo(name: string, setup: () => () => ReturnType<typeof h>, source: string) {
    const withStyles = source.replace("from '../baft-ui/vue'", "from '../baft-ui/vue'\nimport '../baft-ui/styles/vue.css'");
    const withLocale = withStyles.replace(/<template>\n([\s\S]*?)\n<\/template>/, (_, markup: string) =>
      `<template>\n  <div lang="${lang}" dir="${dir}">\n${markup.split('\n').map(line => `  ${line}`).join('\n')}\n  </div>\n</template>`);
    return {component: defineComponent({name, setup}), code: t(withLocale)};
  }

  const pages = [
    {href: '#vue-nav-home', label: t('نمای کلی'), icon: baftMenuIcons.home},
    {href: '#vue-nav-orders', label: t('سفارش‌ها'), icon: baftMenuIcons.list, badge: t('۳')},
  ];
  const groups = [{label: t('عملیات انبار'), links: pages}];
  const number = new Intl.NumberFormat(english ? 'en-US' : 'fa-IR');
  const price = (amount: number) => `${number.format(amount)}${t(' تومان')}`;

  return {
    ...newNavigationDemos(english),
    pagination: extraDemo('pagination', english),
    tabs: demo('VueTabsDemo', () => {
      const selected = ref(0);
      const tabs = [
        {label: t('ارسال امروز'), content: h('p', t('۳ بسته آمادهٔ تحویل به پیک است.'))},
        {label: t('ارسال فردا'), content: h('p', t('۲ سفارش در صف بسته‌بندی است.'))},
        {label: t('بایگانی'), disabled: true},
      ];
      return () => preview([h(BaftTabs, {...tabLabels, tabs, selectedIndex: selected.value, 'onUpdate:selectedIndex': index => { selected.value = index; }})]);
    }, `<script setup lang="ts">
import { ref } from 'vue'
import { BaftTabs } from '../baft-ui/vue'
const selected = ref(0)
const tabs = [{ label: 'ارسال امروز', content: '۳ بسته آمادهٔ تحویل به پیک است.' },
  { label: 'ارسال فردا', content: '۲ سفارش در صف بسته‌بندی است.' }, { label: 'بایگانی', disabled: true }]
${labelSetup(tabLabels)}</script>
<template>
  <BaftTabs${labelBinding()} v-model:selected-index="selected" :tabs="tabs" />
</template>`),

    stepbar: demo('VueStepbarDemo', () => {
      const selected = ref(0), completed = ref(1);
      const labels = [t('ثبت سفارش'), t('بازبینی'), t('ارسال')];
      const steps = computed(() => labels.map((label, i) => ({label, completed: i < completed.value})));
      return () => preview([
        h(BaftStepbar, {...stepbarLabels, steps: steps.value, selectedIndex: selected.value, 'onUpdate:selectedIndex': i => { selected.value = i; }}),
        status(`${t('مرحلهٔ جاری: ')}${labels[selected.value]}`),
        selected.value === 1 && completed.value < 2 ? button(t('تأیید بازبینی'), () => { completed.value = 2; }) : null,
      ]);
    }, `<script setup lang="ts">
import { computed, ref } from 'vue'
import { BaftStepbar } from '../baft-ui/vue'
const selected = ref(0), reviewed = ref(false)
const steps = computed(() => [{ label: 'ثبت سفارش', completed: true },
  { label: 'بازبینی', completed: reviewed.value }, { label: 'ارسال' }])
${labelSetup(stepbarLabels)}</script>
<template>
  <BaftStepbar${labelBinding()} v-model:selected-index="selected" :steps="steps" />
  <p role="status">مرحلهٔ جاری: {{ steps[selected]?.label }}</p>
  <button v-if="selected === 1 && !reviewed" type="button" class="bf-button" data-variant="secondary" @click="reviewed = true">تأیید بازبینی</button>
</template>`),

    'page-outline': pageOutlineDemo(english),
    breadcrumb: demo('VueBreadcrumbDemo', () => {
      const location = ref(t('پروندهٔ ۱۰۲۴'));
      const items = [{label: t('انبار'), link: '#vue-warehouse'}, {label: t('سفارش‌ها'), link: '#vue-order-list'}, {label: t('پروندهٔ ۱۰۲۴')}];
      return () => preview([
        h(BaftBreadcrumb, {...breadcrumbLabels, items, onItemClick: (item, event) => { event.preventDefault(); location.value = item.label; }}),
        status(`${t('مقصد نمونه: ')}${location.value}`),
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
${labelSetup(breadcrumbLabels)}</script>
<template>
  <BaftBreadcrumb${labelBinding()} :items="items" @item-click="follow" />
  <p role="status">مقصد نمونه: {{ destination }}</p>
</template>`),

    menu: demo('VueMenuDemo', () => {
      const mode = ref<BaftMenuMode>('open'), current = ref(pages[0].href);
      const nested: readonly BaftMenuGroup[] = [{...groups[0], links: [pages[0]], groups: [
        {label: t('پیگیری'), icon: baftMenuIcons.list, defaultOpen: false, links: [pages[1]]},
      ]}];
      return () => preview([
        h('label', [t('نمایش منو: '), h('select', {class: 'bf-input', value: mode.value, onChange: (event: Event) => {
          mode.value = (event.target as HTMLSelectElement).value as BaftMenuMode;
        }}, [h('option', {value: 'open'}, t('متن و آیکن')), h('option', {value: 'icons'}, t('فقط آیکن')), h('option', {value: 'closed'}, t('بسته'))])]),
        h(BaftMenu, {label: t('ناوبری انبار'), groups: nested, mode: mode.value, currentHref: current.value,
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
    <select v-model="mode" class="bf-input"><option value="open">متن و آیکن</option><option value="icons">فقط آیکن</option><option value="closed">بسته</option></select>
  </label>
  <BaftMenu label="ناوبری انبار" :groups="groups" :mode="mode" :current-href="current" @link-click="follow" />
</template>`),

    'action-menu': actionMenuDemo(english),
    'command-palette': commandPaletteDemo(english),
    'tree-select': treeSelectDemo(english),
    'cart-menu': demo('VueCartMenuDemo', () => {
      const initial = [{id: 'box', name: t('جعبهٔ متوسط'), quantity: 2, amount: 85000}, {id: 'tape', name: t('چسب بسته‌بندی'), quantity: 1, amount: 60000}];
      const items = ref(initial), message = ref(t('برای دیدن اقلام، سبد خرید را باز کنید.'));
      const total = computed(() => price(items.value.reduce((sum, item) => sum + item.quantity * item.amount, 0)));
      return () => preview([
        h(CartMenu, {...cartLabels, items: items.value.map(item => ({...item, price: price(item.amount)})), total: total.value,
          onRemove: id => { items.value = items.value.filter(item => item.id !== id); message.value = t('کالا از سبد حذف شد.'); },
          onCheckout: () => { message.value = `${t('جمع سبد نمونه: ')}${total.value}`; }}),
        status(message.value), button(t('بازنشانی سبد'), () => { items.value = initial; message.value = t('سبد به حالت اولیه برگشت.'); }),
      ]);
    }, `<script setup lang="ts">
import { computed, ref } from 'vue'
import { CartMenu } from '../baft-ui/vue'
const initial = [{ id: 'box', name: 'جعبهٔ متوسط', quantity: 2, amount: 85000 },
  { id: 'tape', name: 'چسب بسته‌بندی', quantity: 1, amount: 60000 }]
const items = ref(initial)
const message = ref('برای دیدن اقلام، سبد خرید را باز کنید.')
const number = new Intl.NumberFormat('${english ? 'en-US' : 'fa-IR'}')
const price = (amount: number) => number.format(amount) + ' تومان'
const cartItems = computed(() => items.value.map(item => ({ ...item, price: price(item.amount) })))
const total = computed(() => price(items.value.reduce((sum, item) => sum + item.quantity * item.amount, 0)))
function remove(id: string) {
  items.value = items.value.filter(item => item.id !== id)
  message.value = 'کالا از سبد حذف شد.'
}
function reset() {
  items.value = initial
  message.value = 'سبد به حالت اولیه برگشت.'
}
${labelSetup(cartLabels)}</script>
<template>
  <CartMenu${labelBinding()} :items="cartItems" :total="total" @remove="remove" @checkout="message = 'جمع سبد نمونه: ' + total" />
  <p role="status">{{ message }}</p>
  <button type="button" class="bf-button" data-variant="secondary" @click="reset">بازنشانی سبد</button>
</template>`),

    'quick-access-menu': demo('VueQuickAccessDemo', () => {
      const message = ref(t('میان‌برهای انبار را باز کنید.'));
      return () => preview([
        h(QuickAccessMenu, {...quickAccessLabels, items: [{id: 'refresh', label: t('به‌روزرسانی وضعیت')}, {id: 'reports', label: t('گزارش ماهانه'), disabled: true}],
          onAction: action => { message.value = `${t('«')}${action.label}${t('» در نمونه اجرا شد.')}`; }}),
        status(message.value),
      ]);
    }, `<script setup lang="ts">
import { ref } from 'vue'
import { QuickAccessMenu } from '../baft-ui/vue'
const message = ref('میان‌برهای انبار را باز کنید.')
const items = [{ id: 'refresh', label: 'به‌روزرسانی وضعیت' }, { id: 'reports', label: 'گزارش ماهانه', disabled: true }]
${labelSetup(quickAccessLabels)}</script>
<template>
  <QuickAccessMenu${labelBinding()} :items="items" @action="message = '«' + $event.label + '» در نمونه اجرا شد.'" />
  <p role="status">{{ message }}</p>
</template>`),

    'notification-menu': demo('VueNotificationMenuDemo', () => {
      const items = ref([
        {id: 'dispatch', title: t('آمادهٔ تحویل به پیک'), message: t('سفارش ۱۰۲۴ بسته‌بندی شد.'), isRead: false},
        {id: 'stock', title: t('موجودی کم است'), message: t('فقط ۸ حلقه چسب باقی مانده است.'), isRead: false},
      ]);
      const message = ref(t('برای خواندن اعلان‌ها، منو را باز کنید.'));
      return () => preview([h(NotificationMenu, {...notificationLabels, items: items.value,
        onSelectItem: selected => {
          items.value = items.value.map(item => item.id === selected.id ? {...item, isRead: true} : item);
          message.value = selected.message;
        }, onMarkAllRead: () => {
          items.value = items.value.map(item => ({...item, isRead: true}));
          message.value = t('همهٔ اعلان‌ها خوانده شدند.');
        }}), status(message.value)]);
    }, `<script setup lang="ts">
import { ref } from 'vue'
import { NotificationMenu, type NotificationItem } from '../baft-ui/vue'
const items = ref([
  { id: 'dispatch', title: 'آمادهٔ تحویل به پیک', message: 'سفارش ۱۰۲۴ بسته‌بندی شد.', isRead: false },
  { id: 'stock', title: 'موجودی کم است', message: 'فقط ۸ حلقه چسب باقی مانده است.', isRead: false },
])
const message = ref('برای خواندن اعلان‌ها، منو را باز کنید.')
function mark(item?: NotificationItem) {
  items.value = items.value.map(entry => !item || item.id === entry.id ? { ...entry, isRead: true } : entry)
  message.value = item?.message ?? 'همهٔ اعلان‌ها خوانده شدند.'
}
${labelSetup(notificationLabels)}</script>
<template>
  <NotificationMenu${labelBinding()} :items="items" @select-item="mark" @mark-all-read="mark()" />
  <p role="status">{{ message }}</p>
</template>`),

    'global-search': demo('VueGlobalSearchDemo', () => {
      const query = ref(''), open = ref(false), result = ref('');
      const inventory = [{id: 'box', label: t('جعبهٔ متوسط'), detail: t('انبار مرکزی')}, {id: 'tape', label: t('چسب بسته‌بندی'), detail: t('انبار کرج')}];
      const matches = computed(() => inventory.filter(item => item.label.toLowerCase().includes(query.value.trim().toLowerCase())));
      return () => preview([
        h(GlobalSearch, {...searchLabels, query: query.value, open: open.value, prompt: t('مثلاً «جعبه» یا «چسب» را جست‌وجو کنید.'),
          'onUpdate:query': value => { query.value = value; }, 'onUpdate:open': value => { open.value = value; },
          groups: [{id: 'inventory', label: t('کالاهای انبار'), results: matches.value}],
          onSelectResult: selection => { result.value = `${t('انتخاب شد: ')}${selection.result.label}`; }}),
        status(result.value),
      ]);
    }, `<script setup lang="ts">
import { computed, ref } from 'vue'
import { GlobalSearch } from '../baft-ui/vue'
const query = ref(''), open = ref(false), selected = ref('')
const inventory = [{ id: 'box', label: 'جعبهٔ متوسط', detail: 'انبار مرکزی' },
  { id: 'tape', label: 'چسب بسته‌بندی', detail: 'انبار کرج' }]
const results = computed(() => inventory.filter(item => item.label.toLowerCase().includes(query.value.trim().toLowerCase())))
${labelSetup(searchLabels)}</script>
<template>
  <GlobalSearch${labelBinding()} v-model:query="query" v-model:open="open" prompt="مثلاً «جعبه» یا «چسب» را جست‌وجو کنید." :groups="[{ id: 'inventory', label: 'کالاهای انبار', results }]"
    @select-result="selected = 'انتخاب شد: ' + $event.result.label" />
  <p role="status">{{ selected }}</p>
</template>`),

    'smart-guide-assistant': demo('VueSmartGuideDemo', () => {
      const steps = [{title: t('سفارش را باز کنید'), description: t('از نمای سفارش‌ها یک سفارش را انتخاب کنید.')},
        {title: t('زمان ارسال را بررسی کنید'), description: t('زمان تحویل به پیک را در خلاصهٔ سفارش ببینید.')}];
      const position = ref(0), command = ref(''), message = ref('');
      const step = computed<GuideStep | undefined>(() => position.value ? {...steps[position.value - 1], total: steps.length, position: position.value} : undefined);
      return () => h('div', {lang, dir, class: 'vue-navigation-guide-demo'}, [
        h('style', '.vue-navigation-guide-demo .ui-nav > .ui-nav-panel { position: static; inline-size: 100%; max-block-size: none; margin-block-start: var(--ui-space-2); }'),
        h(SmartGuideAssistant, {...guideLabels, welcome: t('راهنمای دو مرحله‌ای ارسال را امتحان کنید.'),
          actions: [{id: 'tour', label: t('شروع راهنمای ارسال')}], step: step.value, command: command.value, message: message.value,
          'onUpdate:command': value => { command.value = value; }, onAction: () => { position.value = 1; },
          onNextStep: () => { position.value += 1; }, onEndTour: () => { position.value = 0; message.value = t('راهنمای ارسال پایان یافت.'); },
          onSendCommand: value => { message.value = `${t('فرمان نمونه دریافت شد: ')}${value}`; command.value = ''; }}),
      ]);
    }, `<script setup lang="ts">
import { computed, ref } from 'vue'
import { SmartGuideAssistant, type GuideStep } from '../baft-ui/vue'
const steps = [
  { title: 'سفارش را باز کنید', description: 'از نمای سفارش‌ها یک سفارش را انتخاب کنید.' },
  { title: 'زمان ارسال را بررسی کنید', description: 'زمان تحویل به پیک را در خلاصهٔ سفارش ببینید.' },
]
const position = ref(0), command = ref(''), message = ref('')
const actions = [{ id: 'tour', label: 'شروع راهنمای ارسال' }]
const step = computed<GuideStep | undefined>(() => position.value
  ? { ...steps[position.value - 1], total: steps.length, position: position.value }
  : undefined)
${labelSetup(guideLabels)}</script>
<template>
  <SmartGuideAssistant${labelBinding()} v-model:command="command" :message="message" :actions="actions" :step="step"
    welcome="راهنمای دو مرحله‌ای ارسال را امتحان کنید."
    @action="position = 1" @next-step="position++" @end-tour="position = 0; message = 'راهنمای ارسال پایان یافت.'"
    @send-command="message = 'فرمان نمونه دریافت شد: ' + $event; command = ''" />
</template>`),

    'workspace-menu': demo('VueWorkspaceMenuDemo', () => {
      const allowed = ref(false), message = ref('');
      return () => preview([
        h('label', [h('input', {type: 'checkbox', class: 'bf-choice', checked: allowed.value, onChange: (event: Event) => {
          allowed.value = (event.target as HTMLInputElement).checked;
        }}), t(' دسترسی مدیریت انبار')]),
        h(WorkspaceMenu, {allowed: allowed.value}, {default: () => button(t('مدیریت انبار'), () => { message.value = t('میان‌بر مدیریت انبار انتخاب شد.'); })}),
        status(message.value),
      ]);
    }, `<script setup lang="ts">
import { ref } from 'vue'
import { WorkspaceMenu } from '../baft-ui/vue'
const allowed = ref(false), message = ref('')
</script>
<template>
  <label><input type="checkbox" class="bf-choice" v-model="allowed" /> دسترسی مدیریت انبار</label>
  <WorkspaceMenu :allowed="allowed">
    <button type="button" class="bf-button" data-variant="secondary" @click="message = 'میان‌بر مدیریت انبار انتخاب شد.'">مدیریت انبار</button>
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
      return () => h('div', {dir, lang, class: 'ref-theme-sample', 'data-theme': mode.value === 'system' ? (dark.value ? 'dark' : 'light') : mode.value}, [
        h(BaftThemeToggle, {...themeLabels, modelValue: mode.value, 'onUpdate:modelValue': value => { mode.value = value; }}),
        h('p', t('این انتخاب فقط در همین نمونه اعمال می‌شود.')),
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
${labelSetup(themeLabels)}</script>
<template>
  <div :data-theme="theme">
    <BaftThemeToggle${labelBinding()} v-model="mode" />
    <p>این انتخاب فقط در همین نمونه اعمال می‌شود.</p>
  </div>
</template>`),
    'app-shell': demo('VueAppShellDemo', () => {
      const current = ref(pages[0].href);
      return () => h('div', {dir, lang, class: 'vue-navigation-demo-shell', onClick: (event: MouseEvent) => {
        const link = (event.target as Element).closest('.bf-shell-side a');
        if (!link) return;
        event.preventDefault();
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        current.value = link.getAttribute('href') ?? current.value;
        (event.currentTarget as HTMLElement).querySelector('main')?.focus();
      }}, [
        h('style', '.vue-navigation-demo-shell .bf-shell-layout { min-block-size: 15rem; }'),
        h(BaftAppShell, {...shellLabels, groups, currentRoute: current.value, collapsibleNavigation: true}, {
          brand: () => h('strong', t('میز عملیات ارسال')), toolbar: () => h('span', t('انبار تهران')),
          default: () => [h('h2', pages.find(page => page.href === current.value)?.label), h('p', current.value === pages[0].href
            ? t('۳ سفارش آمادهٔ تحویل به پیک است.') : t('سفارش ۱۰۲۴ در صف ارسال است.'))],
        }),
      ]);
    }, `<script setup lang="ts">
import { ref } from 'vue'
import { BaftAppShell, baftMenuIcons } from '../baft-ui/vue'
const pages = [
  { href: '#warehouse', label: 'نمای کلی', icon: baftMenuIcons.home },
  { href: '#orders', label: 'سفارش‌ها', icon: baftMenuIcons.list, badge: '۳' },
]
const groups = [{ label: 'عملیات انبار', links: pages }]
const current = ref(pages[0].href)
function follow(event: MouseEvent) {
  const link = (event.target as Element).closest('.bf-shell-side a')
  if (!link || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
  event.preventDefault()
  current.value = link.getAttribute('href') ?? current.value
  const host = event.currentTarget as HTMLElement
  host.querySelector('main')?.focus()
}
${labelSetup(shellLabels)}</script>
<template>
  <div @click="follow">
    <BaftAppShell${labelBinding()} :groups="groups" :current-route="current" collapsible-navigation>
      <template #brand><strong>میز عملیات ارسال</strong></template>
      <template #toolbar>انبار تهران</template>
      <h2>{{ pages.find(page => page.href === current)?.label }}</h2>
      <p>{{ current === pages[0].href ? '۳ سفارش آمادهٔ تحویل به پیک است.' : 'سفارش ۱۰۲۴ در صف ارسال است.' }}</p>
    </BaftAppShell>
  </div>
</template>`),

    'platform-admin-page-shell': demo('VuePlatformAdminPageDemo', () => {
      const workspaces = ref(2);
      return () => preview([h(PlatformAdminPageShell, {...adminLabels, title: t('فضاهای کاری'), description: t('فهرست فضاهای کاری پلتفرم')}, {
        actions: () => button(t('افزودن فضای نمونه'), () => { workspaces.value += 1; }),
        default: () => status(`${number.format(workspaces.value)}${t(' فضای کاری در این نمونه')}`),
      })]);
    }, `<script setup lang="ts">
import { ref } from 'vue'
import { PlatformAdminPageShell } from '../baft-ui/vue'
const count = ref(2)
${labelSetup(adminLabels)}</script>
<template>
  <PlatformAdminPageShell${labelBinding()} title="فضاهای کاری" description="فهرست فضاهای کاری پلتفرم">
    <template #actions><button type="button" class="bf-button" data-variant="secondary" @click="count++">افزودن فضای نمونه</button></template>
    <p role="status">{{ count }} فضای کاری در این نمونه</p>
  </PlatformAdminPageShell>
</template>`),
  } satisfies Record<Extract<CatalogComponent, {category: 'navigation'}>['id'], ReturnType<typeof demo> | ReturnType<typeof extraDemo>>;
});
