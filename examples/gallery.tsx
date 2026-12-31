import {RefIcon} from './ref-icon';
import React, {createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import * as C from '../react';
import {demoGalleryImages} from './gallery-art';
import {componentCatalog, componentCategories, componentCount, type CatalogReactExport, type ComponentCategory} from './component-catalog';
import {searchDocs} from './docs-search-index';
import {englishEditorLabels} from './editor-labels';
import {categoryIcons, componentHref, iconForComponent} from './routes';
import {workspaceCategories} from './workspace-navigation';
const noop = () => {};
const englishThemeLabels = {light: 'Light', dark: 'Dark', system: 'System'} satisfies C.BaftThemeModeLabels;
const GalleryTheme = createContext<C.BaftThemeMode>('light');

function GalleryAppShell({brand, themeLabel, themeModeLabels, loadingLabel, skipLabel, children}: C.BaftAppShellProps) {
  const inherited = useContext(GalleryTheme);
  const [theme, setTheme] = useState(inherited);
  useEffect(() => {setTheme(inherited);}, [inherited]);
  return <C.BaftAppShell brand={brand} theme={theme} onThemeChange={setTheme} themeLabel={themeLabel}
    themeModeLabels={themeModeLabels} loadingLabel={loadingLabel} skipLabel={skipLabel}>{children}</C.BaftAppShell>;
}

function DialogSample({triggerLabel, language, show}: {triggerLabel: string; language: PreviewLanguage; show: (close: () => void) => ReactNode}) {
  const [open, setOpen] = useState(false), [frame, setFrame] = useState<Document | null>(null);
  // Each poster dialog needs its own top layer; otherwise it obscures the whole sheet.
  if (new URLSearchParams(location.search).has('poster')) return <><iframe title={language === 'en' ? 'Dialog example' : 'نمونهٔ گفت‌وگو'}
    srcDoc={'<!doctype html><html dir="' + (language === 'en' ? 'ltr' : 'rtl') + '" lang="' + language + '"><head>' +
      Array.from(document.querySelectorAll('link[rel=stylesheet],style')).map(el => el.outerHTML).join('') + '</head><body style="margin:0"></body></html>'}
    onLoad={e => {
      const doc = e.currentTarget.contentDocument, shell = e.currentTarget.closest<HTMLElement>('.bf-shell');
      if (!doc) return;
      if (shell?.dataset.theme) doc.documentElement.dataset.theme = shell.dataset.theme;
      if (shell?.dataset.palette) doc.documentElement.dataset.palette = shell.dataset.palette;
      setFrame(doc);
    }}/>{frame && createPortal(show(noop), frame.body)}</>;
  return <><C.Button onClick={() => setOpen(true)}><RefIcon name="play" />{triggerLabel}</C.Button>{open && show(() => setOpen(false))}</>;
}

function CommandSample({language, label, trigger, commands}: {
  language: PreviewLanguage; label: string; trigger: string; commands: readonly C.BaftCommand[];
}) {
  const [selected, setSelected] = useState('');
  return <><DialogSample language={language} triggerLabel={trigger} show={close =>
    <C.BaftCommandPalette label={label} locale={language} dir={language === 'en' ? 'ltr' : 'rtl'} open commands={commands}
      onOpenChange={open => {if (!open) close();}} onCommandSelect={setSelected}/>}/>
    {selected && <p role="status">{commands.find(command => command.id === selected)?.label}</p>}</>;
}

function Outlet({message, dismissLabel}: {message: string; dismissLabel?: string}) {
  const [queue] = useState(() => {
    const queue = new C.BaftToastQueue();
    queue.notify(message, {duration: 0});
    return queue;
  });
  return <C.BaftNotificationOutlet queue={queue} dismissLabel={dismissLabel}/>;
}

function Value<T,>({initial, render}: {initial: T; render: (value: T, set: (value: T) => void) => ReactNode}) {
  const [value, set] = useState(initial);
  return render(value, set);
}

type PreviewLanguage = 'en' | 'fa';

function createSamples(language: PreviewLanguage) {
  const english = language === 'en';
  const t = (en: string, fa: string) => english ? en : fa;
  const dir = english ? 'ltr' : 'rtl';
  const calendar = english ? 'gregorian' : undefined;
  const warehouse = t('Central warehouse', 'انبار مرکزی');
  const order = t('Order', 'سفارش');
  const morning = t('Morning slot', 'نوبت صبح');
  const title = t('Title', 'عنوان');
  const closeLabel = english ? 'Close' : undefined;
  const dismissLabel = english ? 'Dismiss' : undefined;
  const dialog = {triggerLabel: t('Show example', 'نمایش نمونه'), language};
  const options = [{key: 1, label: warehouse}, {key: 2, label: t('West warehouse', 'انبار غرب')}];
  const notice = {id: '1', title: t('Ready to ship', 'آمادهٔ ارسال'), message: t('The order was reviewed.', 'سفارش بررسی شد.'), isRead: false};
  const fields = [{key: 'name', header: title}] as const;
  const rows = [{name: t('Order 1024', 'سفارش ۱۰۲۴')}];
  const loadingLabel = english ? 'Loading' : undefined;
  const themeLabel = english ? 'Display mode' : undefined;
  const themeLabels = english ? englishThemeLabels : undefined;
  const formMessages = english ? undefined : C.crudFormMessagesFa;
  const treeNodes: readonly C.BaftTreeNode[] = [
    {id: 'projects', label: t('Projects', 'پروژه‌ها'), children: [
      {id: 'orders', label: t('Orders', 'سفارش‌ها')}, {id: 'reports', label: t('Reports', 'گزارش‌ها')},
    ]},
    {id: 'settings', label: t('Settings', 'تنظیمات')},
  ];
  const slides: readonly C.BaftCarouselSlide[] = [
    {id: 'placed', title: t('Order placed', 'ثبت سفارش'), description: t('The order was received.', 'سفارش دریافت شد.')},
    {id: 'packed', title: t('Preparing', 'آماده‌سازی'), description: t('Items are being packed.', 'کالاها در حال بسته‌بندی هستند.')},
    {id: 'shipped', title: t('Shipped', 'ارسال'), description: t('The courier has the order.', 'سفارش به پیک تحویل شد.')},
  ];

  // Use the real components, including their built-in copy where no override is exposed.
  return {
    Button: <C.Button>{t('Place order', 'ثبت سفارش')}</C.Button>,
    BaftActionBar: <Value initial="" render={(last, set) => <><C.BaftActionBar locale={language} onAction={set} actions={[
      {id: 'save', label: t('Save', 'ذخیره'), tone: 'primary'}, {id: 'cancel', label: t('Cancel', 'انصراف')},
    ]}/>{last && <p role="status">{last}</p>}</>}/>,
    Input: <C.Input aria-label={t('Name', 'نام')} placeholder={t('Recipient name', 'نام گیرنده')}/>,
    Textarea: <C.Textarea aria-label={t('Notes', 'توضیحات')} placeholder={t('Delivery note', 'یادداشت تحویل')}/>,
    Select: <C.Select aria-label={t('Warehouse', 'انبار')}><option>{warehouse}</option></C.Select>,
    Choice: <label><C.Choice defaultChecked/> {t('Active', 'فعال')}</label>,
    BaftSwitch: <Value initial={true} render={(v, set) => <C.BaftSwitch label={t('Status notifications', 'اعلان تغییر وضعیت')} checked={v} onCheckedChange={set}/>}/>,
    BaftSlider: <Value initial={35} render={(v, set) => <C.BaftSlider label={t('Brightness', 'درصد روشنایی')} value={v} step={5} locale={language} onValueChange={set}/>}/>,
    BaftRangeSlider: <Value initial={{from: 20, to: 70}} render={(v, set) => <C.BaftRangeSlider label={t('Price range', 'بازهٔ قیمت')} value={v} step={5} locale={language} onValueChange={set}/>}/>,
    BaftNumberStepper: <Value initial={3} render={(v, set) => <C.BaftNumberStepper label={t('Item quantity', 'تعداد کالا')} value={v} max={10} locale={language} onValueChange={set}/>}/>,
    BaftSegmentedControl: <Value initial="day" render={(v, set) => <C.BaftSegmentedControl label={t('Report period', 'بازهٔ گزارش')} value={v} onValueChange={set}
      options={[{value: 'day', label: t('Day', 'روز')}, {value: 'week', label: t('Week', 'هفته')}]}/>}/>,
    BaftTagInput: <Value initial={['Baft']} render={(v, set) => <C.BaftTagInput label={t('Keywords', 'کلیدواژه‌ها')} value={v} locale={language} onValueChange={set}/>}/>,
    FormField: <C.FormField label={t('ID', 'شناسه')}>{attrs => <C.Input {...attrs} defaultValue={t('1024', '۱۰۲۴')}/>}</C.FormField>,
    BaftMaskedInput: <Value initial="0912" render={(v, set) => <C.BaftMaskedInput aria-label={t('Phone', 'تلفن')} mask="mobile" value={v} onValueChange={set}/>}/>,
    BaftPinInput: <Value initial="12" render={(v, set) => <C.BaftPinInput label={t('Verification code', 'کد تأیید')} locale={language} value={v} onValueChange={set}/>}/>,
    BaftPasswordInput: <Value initial="" render={(v, set) => <C.BaftPasswordInput label={t('Password', 'رمز عبور')} locale={language}
      hint={t('Try showing or hiding the password.', 'نمایش یا پنهان کردن رمز را امتحان کنید.')} value={v} onValueChange={set}/>}/>,
    BaftPasswordRequirements: <Value initial="" render={(v, set) => <><C.BaftPasswordInput label={t('Password', 'رمز عبور')} locale={language}
      autoComplete="new-password" describedBy="gallery-password-policy" value={v} onValueChange={set}/>
      <C.BaftPasswordRequirements value={v} policy={{minLength: 10, requireNumber: true}} descriptionId="gallery-password-policy" locale={language}/></>}/>,
    BaftColorPicker: <Value initial="#2563EB" render={(v, set) => <C.BaftColorPicker label={t('Brand color', 'رنگ برند')} locale={language} value={v} onValueChange={set}/>}/>,
    BaftSearchInput: <Value initial="" render={(v, set) => <C.BaftSearchInput label={t('Search orders', 'جست‌وجوی سفارش')}
      placeholder={t('Order number', 'شماره سفارش')} value={v} onValueChange={set} locale={language}/>}/>,
    BaftCopyField: <C.BaftCopyField label={t('Order ID', 'شناسهٔ سفارش')} value="ORD-1042" locale={language}/>,
    BaftCombobox: <Value initial="" render={(v, set) => <C.BaftCombobox label={t('Destination', 'مقصد')} placeholder={t('Enter a destination', 'نام مقصد را وارد کنید')} locale={language}
      options={options.map(o => ({id: String(o.key), label: o.label}))} value={v} onValueChange={set}/>}/>,
    BaftTransferList: <Value initial={['1']} render={(v, set) => <C.BaftTransferList label={t('Warehouses', 'انبارها')} locale={language}
      options={options.map(o => ({id: String(o.key), label: o.label}))} value={v} onChange={set}/>}/>,
    BaftInlineEdit: <Value initial={t('Central warehouse', 'انبار مرکزی')} render={(value, set) =>
      <C.BaftInlineEdit label={t('Warehouse name', 'نام انبار')} value={value} onSave={set} locale={language} required/>}/>,
    PriceInput: <Value initial={125000 as number | null} render={(v, set) => <C.PriceInput aria-label={t('Amount', 'مبلغ')} value={v} onValueChange={set}/>}/>,
    GroupedNumberInput: <Value initial={1200 as number | null} render={(v, set) => <C.GroupedNumberInput aria-label={t('Quantity', 'تعداد')} value={v} onValueChange={set}/>}/>,
    BaftTextEditor: <C.BaftTextEditor label={t('Order note', 'یادداشت سفارش')} defaultValue={t('<p>Delivery in the morning</p>', '<p>تحویل در نوبت صبح</p>')}
      dir={dir} placeholder={english ? 'Write a note…' : undefined} labels={english ? englishEditorLabels : undefined} toolbar={['bold', 'italic', 'link', 'table']}/>,
    BaftDatePicker: <C.BaftDatePicker label={t('Date', 'تاریخ')} locale={language} calendar={calendar} defaultValue="2025-03-21" showCalendar/>,
    BaftDateCalendar: <C.BaftDateCalendar label={t('Delivery date', 'تاریخ تحویل')} locale={language} calendar={calendar}
      defaultValue="2025-03-21" min="2025-03-01" max="2025-04-30"/>,
    BaftTimePicker: <C.BaftTimePicker label={t('Time', 'ساعت')} locale={language} defaultValue="09:30"/>,
    BaftDateTimePicker: <C.BaftDateTimePicker label={t('Delivery time', 'زمان تحویل')} locale={language} calendar={calendar}
      defaultValue="2025-03-21T09:30" showCalendar/>,
    BaftDateRangePicker: <C.BaftDateRangePicker label={t('Date range', 'بازه')} locale={language} calendar={calendar} showCalendar
      defaultValue={{from: '2025-03-21', to: '2025-03-25'}}/>,
    BaftTimeRangePicker: <C.BaftTimeRangePicker label={t('Time range', 'بازهٔ ساعت')} locale={language} defaultValue={{from: '09:00', to: '17:00'}}/>,
    BaftDateTimeRangePicker: <C.BaftDateTimeRangePicker label={t('Booking window', 'بازهٔ رزرو')} locale={language} calendar={calendar} showCalendar
      defaultValue={{from: '2025-03-21T09:00', to: '2025-03-21T17:00'}}/>,
    BaftAvailabilityPicker: <Value initial={null as string | null} render={(v, set) => <C.BaftAvailabilityPicker label={t('Available appointments', 'نوبت‌های آزاد')}
      locale={language} timeZoneLabel={t('Tehran', 'تهران')} value={v} onValueChange={set} slots={[
        {id: 'a', date: '2026-04-06', time: '09:00'}, {id: 'b', date: '2026-04-06', time: '11:30', disabled: true},
        {id: 'c', date: '2026-04-07', time: '14:00'},
      ]}/>}/>,
    BaftDateRangePresets: <Value initial={'last-7-days' as C.BaftDateRangePreset | null} render={(v, set) => <C.BaftDateRangePresets
      label={t('Reporting period', 'بازهٔ گزارش')} today="2026-04-06" calendar={calendar} locale={language} value={v}
      onValueChange={set}/>}/>,
    BaftTimeZonePicker: <Value initial={null as string | null} render={(v, set) => <C.BaftTimeZonePicker
      label={t('Time zone', 'منطقهٔ زمانی')} timeZones={['UTC', 'Asia/Tehran', 'Europe/London', 'America/New_York']}
      referenceTime={Date.UTC(2026, 3, 6, 9)} locale={language} value={v} onValueChange={set}/>}/>,
    BaftWeekdayPicker: <Value initial={[1, 3, 5] as C.BaftWeekday[]} render={(v, set) => <C.BaftWeekdayPicker
      label={t('Recurring days', 'روزهای تکرار')} locale={language} value={v} onValueChange={set}/>}/>,
    BaftDurationPicker: <Value initial={1800 as number | null} render={(v, set) => <C.BaftDurationPicker
      label={t('Session duration', 'مدت جلسه')} locale={language} value={v} onValueChange={set}/>}/>,
    BaftFileUpload: <Value initial={[] as File[]} render={(v, set) => <C.BaftFileUpload locale={language} label={t('Attachment', 'پیوست')} value={v} onChange={set}/>}/>,
    BaftFileList: <Value initial={[
      {id: '1', name: 'invoice.pdf', size: 245000, status: 'uploading', progress: 64},
      {id: '2', name: 'receipt.pdf', size: 82000, status: 'error', error: t('Connection lost.', 'ارتباط قطع شد.')},
    ] as C.BaftFileListItem[]} render={(items, setItems) => <C.BaftFileList locale={language} label={t('File status', 'وضعیت فایل‌ها')}
      items={items} removable retryable onRemove={id => setItems(items.filter(item => item.id !== id))}
      onRetry={id => setItems(items.map(item => item.id === id ? {...item, status: 'uploading', progress: 0, error: undefined} : item))}/>}/>,
    BaftMultiSelect: <Value initial={[1] as C.BaftFieldKey[]} render={(v, set) => <C.BaftMultiSelect locale={language} label={t('Destinations', 'مقصدها')} options={options} value={v} onChange={set}/>}/>,
    BaftChecklist: <Value initial={['address']} render={(ids, set) => <C.BaftChecklist label={t('Order preparation', 'آماده‌سازی سفارش')} locale={language}
      items={[{id: 'address', label: t('Verify address', 'بررسی نشانی')}, {id: 'pack', label: t('Pack items', 'بسته‌بندی کالاها')},
        {id: 'ship', label: t('Dispatch', 'ارسال') }]} checkedIds={ids} onCheckedChange={set}/>}/>,
    BaftLookup: <Value initial={1 as C.BaftFieldKey | null} render={(v, set) => <C.BaftLookup locale={language} label={t('Find a destination', 'جست‌وجوی مقصد')} options={options} value={v} onChange={set}/>}/>,
    BaftKeyHint: <C.BaftKeyHint keys={['Ctrl', 'S']} label={t('Save', 'ذخیره')}/>,
    BaftRelativeTime: <C.BaftRelativeTime value="2026-04-06T09:00:00Z" now={Date.UTC(2026, 3, 6, 9, 5)}
      locale={language} timeZone="Asia/Tehran" showAbsolute/>,
    BaftExpandableText: <C.BaftExpandableText locale={language} maxWords={8}
      text={t('The order is ready for pickup. The courier can collect the packages from the central warehouse entrance.', 'سفارش برای تحویل آماده است. پیک می‌تواند بسته‌ها را از ورودی انبار مرکزی دریافت کند.')}/>,
    BaftCapacityMeter: <C.BaftCapacityMeter label={t('Warehouse capacity', 'ظرفیت انبار')} value={65}/>,
    BaftDurationDisplay: <C.BaftDurationDisplay seconds={3725} locale={language}/>,
    BaftAvatar: <C.BaftAvatar name={t('Sara Ahmadi', 'سارا احمدی')}/>,
    BaftAvatarGroup: <C.BaftAvatarGroup locale={language} label={t('Team members', 'اعضای تیم')} maxVisible={3}
      members={(english ? ['Sara Rezaei', 'Amir Karimi', 'Mina Ahmadi', 'Ali Nouri'] : ['سارا رضایی', 'امیر کریمی', 'مینا احمدی', 'علی نوری'])
        .map((name, index) => ({id: String(index), name}))}/>,
    BaftCountBadge: <C.BaftCountBadge count={12}/>,
    BaftChip: <C.BaftChip locale={language} text={t('Ships today', 'ارسال امروز')}/>,
    StatusBadge: <C.StatusBadge label={t('Ready', 'آماده')} tone="success"/>,
    BaftCard: <C.BaftCard cardTitle={warehouse}>{morning}</C.BaftCard>,
    ActionCard: <C.ActionCard title={t('Track order', 'پیگیری سفارش')} href="#/orders"/>,
    StatCard: <C.StatCard title={t('Orders today', 'سفارش‌های امروز')} value={t('12', '۱۲')}/>,
    BaftMetricChange: <C.BaftMetricChange value={112} previous={100} locale={language}/>,
    BaftColorContrast: <C.BaftColorContrast label={t('Text contrast', 'خوانایی متن')} foreground="#1D4ED8" background="#FFFFFF" locale={language}/>,
    BaftLollipopChart: <C.BaftLollipopChart label={t('Sales change by region', 'تغییر فروش به تفکیک منطقه')} locale={language} points={[
      {label: t('North', 'شمال'), value: 24}, {label: t('South', 'جنوب'), value: -12},
      {label: t('West', 'غرب'), value: 0}, {label: t('East', 'شرق'), value: 38},
    ]}/>,
    BaftSlopeChart: <C.BaftSlopeChart label={t('Orders by region', 'سفارش‌ها به تفکیک منطقه')} locale={language}
      periods={[t('Last month', 'ماه قبل'), t('This month', 'این ماه')]} series={[
        {label: t('North', 'شمال'), start: 32, end: 48}, {label: t('South', 'جنوب'), start: 42, end: 35},
        {label: t('West', 'غرب'), start: 25, end: 37},
      ]}/>,
    BaftDumbbellChart: <C.BaftDumbbellChart label={t('Orders by region', 'سفارش‌ها به تفکیک منطقه')} locale={language}
      fromLabel={t('Last month', 'ماه قبل')} toLabel={t('This month', 'این ماه')} points={[
        {label: t('North', 'شمال'), from: 32, to: 48}, {label: t('South', 'جنوب'), from: 42, to: 35},
        {label: t('West', 'غرب'), from: 25, to: 37},
      ]}/>,
    BaftRangeBandChart: <C.BaftRangeBandChart label={t('Demand forecast', 'پیش‌بینی تقاضا')} locale={language} points={[
      {label: t('Mon', 'شنبه'), low: 20, high: 30, value: 25}, {label: t('Tue', 'یکشنبه'), low: 24, high: 38, value: 31},
      {label: t('Wed', 'دوشنبه'), low: 28, high: 42, value: 35}, {label: t('Thu', 'سه‌شنبه'), low: 32, high: 46, value: 40},
    ]}/>,
    BaftChart: <C.BaftChart label={t('Orders placed', 'سفارش‌های ثبت‌شده')} locale={language}
      categories={english ? ['Jan', 'Feb', 'Mar'] : ['فروردین', 'اردیبهشت', 'خرداد']}
      series={[{label: t('Order count', 'تعداد سفارش'), values: [24, 32, 28]}]}/>,
    BaftCandlestickChart: <C.BaftCandlestickChart label={t('Daily prices', 'قیمت روزانه')} locale={language} values={[
      {date: '2026-05-18', open: 100, high: 112, low: 97, close: 108},
      {date: '2026-05-19', open: 108, high: 115, low: 101, close: 104},
      {date: '2026-05-20', open: 104, high: 110, low: 100, close: 109},
    ]}/>,
    BaftRadarChart: <C.BaftRadarChart label={t('Skill comparison', 'مقایسهٔ مهارت‌ها')} locale={language}
      axes={english ? ['Design', 'Accuracy', 'Speed', 'Collaboration'] : ['طراحی', 'دقت', 'سرعت', 'همکاری']}
      series={[{label: t('Team A', 'تیم الف'), values: [85, 70, 80, 75]}, {label: t('Team B', 'تیم ب'), values: [65, 90, 70, 85]}]}/>,
    BaftSankeyChart: <C.BaftSankeyChart label={t('Order flow', 'جریان سفارش‌ها')} locale={language}
      sources={[{id: 'web', label: t('Web', 'وب')}, {id: 'store', label: t('Store', 'فروشگاه')}]}
      targets={[{id: 'ship', label: t('Shipping', 'ارسال')}, {id: 'pickup', label: t('Pickup', 'دریافت حضوری')}]}
      links={[{source: 'web', target: 'ship', value: 45}, {source: 'web', target: 'pickup', value: 15},
        {source: 'store', target: 'ship', value: 10}, {source: 'store', target: 'pickup', value: 30}]}/>,
    BaftWaterfallChart: <C.BaftWaterfallChart label={t('Stock movement', 'تغییر موجودی')} locale={language} items={[
      {label: t('Opening stock', 'موجودی آغاز'), value: 100, kind: 'total'}, {label: t('Received', 'دریافت'), value: 30},
      {label: t('Shipped', 'ارسال'), value: -15}, {label: t('Closing stock', 'موجودی پایان'), value: 115, kind: 'total'},
    ]}/>,
    BaftFunnelChart: <C.BaftFunnelChart label={t('Order conversion', 'تبدیل سفارش')} locale={language} stages={[
      {label: t('Visitors', 'بازدیدکنندگان'), value: 1200}, {label: t('Product views', 'مشاهده محصول'), value: 820},
      {label: t('Checkout', 'تسویه حساب'), value: 310}, {label: t('Orders', 'سفارش'), value: 240},
    ]}/>,
    BaftBulletChart: <C.BaftBulletChart label={t('Delivery performance', 'عملکرد تحویل')} value={72} target={80} locale={language} bands={[
      {label: t('Low', 'ضعیف'), end: 40, tone: 'low'}, {label: t('Fair', 'متوسط'), end: 70, tone: 'medium'}, {label: t('Good', 'خوب'), end: 100, tone: 'high'},
    ]}/>,
    BaftDivergingBarChart: <C.BaftDivergingBarChart label={t('Change in orders', 'تغییر سفارش‌ها')} locale={language} dir={dir}
      values={[{label: t('Web', 'وب'), value: 24}, {label: t('Store', 'فروشگاه'), value: -12}, {label: t('Phone', 'تلفن'), value: 0}]}/>,
    BaftBumpChart: <C.BaftBumpChart label={t('Channel rankings', 'رتبهٔ کانال‌ها')} locale={language} dir={dir}
      periods={english ? ['Q1', 'Q2', 'Q3', 'Q4'] : ['فصل ۱', 'فصل ۲', 'فصل ۳', 'فصل ۴']}
      series={[{label: t('Web', 'وب'), ranks: [2, 1, 3, 2]}, {label: t('Store', 'فروشگاه'), ranks: [1, 2, 1, 1]},
        {label: t('Phone', 'تلفن'), ranks: [3, 3, null, 3]}]}/>,
    BaftHistogramChart: <C.BaftHistogramChart label={t('Delivery time distribution', 'توزیع زمان تحویل')} locale={language} binCount={5}
      values={[8, 9, 10, 10, 11, 12, 13, 14, 14, 15, 17, 18, 21, 23, 26]}/>,
    BaftBoxPlot: <C.BaftBoxPlot label={t('Delivery time summary', 'خلاصهٔ زمان تحویل')} locale={language}
      summary={{min: 8, q1: 11, median: 14, q3: 18, max: 23, outliers: [26]}}/>,
    BaftScatterPlot: <C.BaftScatterPlot label={t('Delivery time and distance', 'زمان و مسافت تحویل')} locale={language}
      xLabel={t('Distance (km)', 'مسافت (کیلومتر)')} yLabel={t('Time (min)', 'زمان (دقیقه)')}
      points={[{x: 2, y: 12}, {x: 4, y: 19}, {x: 6, y: 17}, {x: 8, y: 28}, {x: 10, y: 31}]}/>,
    BaftParetoChart: <C.BaftParetoChart label={t('Reasons for delays', 'علت‌های تأخیر')} locale={language}
      items={[{label: t('Preparation', 'آماده‌سازی'), value: 42}, {label: t('Shipping', 'ارسال'), value: 28}, {label: t('Payment', 'پرداخت'), value: 16}]}/>,
    BaftGanttChart: <C.BaftGanttChart label={t('Order schedule', 'برنامهٔ سفارش')} locale={language}
      tasks={[{id: 'review', label: t('Review', 'بررسی'), start: '2026-05-02', end: '2026-05-04', progress: 100},
        {id: 'pack', label: t('Packing', 'بسته‌بندی'), start: '2026-05-04', end: '2026-05-08', progress: 50}]}/>,
    BaftCalendarHeatmap: <C.BaftCalendarHeatmap label={t('Daily order activity', 'فعالیت روزانهٔ سفارش‌ها')} locale={language} year={2026}
      values={Array.from({length: 365}, (_, i) => ({date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10), value: (i * 17 + Math.floor(i / 7) * 3) % 25}))
        .filter((_, i) => i % 11 !== 0)}/>,
    BaftGaugeChart: <C.BaftGaugeChart label={t('Delivery performance', 'عملکرد تحویل')} locale={language} value={72} target={80} unit="%"/>,
    BaftTreemap: <C.BaftTreemap label={t('Storage by team', 'فضای ذخیره‌سازی تیم‌ها')} locale={language} nodes={[
      {id: 'product', label: t('Product', 'محصول'), children: [{id: 'design', label: t('Design', 'طراحی'), value: 35},
        {id: 'code', label: t('Code', 'کد'), value: 45}]}, {id: 'ops', label: t('Operations', 'عملیات'), value: 40},
    ]}/>,
    BaftComparisonTable: <C.BaftComparisonTable label={t('Plan comparison', 'مقایسهٔ طرح‌ها')} locale={language}
      columns={[{id: 'basic', label: t('Basic', 'پایه')}, {id: 'pro', label: t('Pro', 'حرفه‌ای')}]}
      rows={[{id: 'storage', label: t('Storage', 'فضای ذخیره‌سازی'), values: {basic: '10 GB', pro: '100 GB'}},
        {id: 'support', label: t('Priority support', 'پشتیبانی ویژه'), values: {basic: false, pro: true}}]}/>,
    BaftHeatmap: <C.BaftHeatmap label={t('Orders by shift', 'سفارش‌ها بر اساس نوبت')} locale={language}
      columns={english ? ['Sat', 'Sun', 'Mon'] : ['شنبه', 'یکشنبه', 'دوشنبه']}
      rows={[{label: t('Morning', 'صبح'), values: [4, 8, 12]}, {label: t('Evening', 'عصر'), values: [9, 5, 15]}]}/>,
    BaftCodeBlock: <C.BaftCodeBlock label={t('Sample response', 'نمونهٔ پاسخ')} language="TypeScript" locale={language}
      code={'const id = 1042;\nconst ready = true;'}/>,
    BaftDiffViewer: <C.BaftDiffViewer label={t('Order note changes', 'تغییرات یادداشت سفارش')} locale={language}
      before={t('Delivery in the morning\nCall on arrival', 'تحویل در نوبت صبح\nهنگام رسیدن تماس بگیرید')}
      after={t('Delivery in the afternoon\nCall on arrival', 'تحویل در نوبت عصر\nهنگام رسیدن تماس بگیرید')}/>,
    BaftSparkline: <C.BaftSparkline label={t('Daily visits', 'بازدید روزانه')} values={[12, 16, null, 14, 21, 19, 26]} locale={language}/>,
    BaftCopyButton: <C.BaftCopyButton label={t('Copy ID', 'کپی شناسه')} text="ORD-1042" locale={language}/>,
    BaftSplitPane: <Value initial={40} render={(value, set) => <C.BaftSplitPane value={value} onValueChange={set} locale={language}
      primary={<p style={{padding: '.5rem', margin: 0}}>{t('Order list', 'فهرست سفارش‌ها')}</p>}
      secondary={<p style={{padding: '.5rem', margin: 0}}>{t('Order details', 'جزئیات سفارش')}</p>}/>}/>,
    BaftRating: <Value initial={4} render={(value, set) => <C.BaftRating label={t('Delivery rating', 'امتیاز تحویل')}
      value={value} locale={language} onValueChange={set}/>}/>,
    BaftRatingDistribution: <C.BaftRatingDistribution label={t('Customer ratings', 'امتیازهای مشتریان')} counts={[2, 4, 7, 18, 29]} locale={language}/>,
    BaftTooltip: <C.BaftTooltip label={t('About delivery time', 'دربارهٔ زمان تحویل')} text={t('Estimated arrival at the destination.', 'زمان تقریبی رسیدن به مقصد.')}/>,
    WidgetShell: <C.WidgetShell title={t('Daily report', 'گزارش روز')}>{t('4 shipments recorded.', '۴ ارسال ثبت شد.')}</C.WidgetShell>,
    BaftAccordion: <C.BaftAccordion items={[{id: 'more', label: t('Delivery details', 'جزئیات تحویل'), content: morning}]}/>,
    BaftRecordDetails: <C.BaftRecordDetails label={english ? 'Record details' : undefined} fields={[{label: t('Recipient', 'گیرنده'), value: t('Aban Store', 'فروشگاه آبان')}]}/>,
    BaftCarousel: <C.BaftCarousel label={t('Shipping updates', 'پیگیری ارسال')} slides={slides} locale={language}/>,
    BaftImageGallery: <C.BaftImageGallery label={t('Order photos', 'تصاویر سفارش')} images={demoGalleryImages(english)} locale={language}/>,
    BaftImageCompare: <C.BaftImageCompare label={t('Packaging comparison', 'مقایسهٔ بسته‌بندی')} locale={language}
      before={{src: './assets/gallery-art/parcel-before.svg', alt: t('Open parcel', 'بستهٔ باز'), label: t('Before', 'قبل')}}
      after={{src: './assets/gallery-art/parcel.svg', alt: t('Sealed parcel', 'بستهٔ مهروموم‌شده'), label: t('After', 'بعد')}}/>,
    BaftTextHighlight: <C.BaftTextHighlight text={t('Order shipping status', 'وضعیت ارسال سفارش')} query={t('shipping', 'ارسال')}/>,
    BaftTimeline: <C.BaftTimeline label={english ? 'Timeline' : undefined} events={[{title: t('Order placed', 'ثبت سفارش'), dateTime: '2026-01-01', timeLabel: t('8:30', '۸:۳۰')}]}/>,
    BaftAgenda: <Value initial="review" render={(selected, set) => <C.BaftAgenda label={t('Team agenda', 'برنامهٔ تیم')} locale={language}
      selectable selectedId={selected} onEventSelect={set} events={[
        {id: 'review', date: '2026-05-18', start: '09:00', end: '10:00', title: t('Design review', 'بازبینی طراحی')},
        {id: 'planning', date: '2026-05-18', start: '11:00', title: t('Planning', 'برنامه‌ریزی')},
      ]}/>}/>,
    BaftScheduleCalendar: <Value initial={{month: '2026-05-18', date: '2026-05-18', selected: 'review'}} render={(value, set) =>
      <C.BaftScheduleCalendar label={t('Team schedule', 'برنامهٔ تیم')} locale={language} dir={dir}
        calendar={english ? 'gregorian' : 'jalali'} month={value.month} selectedDate={value.date} selectableEvents selectedId={value.selected}
        onMonthChange={month => set({...value, month, date: month})} onDateSelect={date => set({...value, date})}
        onEventSelect={selected => set({...value, selected})} events={[
          {id: 'review', date: '2026-05-18', start: '09:00', end: '10:00', title: t('Design review', 'بازبینی طراحی')},
          {id: 'planning', date: '2026-05-19', start: '11:00', title: t('Planning', 'برنامه‌ریزی')},
        ]}/>}/>,
    BaftOrgChart: <Value initial="design" render={(selected, set) => <C.BaftOrgChart label={t('Team structure', 'ساختار تیم')}
      locale={language} selectable selectedId={selected} onNodeSelect={set} nodes={[
        {id: 'lead', name: t('Team lead', 'سرپرست تیم'), children: [
          {id: 'design', name: t('Design', 'طراحی')}, {id: 'engineering', name: t('Engineering', 'مهندسی')},
        ]},
      ]}/>}/>,
    BaftDataGrid: <C.BaftDataGrid language={language} rows={rows} columns={[{field: 'name', header: title}]} rowKey={row => row.name}/>,
    BaftBulkActionBar: <Value initial={{count: 2, message: ''}} render={(v, set) => <>
      <C.BaftBulkActionBar selectedCount={v.count} totalCount={5} locale={language}
        actions={[{id: 'archive', label: t('Archive', 'بایگانی'), tone: 'primary'}]}
        onAction={() => set({...v, message: t('Archive requested', 'درخواست بایگانی ثبت شد')})}
        onClear={() => set({count: 0, message: ''})}/>
      {v.message && <p role="status">{v.message}</p>}
    </>}/>,
    GenericCrudTable: <C.GenericCrudTable title={order} rows={rows} columns={fields} rowKey={row => row.name} locale={language}/>,
    CrudSimpleForm: <Value initial={{} as C.CrudValues} render={(v, set) => <C.CrudSimpleForm fields={fields} values={v} onValuesChange={set} onSave={noop} messages={formMessages}/>}/>,
    CrudWizard: <Value initial={{} as C.CrudValues} render={(v, set) => <C.CrudWizard fields={fields} values={v} onValuesChange={set} onSave={noop} messages={formMessages}/>}/>,
    PriceTierDisplay: <C.PriceTierDisplay locale={language} tiers={[{minQuantity: 5, unitPrice: 20000}]}/>,
    AuditLogTable: <C.AuditLogTable locale={language}/>,
    BaftKanbanBoard: <Value initial={[
      {id: '1', columnId: 'todo', title: t('Review order', 'بررسی سفارش')},
      {id: '2', columnId: 'doing', title: t('Pack shipment', 'بسته‌بندی مرسوله')},
    ] as C.BaftBoardCard[]} render={(cards, setCards) => <C.BaftKanbanBoard label={t('Order workflow', 'روند سفارش')} locale={language} movable
      columns={[{id: 'todo', label: t('To do', 'در انتظار')}, {id: 'doing', label: t('In progress', 'در حال انجام')}, {id: 'done', label: t('Done', 'انجام‌شده')}]}
      cards={cards} onCardMove={move => setCards(cards.map(card => card.id === move.cardId ? {...card, columnId: move.toColumnId} : card))}/>}/>,
    BaftFilterBuilder: <Value initial={{expression: {match: 'all', rules: [
      {id: 'rule-1', field: 'city', operator: 'contains', value: t('Tehran', 'تهران')},
    ]} as C.BaftFilterExpression, applied: false}} render={(value, set) => <>
      <C.BaftFilterBuilder label={t('Order filters', 'فیلتر سفارش‌ها')} locale={language} dir={dir}
        value={value.expression} onChange={expression => set({expression, applied: false})}
        onApply={() => set({...value, applied: true})} fields={[{id: 'city', label: t('City', 'شهر'), type: 'text'},
          {id: 'count', label: t('Count', 'تعداد'), type: 'number'}]}/>
      {value.applied && <p role="status">{t('Filters applied.', 'فیلتر اعمال شد.')}</p>}</>}/>,
    BaftPivotTable: <C.BaftPivotTable label={t('Orders by channel', 'سفارش‌ها بر اساس کانال')} locale={language} dir={dir} records={[
      {row: t('North', 'شمال'), column: t('Web', 'وب'), value: 24}, {row: t('North', 'شمال'), column: t('Store', 'فروشگاه'), value: 12},
      {row: t('South', 'جنوب'), column: t('Web', 'وب'), value: 18},
    ]}/>,
    BaftCohortTable: <C.BaftCohortTable label={t('Signup retention', 'نگهداشت ثبت‌نام')} locale={language} dir={dir}
      periods={english ? ['Month 0', 'Month 1', 'Month 2'] : ['ماه ۰', 'ماه ۱', 'ماه ۲']} cohorts={[
        {label: t('January', 'فروردین'), size: 120, retained: [120, 88, 65]},
        {label: t('February', 'اردیبهشت'), size: 104, retained: [104, 74, null]},
      ]}/>,
    BaftTabs: <C.BaftTabs idPrefix="gallery" label={english ? 'Tabs' : undefined} tabs={[
      {label: order, content: t('Order information', 'اطلاعات سفارش')}, {label: t('Shipping', 'ارسال'), content: t('Shipping information', 'اطلاعات ارسال')},
    ]}/>,
    BaftPagination: <Value initial={5} render={(v, set) => <C.BaftPagination page={v} totalPages={20} locale={language} onPageChange={set}/>}/>,
    BaftStepbar: <Value initial={0} render={(v, set) => <C.BaftStepbar label={english ? 'Steps' : undefined}
      steps={[{label: t('Submit', 'ثبت')}, {label: t('Confirm', 'تأیید')}]} selectedIndex={v} linear={false} onSelectedIndexChange={set}/>}/>,
    BaftBreadcrumb: <C.BaftBreadcrumb label={english ? 'Breadcrumb' : undefined} items={[{label: t('Home', 'خانه'), link: '#/overview'}, {label: order}]}/>,
    BaftPageOutline: <Value initial="gallery-outline-overview" render={(activeId, set) => {
      const items = [{id: 'gallery-outline-overview', label: t('Overview', 'نمای کلی')},
        {id: 'gallery-outline-setup', label: t('Setup', 'راه‌اندازی')},
        {id: 'gallery-outline-config', label: t('Configuration', 'پیکربندی'), depth: 1}];
      return <><C.BaftPageOutline label={t('On this page', 'در این صفحه')} locale={language} items={items} activeId={activeId}
        onNavigate={({id, event}) => {event.preventDefault(); set(id); document.getElementById(id)?.focus();}}/>
        {items.map(item => <h4 key={item.id} id={item.id} tabIndex={-1}>{item.label}</h4>)}</>;
    }}/>,
    BaftMenu: <C.BaftMenu label={t('Sample navigation menu', 'نمونهٔ منوی ناوبری')} currentHref="#/docs"
      groups={[{label: t('Guides', 'راهنماها'), icon: C.baftMenuIcons.folder, links: [
        {label: t('Documentation', 'مستندات'), href: '#/docs', icon: C.baftMenuIcons.book},
        {label: t('Icons', 'آیکن‌ها'), href: '#/docs/icons', icon: C.baftMenuIcons.shapes},
      ]}]}/>,
    BaftActionMenu: <Value initial="" render={(value, set) => <><C.BaftActionMenu label={t('Warehouse actions', 'عملیات انبار')}
      actions={[{id: 'view', label: t('View details', 'مشاهدهٔ جزئیات')}, {id: 'rename', label: t('Rename', 'تغییر نام')},
        {id: 'archive', label: t('Archive', 'بایگانی'), disabled: true}]} onAction={set}/>
      <p role="status">{value ? t('Action selected', 'عملیات انتخاب شد') : t('Choose an action', 'یک عملیات انتخاب کنید')}</p></>}/>,
    BaftCommandPalette: <CommandSample language={language} label={t('Commands', 'فرمان‌ها')} trigger={t('Open commands', 'باز کردن فرمان‌ها')}
      commands={[{id: 'new', label: t('New order', 'سفارش جدید')}, {id: 'history', label: t('Order history', 'سابقه سفارش')}]}/>,
    BaftTreeView: <Value initial={{selected: 'orders', expanded: ['projects']}} render={(value, set) =>
      <C.BaftTreeView label={t('Projects', 'پروژه‌ها')} nodes={treeNodes} selectedId={value.selected} expandedIds={value.expanded}
        onSelectedChange={selected => set({...value, selected})} onExpandedChange={expanded => set({...value, expanded})}/>}/>,
    BaftTreeSelect: <Value initial="orders" render={(selected, set) =>
      <C.BaftTreeSelect label={t('Project destination', 'مقصد پروژه')} nodes={treeNodes} selectedId={selected}
        locale={language} dir={dir} onSelect={set}/>}/>,
    CartMenu: <C.CartMenu {...(english ? {title: 'Cart', emptyLabel: 'Your cart is empty.', removeLabel: 'Remove', checkoutLabel: 'View cart'} : {})}/>,
    QuickAccessMenu: <C.QuickAccessMenu title={english ? 'Quick access' : undefined} emptyLabel={english ? 'No shortcuts yet.' : undefined}
      items={[{id: 'orders', label: t('Orders', 'سفارش‌ها'), href: '#/orders'}]}/>,
    NotificationMenu: <C.NotificationMenu items={[notice]} {...(english ? {
      title: 'Notifications', markAllLabel: 'Mark all as read', unreadLabel: 'Unread', emptyLabel: 'No notifications.', loadingLabel: 'Loading…',
    } : {})}/>,
    GlobalSearch: <C.GlobalSearch {...(english ? {
      label: 'Search', prompt: 'Enter a product or supplier name.', emptyLabel: 'No results found.', clearLabel: 'Clear', loadingLabel: 'Searching…',
    } : {})}/>,
    SmartGuideAssistant: <C.SmartGuideAssistant open {...(english ? {
      title: 'Guide', closeLabel, nextLabel: 'Next step', finishLabel: 'Finish', commandLabel: 'Assistant command', sendLabel: 'Send', voiceLabel: 'Voice command',
    } : {})}/>,
    WorkspaceMenu: <C.WorkspaceMenu allowed><a href="#/overview">{t('Operations workspace', 'میز عملیات')}</a></C.WorkspaceMenu>,
    BaftThemeToggle: <C.BaftThemeToggle defaultValue="dark" label={themeLabel} labels={themeLabels}/>,
    BaftAppShell: <GalleryAppShell brand={t('Baft', 'بافت')} themeLabel={themeLabel} themeModeLabels={themeLabels}
      loadingLabel={loadingLabel} skipLabel={english ? 'Skip to content' : undefined}>{t('Operations workspace', 'میز عملیات')}</GalleryAppShell>,
    PlatformAdminPageShell: <C.PlatformAdminPageShell title={t('Manage orders', 'مدیریت سفارش‌ها')} eyebrow={english ? 'Platform administration' : undefined}/>,
    BaftSplash: <C.BaftSplash>{english ? 'Loading…' : undefined}</C.BaftSplash>,
    BaftLoadingBar: <C.BaftLoadingBar label={loadingLabel}/>,
    BaftProgressRing: <C.BaftProgressRing label={t('Sync progress', 'پیشرفت همگام‌سازی')} value={65} locale={language}/>,
    BaftAlert: <C.BaftAlert title={t('Shipping delayed', 'ارسال با تأخیر')} message={t('The carrier will update the estimate.', 'زمان تخمینی توسط پیک به‌روز می‌شود.')} tone="warning"/>,
    BaftSkeleton: <C.BaftSkeleton/>,
    BaftBusyIndicator: <C.BaftBusyIndicator busy label={english ? 'Processing' : undefined}>{t('Request', 'درخواست')}</C.BaftBusyIndicator>,
    DataState: <C.DataState state="empty" stateTitle={english ? 'No data yet' : undefined}/>,
    BaftSyncStatus: <Value initial={false} render={(done, setDone) => <C.BaftSyncStatus label={t('Order data', 'داده‌های سفارش')}
      locale={language} state="synced" now={1774440000000} lastSyncedAt={done ? 1774440000000 : 1774432800000}
      staleAfterMs={3600000} announce retryable onRetry={() => setDone(true)}/>}/>,
    BaftNotificationInbox: <Value<readonly C.BaftInboxItem[]> initial={[
      {id: '1', title: t('Order ready', 'سفارش آماده است'), read: false, createdAt: 1774432800000},
      {id: '2', title: t('Stock updated', 'موجودی به‌روز شد'), read: true, createdAt: 1774429200000},
    ]} render={(items, set) => <C.BaftNotificationInbox label={t('Recent notifications', 'اعلان‌های اخیر')}
      locale={language} now={1774440000000} items={items} onReadChange={({ids, read}) =>
        set(items.map(item => ids.includes(item.id) ? {...item, read} : item))}/>}/>,
    BaftEmptyState: <Value initial={false} render={(created, set) => created
      ? <p role="status">{t('Order created', 'سفارش ساخته شد')}</p>
      : <C.BaftEmptyState title={t('No orders yet', 'هنوز سفارشی ثبت نشده')} description={t('Create an order to start tracking deliveries.', 'برای پیگیری ارسال، یک سفارش بسازید.')}
          primary={{label: t('Create order', 'ساخت سفارش')}} onPrimaryAction={() => set(true)}/>}/>,
    BaftErrorSummary: <C.BaftErrorSummary heading={english ? 'Check the following fields' : undefined} errors={[{message: t('Enter the recipient name.', 'نام گیرنده را وارد کنید.')}]}/>,
    BaftNotification: <C.BaftNotification item={{id: 1, message: t('Order placed.', 'سفارش ثبت شد.'), variant: 'success'}} onDismiss={noop} dismissLabel={dismissLabel}/>,
    BaftNotificationOutlet: <Outlet message={t('Changes saved.', 'تغییرات ذخیره شد')} dismissLabel={dismissLabel}/>,
    BaftDialog: <DialogSample {...dialog} show={close => <C.BaftDialog title={t('Details', 'جزئیات')} closeLabel={closeLabel} onDismiss={close}>{t('The order is ready.', 'سفارش آماده است.')}</C.BaftDialog>}/>,
    BaftDrawer: <DialogSample {...dialog} show={close => <C.BaftDrawer title={t('Order details', 'جزئیات سفارش')} locale={language} onDismiss={close}><p>{t('The order is ready to ship.', 'سفارش آمادهٔ ارسال است.')}</p></C.BaftDrawer>}/>,
    BaftPopover: <C.BaftPopover triggerLabel={t('Shipping information', 'اطلاعات ارسال')} title={t('Delivery window', 'بازهٔ تحویل')} locale={language}>
      <p>{t('Delivery is available from 9 AM to noon.', 'تحویل از ساعت ۹ تا ۱۲ انجام می‌شود.')}</p>
    </C.BaftPopover>,
    BaftFilterBar: <Value initial={[{id: 'status', label: t('Status', 'وضعیت'), value: t('Open', 'باز')}]} render={(v, set) =>
      <C.BaftFilterBar label={t('Active filters', 'فیلترهای فعال')} filters={v} locale={language}
        onRemove={id => set(v.filter(f => f.id !== id))} onClear={() => set([])}/>}/>,
    BaftMessageBox: <DialogSample {...dialog} show={close => <C.BaftMessageBox title={t('Message', 'پیام')} message={t('The order was placed.', 'ثبت انجام شد.')}
      actions={english ? [{value: 'ok', label: 'OK'}] : undefined} onResult={close}/>}/>,
    ConfirmDialog: <DialogSample {...dialog} show={close => <C.ConfirmDialog data={{title: t('Finalize order', 'ثبت نهایی'), message: t('Place this order?', 'سفارش ثبت شود؟'),
      ...(english ? {confirmLabel: 'Place order', cancelLabel: 'Cancel'} : {}),
    }} onResult={close}/>}/>,
    NotificationDetailsDialog: <DialogSample {...dialog} show={close => <C.NotificationDetailsDialog item={notice} closeLabel={closeLabel} onDismiss={close}/>}/>,
    SetupPrerequisiteDialog: <DialogSample {...dialog} show={close => <C.SetupPrerequisiteDialog title={english ? 'Setup required' : undefined}
      detail={t('Choose a warehouse first.', 'ابتدا انبار را انتخاب کنید.')} requiredStep="warehouse" onSetup={close} onDismiss={close}/>}/>,
    SelectPublicProductDialog: <DialogSample {...dialog} show={close => <C.SelectPublicProductDialog title={english ? 'Select a product' : undefined} products={[]} onSelect={close} onDismiss={close}/>}/>,
  } satisfies Record<CatalogReactExport, React.ReactElement>;
}

export const samples = createSamples('fa');
const englishSamples = createSamples('en');

const categories = Object.entries(componentCategories) as [ComponentCategory, string][];
const number = new Intl.NumberFormat('fa');

type GallerySearch = {query: string; setQuery: (value: string) => void; focus: () => void};

const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function GalleryPreview({view, language, label, children}: {
  view: 'list' | 'grid'; language: PreviewLanguage; label: string; children: ReactNode;
}) {
  const client = useSyncExternalStore(subscribeToHydration, getClientSnapshot, getServerSnapshot);
  const [mounted, setMounted] = useState(false);
  const sample = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!client || mounted || view !== 'grid' || !sample.current) return;
    if (typeof IntersectionObserver === 'undefined') {setMounted(true); return;}
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {setMounted(true); observer.disconnect();}
    }, {rootMargin: '400px 0px'});
    observer.observe(sample.current);
    return () => observer.disconnect();
  }, [client, mounted, view]);

  return <details open={view === 'grid' ? true : undefined}
    onToggle={event => {if (view === 'list' && event.currentTarget.open) setMounted(true);}}
    onFocus={event => {if (event.currentTarget.open) setMounted(true);}}>
    <summary aria-label={label}>{language === 'en' ? 'Preview' : 'پیش‌نمایش'}</summary>
    <div key={language} ref={sample} className="ref-library-sample" lang={language} dir={language === 'en' ? 'ltr' : 'rtl'}>
      {mounted || !client ? children : null}
    </div>
  </details>;
}

export function Gallery({theme = 'light', ...props}: {english?: boolean; search?: GallerySearch; theme?: C.BaftThemeMode}) {
  return <GalleryTheme.Provider value={theme}><GalleryContent {...props}/></GalleryTheme.Provider>;
}

function GalleryContent({english = false, search}: {english?: boolean; search?: GallerySearch}) {
  const t = (en: string, fa: string) => english ? en : fa;
  const language = english ? 'en' : 'fa';
  const previews = english ? englishSamples : samples;
  const [localQuery, setLocalQuery] = useState('');
  const query = search?.query ?? localQuery;
  const setQuery = search?.setQuery ?? setLocalQuery;
  const [category, setCategory] = useState<ComponentCategory | 'all'>('all');
  const [view, setView] = useState<'list' | 'grid'>('grid');
  const poster = new URLSearchParams(location.search).has('poster');
  const matches = (query.trim() ? searchDocs(query) : componentCatalog)
    .filter(component => category === 'all' || component.category === category);
  const hasFilters = !!query.trim() || category !== 'all';
  function clearFilters(button: HTMLButtonElement) {
    // The reset control disappears after clearing. Keep focus on a useful control.
    const library = button.closest('.ref-library');
    if (query.trim()) {
      if (search) search.focus();
      else library?.querySelector<HTMLInputElement>('.ref-library-search input')?.focus();
    } else {
      const select = library?.querySelector<HTMLSelectElement>('[data-library-category-select]');
      if (select?.getClientRects().length) select.focus();
      else library?.querySelector<HTMLButtonElement>('[data-library-category="all"]')?.focus();
    }
    setQuery(''); setCategory('all');
  }

  if (poster) return <section data-poster lang="fa" dir="rtl" className="catalog" aria-label="فهرست کامپوننت‌ها">
    <header><strong>بافت · Baft UI</strong><h2>کتابخانهٔ کامپوننت‌ها</h2><p>{number.format(componentCount)} کامپوننت مستقل</p></header>
    <div className="catalog-grid">{componentCatalog.map(({id, reactExport}) =>
      <section key={id} className="specimen"><h3 lang="en" dir="ltr">{reactExport}</h3>{samples[reactExport]}</section>
    )}</div>
  </section>;

  return <section className="catalog ref-library" aria-label={t('Components', 'فهرست کامپوننت‌ها')}>
    <div className="ref-library-toolbar">
      {!search && <label className="ref-library-search">
        <RefIcon name="search" /><span className="bf-visually-hidden">{t('Search components', 'جست‌وجوی کامپوننت‌ها')}</span>
        <C.Input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={t('Search in components', 'جست‌وجو در کامپوننت‌ها')} />
      </label>}
      <div className="ref-library-view" role="group" aria-label={t('Component view', 'نمای کامپوننت‌ها')}>
        <C.Button type="button" variant="ghost" aria-pressed={view === 'list'} onClick={() => setView('list')}><RefIcon name="list" />{t('List', 'فهرست')}</C.Button>
        <C.Button type="button" variant="ghost" aria-pressed={view === 'grid'} onClick={() => setView('grid')}><RefIcon name="grid" />{t('Grid', 'شبکه')}</C.Button>
      </div>
    </div>
    <div className="ref-library-filters" role="group" aria-label={t('Component categories', 'دسته‌بندی کامپوننت‌ها')}>
      <C.Button type="button" variant="ghost" data-library-category="all" aria-pressed={category === 'all'} onClick={() => setCategory('all')}>{t('All', 'همه')}</C.Button>
      {categories.map(([id, label]) => <C.Button key={id} type="button" variant="ghost" aria-pressed={category === id}
        onClick={() => setCategory(id)}><RefIcon path={categoryIcons[id]} />{english ? workspaceCategories[id] : label}</C.Button>)}
    </div>
    <label className="ref-library-category">
      <span>{t('Category', 'دسته‌بندی')}</span>
      <C.Select data-library-category-select value={category} onChange={event => setCategory(event.target.value as ComponentCategory | 'all')}>
        <option value="all">{t('All categories', 'همهٔ دسته‌بندی‌ها')}</option>
        {categories.map(([id, label]) => <option key={id} value={id}>{english ? workspaceCategories[id] : label}</option>)}
      </C.Select>
    </label>
    <div className="ref-library-countbar">
      <p className="ref-library-count" role="status">{english ? `${matches.length} ${matches.length === 1 ? 'component' : 'components'}` : `${number.format(matches.length)} کامپوننت`}</p>
      {hasFilters && matches.length > 0 && <C.Button variant="ghost" size="sm" onClick={event => clearFilters(event.currentTarget)}>{t('Clear filters', 'پاک کردن فیلترها')}</C.Button>}
    </div>
    {matches.length === 0 ? <div className="ref-library-empty">
      <p>{t('No components found.', 'کامپوننتی پیدا نشد.')}</p>
      <C.Button variant="ghost" onClick={event => clearFilters(event.currentTarget)}>{t('Clear filters', 'پاک کردن فیلترها')}</C.Button>
    </div> : <ul className="ref-library-items" data-view={view}>
      {matches.map(component => {
        const {id, category, nameFa, nameEn, reactExport} = component;
        return <li key={id}>
          <div className="ref-library-item">
            <a className="ref-library-name" href={componentHref(id)}><RefIcon path={iconForComponent(component)} /><span>{english ? nameEn : nameFa}</span></a>
            <small>{english ? workspaceCategories[category] : componentCategories[category]}</small><bdi lang="en">{reactExport}</bdi>
          </div>
          <GalleryPreview key={view} view={view} language={language} label={t('Preview ' + nameEn, 'پیش‌نمایش ' + nameFa)}>
            {previews[reactExport]}
          </GalleryPreview>
        </li>;
      })}
    </ul>}
  </section>;
}
