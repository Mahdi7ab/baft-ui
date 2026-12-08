import {RefIcon} from './ref-icon';
import React, {useState,type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import * as C from '../react';
import {componentCatalog, componentCategories, componentCount, type CatalogReactExport, type ComponentCategory} from './component-catalog';
import {searchDocs} from './docs-search-index';
import {categoryIcons, componentHref, iconForComponent} from './routes';
import {workspaceCategories} from './workspace-navigation';
const options=[{key:1,label:'انبار مرکزی'},{key:2,label:'انبار غرب'}];
const notice={id:'1',title:'آمادهٔ ارسال',message:'سفارش بررسی شد.',isRead:false};
const fields=[{key:'name',header:'عنوان'}] as const;
const rows=[{name:'سفارش ۱۰۲۴'}];
const noop=()=>{};
function DialogSample({show}:{show:(close:()=>void)=>ReactNode}) {
  const [open,set]=useState(false), [frame,setFrame]=useState<Document|null>(null);
  // Each poster dialog needs its own top layer; otherwise it obscures the whole sheet.
  if (new URLSearchParams(location.search).has('poster')) return <><iframe title="نمونهٔ گفت‌وگو" srcDoc={'<!doctype html><html dir="rtl" lang="fa"><head>'+Array.from(document.querySelectorAll('link[rel=stylesheet],style')).map(el=>el.outerHTML).join('')+'</head><body></body></html>'} onLoad={e=>setFrame(e.currentTarget.contentDocument)}/>{frame && createPortal(show(noop),frame.body)}</>;
  return <><C.Button onClick={()=>set(true)}><RefIcon name="play" />نمایش نمونه</C.Button>{open && show(()=>set(false))}</>;
}
function Outlet(){const [queue]=useState(()=>{const q=new C.BaftToastQueue();q.notify('تغییرات ذخیره شد',{duration:0});return q});return <C.BaftNotificationOutlet queue={queue}/>}
function Value<T,>({initial,render}:{initial:T;render:(v:T,set:(v:T)=>void)=>ReactNode}){const [v,set]=useState(initial);return render(v,set)}
export const samples = {
  Button:<C.Button>ثبت سفارش</C.Button>, Input:<C.Input aria-label="نام" placeholder="نام گیرنده"/>, Textarea:<C.Textarea aria-label="توضیحات" placeholder="یادداشت تحویل"/>, Select:<C.Select aria-label="انبار"><option>انبار مرکزی</option></C.Select>, Choice:<label><C.Choice defaultChecked/> فعال</label>, FormField:<C.FormField label="شناسه">{attrs=><C.Input {...attrs} defaultValue="۱۰۲۴"/>}</C.FormField>,
  BaftMaskedInput:<Value initial="0912" render={(v,set)=><C.BaftMaskedInput aria-label="تلفن" mask="mobile" value={v} onValueChange={set}/>}/>, PriceInput:<Value initial={125000 as number|null} render={(v,set)=><C.PriceInput aria-label="مبلغ" value={v} onValueChange={set}/>}/>, GroupedNumberInput:<Value initial={1200 as number|null} render={(v,set)=><C.GroupedNumberInput aria-label="تعداد" value={v} onValueChange={set}/>}/>,
  BaftTextEditor:<C.BaftTextEditor label="یادداشت سفارش" defaultValue="<p>تحویل در نوبت صبح</p>" toolbar={['bold','italic','link','table']} />,
  BaftDatePicker:<C.BaftDatePicker label="تاریخ"/>, BaftTimePicker:<C.BaftTimePicker label="ساعت"/>, BaftDateTimePicker:<C.BaftDateTimePicker label="زمان تحویل"/>, BaftDateRangePicker:<C.BaftDateRangePicker label="بازه"/>,
  BaftFileUpload:<Value initial={[] as File[]} render={(v,set)=><C.BaftFileUpload label="پیوست" value={v} onChange={set}/>}/>, BaftMultiSelect:<Value initial={[1] as C.BaftFieldKey[]} render={(v,set)=><C.BaftMultiSelect label="مقصدها" options={options} value={v} onChange={set}/>}/>, BaftLookup:<Value initial={1 as C.BaftFieldKey|null} render={(v,set)=><C.BaftLookup label="جست‌وجوی مقصد" options={options} value={v} onChange={set}/>}/>,
  BaftKeyHint:<C.BaftKeyHint keys={['Ctrl','S']} label="ذخیره"/>, BaftCapacityMeter:<C.BaftCapacityMeter label="ظرفیت انبار" value={65}/>, BaftAvatar:<C.BaftAvatar name="سارا احمدی"/>, BaftCountBadge:<C.BaftCountBadge count={12}/>, BaftChip:<C.BaftChip text="ارسال امروز"/>, StatusBadge:<C.StatusBadge label="آماده" tone="success"/>,
  BaftCard:<C.BaftCard cardTitle="انبار مرکزی">نوبت صبح</C.BaftCard>, ActionCard:<C.ActionCard title="پیگیری سفارش" href="#/orders"/>, StatCard:<C.StatCard title="سفارش‌های امروز" value="۱۲"/>, BaftChart:<C.BaftChart label="سفارش‌های ثبت‌شده" categories={['فروردین','اردیبهشت','خرداد']} series={[{label:'تعداد سفارش',values:[24,32,28]}]}/>, WidgetShell:<C.WidgetShell title="گزارش روز">۴ ارسال ثبت شد.</C.WidgetShell>, BaftAccordion:<C.BaftAccordion items={[{id:'more',label:'جزئیات تحویل',content:'نوبت صبح'}]}/>, BaftRecordDetails:<C.BaftRecordDetails fields={[{label:'گیرنده',value:'فروشگاه آبان'}]}/>, BaftTimeline:<C.BaftTimeline events={[{title:'ثبت سفارش',dateTime:'2026-01-01',timeLabel:'۸:۳۰'}]}/>,
  BaftDataGrid:<C.BaftDataGrid rows={rows} columns={[{field:'name',header:'عنوان'}]} rowKey={r=>r.name}/>, GenericCrudTable:<C.GenericCrudTable title="سفارش" rows={rows} columns={fields} rowKey={r=>r.name}/>, CrudSimpleForm:<Value initial={{} as C.CrudValues} render={(v,set)=><C.CrudSimpleForm fields={fields} values={v} onValuesChange={set} onSave={noop}/>}/>, CrudWizard:<Value initial={{} as C.CrudValues} render={(v,set)=><C.CrudWizard fields={fields} values={v} onValuesChange={set} onSave={noop}/>}/>, PriceTierDisplay:<C.PriceTierDisplay tiers={[{minQuantity:5,unitPrice:20000}]}/>, AuditLogTable:<C.AuditLogTable/>,
  BaftTabs:<C.BaftTabs idPrefix="gallery" tabs={[{label:'سفارش',content:'اطلاعات سفارش'},{label:'ارسال',content:'اطلاعات ارسال'}]}/>, BaftStepbar:<Value initial={0} render={(v,set)=><C.BaftStepbar steps={[{label:'ثبت'},{label:'تأیید'}]} selectedIndex={v} linear={false} onSelectedIndexChange={set}/>}/>, BaftBreadcrumb:<C.BaftBreadcrumb items={[{label:'خانه',link:'#/overview'},{label:'سفارش'}]}/>, BaftMenu:<C.BaftMenu label="نمونهٔ منوی ناوبری" currentHref="#/docs" groups={[{label:'راهنماها',icon:C.baftMenuIcons.folder,links:[{label:'مستندات',href:'#/docs',icon:C.baftMenuIcons.book},{label:'آیکن‌ها',href:'#/docs/icons',icon:C.baftMenuIcons.shapes}]}]}/>, CartMenu:<C.CartMenu/>, QuickAccessMenu:<C.QuickAccessMenu items={[{id:'orders',label:'سفارش‌ها',href:'#/orders'}]}/>, NotificationMenu:<C.NotificationMenu items={[notice]}/>, GlobalSearch:<C.GlobalSearch/>, SmartGuideAssistant:<C.SmartGuideAssistant open/>, WorkspaceMenu:<C.WorkspaceMenu allowed><a href="#/overview">میز عملیات</a></C.WorkspaceMenu>,
  BaftThemeToggle:<C.BaftThemeToggle defaultValue="dark"/>, BaftAppShell:<C.BaftAppShell brand="بافت">میز عملیات</C.BaftAppShell>, PlatformAdminPageShell:<C.PlatformAdminPageShell title="مدیریت سفارش‌ها"/>, BaftSplash:<C.BaftSplash/>, BaftLoadingBar:<C.BaftLoadingBar/>, BaftSkeleton:<C.BaftSkeleton/>, BaftBusyIndicator:<C.BaftBusyIndicator busy>درخواست</C.BaftBusyIndicator>, DataState:<C.DataState state="empty"/>, BaftErrorSummary:<C.BaftErrorSummary errors={[{message:'نام گیرنده را وارد کنید.'}]}/>, BaftNotification:<C.BaftNotification item={{id:1,message:'سفارش ثبت شد.',variant:'success'}} onDismiss={noop}/>, BaftNotificationOutlet:<Outlet/>,
  BaftDialog:<DialogSample show={close=><C.BaftDialog title="جزئیات" onDismiss={close}>سفارش آماده است.</C.BaftDialog>}/>, BaftMessageBox:<DialogSample show={close=><C.BaftMessageBox title="پیام" message="ثبت انجام شد." onResult={close}/>}/>, ConfirmDialog:<DialogSample show={close=><C.ConfirmDialog data={{title:'ثبت نهایی',message:'سفارش ثبت شود؟'}} onResult={close}/>}/>, NotificationDetailsDialog:<DialogSample show={close=><C.NotificationDetailsDialog item={notice} onDismiss={close}/>}/>, SetupPrerequisiteDialog:<DialogSample show={close=><C.SetupPrerequisiteDialog detail="ابتدا انبار را انتخاب کنید." requiredStep="warehouse" onSetup={close} onDismiss={close}/>}/>, SelectPublicProductDialog:<DialogSample show={close=><C.SelectPublicProductDialog products={[]} onSelect={close} onDismiss={close}/>}/>,
} satisfies Record<CatalogReactExport, React.ReactElement>;

const categories = Object.entries(componentCategories) as [ComponentCategory, string][];
const number = new Intl.NumberFormat('fa');

type GallerySearch = {query: string; setQuery: (value: string) => void; focus: () => void};

export function Gallery({english = false, search}: {english?: boolean; search?: GallerySearch}) {
  const t = (en: string, fa: string) => english ? en : fa;
  const [localQuery, setLocalQuery] = useState('');
  const query = search?.query ?? localQuery;
  const setQuery = search?.setQuery ?? setLocalQuery;
  const [category, setCategory] = useState<ComponentCategory | 'all'>('all');
  const [view, setView] = useState<'list' | 'grid'>('list');
  const poster = new URLSearchParams(location.search).has('poster');
  const matches = (query.trim() ? searchDocs(query) : componentCatalog)
    .filter(component => category === 'all' || component.category === category);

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
      <C.Button type="button" variant="ghost" aria-pressed={category === 'all'} onClick={() => setCategory('all')}>{t('All', 'همه')}</C.Button>
      {categories.map(([id, label]) => <C.Button key={id} type="button" variant="ghost" aria-pressed={category === id}
        onClick={() => setCategory(id)}><RefIcon path={categoryIcons[id]} />{english ? workspaceCategories[id] : label}</C.Button>)}
    </div>
    <p className="ref-library-count" role="status">{english ? `${matches.length} ${matches.length === 1 ? 'component' : 'components'}` : `${number.format(matches.length)} کامپوننت`}</p>
    {matches.length === 0 ? <div className="ref-library-empty">
      <p>{t('No components found.', 'کامپوننتی پیدا نشد.')}</p>
      <C.Button variant="ghost" onClick={event => {
        if (search) search.focus();
        else event.currentTarget.closest('.ref-library')?.querySelector('input')?.focus();
        setQuery(''); setCategory('all');
      }}>{t('Clear filters', 'پاک کردن فیلترها')}</C.Button>
    </div> : <ul className="ref-library-items" data-view={view}>
      {matches.map(component => {
        const {id, category, nameFa, nameEn, reactExport} = component;
        return <li key={id}>
          <div className="ref-library-item">
            <a className="ref-library-name" href={componentHref(id)}><RefIcon path={iconForComponent(component)} /><span>{english ? nameEn : nameFa}</span></a>
            <small>{english ? workspaceCategories[category] : componentCategories[category]}</small><bdi lang="en">{reactExport}</bdi>
          </div>
          <details open={view === 'grid' ? true : undefined} key={view}>
            <summary aria-label={t('Preview ' + nameEn, 'پیش‌نمایش ' + nameFa)}>{t('Preview', 'پیش‌نمایش')}</summary>
            <div className="ref-library-sample" lang="fa" dir="rtl">{samples[reactExport]}</div>
          </details>
        </li>;
      })}
    </ul>}
  </section>;
}
