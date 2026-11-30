import {defineComponent, h, ref, type VNode} from 'vue';
import {
  ActionCard, BaftAccordion, BaftAvatar, BaftCapacityMeter, BaftCard, BaftChart, BaftChip, BaftCountBadge, BaftKeyHint,
  BaftRecordDetails, BaftTimeline, StatCard, StatusBadge, WidgetShell,
} from '../../vue/display';
import type {BaftChartPoint, BaftChartType} from '../../vue/display';
import type {CatalogComponent} from '../component-catalog';

const chord = ['Ctrl', 'S'];
const profile = 'سارا احمدی';
const chip = 'ارسال امروز';
const details = [
  {id: 'delivery', label: 'زمان تحویل', content: 'سه‌شنبه، ساعت ۹ تا ۱۲'},
  {id: 'address', label: 'نشانی تحویل', content: 'تهران، انبار مرکزی'},
];
const fields = [
  {label: 'شناسهٔ سفارش', value: 'BAFT-1042'},
  {label: 'گیرنده', value: 'فروشگاه آبان'},
  {label: 'مانده', value: 0},
  {label: 'شمارهٔ پیگیری', value: null},
];
const events = [
  {id: 'registered', title: 'ثبت سفارش', dateTime: '2026-03-24T08:30:00+03:30', timeLabel: 'ساعت ۸:۳۰'},
  {id: 'packed', title: 'آمادهٔ تحویل', dateTime: '2026-03-24T10:00:00+03:30', timeLabel: 'ساعت ۱۰:۰۰', description: 'سه بسته به انبار ارسال منتقل شد.'},
];
const chartTypes = [
  ['column', 'ستونی'], ['bar', 'میله‌ای افقی'], ['line', 'خطی'], ['area', 'مساحتی'], ['pie', 'دایره‌ای'], ['donut', 'دونات'],
] as const;
const chartMonths = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور'];
const chartSeries = [
  {label: 'ثبت‌شده', values: [24, 32, 28, 41, 36, 48]},
  {label: 'ارسال‌شده', values: [18, 23, 25, 31, 29, 42]},
];
const local = (children: VNode[]) => h('div', {dir: 'rtl', lang: 'fa'}, children);
const message = (text: string) => h('p', {role: 'status'}, text);
const checkIcon = () => h('svg', {viewBox: '0 0 16 16', width: 16, height: 16, focusable: 'false'}, [
  h('path', {d: 'm3 8 3 3 7-7', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round'}),
]);

function staticDemo(name: string, view: () => VNode) {
  return defineComponent({name, setup: () => () => local([view()])});
}

function sfc(component: string, template: string, script = '', reactive = false) {
  return `<script setup lang="ts">
${reactive ? "import {ref} from 'vue';\n" : ''}import {${component}} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';${script ? `\n\n${script}` : ''}
</script>

<template>
  <div dir="rtl" lang="fa">
    ${template}
  </div>
</template>`;
}

type DisplayId = Extract<CatalogComponent, {category: 'display'}>['id'];

export const demos = {
  'key-hint': {
    component: staticDemo('KeyHintDemo', () => h(BaftKeyHint, {label: 'ذخیرهٔ سفارش', keys: chord})),
    code: sfc('BaftKeyHint', `<BaftKeyHint label="ذخیرهٔ سفارش" :keys="['Ctrl', 'S']" />`),
  },
  'capacity-meter': {
    component: staticDemo('CapacityMeterDemo', () => h(BaftCapacityMeter, {label: 'فضای اشغال‌شدهٔ انبار (پالت)', value: 68, max: 80})),
    code: sfc('BaftCapacityMeter', `<BaftCapacityMeter label="فضای اشغال‌شدهٔ انبار (پالت)" :value="68" :max="80" />`),
  },
  avatar: {
    component: defineComponent({
      name: 'AvatarDemo',
      setup() {
        const shown = ref(false);
        return () => local([
          h('p', [h(BaftAvatar, {name: profile, onAvatarClick: () => { shown.value = !shown.value; }}), ` ${profile}`]),
          message(shown.value ? 'مسئول پیگیری تحویل سفارش‌ها' : 'برای دیدن مسئولیت سارا، آواتار را انتخاب کنید.'),
        ]);
      },
    }),
    code: sfc('BaftAvatar', `<p><BaftAvatar name="${profile}" @avatar-click="shown = !shown" /> ${profile}</p>
    <p role="status">{{ shown ? 'مسئول پیگیری تحویل سفارش‌ها' : 'برای دیدن مسئولیت سارا، آواتار را انتخاب کنید.' }}</p>`, 'const shown = ref(false);', true),
  },
  'count-badge': {
    component: staticDemo('CountBadgeDemo', () => h('p', ['اعلان‌های خوانده‌نشده: ', h(BaftCountBadge, {count: 123})])),
    code: sfc('BaftCountBadge', `<p>اعلان‌های خوانده‌نشده: <BaftCountBadge :count="123" /></p>`),
  },
  chip: {
    component: defineComponent({
      name: 'ChipDemo',
      setup() {
        const active = ref(true);
        return () => local([
          h('p', ['فیلترها: ', h(BaftChip, {text: 'انبار تهران', tone: 'secondary', appearance: 'outlined'}), ' ',
            active.value ? h(BaftChip, {text: chip, onRemove: () => { active.value = false; }}) : null]),
          h('button', {class: 'bf-button', 'data-variant': 'secondary', type: 'button',
            onClick: () => { active.value = true; }}, 'بازنشانی فیلترها'),
        ]);
      },
    }),
    code: sfc('BaftChip', `<p>
      فیلترها:
      <BaftChip text="انبار تهران" tone="secondary" appearance="outlined" />
      <BaftChip v-if="active" text="${chip}" @remove="active = false" />
    </p>
    <button type="button" class="bf-button" data-variant="secondary" @click="active = true">بازنشانی فیلترها</button>`,
    'const active = ref(true);', true),
  },
  'status-badge': {
    component: staticDemo('StatusBadgeDemo', () => h(StatusBadge, {label: 'آمادهٔ تحویل', tone: 'success'}, {icon: checkIcon})),
    code: sfc('StatusBadge', `<StatusBadge label="آمادهٔ تحویل" tone="success">
      <template #icon>
        <svg viewBox="0 0 16 16" width="16" height="16" focusable="false">
          <path d="m3 8 3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </svg>
      </template>
    </StatusBadge>`),
  },
  card: {
    component: staticDemo('CardDemo', () => h(BaftCard, {cardTitle: 'انبار مرکزی'}, {
      default: () => h('p', 'تحویل حضوری در نوبت صبح، از ساعت ۹ تا ۱۲.'),
    })),
    code: sfc('BaftCard', `<BaftCard card-title="انبار مرکزی">
      <p>تحویل حضوری در نوبت صبح، از ساعت ۹ تا ۱۲.</p>
    </BaftCard>`),
  },
  'action-card': {
    component: defineComponent({
      name: 'ActionCardDemo',
      setup() {
        const checked = ref(false);
        return () => local([
          h(ActionCard, {
            title: 'بررسی آمادگی سفارش', description: 'نتیجهٔ بررسی سه بستهٔ نمونه را در همین صفحه ببینید.',
            onActivate: () => { checked.value = true; },
          }),
          message(checked.value ? 'هر سه بسته آماده‌اند.' : 'هنوز بررسی انجام نشده است.'),
        ]);
      },
    }),
    code: sfc('ActionCard', `<ActionCard title="بررسی آمادگی سفارش"
      description="نتیجهٔ بررسی سه بستهٔ نمونه را در همین صفحه ببینید." @activate="checked = true" />
    <p role="status">{{ checked ? 'هر سه بسته آماده‌اند.' : 'هنوز بررسی انجام نشده است.' }}</p>`, 'const checked = ref(false);', true),
  },
  'stat-card': {
    component: staticDemo('StatCardDemo', () => h(StatCard, {title: 'سفارش‌های آمادهٔ تحویل', value: '۱۲', unit: 'سفارش'}, {
      default: () => h('p', {class: 'bf-support'}, 'نوبت بعدازظهر، انبار مرکزی تهران'),
    })),
    code: sfc('StatCard', `<StatCard title="سفارش‌های آمادهٔ تحویل" value="۱۲" unit="سفارش">
      <p class="bf-support">نوبت بعدازظهر، انبار مرکزی تهران</p>
    </StatCard>`),
  },
  chart: {
    component: defineComponent({
      name: 'ChartDemo',
      setup() {
        const kind = ref<BaftChartType>('column');
        const showTooltip = ref(true), interactive = ref(true), animated = ref(true);
        const lastPoint = ref<BaftChartPoint>();
        const controls = [[showTooltip, 'نمایش جزئیات با نشانگر'], [interactive, 'انتخاب نقطه'], [animated, 'انیمیشن']] as const;
        return () => local([h('div', {class: 'ref-docs-chart-example'}, [
          h('label', ['نوع نمودار', h('select', {class: 'bf-input', value: kind.value,
            onChange: (event: Event) => { kind.value = (event.target as HTMLSelectElement).value as BaftChartType; lastPoint.value = undefined; }},
          chartTypes.map(([value, label]) => h('option', {value}, label)))]),
          h('fieldset', {class: 'ref-docs-chart-controls'}, [h('legend', 'رفتار نمودار'),
            ...controls.map(([flag, label]) => h('label', [h('input', {type: 'checkbox', checked: flag.value,
              onChange: (event: Event) => { flag.value = (event.target as HTMLInputElement).checked; if (flag === interactive) lastPoint.value = undefined; }}), label])),
          ]),
          h(BaftChart, {label: ['pie', 'donut'].includes(kind.value) ? 'سهم هر ماه از سفارش‌های ثبت‌شده' : 'سفارش‌های نیمهٔ اول سال',
            description: 'دادهٔ آزمایشی · تعداد سفارش', categories: chartMonths, series: chartSeries, type: kind.value,
            showTooltip: showTooltip.value, interactive: interactive.value, animated: animated.value,
            onPointClick: (point: BaftChartPoint) => { lastPoint.value = point; }}),
          h('p', {class: 'ref-docs-chart-status', role: 'status'}, lastPoint.value
            ? ['آخرین نقطهٔ فعال‌شده: ', h('bdi', `${lastPoint.value.category} · ${lastPoint.value.series}: ${lastPoint.value.formattedValue}`)]
            : interactive.value ? 'برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید.' : 'انتخاب نقطه خاموش است.'),
        ])]);
      },
    }),
    code: sfc('BaftChart, type BaftChartPoint, type BaftChartType', `<label>
      نوع نمودار
      <select v-model="kind" class="bf-input" @change="lastPoint = undefined">
        <option v-for="[value, label] in types" :key="value" :value="value">{{ label }}</option>
      </select>
    </label>
    <fieldset>
      <legend>رفتار نمودار</legend>
      <label><input v-model="showTooltip" type="checkbox" /> نمایش جزئیات با نشانگر</label>
      <label><input v-model="interactive" type="checkbox" @change="lastPoint = undefined" /> انتخاب نقطه</label>
      <label><input v-model="animated" type="checkbox" /> انیمیشن</label>
    </fieldset>
    <BaftChart :label="kind === 'pie' || kind === 'donut' ? 'سهم هر ماه از سفارش‌های ثبت‌شده' : 'سفارش‌های نیمهٔ اول سال'"
      description="دادهٔ آزمایشی · تعداد سفارش" :categories="categories" :series="series" :type="kind"
      :show-tooltip="showTooltip" :interactive="interactive" :animated="animated" @point-click="lastPoint = $event" />
    <p role="status">
      <template v-if="lastPoint">آخرین نقطهٔ فعال‌شده: <bdi>{{ lastPoint.category }} · {{ lastPoint.series }}: {{ lastPoint.formattedValue }}</bdi></template>
      <template v-else-if="interactive">برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید.</template>
      <template v-else>انتخاب نقطه خاموش است.</template>
    </p>`,
      `const kind = ref<BaftChartType>('column');
const showTooltip = ref(true), interactive = ref(true), animated = ref(true);
const lastPoint = ref<BaftChartPoint>();
const types = ${JSON.stringify(chartTypes)};
const categories = ${JSON.stringify(chartMonths)};
const series = ${JSON.stringify(chartSeries, null, 2)};`, true),
  },
  'widget-shell': {
    component: defineComponent({
      name: 'WidgetShellDemo',
      setup() {
        const failed = ref(false);
        return () => local([h(WidgetShell, {
          title: 'گزارش ارسال', subtitle: 'انبار مرکزی تهران', state: failed.value ? 'error' : 'ready',
          description: 'گزارش نمونه در دسترس نیست.', onRetry: () => { failed.value = false; },
        }, {
          actions: () => h('button', {class: 'bf-button', 'data-variant': 'secondary', type: 'button',
            style: {justifySelf: 'start'}, onClick: () => { failed.value = !failed.value; }},
          failed.value ? 'نمایش گزارش' : 'شبیه‌سازی خطا'),
          default: () => h('p', '۳ بسته آمادهٔ تحویل هستند.'),
          footer: () => h('p', {class: 'bf-support'}, 'گزارش آزمایشی نوبت صبح'),
        })]);
      },
    }),
    code: sfc('WidgetShell', `<WidgetShell title="گزارش ارسال" subtitle="انبار مرکزی تهران"
      :state="failed ? 'error' : 'ready'" description="گزارش نمونه در دسترس نیست." @retry="failed = false">
      <template #actions>
        <button type="button" class="bf-button" data-variant="secondary" style="justify-self: start" @click="failed = !failed">
          {{ failed ? 'نمایش گزارش' : 'شبیه‌سازی خطا' }}
        </button>
      </template>
      <p>۳ بسته آمادهٔ تحویل هستند.</p>
      <template #footer><p class="bf-support">گزارش آزمایشی نوبت صبح</p></template>
    </WidgetShell>`, 'const failed = ref(false);', true),
  },
  accordion: {
    component: staticDemo('AccordionDemo', () => h(BaftAccordion, {label: 'جزئیات تحویل', items: details, defaultOpenIds: ['delivery']})),
    code: sfc('BaftAccordion', `<BaftAccordion label="جزئیات تحویل" :items="items" :default-open-ids="['delivery']" />`,
      `const items = ${JSON.stringify(details, null, 2)};`),
  },
  'record-details': {
    component: staticDemo('RecordDetailsDemo', () => h(BaftRecordDetails, {label: 'جزئیات سفارش', fields})),
    code: sfc('BaftRecordDetails', `<BaftRecordDetails label="جزئیات سفارش" :fields="fields" />`,
      `const fields = ${JSON.stringify(fields, null, 2)};`),
  },
  timeline: {
    component: staticDemo('TimelineDemo', () => h(BaftTimeline, {label: 'تاریخچهٔ سفارش', events})),
    code: sfc('BaftTimeline', `<BaftTimeline label="تاریخچهٔ سفارش" :events="events" />`,
      `const events = ${JSON.stringify(events, null, 2)};`),
  },
} satisfies Record<DisplayId, {component: ReturnType<typeof defineComponent>; code: string}>;
