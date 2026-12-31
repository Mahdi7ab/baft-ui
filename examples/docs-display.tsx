import type {ComponentType} from 'react';
import {imageGalleryGuide} from './docs-media';
import {imageCompareGuide} from './docs-interaction-fields';
import {textHighlightGuide} from './docs-selection-highlights';
import {durationDisplayGuide, metricChangeGuide} from './docs-metric-duration';
import {colorContrastGuide, lollipopChartGuide} from './docs-contrast-lollipop';
import {slopeChartGuide} from './docs-sync-slope';
import {dumbbellChartGuide} from './docs-inbox-dumbbell';
import {rangeBandChartGuide} from './docs-outline-band';
import {relativeTimeGuide, expandableTextGuide} from './docs-text-display';
import {waterfallChartGuide} from './docs-range-waterfall';
import {funnelChartGuide, bulletChartGuide} from './docs-comparison-charts';
import {histogramGuide, boxPlotGuide} from './docs-distribution';
import {scatterPlotGuide, comparisonTableGuide} from './docs-discovery';
import {paretoGuide, ganttGuide} from './docs-schedule-charts';
import {calendarHeatmapGuide} from './docs-board-calendar';
import {divergingGuide} from './docs-pivot-diverging';
import {bumpGuide} from './docs-cohort-bump';
import {gaugeGuide} from './docs-checklist-gauge';
import {agendaGuide, treemapGuide} from './docs-agenda-treemap';
import {candlestickGuide, orgChartGuide} from './docs-candle-org';
import {radarGuide, sankeyGuide} from './docs-radar-sankey';
import {scheduleGuide} from './docs-schedule-command';
import {ratingDistributionGuide} from './docs-search-ratings';
import {carouselGuide} from './docs-carousel-drawer';
import {diffViewerGuide} from './docs-password-diff';
import {avatarGroupGuide} from './docs-file-list-avatar-group';
import {newDisplayGuides} from './docs-new-components';
import {compactDisplayGuides} from './docs-compact-components';
import {moreGuides} from './docs-more';
import type {CatalogComponent} from './component-catalog';
import {DocsComponentGuide, type ComponentGuide} from './docs-component-guide';
import {KeyHintDemo} from './docs-display/key-hint';
import KeyHintReact from './docs-display/key-hint.tsx?raw';
import KeyHintAngular from './docs-display/key-hint.component.ts?raw';
import {KeyHintDemo as KeyHintEnglishDemo} from './docs-display/key-hint.en';
import KeyHintEnglishReact from './docs-display/key-hint.en.tsx?raw';
import KeyHintEnglishAngular from './docs-display/key-hint.en.component.ts?raw';
import {CapacityMeterDemo} from './docs-display/capacity-meter';
import CapacityMeterReact from './docs-display/capacity-meter.tsx?raw';
import CapacityMeterAngular from './docs-display/capacity-meter.component.ts?raw';
import {CapacityMeterDemo as CapacityMeterEnglishDemo} from './docs-display/capacity-meter.en';
import CapacityMeterEnglishReact from './docs-display/capacity-meter.en.tsx?raw';
import CapacityMeterEnglishAngular from './docs-display/capacity-meter.en.component.ts?raw';
import {AvatarDemo} from './docs-display/avatar';
import AvatarReact from './docs-display/avatar.tsx?raw';
import AvatarAngular from './docs-display/avatar.component.ts?raw';
import {AvatarDemo as AvatarEnglishDemo} from './docs-display/avatar.en';
import AvatarEnglishReact from './docs-display/avatar.en.tsx?raw';
import AvatarEnglishAngular from './docs-display/avatar.en.component.ts?raw';
import {CountBadgeDemo} from './docs-display/count-badge';
import CountBadgeReact from './docs-display/count-badge.tsx?raw';
import CountBadgeAngular from './docs-display/count-badge.component.ts?raw';
import {CountBadgeDemo as CountBadgeEnglishDemo} from './docs-display/count-badge.en';
import CountBadgeEnglishReact from './docs-display/count-badge.en.tsx?raw';
import CountBadgeEnglishAngular from './docs-display/count-badge.en.component.ts?raw';
import {ChipDemo} from './docs-display/chip';
import ChipReact from './docs-display/chip.tsx?raw';
import ChipAngular from './docs-display/chip.component.ts?raw';
import {ChipDemo as ChipEnglishDemo} from './docs-display/chip.en';
import ChipEnglishReact from './docs-display/chip.en.tsx?raw';
import ChipEnglishAngular from './docs-display/chip.en.component.ts?raw';
import {StatusBadgeDemo} from './docs-display/status-badge';
import StatusBadgeReact from './docs-display/status-badge.tsx?raw';
import StatusBadgeAngular from './docs-display/status-badge.component.ts?raw';
import {StatusBadgeDemo as StatusBadgeEnglishDemo} from './docs-display/status-badge.en';
import StatusBadgeEnglishReact from './docs-display/status-badge.en.tsx?raw';
import StatusBadgeEnglishAngular from './docs-display/status-badge.en.component.ts?raw';
import {CardDemo} from './docs-display/card';
import CardReact from './docs-display/card.tsx?raw';
import CardAngular from './docs-display/card.component.ts?raw';
import {CardDemo as CardEnglishDemo} from './docs-display/card.en';
import CardEnglishReact from './docs-display/card.en.tsx?raw';
import CardEnglishAngular from './docs-display/card.en.component.ts?raw';
import {ActionCardDemo} from './docs-display/action-card';
import ActionCardReact from './docs-display/action-card.tsx?raw';
import ActionCardAngular from './docs-display/action-card.component.ts?raw';
import {ActionCardDemo as ActionCardEnglishDemo} from './docs-display/action-card.en';
import ActionCardEnglishReact from './docs-display/action-card.en.tsx?raw';
import ActionCardEnglishAngular from './docs-display/action-card.en.component.ts?raw';
import {StatCardDemo} from './docs-display/stat-card';
import StatCardReact from './docs-display/stat-card.tsx?raw';
import StatCardAngular from './docs-display/stat-card.component.ts?raw';
import {StatCardDemo as StatCardEnglishDemo} from './docs-display/stat-card.en';
import StatCardEnglishReact from './docs-display/stat-card.en.tsx?raw';
import StatCardEnglishAngular from './docs-display/stat-card.en.component.ts?raw';
import {ChartDemo} from './docs-display/chart';
import ChartReact from './docs-display/chart.tsx?raw';
import ChartAngular from './docs-display/chart.component.ts?raw';
import {ChartDemo as ChartEnglishDemo} from './docs-display/chart.en';
import ChartEnglishReact from './docs-display/chart.en.tsx?raw';
import ChartEnglishAngular from './docs-display/chart.en.component.ts?raw';
import {HeatmapDemo} from './docs-display/heatmap';
import HeatmapReact from './docs-display/heatmap.tsx?raw';
import HeatmapAngular from './docs-display/heatmap.component.ts?raw';
import {HeatmapDemo as HeatmapEnglishDemo} from './docs-display/heatmap.en';
import HeatmapEnglishReact from './docs-display/heatmap.en.tsx?raw';
import HeatmapEnglishAngular from './docs-display/heatmap.en.component.ts?raw';
import {RatingDemo} from './docs-display/rating';
import RatingReact from './docs-display/rating.tsx?raw';
import RatingAngular from './docs-display/rating.component.ts?raw';
import {RatingDemo as RatingEnglishDemo} from './docs-display/rating.en';
import RatingEnglishReact from './docs-display/rating.en.tsx?raw';
import RatingEnglishAngular from './docs-display/rating.en.component.ts?raw';
import {WidgetShellDemo} from './docs-display/widget-shell';
import WidgetShellReact from './docs-display/widget-shell.tsx?raw';
import WidgetShellAngular from './docs-display/widget-shell.component.ts?raw';
import {WidgetShellDemo as WidgetShellEnglishDemo} from './docs-display/widget-shell.en';
import WidgetShellEnglishReact from './docs-display/widget-shell.en.tsx?raw';
import WidgetShellEnglishAngular from './docs-display/widget-shell.en.component.ts?raw';
import {AccordionDemo} from './docs-display/accordion';
import AccordionReact from './docs-display/accordion.tsx?raw';
import AccordionAngular from './docs-display/accordion.component.ts?raw';
import {AccordionDemo as AccordionEnglishDemo} from './docs-display/accordion.en';
import AccordionEnglishReact from './docs-display/accordion.en.tsx?raw';
import AccordionEnglishAngular from './docs-display/accordion.en.component.ts?raw';
import {RecordDetailsDemo} from './docs-display/record-details';
import RecordDetailsReact from './docs-display/record-details.tsx?raw';
import RecordDetailsAngular from './docs-display/record-details.component.ts?raw';
import {RecordDetailsDemo as RecordDetailsEnglishDemo} from './docs-display/record-details.en';
import RecordDetailsEnglishReact from './docs-display/record-details.en.tsx?raw';
import RecordDetailsEnglishAngular from './docs-display/record-details.en.component.ts?raw';
import {TimelineDemo} from './docs-display/timeline';
import TimelineReact from './docs-display/timeline.tsx?raw';
import TimelineAngular from './docs-display/timeline.component.ts?raw';
import {TimelineDemo as TimelineEnglishDemo} from './docs-display/timeline.en';
import TimelineEnglishReact from './docs-display/timeline.en.tsx?raw';
import TimelineEnglishAngular from './docs-display/timeline.en.component.ts?raw';

type DisplayGuideId = Extract<CatalogComponent, {category: 'display'}>['id'];

function example(Preview: ComponentType, react: string, angular: string): ComponentGuide['example']['english'] {
  return {
    preview: <div className="ref-docs-display-example"><Preview /></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}],
  };
}

const guides = {
  'duration-display': durationDisplayGuide, 'metric-change': metricChangeGuide,
  'color-contrast': colorContrastGuide, 'lollipop-chart': lollipopChartGuide,
  'slope-chart': slopeChartGuide,
  'dumbbell-chart': dumbbellChartGuide,
  'range-band-chart': rangeBandChartGuide,
  'image-gallery': imageGalleryGuide,
  'image-compare': imageCompareGuide,
  'text-highlight': textHighlightGuide,
  'relative-time': relativeTimeGuide, 'expandable-text': expandableTextGuide,
  'rating-distribution': ratingDistributionGuide,
  'funnel-chart': funnelChartGuide, 'bullet-chart': bulletChartGuide,
  'diverging-bar-chart': divergingGuide,
  'bump-chart': bumpGuide,
  'histogram-chart': histogramGuide, 'box-plot': boxPlotGuide,
  'scatter-plot': scatterPlotGuide, 'comparison-table': comparisonTableGuide,
  'pareto-chart': paretoGuide, 'gantt-chart': ganttGuide,
  'calendar-heatmap': calendarHeatmapGuide,
  'gauge-chart': gaugeGuide,
  'treemap': treemapGuide,
  'agenda': agendaGuide,
  'schedule-calendar': scheduleGuide,
  'candlestick-chart': candlestickGuide,
  'org-chart': orgChartGuide,
  'radar-chart': radarGuide,
  'sankey-chart': sankeyGuide,
  'waterfall-chart': waterfallChartGuide,
  'avatar-group': avatarGroupGuide,
  'diff-viewer': diffViewerGuide,
  ...compactDisplayGuides,
  ...newDisplayGuides,
  tooltip: moreGuides.tooltip,
  'key-hint': {
    usage: 'ترکیب کلیدهای یک فرمان را کنار نام همان فرمان نشان دهید. راهنمای کلید فقط برای نمایش است؛ تعریف میان‌بر و اجرای فرمان بر عهدهٔ برنامه است.',
    example: {
      ...example(KeyHintDemo, KeyHintReact, KeyHintAngular),
      english: example(KeyHintEnglishDemo, KeyHintEnglishReact, KeyHintEnglishAngular),
    },
    api: [
      {name: 'label / keys', values: 'string / readonly string[]',
        description: 'نام فرمان و کلیدهای آن را به ترتیب بدهید. ترتیب کلیدها در متن راست‌به‌چپ هم از چپ به راست باقی می‌ماند.',
        descriptionEn: 'Provide the command name and its keys in order. The keys stay in left-to-right order even in right-to-left text.'},
    ],
    accessibility: <>نام فرمان را با متن مشخص کنید و کلیدها را با نام آشنا بنویسید. راهنما دکمه نیست و به ترتیب فوکوس یا رفتار صفحه‌کلید چیزی اضافه نمی‌کند.</>,
  },
  'capacity-meter': {
    usage: 'از نشانگر ظرفیت برای نمایش مقدار استفاده‌شده در یک بازهٔ معلوم استفاده کنید، نه برای پیشرفت یک عملیات در حال اجرا.',
    example: {
      ...example(CapacityMeterDemo, CapacityMeterReact, CapacityMeterAngular),
      english: example(CapacityMeterEnglishDemo, CapacityMeterEnglishReact, CapacityMeterEnglishAngular),
    },
    api: [
      {name: 'label / value / max', values: 'string / number / number',
        description: 'نام و واحد اندازه‌گیری را در برچسب بیاورید. مقدار نمایشی بین صفر و سقف محدود می‌شود؛ سقف پیش‌فرض ۱۰۰ است.',
        descriptionEn: 'Include the measurement and its unit in the label. The displayed value is clamped between zero and the maximum, which defaults to 100.'},
    ],
    accessibility: <>برچسب به نشانگر بومی <code dir="ltr" lang="en">meter</code> متصل است. مقدار و سقف به‌صورت متن هم دیده می‌شوند تا طول یا رنگ نوار تنها راه فهم ظرفیت نباشد.</>,
  },
  avatar: {
    usage: 'آواتار برای شناسایی یک نفر است. اگر عکس در دسترس نباشد، از حروف آغازین نام استفاده می‌شود. آواتار را فقط زمانی تعاملی کنید که عمل مشخصی دارد.',
    example: {
      ...example(AvatarDemo, AvatarReact, AvatarAngular),
      english: example(AvatarEnglishDemo, AvatarEnglishReact, AvatarEnglishAngular),
    },
    api: [
      {name: 'name / imageUrl', values: 'string / string',
        description: 'نام کامل را حتی وقتی عکس دارید بدهید؛ اگر بارگیری عکس شکست بخورد، جایگزین متنی نشان داده می‌شود.',
        descriptionEn: 'Supply the full name even when an image is available. If the image fails to load, the avatar shows a text fallback.'},
      {name: 'onAvatarClick', values: '() => void',
        description: 'با این تابع، آواتار React به دکمه تبدیل می‌شود. بدون تابع، فقط هویت شخص را نشان می‌دهد.',
        descriptionEn: 'Providing this callback turns the React avatar into a button. Without it, the avatar only identifies the person.'},
    ],
    accessibility: <>نام کامل در هر دو حالت اعلام می‌شود؛ عکس و حروف تکراری جداگانه اعلام نمی‌شوند. نسخهٔ دکمه را می‌توان با <kbd dir="ltr" lang="en">Enter</kbd> یا <kbd dir="ltr" lang="en">Space</kbd> فعال کرد.</>,
  },
  'count-badge': {
    usage: 'شمارنده را کنار نام چیزی قرار دهید که شمرده می‌شود. وقتی شمار از سقف نمایشی می‌گذرد، نشان کوتاه می‌ماند، اما مقدار دقیق از دست نمی‌رود.',
    example: {
      ...example(CountBadgeDemo, CountBadgeReact, CountBadgeAngular),
      english: example(CountBadgeEnglishDemo, CountBadgeEnglishReact, CountBadgeEnglishAngular),
    },
    api: [
      {name: 'count / max / showZero', values: 'number / number / boolean',
        description: 'شمار باید عدد صحیح نامنفی باشد. مقدار بالاتر از سقف به‌صورت «سقف+» نمایش داده می‌شود. برای نمایش صفر، showZero را فعال کنید.',
        descriptionEn: 'Use a nonnegative integer. Counts above the maximum display the maximum followed by “+”. Enable showZero to display a count of zero.'},
    ],
    accessibility: <>شمار دقیق برای فناوری کمکی قابل خواندن است و مقدار کوتاه‌شده جداگانه اعلام نمی‌شود. نام قلم یا دسته را کنار شمارنده نگه دارید تا عدد بدون زمینه نباشد.</>,
  },
  chip: {
    usage: 'برای نشان‌دادن یک برچسب یا فیلتر فعال از چیپ استفاده کنید. حذف برچسب را در دادهٔ برنامه اعمال کنید؛ خود چیپ فقط درخواست حذف می‌دهد.',
    example: {
      ...example(ChipDemo, ChipReact, ChipAngular),
      english: example(ChipEnglishDemo, ChipEnglishReact, ChipEnglishAngular),
    },
    api: [
      {name: 'text / tone / appearance', values: 'string / BaftChipTone / BaftChipAppearance',
        description: 'متنی بدهید که برچسب را مشخص کند. رنگ و حالت پر یا دورخط‌دار به تشخیص بصری کمک می‌کنند.',
        descriptionEn: 'Use text that identifies the tag. Color and a filled or outlined style help distinguish tags visually.'},
      {name: 'onRemove / disabled', values: '() => void / boolean',
        description: 'با تابع حذف، دکمه اضافه می‌شود. در حالت غیرفعال دکمه دیده می‌شود، اما قابل فعال‌سازی نیست.',
        descriptionEn: 'Providing onRemove adds a remove button. When disabled, the button stays visible but cannot be activated.'},
    ],
    accessibility: <>نام دکمهٔ حذف شامل متن همان برچسب است. اگر حذف، دکمهٔ دارای فوکوس را از صفحه برمی‌دارد، فوکوس را به کنترل مرتبط بعدی یا راه بازگردانی برچسب منتقل کنید.</>,
  },
  'status-badge': {
    usage: 'وضعیت یک سفارش، رکورد یا کار را در چند واژه مشخص کنید. نشان وضعیت کنترل تعاملی نیست.',
    example: {
      ...example(StatusBadgeDemo, StatusBadgeReact, StatusBadgeAngular),
      english: example(StatusBadgeEnglishDemo, StatusBadgeEnglishReact, StatusBadgeEnglishAngular),
    },
    api: [
      {name: 'label / tone', values: 'string / neutral | success | warning | danger | info',
        description: 'نام وضعیت را در برچسب بنویسید و رنگِ هم‌معنا با آن را انتخاب کنید.',
        descriptionEn: 'Name the status in the label and choose a color that matches its meaning.'},
      {name: 'icon', values: 'ReactNode',
        description: 'در صورت نیاز نماد تزئینی بدهید. نام وضعیت همچنان از متن خوانده می‌شود.',
        descriptionEn: 'Optionally provide a decorative icon. The text still supplies the status name.'},
    ],
    accessibility: <>معنی وضعیت را به رنگ یا نماد محدود نکنید. نشان به‌خودی‌خود ناحیهٔ زنده نیست؛ اگر تغییر باید بی‌درنگ اعلام شود، از پیام زندهٔ مناسب در برنامه استفاده کنید.</>,
  },
  card: {
    usage: 'برای گروه‌بندی اطلاعات یک موضوع، کارت ساده بگذارید. محتوای داخل کارت را برنامه تعیین می‌کند؛ برای عملی که تمام سطح کارت آن را اجرا می‌کند، کارت اقدام مناسب‌تر است.',
    example: {
      ...example(CardDemo, CardReact, CardAngular),
      english: example(CardEnglishDemo, CardEnglishReact, CardEnglishAngular),
    },
    api: [
      {name: 'cardTitle / children', values: 'string / ReactNode',
        description: 'عنوان و محتوای کارت را جداگانه بدهید. کارت ساده وضعیت بارگیری یا رفتار کلیک ندارد.',
        descriptionEn: 'Provide the title and content separately. A basic card has no loading state or click behavior.'},
    ],
    accessibility: <>عنوان کارت در سطح دوم رندر می‌شود. جای کارت را با سلسله‌مراتب عنوان‌های صفحه هماهنگ کنید. کارت به‌تنهایی در ترتیب فوکوس نیست؛ پیوند و دکمهٔ داخل آن رفتار عادی خود را دارند.</>,
  },
  'action-card': {
    usage: 'وقتی کل کارت یک کار انجام می‌دهد یا یک مقصد را باز می‌کند، از کارت اقدام استفاده کنید. در نمونه، فعال‌کردن کارت فقط نتیجه‌ای محلی نشان می‌دهد.',
    example: {
      ...example(ActionCardDemo, ActionCardReact, ActionCardAngular),
      english: example(ActionCardEnglishDemo, ActionCardEnglishReact, ActionCardEnglishAngular),
    },
    api: [
      {name: 'title / description', values: 'string / string',
        description: 'نام عمل را در عنوان و نتیجه یا شرایط انجام آن را در توضیح بنویسید.',
        descriptionEn: 'Name the action in the title and describe its outcome or prerequisites.'},
      {name: 'href / onActivate / disabled', values: 'string / callback / boolean',
        description: 'برای رفتن به مقصد، نشانی و برای عمل در همان صفحه، تابع بدهید. در حالت غیرفعال، کارت یک دکمهٔ غیرفعال است.',
        descriptionEn: 'Use a URL for navigation or a callback for an action on the current page. A disabled card renders as a disabled button.'},
    ],
    accessibility: <>پیوند با <kbd dir="ltr" lang="en">Enter</kbd> و دکمه با <kbd dir="ltr" lang="en">Enter</kbd> یا <kbd dir="ltr" lang="en">Space</kbd> فعال می‌شود. کنترل دیگری را داخل کارت اقدام قرار ندهید.</>,
  },
  'stat-card': {
    usage: 'یک شاخص مشخص را با نام، مقدار، واحد و زمینهٔ آن نشان دهید تا کاربر بتواند عدد را درست تفسیر کند.',
    example: {
      ...example(StatCardDemo, StatCardReact, StatCardAngular),
      english: example(StatCardEnglishDemo, StatCardEnglishReact, StatCardEnglishAngular),
    },
    api: [
      {name: 'title / value / unit', values: 'string / string | number | null / string',
        description: 'شاخص و واحد خوانا بدهید. قالب‌بندی مقدار در برنامه انجام می‌شود؛ مقدار null با خط تیره نمایش داده می‌شود، اما صفر دادهٔ معتبر است.',
        descriptionEn: 'Give the metric a clear name and unit. Format the value in your app. A null value appears as a dash; zero is a valid value.'},
      {name: 'state / children', values: 'ready | loading | empty | error / ReactNode',
        description: 'وضعیت دریافت شاخص و متن تکمیلی را جدا از مقدار اصلی بدهید.',
        descriptionEn: 'Pass the metric’s loading state and any supporting text separately from its value.'},
    ],
    accessibility: <>به رنگ تکیه نکنید؛ نام شاخص و واحد را کنار عدد بگذارید. اگر عدد در دسترس نیست، دلیل آن را با متن وضعیت توضیح دهید.</>,
  },
  heatmap: {
    usage: 'برای مقایسهٔ مقدارها در دو بُعد، ردیف‌ها و ستون‌ها را مشخص کنید. خانه‌های بدون داده با خط تیره نمایش داده می‌شوند.',
    example: {...example(HeatmapDemo, HeatmapReact, HeatmapAngular),
      english: example(HeatmapEnglishDemo, HeatmapEnglishReact, HeatmapEnglishAngular)},
    api: [
      {name: 'label / columns / rows', values: 'string / string[] / BaftHeatmapRow[]',
        description: 'نام نمودار، عنوان ستون‌ها و ردیف‌های دارای label و values را بدهید.',
        descriptionEn: 'Provide a chart label, column names and rows with label and values.'},
      {name: 'min / max / locale', values: 'number / number / string',
        description: 'بازهٔ رنگ و زبان قالب‌بندی عدد را تعیین کنید. بازه به‌طور پیش‌فرض از داده‌ها محاسبه می‌شود.',
        descriptionEn: 'Set the color scale bounds and number locale. Bounds default to the data range.'},
      {name: 'interactive / cellClick', values: 'boolean / BaftHeatmapCell',
        description: 'با فعال کردن تعامل، خانه‌های دارای مقدار دکمه می‌شوند و رویداد اطلاعات خانه را می‌فرستد.',
        descriptionEn: 'Enable interaction to turn populated cells into buttons that emit the cell details.'},
    ],
    accessibility: <>جدول عنوان ردیف و ستون و مقدار متنی دارد. رنگ تنها راه تشخیص مقدار نیست. ناحیهٔ پیمایش و خانه‌های تعاملی با صفحه‌کلید قابل دسترسی‌اند.</>,
  },
  rating: {
    usage: 'برای امتیاز صحیح از صفر تا سقف، از گروه ستاره‌ها استفاده کنید. صفر یعنی هنوز امتیازی انتخاب نشده است.',
    example: {...example(RatingDemo, RatingReact, RatingAngular),
      english: example(RatingEnglishDemo, RatingEnglishReact, RatingEnglishAngular)},
    api: [
      {name: 'label / value / max', values: 'string / number / number',
        description: 'برچسب گروه، امتیاز و سقف را بدهید. سقف بین ۱ تا ۱۰ محدود می‌شود و پیش‌فرض ۵ است.',
        descriptionEn: 'Provide a group label, value and maximum. The maximum is limited to 1–10 and defaults to 5.'},
      {name: 'readOnly / disabled / locale', values: 'boolean / boolean / string',
        description: 'نمایش فقط‌خواندنی، غیرفعال‌سازی و زبان عددها را تنظیم کنید.',
        descriptionEn: 'Configure read-only display, disabled input and number formatting.'},
      {name: 'name', values: 'string',
        description: 'نام گروه ورودی‌های رادیویی اختیاری است. برای ارسال فرم یا رندر سمت سرور نام پایدار و یکتا بدهید.',
        descriptionEn: 'Optionally provide a stable, unique radio group name for form submission or server rendering.'},
      {name: 'onValueChange / valueChange / update:value', values: 'number',
        description: 'امتیاز انتخاب‌شده را در وضعیت برنامه ذخیره کنید.',
        descriptionEn: 'Store the selected rating in the host state.'},
    ],
    accessibility: <>در حالت تعاملی، ورودی‌های رادیویی بومی با کلیدهای جهت‌دار کار می‌کنند. در حالت فقط‌خواندنی، امتیاز به‌صورت متن قابل خواندن است.</>,
  },
  chart: {
    usage: 'نوع نمودار را با سؤال گزارش هماهنگ کنید: ستونی یا میله‌ای برای مقایسه، خطی یا مساحتی برای روند، و دایره‌ای یا دونات برای سهم از کل. همهٔ حالت‌ها با SVG خود بافت رندر می‌شوند.',
    example: {
      preview: <div className="ref-docs-display-example" lang="fa"><ChartDemo /></div>,
      snippets: [{framework: 'React', code: ChartReact}, {framework: 'Angular', code: ChartAngular}],
      english: example(ChartEnglishDemo, ChartEnglishReact, ChartEnglishAngular),
    },
    api: [
      {name: 'label / description', values: 'string / string',
        description: 'عنوان و زمینهٔ گزارش؛ واحد اندازه‌گیری را در توضیح یا عنوان سری بیاورید.',
        descriptionEn: 'Provide the report title and context. Include the unit of measurement in the description or series name.'},
      {name: 'type', values: 'column | bar | line | area | pie | donut | stacked-column | stacked-bar | step',
        description: 'پیش‌فرض ستونی است. دایره‌ای و دونات فقط سری اول را در نظر می‌گیرند و سهم‌ها را از مقادیر مثبت محاسبه می‌کنند.',
        descriptionEn: 'Defaults to a column chart. Pie and donut charts calculate shares using only positive values in the first series.'},
      {name: 'categories / series', values: 'readonly string[] / readonly BaftChartSeries[]',
        description: 'مقادیر هر سری به‌ترتیب با دسته‌ها تطبیق دارند. صفر و مقدار منفی در نمودار محوری معتبرند. مقدار ناموجود یا نامتناهی، شکاف است.',
        descriptionEn: 'Values in each series match categories by position. Charts with axes accept zero and negative values. Missing or non-finite values create gaps.'},
      {name: 'showTooltip', values: 'boolean · false',
        description: 'نمایش نام دسته، سری و مقدار روی نقطه؛ برای نمودارهای سهمی، درصد نیز نمایش داده می‌شود.',
        descriptionEn: 'Shows the category, series and value at a data point. Pie and donut charts also show the percentage.'},
      {name: 'interactive', values: 'boolean · false',
        description: 'انتخاب با کلیک، لمس، Enter یا Space. فعال‌سازی دوبارهٔ همان نقطه یا Escape انتخاب را پاک می‌کند.',
        descriptionEn: 'Select a point with a click, tap, Enter or Space. Activate the same point again or press Escape to clear the selection.'},
      {name: 'animated', values: 'boolean · false',
        description: 'ظاهرشدن نرم نمودار در شروع و هنگام تغییر نوع. مدت پیش‌فرض ۳۶۰ میلی‌ثانیه است و با --ui-motion-duration-chart-reveal در همان بخش تنظیم می‌شود. در حالت کاهش حرکت اجرا نمی‌شود.',
        descriptionEn: 'Animates the chart on first render and when its type changes. The default duration is 360 ms. Override --ui-motion-duration-chart-reveal locally to adjust it. Reduced motion disables the animation.'},
      {name: 'onPointClick / pointClick / point-click', values: 'BaftChartPoint',
        description: 'رویداد React، Angular و Vue برای فعال‌سازی نقطه؛ شامل مقدار خام و قالب‌بندی‌شده، نام و اندیس دسته و سری.',
        descriptionEn: 'The React, Angular and Vue point activation events include the raw and formatted value, plus the names and indices of the category and series.'},
      {name: 'locale / dir / emptyMessage', values: 'string / rtl | ltr / string',
        description: 'قالب عدد با locale (پیش‌فرض fa)، جهت با dir یا چیدمان میزبان، و متن جایگزین با emptyMessage کنترل می‌شود.',
        descriptionEn: 'The locale sets number formatting and defaults to “fa”. Direction follows dir or the host layout. Set emptyMessage to customize the fallback text.'},
    ],
    accessibility: <>توضیح نمودار را با واحد و زمینه کامل کنید. «مشاهدهٔ داده‌ها» جدول مقادیر را با صفحه‌کلید باز می‌کند؛ لازم نیست برای خواندن عدد، رنگ‌ها را تشخیص دهید یا نشانگر را روی نمودار ببرید.</>,
  },
  'widget-shell': {
    usage: 'بدنهٔ یک ابزارک داشبورد را همراه عنوان، عملیات و وضعیت دریافت داده در قاب قرار دهید. قاب برای وضعیت‌های بارگیری، بدون داده و خطا نمای جداگانه دارد.',
    example: {
      ...example(WidgetShellDemo, WidgetShellReact, WidgetShellAngular),
      english: example(WidgetShellEnglishDemo, WidgetShellEnglishReact, WidgetShellEnglishAngular),
    },
    api: [
      {name: 'title / subtitle / actions / footer', values: 'string / string / ReactNode / ReactNode',
        description: 'نام ابزارک، زمینهٔ گزارش، کنترل‌های مرتبط و محتوای پایین قاب را وارد کنید.',
        descriptionEn: 'Provide the widget name, report context, related controls and footer content.'},
      {name: 'state / description / onRetry', values: 'ready | loading | empty | error / string / callback',
        description: 'وضعیت بدنه را تعیین کنید. در حالت خطا، با دادن تابع، امکان تلاش مجدد فراهم می‌شود.',
        descriptionEn: 'Set the state of the widget body. Provide a retry callback to let users try again after an error.'},
    ],
    accessibility: <>عنوان، نام ناحیهٔ ابزارک است. وضعیت‌های بدنه برچسب متنی دارند و دکمهٔ تلاش مجدد فقط در صورت وجود عمل بازیابی نشان داده می‌شود.</>,
  },
  accordion: {
    usage: 'برای نمایش توضیح تکمیلی به درخواست کاربر، محتوای مرتبط را در بخش‌های بازشونده بگذارید. در حالت تک‌پنلی، باز کردن بخش دوم، بخش قبلی را می‌بندد.',
    example: {
      ...example(AccordionDemo, AccordionReact, AccordionAngular),
      english: example(AccordionEnglishDemo, AccordionEnglishReact, AccordionEnglishAngular),
    },
    api: [
      {name: 'items / label', values: 'readonly BaftAccordionItem[] / string',
        description: 'برای هر بخش شناسهٔ پایدار، عنوانی روشن و محتوا بدهید. label در صورت نیاز نام گروه را مشخص می‌کند.',
        descriptionEn: 'Give each section a stable ID, a clear title and content. Use label to name the group if needed.'},
      {name: 'multiple / defaultOpenIds / onOpenChange', values: 'boolean / readonly string[] / callback',
        description: 'تعداد بخش‌های هم‌زمان و شناسه‌های باز در شروع را مشخص کنید. رویداد تغییر، شناسه‌های باز کنونی را به ترتیب نمایش می‌دهد.',
        descriptionEn: 'Choose whether multiple sections can stay open and which IDs start open. The callback reports the currently open IDs in display order.'},
    ],
    accessibility: <>با <kbd dir="ltr" lang="en">Tab</kbd> به عنوان بروید و با <kbd dir="ltr" lang="en">Enter</kbd> یا <kbd dir="ltr" lang="en">Space</kbd> بخش را باز یا بسته کنید. بازبودن پنل به‌صورت بومی اعلام می‌شود و آیکون پیکان تزئینی است. در حالت کنتراست بالای سیستم، عنوان بخش باز علاوه بر چرخش پیکان، نشانه‌ای مستقل از رنگ پس‌زمینه دارد.</>,
  },
  carousel: carouselGuide,
  'record-details': {
    usage: 'وقتی جزئیات یک رکورد خواندنی است و نیاز به ویرایش ندارد، آن را به شکل جفتِ برچسب و مقدار نشان دهید، نه به شکل فرم غیرفعال.',
    example: {
      ...example(RecordDetailsDemo, RecordDetailsReact, RecordDetailsAngular),
      english: example(RecordDetailsEnglishDemo, RecordDetailsEnglishReact, RecordDetailsEnglishAngular),
    },
    api: [
      {name: 'fields / label', values: 'readonly BaftRecordField[] / string',
        description: 'فیلدها را به ترتیب خواندن بدهید. با label ناحیهٔ جزئیات را نام‌گذاری کنید.',
        descriptionEn: 'Supply fields in reading order. Use label to name the details region.'},
      {name: 'missingValue / emptyMessage', values: 'string / string',
        description: 'جایگزین یک مقدار ناموجود را جدا از پیام نبودن همهٔ فیلدها تنظیم کنید.',
        descriptionEn: 'Set a placeholder for a missing value separately from the message shown when there are no fields.'},
    ],
    accessibility: <>برچسب و مقدار با فهرست توصیفی به هم مربوط‌اند. جهت مقدارها از متن پیرامون جداست تا شناسه‌های لاتین کنار متن فارسی به‌هم نریزند.</>,
  },
  timeline: {
    usage: 'تاریخچهٔ یک فرایند را به شکل خط زمانی بخوانید. رویدادها با همان ترتیبی نمایش داده می‌شوند که برنامه فرستاده است؛ مرتب‌سازی زمانی خودکار نیست.',
    example: {
      ...example(TimelineDemo, TimelineReact, TimelineAngular),
      english: example(TimelineEnglishDemo, TimelineEnglishReact, TimelineEnglishAngular),
    },
    api: [
      {name: 'events / label / emptyMessage', values: 'readonly BaftTimelineEvent[] / string / string',
        description: 'رویدادها، نام ناحیه و پیام فهرست خالی را بدهید. برای رویدادها عنوان و مقدار زمانی معتبر و در صورت نیاز متن نمایشی تاریخ و توضیح بگذارید.',
        descriptionEn: 'Supply the events, a region name and a message for an empty list. Each event needs a title and a valid time value. The display date and description are optional.'},
    ],
    accessibility: <>ترتیب از ساختار فهرست و تاریخ هر رویداد هم مشخص است، نه فقط از اتصال نقاط. تاریخ نمایشی خوانا را همراه زمان ماشین‌خوان در <code dir="ltr" lang="en">dateTime</code> بدهید.</>,
  },
} satisfies Record<DisplayGuideId, ComponentGuide>;

export default function DisplayGuide({id}: {id: DisplayGuideId}) {
  return <DocsComponentGuide guide={guides[id]} />;
}
