import {bilingualDemos, demoLocale} from './bilingual';
import {pivotDivergingDemos} from './pivot-diverging';
import {cohortBumpDemos} from './cohort-bump';
import {newDisplayDemos} from './new-components';
import {compactDisplayDemos} from './compact-components';
import {moreDemo} from './controls-more';
import {carouselDemo} from './carousel-drawer';
import {passwordDiffDemos} from './password-diff';
import {fileListAvatarDemos} from './file-list-avatar-group';
import {rangeWaterfallDemos} from './range-waterfall';
import {comparisonChartDemos} from './comparison-charts';
import {contrastLollipopDemos} from './contrast-lollipop';
import {slopeChartDemo} from './sync-slope';
import {dumbbellChartDemo} from './inbox-dumbbell';
import {rangeBandChartDemo} from './outline-band';
import {distributionDemos} from './distribution';
import {discoveryDemos} from './discovery';
import {scheduleChartDemos} from './schedule-charts';
import {boardCalendarDemos} from './board-calendar';
import {checklistGaugeDemos} from './checklist-gauge';
import {agendaTreemapDemos} from './agenda-treemap';
import {candleOrgDemos} from './candle-org';
import {radarSankeyDemos} from './radar-sankey';
import {scheduleCalendarDemo} from './schedule-command';
import {searchRatingDemos} from './search-ratings';
import {defineComponent, h, ref, type VNode} from 'vue';
import {textDisplayDemos} from './text-display';
import {imageGalleryDemo} from './media';
import {imageCompareDemo} from './interaction-fields';
import {textHighlightDemo} from './selection-highlights';
import {
  ActionCard, BaftAccordion, BaftAvatar, BaftCapacityMeter, BaftCard, BaftChart, BaftChip, BaftCountBadge, BaftKeyHint, BaftDurationDisplay, BaftMetricChange,
  BaftRecordDetails, BaftTimeline, BaftHeatmap, BaftRating, StatCard, StatusBadge, WidgetShell,
} from '../../vue/display';
import type {BaftChartPoint, BaftChartType, BaftHeatmapCell} from '../../vue/display';
import type {CatalogComponent} from '../component-catalog';

const profileSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>
  <path fill="#1e40af" d="M0 0h48L0 48z"/>
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>
</svg>`;
const profileImage = `data:image/svg+xml,${encodeURIComponent(profileSvg)}`;

const translations = {
  'سارا احمدی': 'Sara Ahmadi',
  'نسترن رضایی': 'Nastaran Rezaei',
  'ارسال امروز': 'Shipping today',
  'زمان تحویل': 'Delivery time',
  'سه‌شنبه، ساعت ۹ تا ۱۲': 'Tuesday, 9 AM to noon',
  'نشانی تحویل': 'Delivery address',
  'تهران، انبار مرکزی': 'Tehran, Central Warehouse',
  'شناسهٔ سفارش': 'Order ID',
  'گیرنده': 'Recipient',
  'فروشگاه آبان': 'Aban Store',
  'مانده': 'Balance',
  'شمارهٔ پیگیری': 'Tracking number',
  'ثبت سفارش': 'Order placed',
  'ساعت ۸:۳۰': '8:30 AM',
  'آمادهٔ تحویل': 'Ready for pickup',
  'ساعت ۱۰:۰۰': '10:00 AM',
  'سه بسته به انبار ارسال منتقل شد.': 'Three packages were moved to the shipping warehouse.',
  'ستونی': 'Column',
  'میله‌ای افقی': 'Horizontal bar',
  'خطی': 'Line',
  'مساحتی': 'Area',
  'دایره‌ای': 'Pie',
  'دونات': 'Donut',
  'فروردین': 'Farvardin',
  'اردیبهشت': 'Ordibehesht',
  'خرداد': 'Khordad',
  'تیر': 'Tir',
  'مرداد': 'Mordad',
  'شهریور': 'Shahrivar',
  'ثبت‌شده': 'Placed',
  'ارسال‌شده': 'Shipped',
  'ذخیرهٔ سفارش': 'Save order',
  'فضای اشغال‌شدهٔ انبار (پالت)': 'Warehouse space used (pallets)',
  'سارا عکس نمایه ندارد. برای دیدن مسئولیت نسترن در تیم ارسال، تصویر او را انتخاب کنید.': 'Sara has no profile picture. Select Nastaran’s avatar to see what she does on the shipping team.',
  'پشتیبانی سفارش‌ها': 'Order support',
  'نمایش مسئولیت': 'View team role',
  'زمان تحویل سفارش‌های آمادهٔ فروشگاه آبان را با پیک شیفت عصر هماهنگ می‌کند.': 'coordinates pickup times for Aban Store orders with the afternoon courier.',
  'اعلان‌های خوانده‌نشده:': 'Unread notifications:',
  'فیلترها:': 'Filters:',
  'انبار تهران': 'Tehran Warehouse',
  'بازنشانی فیلترها': 'Reset filters',
  'انبار مرکزی': 'Central Warehouse',
  'تحویل حضوری در نوبت صبح، از ساعت ۹ تا ۱۲.': 'Pickup is available from 9 AM to noon.',
  'بررسی آمادگی سفارش': 'Check order readiness',
  'نتیجهٔ بررسی سه بستهٔ نمونه را در همین صفحه ببینید.': 'Check whether the three sample packages are ready.',
  'هر سه بسته آماده‌اند.': 'All three packages are ready.',
  'هنوز بررسی انجام نشده است.': 'The packages have not been checked yet.',
  'سفارش‌های آمادهٔ تحویل': 'Orders ready for pickup',
  '۱۲': '12',
  'سفارش': 'orders',
  'نوبت بعدازظهر، انبار مرکزی تهران': 'Afternoon shift, Tehran Central Warehouse',
  'نمایش جزئیات با نشانگر': 'Show tooltips',
  'انتخاب نقطه': 'Select data points',
  'انیمیشن': 'Animation',
  'نوع نمودار': 'Chart type',
  'رفتار نمودار': 'Chart behavior',
  'سهم هر ماه از سفارش‌های ثبت‌شده': 'Share of orders placed by month',
  'سفارش‌های نیمهٔ اول سال': 'Orders in the first half of the year',
  'دادهٔ آزمایشی · تعداد سفارش': 'Sample data · Order count',
  'آخرین نقطهٔ فعال‌شده:': 'Last point selected:',
  'برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید.': 'Tap or click a point, or press Tab to focus it and Enter to select it.',
  'انتخاب نقطه خاموش است.': 'Point selection is off.',
  'گزارش ارسال': 'Shipping report',
  'انبار مرکزی تهران': 'Tehran Central Warehouse',
  'گزارش نمونه در دسترس نیست.': 'The sample report is unavailable.',
  'نمایش گزارش': 'Show report',
  'شبیه‌سازی خطا': 'Simulate error',
  '۳ بسته آمادهٔ تحویل هستند.': 'Three packages are ready for pickup.',
  'گزارش آزمایشی نوبت صبح': 'Sample morning shift report',
  'جزئیات تحویل': 'Delivery details',
  'جزئیات سفارش': 'Order details',
  'تاریخچهٔ سفارش': 'Order history',
};

export const demos = bilingualDemos(english => {
  const {t, lang, dir} = demoLocale(english, translations);
  const chord = ['Ctrl', 'S'];
  const supportName = t('سارا احمدی');
  const memberName = t('نسترن رضایی');
  const avatarHint = t('سارا عکس نمایه ندارد. برای دیدن مسئولیت نسترن در تیم ارسال، تصویر او را انتخاب کنید.');
  const memberRole = t('زمان تحویل سفارش‌های آمادهٔ فروشگاه آبان را با پیک شیفت عصر هماهنگ می‌کند.');
  const chip = t('ارسال امروز');
  const chipLocale = english ? 'en' : undefined;
  const chipLocaleAttr = chipLocale ? ` locale="${chipLocale}"` : '';
  const details = [
    {id: 'delivery', label: t('زمان تحویل'), content: t('سه‌شنبه، ساعت ۹ تا ۱۲')},
    {id: 'address', label: t('نشانی تحویل'), content: t('تهران، انبار مرکزی')},
  ];
  const fields = [
    {label: t('شناسهٔ سفارش'), value: 'BAFT-1042'},
    {label: t('گیرنده'), value: t('فروشگاه آبان')},
    {label: t('مانده'), value: 0},
    {label: t('شمارهٔ پیگیری'), value: null},
  ];
  const events = [
    {id: 'registered', title: t('ثبت سفارش'), dateTime: '2026-03-24T08:30:00+03:30', timeLabel: t('ساعت ۸:۳۰')},
    {id: 'packed', title: t('آمادهٔ تحویل'), dateTime: '2026-03-24T10:00:00+03:30', timeLabel: t('ساعت ۱۰:۰۰'), description: t('سه بسته به انبار ارسال منتقل شد.')},
  ];
  const chartTypes = [
    ['column', t('ستونی')], ['bar', t('میله‌ای افقی')], ['line', t('خطی')], ['area', t('مساحتی')],
    ['stacked-column', english ? 'Stacked column' : 'ستونی انباشته'],
    ['stacked-bar', english ? 'Stacked horizontal bar' : 'میله‌ای افقی انباشته'],
    ['step', english ? 'Step line' : 'خطی پله‌ای'], ['pie', t('دایره‌ای')], ['donut', t('دونات')],
  ] as const;
  const chartMonths = [t('فروردین'), t('اردیبهشت'), t('خرداد'), t('تیر'), t('مرداد'), t('شهریور')];
  const chartSeries = [
    {label: t('ثبت‌شده'), values: [24, 32, 28, 41, 36, 48]},
    {label: t('ارسال‌شده'), values: [18, 23, 25, 31, 29, 42]},
  ];
  const stackedSeries = [
    {label: english ? 'Shipped' : 'ارسال‌شده', values: [18, 23, 25, 31, 29, 42]},
    {label: english ? 'Pending' : 'در انتظار ارسال', values: [6, 9, 3, 10, 7, 6]},
  ];
  const local = (children: VNode[]) => h('div', {dir, lang}, children);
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
  <div dir="${dir}" lang="${lang}">
    ${template}
  </div>
</template>`;
  }

  type DisplayId = Extract<CatalogComponent, {category: 'display'}>['id'];

  return {
    ...textDisplayDemos(english),
    'image-gallery': imageGalleryDemo(english),
    'image-compare': imageCompareDemo(english),
    'text-highlight': textHighlightDemo(english),
    'diff-viewer': passwordDiffDemos(english)['diff-viewer'],
    'avatar-group': fileListAvatarDemos(english)['avatar-group'],
    ...newDisplayDemos(english),
    ...compactDisplayDemos(english),
    tooltip: moreDemo('tooltip', english),
    'key-hint': {
      component: staticDemo('KeyHintDemo', () => h(BaftKeyHint, {label: t('ذخیرهٔ سفارش'), keys: chord})),
      code: t(sfc('BaftKeyHint', `<BaftKeyHint label="ذخیرهٔ سفارش" :keys="['Ctrl', 'S']" />`)),
    },
    'capacity-meter': {
      component: staticDemo('CapacityMeterDemo', () => h(BaftCapacityMeter, {label: t('فضای اشغال‌شدهٔ انبار (پالت)'), value: 68, max: 80})),
      code: t(sfc('BaftCapacityMeter', `<BaftCapacityMeter label="فضای اشغال‌شدهٔ انبار (پالت)" :value="68" :max="80" />`)),
    },
    'duration-display': {
      component: staticDemo('DurationDisplayDemo', () => h(BaftDurationDisplay, {seconds: 3725, locale: lang})),
      code: sfc('BaftDurationDisplay', `<BaftDurationDisplay :seconds="3725" locale="${lang}" />`),
    },
    ...contrastLollipopDemos(english),
    'slope-chart': slopeChartDemo(english),
    'dumbbell-chart': dumbbellChartDemo(english),
    'range-band-chart': rangeBandChartDemo(english),
    avatar: {
      component: defineComponent({
        name: 'AvatarDemo',
        setup() {
          const shown = ref(false);
          return () => h('div', {dir, lang, 'data-example': 'avatar'}, [
            h('p', avatarHint),
            h('div', {class: 'avatar-member'}, [
              h(BaftAvatar, {name: supportName}), h('span', `${supportName} — ${t('پشتیبانی سفارش‌ها')}`),
            ]),
            h('div', {class: 'avatar-member'}, [
              h(BaftAvatar, {name: memberName, imageUrl: profileImage, onAvatarClick: () => { shown.value = true; }}),
              h('span', `${memberName} — ${t('نمایش مسئولیت')}`),
            ]),
            h('p', {role: 'status', 'data-example-status': 'avatar-profile'}, shown.value ? `${memberName} ${memberRole}` : ''),
          ]);
        },
      }),
      code: sfc('BaftAvatar', `<div data-example="avatar">
      <p>${avatarHint}</p>
      <div class="avatar-member">
        <BaftAvatar name="${supportName}" />
        <span>${supportName} — ${t('پشتیبانی سفارش‌ها')}</span>
      </div>
      <div class="avatar-member">
        <BaftAvatar :name="memberName" :image-url="profileImage" @avatar-click="shown = true" />
        <span>{{ memberName }} — ${t('نمایش مسئولیت')}</span>
      </div>
      <p role="status" data-example-status="avatar-profile"><template v-if="shown">{{ memberName }} ${memberRole}</template></p>
    </div>`, `const shown = ref(false);
const memberName = '${memberName}';
const profileImage = 'data:image/svg+xml,' + encodeURIComponent(\`${profileSvg}\`);`, true),
    },
    'count-badge': {
      component: staticDemo('CountBadgeDemo', () => h('p', [t('اعلان‌های خوانده‌نشده: '), h(BaftCountBadge, {count: 123})])),
      code: t(sfc('BaftCountBadge', `<p>اعلان‌های خوانده‌نشده: <BaftCountBadge :count="123" /></p>`)),
    },
    chip: {
      component: defineComponent({
        name: 'ChipDemo',
        setup() {
          const active = ref(true);
          return () => local([
            h('p', [t('فیلترها: '), h(BaftChip, {locale: chipLocale, text: t('انبار تهران'), tone: 'secondary', appearance: 'outlined'}), ' ',
              active.value ? h(BaftChip, {locale: chipLocale, text: chip, onRemove: () => { active.value = false; }}) : null]),
            h('button', {class: 'bf-button', 'data-variant': 'secondary', type: 'button',
              onClick: () => { active.value = true; }}, t('بازنشانی فیلترها')),
          ]);
        },
      }),
      code: t(sfc('BaftChip', `<p>
      فیلترها:
      <BaftChip${chipLocaleAttr} text="انبار تهران" tone="secondary" appearance="outlined" />
      <BaftChip v-if="active"${chipLocaleAttr} text="${chip}" @remove="active = false" />
    </p>
    <button type="button" class="bf-button" data-variant="secondary" @click="active = true">بازنشانی فیلترها</button>`,
      'const active = ref(true);', true)),
    },
    'status-badge': {
      component: staticDemo('StatusBadgeDemo', () => h(StatusBadge, {label: t('آمادهٔ تحویل'), tone: 'success'}, {icon: checkIcon})),
      code: t(sfc('StatusBadge', `<StatusBadge label="آمادهٔ تحویل" tone="success">
      <template #icon>
        <svg viewBox="0 0 16 16" width="16" height="16" focusable="false">
          <path d="m3 8 3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </svg>
      </template>
    </StatusBadge>`)),
    },
    card: {
      component: staticDemo('CardDemo', () => h(BaftCard, {cardTitle: t('انبار مرکزی')}, {
        default: () => h('p', t('تحویل حضوری در نوبت صبح، از ساعت ۹ تا ۱۲.')),
      })),
      code: t(sfc('BaftCard', `<BaftCard card-title="انبار مرکزی">
      <p>تحویل حضوری در نوبت صبح، از ساعت ۹ تا ۱۲.</p>
    </BaftCard>`)),
    },
    'action-card': {
      component: defineComponent({
        name: 'ActionCardDemo',
        setup() {
          const checked = ref(false);
          return () => local([
            h(ActionCard, {
              title: t('بررسی آمادگی سفارش'), description: t('نتیجهٔ بررسی سه بستهٔ نمونه را در همین صفحه ببینید.'),
              onActivate: () => { checked.value = true; },
            }),
            message(checked.value ? t('هر سه بسته آماده‌اند.') : t('هنوز بررسی انجام نشده است.')),
          ]);
        },
      }),
      code: t(sfc('ActionCard', `<ActionCard title="بررسی آمادگی سفارش"
      description="نتیجهٔ بررسی سه بستهٔ نمونه را در همین صفحه ببینید." @activate="checked = true" />
    <p role="status">{{ checked ? 'هر سه بسته آماده‌اند.' : 'هنوز بررسی انجام نشده است.' }}</p>`, 'const checked = ref(false);', true)),
    },
    'stat-card': {
      component: staticDemo('StatCardDemo', () => h(StatCard, {title: t('سفارش‌های آمادهٔ تحویل'), value: t('۱۲'), unit: t('سفارش')}, {
        default: () => h('p', {class: 'bf-support'}, t('نوبت بعدازظهر، انبار مرکزی تهران')),
      })),
      code: t(sfc('StatCard', `<StatCard title="سفارش‌های آمادهٔ تحویل" value="۱۲" unit="سفارش">
      <p class="bf-support">نوبت بعدازظهر، انبار مرکزی تهران</p>
    </StatCard>`)),
    },
    'metric-change': {
      component: staticDemo('MetricChangeDemo', () => h(BaftMetricChange, {value: 112, previous: 100, locale: lang,
        caption: english ? 'Compared with last month' : 'نسبت به ماه قبل'})),
      code: sfc('BaftMetricChange', `<BaftMetricChange :value="112" :previous="100" locale="${lang}" caption="${english ? 'Compared with last month' : 'نسبت به ماه قبل'}" />`),
    },
    'waterfall-chart': rangeWaterfallDemos(english)['waterfall-chart'],
    'funnel-chart': comparisonChartDemos(english)['funnel-chart'],
    'bullet-chart': comparisonChartDemos(english)['bullet-chart'],
    'diverging-bar-chart': pivotDivergingDemos(english)['diverging-bar-chart'],
    'bump-chart': cohortBumpDemos(english)['bump-chart'],
    'histogram-chart': distributionDemos(english)['histogram-chart'],
    'rating-distribution': searchRatingDemos(english)['rating-distribution'],
    'box-plot': distributionDemos(english)['box-plot'],
    'scatter-plot': discoveryDemos(english)['scatter-plot'],
    'pareto-chart': scheduleChartDemos(english)['pareto-chart'],
    'gantt-chart': scheduleChartDemos(english)['gantt-chart'],
    'calendar-heatmap': boardCalendarDemos(english)['calendar-heatmap'],
    'gauge-chart': checklistGaugeDemos(english)['gauge-chart'],
    treemap: agendaTreemapDemos(english).treemap,
    agenda: agendaTreemapDemos(english).agenda,
  'schedule-calendar': scheduleCalendarDemo(english),
    'candlestick-chart': candleOrgDemos(english)['candlestick-chart'],
    'org-chart': candleOrgDemos(english)['org-chart'],
    'radar-chart': radarSankeyDemos(english)['radar-chart'],
    'sankey-chart': radarSankeyDemos(english)['sankey-chart'],
    'comparison-table': discoveryDemos(english)['comparison-table'],
    chart: {
      component: defineComponent({
        name: 'ChartDemo',
        setup() {
          const kind = ref<BaftChartType>('column');
          const showTooltip = ref(true), interactive = ref(true), animated = ref(true);
          const lastPoint = ref<BaftChartPoint>();
          const controls = [[showTooltip, t('نمایش جزئیات با نشانگر')], [interactive, t('انتخاب نقطه')], [animated, t('انیمیشن')]] as const;
          return () => local([h('div', {class: 'ref-docs-chart-example'}, [
            h('label', [t('نوع نمودار'), h('select', {class: 'bf-input', value: kind.value,
              onChange: (event: Event) => { kind.value = (event.target as HTMLSelectElement).value as BaftChartType; lastPoint.value = undefined; }},
            chartTypes.map(([value, label]) => h('option', {value}, label)))]),
            h('fieldset', {class: 'ref-docs-chart-controls'}, [h('legend', t('رفتار نمودار')),
              ...controls.map(([flag, label]) => h('label', [h('input', {type: 'checkbox', checked: flag.value,
                onChange: (event: Event) => { flag.value = (event.target as HTMLInputElement).checked; if (flag === interactive) lastPoint.value = undefined; }}), label])),
            ]),
            h(BaftChart, {label: ['pie', 'donut'].includes(kind.value) ? t('سهم هر ماه از سفارش‌های ثبت‌شده') : t('سفارش‌های نیمهٔ اول سال'),
              description: t('دادهٔ آزمایشی · تعداد سفارش'), locale: english ? 'en-US' : undefined, categories: chartMonths,
              series: kind.value === 'stacked-column' || kind.value === 'stacked-bar' ? stackedSeries : chartSeries, type: kind.value,
              showTooltip: showTooltip.value, interactive: interactive.value, animated: animated.value,
              onPointClick: (point: BaftChartPoint) => { lastPoint.value = point; }}),
            h('p', {class: 'ref-docs-chart-status', role: 'status'}, lastPoint.value
              ? [t('آخرین نقطهٔ فعال‌شده: '), h('bdi', `${lastPoint.value.category} · ${lastPoint.value.series}: ${lastPoint.value.formattedValue}`)]
              : interactive.value ? t('برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید.') : t('انتخاب نقطه خاموش است.')),
          ])]);
        },
      }),
      code: t(sfc('BaftChart, type BaftChartPoint, type BaftChartType', `<label>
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
      description="دادهٔ آزمایشی · تعداد سفارش"${english ? ' locale="en-US"' : ''} :categories="categories"
      :series="kind === 'stacked-column' || kind === 'stacked-bar' ? stackedSeries : series" :type="kind"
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
const series = ${JSON.stringify(chartSeries, null, 2)};
const stackedSeries = ${JSON.stringify(stackedSeries, null, 2)};`, true)),
    },
    'widget-shell': {
      component: defineComponent({
        name: 'WidgetShellDemo',
        setup() {
          const failed = ref(false);
          return () => local([h(WidgetShell, {
            title: t('گزارش ارسال'), subtitle: t('انبار مرکزی تهران'), state: failed.value ? 'error' : 'ready',
            stateTitle: english ? 'Report unavailable' : undefined, retryLabel: english ? 'Try again' : undefined,
            description: t('گزارش نمونه در دسترس نیست.'), onRetry: () => { failed.value = false; },
          }, {
            actions: () => h('button', {class: 'bf-button', 'data-variant': 'secondary', type: 'button',
              style: {justifySelf: 'start'}, onClick: () => { failed.value = !failed.value; }},
            failed.value ? t('نمایش گزارش') : t('شبیه‌سازی خطا')),
            default: () => h('p', t('۳ بسته آمادهٔ تحویل هستند.')),
            footer: () => h('p', {class: 'bf-support'}, t('گزارش آزمایشی نوبت صبح')),
          })]);
        },
      }),
      code: t(sfc('WidgetShell', `<WidgetShell title="گزارش ارسال" subtitle="انبار مرکزی تهران"
      :state="failed ? 'error' : 'ready'" description="گزارش نمونه در دسترس نیست."${english ? ' state-title="Report unavailable" retry-label="Try again"' : ''} @retry="failed = false">
      <template #actions>
        <button type="button" class="bf-button" data-variant="secondary" style="justify-self: start" @click="failed = !failed">
          {{ failed ? 'نمایش گزارش' : 'شبیه‌سازی خطا' }}
        </button>
      </template>
      <p>۳ بسته آمادهٔ تحویل هستند.</p>
      <template #footer><p class="bf-support">گزارش آزمایشی نوبت صبح</p></template>
    </WidgetShell>`, 'const failed = ref(false);', true)),
    },
    accordion: {
      component: staticDemo('AccordionDemo', () => h(BaftAccordion, {label: t('جزئیات تحویل'), items: details, defaultOpenIds: ['delivery']})),
      code: t(sfc('BaftAccordion', `<BaftAccordion label="جزئیات تحویل" :items="items" :default-open-ids="['delivery']" />`,
        `const items = ${JSON.stringify(details, null, 2)};`)),
    },
    heatmap: {
      component: defineComponent({name: 'HeatmapDemo', setup() {
        const cell = ref<BaftHeatmapCell>();
        return () => h('div', {dir, lang, 'data-example': 'heatmap'}, [
          h(BaftHeatmap, {label: english ? 'Orders by shift' : 'سفارش‌ها بر اساس نوبت', locale: lang,
            columns: english ? ['Saturday', 'Sunday', 'Monday', 'Tuesday'] : ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه'],
            rows: [{label: english ? 'Morning' : 'صبح', values: [4, 8, 12, 7]}, {label: english ? 'Evening' : 'عصر', values: [9, 5, null, 15]}],
            interactive: true, onCellClick: (point: BaftHeatmapCell) => { cell.value = point; }}),
          h('p', {role: 'status'}, cell.value ? `${cell.value.row} · ${cell.value.column}: ${cell.value.formattedValue}`
            : english ? 'Select a cell.' : 'یک خانه را انتخاب کنید.'),
        ]);
      }}),
      code: sfc('BaftHeatmap, type BaftHeatmapCell', `<BaftHeatmap label="${english ? 'Orders by shift' : 'سفارش‌ها بر اساس نوبت'}" locale="${lang}"
      :columns="columns" :rows="rows" interactive @cell-click="cell = $event" />
    <p role="status">{{ cell ? cell.row + ' · ' + cell.column + ': ' + cell.formattedValue : '${english ? 'Select a cell.' : 'یک خانه را انتخاب کنید.'}' }}</p>`,
        `const columns = ${JSON.stringify(english ? ['Saturday', 'Sunday', 'Monday', 'Tuesday'] : ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه'])};
const rows = ${JSON.stringify([{label: english ? 'Morning' : 'صبح', values: [4, 8, 12, 7]}, {label: english ? 'Evening' : 'عصر', values: [9, 5, null, 15]}])};
const cell = ref<BaftHeatmapCell>();`, true),
    },
    rating: {
      component: defineComponent({name: 'RatingDemo', setup() {
        const value = ref(4);
        return () => h('div', {dir, lang, 'data-example': 'rating'}, [h(BaftRating, {
          label: english ? 'Delivery rating' : 'امتیاز تحویل', locale: lang, value: value.value,
          'onUpdate:value': (next: number) => { value.value = next; },
        })]);
      }}),
      code: sfc('BaftRating', `<BaftRating label="${english ? 'Delivery rating' : 'امتیاز تحویل'}" locale="${lang}" v-model:value="value" />`,
        'const value = ref(4);', true),
    },
    carousel: carouselDemo(english),
    'record-details': {
      component: staticDemo('RecordDetailsDemo', () => h(BaftRecordDetails, {label: t('جزئیات سفارش'), fields, missingValue: english ? 'Not available' : undefined})),
      code: t(sfc('BaftRecordDetails', `<BaftRecordDetails label="جزئیات سفارش"${english ? ' missing-value="Not available"' : ''} :fields="fields" />`,
        `const fields = ${JSON.stringify(fields, null, 2)};`)),
    },
    timeline: {
      component: staticDemo('TimelineDemo', () => h(BaftTimeline, {label: t('تاریخچهٔ سفارش'), events})),
      code: t(sfc('BaftTimeline', `<BaftTimeline label="تاریخچهٔ سفارش" :events="events" />`,
        `const events = ${JSON.stringify(events, null, 2)};`)),
    },
  } satisfies Record<DisplayId, {component: ReturnType<typeof defineComponent>; code: string}>;
});
