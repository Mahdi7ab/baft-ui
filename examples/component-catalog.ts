import type * as ReactApi from '../react';

export const componentCategories = {
  forms: 'فرم و ورود اطلاعات',
  editing: 'تاریخ، زمان و ویرایش محتوا',
  data: 'داده و گردش‌کار',
  navigation: 'ناوبری، منو و پوسته',
  display: 'نمایش اطلاعات',
  feedback: 'بازخورد و گفت‌وگو',
} as const;

export type ComponentCategory = keyof typeof componentCategories;

function component<Id extends string, Category extends ComponentCategory, ReactExport extends keyof typeof ReactApi>(
  id: Id, category: Category, nameFa: string, nameEn: string,
  reactExport: ReactExport, angularExport: string | null, aliases: readonly string[] = [],
) {
  return {id, category, nameFa, nameEn, reactExport, angularExport, aliases} as const;
}

/** One row per independent gallery component, in gallery order. IDs are stable across export renames.
 * Angular exports are counterparts, not extra entries or a claim of identical APIs. Null denotes no counterpart.
 */
export const componentCatalog = [
  component('button', 'forms', 'دکمه', 'Button', 'Button', 'UiButtonComponent'),
  component('action-bar', 'forms', 'نوار عملیات', 'Action Bar', 'BaftActionBar', 'BaftActionBarComponent', ['Action Buttons', 'گروه عملیات']),
  // Angular's app-input handles both native input and textarea elements.
  component('input', 'forms', 'ورودی متن', 'Input', 'Input', 'UiInputComponent', ['Text Box', 'تکست باکس']),
  component('textarea', 'forms', 'ورودی چندخطی', 'Textarea', 'Textarea', 'UiInputComponent'),
  component('select', 'forms', 'فهرست انتخاب', 'Select', 'Select', 'UiSelectDirective'),
  component('choice', 'forms', 'گزینهٔ انتخابی', 'Choice', 'Choice', 'UiChoiceDirective'),
  component('switch', 'forms', 'سوییچ', 'Switch', 'BaftSwitch', 'BaftSwitchComponent', ['Toggle Switch', 'کلید روشن و خاموش']),
  component('slider', 'forms', 'اسلایدر', 'Slider', 'BaftSlider', 'BaftSliderComponent', ['Range Slider', 'ورودی بازه']),
  component('range-slider', 'forms', 'انتخاب بازهٔ عددی', 'Range Slider', 'BaftRangeSlider', 'BaftRangeSliderComponent', ['Dual Slider', 'دو حد']),
  component('number-stepper', 'forms', 'تنظیم‌گر عدد', 'Number Stepper', 'BaftNumberStepper', 'BaftNumberStepperComponent', ['Quantity', 'افزایش و کاهش']),
  component('segmented-control', 'forms', 'انتخاب قطعه‌ای', 'Segmented Control', 'BaftSegmentedControl', 'BaftSegmentedControlComponent', ['Segmented Toggle']),
  component('tag-input', 'forms', 'ورودی برچسب', 'Tag Input', 'BaftTagInput', 'BaftTagInputComponent', ['Tags', 'تگ']),
  component('form-field', 'forms', 'فیلد فرم', 'Form Field', 'FormField', 'UiFormFieldComponent'),
  component('masked-input', 'forms', 'ورودی قالب‌دار', 'Masked Input', 'BaftMaskedInput', 'BaftInputMaskDirective'),
  component('pin-input', 'forms', 'ورودی کد یک‌بارمصرف', 'One-Time Code Input', 'BaftPinInput', 'BaftPinInputComponent', ['OTP', 'PIN', 'کد تایید']),
  component('password-input', 'forms', 'ورودی رمز عبور', 'Password Input', 'BaftPasswordInput', 'BaftPasswordInputComponent', ['Show password', 'رمز']),
  component('color-picker', 'forms', 'انتخاب رنگ', 'Color Picker', 'BaftColorPicker', 'BaftColorPickerComponent', ['Color Palette', 'پالت رنگ']),
  component('combobox', 'forms', 'ورودی با پیشنهاد', 'Combobox', 'BaftCombobox', 'BaftComboboxComponent', ['Autocomplete', 'تکمیل خودکار']),
  component('transfer-list', 'forms', 'انتقال بین دو فهرست', 'Transfer List', 'BaftTransferList', 'BaftTransferListComponent', ['Dual Listbox', 'انتخاب دو فهرستی']),
  component('inline-edit', 'forms', 'ویرایش درجا', 'Inline Edit', 'BaftInlineEdit', 'BaftInlineEditComponent', ['Editable Text', 'ویرایش متن']),
  component('price-input', 'forms', 'ورودی قیمت', 'Price Input', 'PriceInput', 'PriceInputDirective'),
  component('grouped-number-input', 'forms', 'ورودی عدد با جداکننده', 'Grouped Number Input', 'GroupedNumberInput', 'GroupedNumberInputDirective'),
  component('text-editor', 'editing', 'ویرایشگر متن غنی', 'Rich Text Editor', 'BaftTextEditor', 'BaftTextEditorComponent', ['WYSIWYG', 'ادیتور متن']),
  component('date-picker', 'editing', 'انتخاب تاریخ', 'Date Picker', 'BaftDatePicker', 'BaftDatePicker', ['Calendar', 'تقویم']),
  component('date-calendar', 'editing', 'تقویم انتخاب تاریخ', 'Date Calendar', 'BaftDateCalendar', 'BaftDateCalendarComponent', ['Inline Calendar', 'تقویم درون‌صفحه']),
  component('time-picker', 'editing', 'انتخاب ساعت', 'Time Picker', 'BaftTimePicker', 'BaftTimePicker'),
  component('date-time-picker', 'editing', 'انتخاب تاریخ و ساعت', 'Date and Time Picker', 'BaftDateTimePicker', 'BaftDateTimePicker'),
  component('date-range-picker', 'editing', 'انتخاب بازهٔ تاریخ', 'Date Range Picker', 'BaftDateRangePicker', 'BaftDateRangePicker'),
  component('time-range-picker', 'editing', 'انتخاب بازهٔ ساعت', 'Time Range Picker', 'BaftTimeRangePicker', 'BaftTimeRangePicker'),
  component('date-time-range-picker', 'editing', 'انتخاب بازهٔ تاریخ و ساعت', 'Date and Time Range Picker', 'BaftDateTimeRangePicker', 'BaftDateTimeRangePicker'),
  component('file-upload', 'forms', 'بارگذاری فایل', 'File Upload', 'BaftFileUpload', 'BaftFileUploadComponent', ['Attachment', 'آپلود فایل', 'پیوست']),
  component('file-list', 'forms', 'فهرست وضعیت فایل‌ها', 'File Status List', 'BaftFileList', 'BaftFileListComponent', ['Upload Queue', 'صف بارگذاری']),
  component('multi-select', 'forms', 'انتخاب چندتایی', 'Multi-select', 'BaftMultiSelect', 'BaftMultiSelectComponent'),
  component('lookup', 'forms', 'انتخاب با جست‌وجو', 'Lookup', 'BaftLookup', 'BaftLookupComponent', ['Entity Picker', 'لوکاپ']),
  component('key-hint', 'display', 'راهنمای کلید', 'Keyboard Hint', 'BaftKeyHint', 'BaftKeyHintComponent'),
  component('capacity-meter', 'display', 'نشانگر ظرفیت', 'Capacity Meter', 'BaftCapacityMeter', 'BaftCapacityMeterComponent'),
  component('avatar', 'display', 'تصویر کاربر', 'Avatar', 'BaftAvatar', 'BaftAvatarComponent'),
  component('avatar-group', 'display', 'گروه آواتار', 'Avatar Group', 'BaftAvatarGroup', 'BaftAvatarGroupComponent', ['Team Members', 'اعضای تیم']),
  component('count-badge', 'display', 'نشان شمارنده', 'Count Badge', 'BaftCountBadge', 'BaftCountBadgeComponent'),
  component('chip', 'display', 'برچسب کوچک', 'Chip', 'BaftChip', 'BaftChipComponent'),
  component('status-badge', 'display', 'نشان وضعیت', 'Status Badge', 'StatusBadge', 'UiStatusBadgeComponent'),
  component('card', 'display', 'کارت', 'Card', 'BaftCard', 'BaftCardComponent'),
  component('action-card', 'display', 'کارت اقدام', 'Action Card', 'ActionCard', 'UiActionCardComponent'),
  component('stat-card', 'display', 'کارت آمار', 'Stat Card', 'StatCard', 'UiStatCardComponent'),
  component('chart', 'display', 'نمودار داده', 'Chart', 'BaftChart', 'BaftChartComponent', ['Data Visualization', 'Column Chart', 'Bar Chart', 'Line Chart', 'Area Chart', 'Pie Chart', 'Donut Chart', 'چارت', 'دونات', 'نمودار ستونی', 'نمودار خطی', 'نمودار دایره‌ای', 'نمودار مساحتی', 'نمودار میله‌ای']),
  component('waterfall-chart', 'display', 'نمودار آبشاری', 'Waterfall Chart', 'BaftWaterfallChart', 'BaftWaterfallChartComponent', ['Cumulative Chart', 'نمودار تجمعی']),
  component('funnel-chart', 'display', 'نمودار قیفی', 'Funnel Chart', 'BaftFunnelChart', 'BaftFunnelChartComponent', ['Conversion Funnel', 'قیف تبدیل']),
  component('bullet-chart', 'display', 'نمودار مقایسه با هدف', 'Bullet Chart', 'BaftBulletChart', 'BaftBulletChartComponent', ['Target Chart', 'نمودار هدف']),
  component('heatmap', 'display', 'نقشهٔ حرارتی', 'Heatmap', 'BaftHeatmap', 'BaftHeatmapComponent', ['Heat Map', 'نمودار حرارتی']),
  component('code-block', 'display', 'نمایش کد', 'Code Block', 'BaftCodeBlock', 'BaftCodeBlockComponent', ['Code Snippet', 'قطعه کد']),
  component('diff-viewer', 'display', 'مقایسهٔ متن', 'Diff Viewer', 'BaftDiffViewer', 'BaftDiffViewerComponent', ['Text Diff', 'تغییرات متن']),
  component('sparkline', 'display', 'نمودار روند کوچک', 'Sparkline', 'BaftSparkline', 'BaftSparklineComponent', ['Mini Chart', 'نمودار کوچک']),
  component('copy-button', 'display', 'دکمهٔ کپی', 'Copy Button', 'BaftCopyButton', 'BaftCopyButtonComponent', ['Clipboard', 'رونوشت']),
  component('split-pane', 'display', 'پنل‌های قابل تنظیم', 'Split Pane', 'BaftSplitPane', 'BaftSplitPaneComponent', ['Resizable Panels', 'پنل تقسیم‌شده']),
  component('rating', 'display', 'امتیازدهی', 'Rating', 'BaftRating', 'BaftRatingComponent', ['Star Rating', 'امتیاز ستاره‌ای']),
  component('tooltip', 'display', 'راهنمای شناور', 'Tooltip', 'BaftTooltip', 'BaftTooltipComponent', ['راهنمای کوتاه']),
  component('widget-shell', 'display', 'قاب ابزارک', 'Widget Shell', 'WidgetShell', 'UiWidgetShellComponent'),
  component('accordion', 'display', 'بخش بازشونده', 'Accordion', 'BaftAccordion', 'BaftAccordionComponent'),
  component('record-details', 'display', 'جزئیات رکورد', 'Record Details', 'BaftRecordDetails', 'BaftRecordDetailsComponent'),
  component('carousel', 'display', 'نمای اسلایدی', 'Carousel', 'BaftCarousel', 'BaftCarouselComponent', ['Slides', 'اسلایدر']),
  component('timeline', 'display', 'خط زمانی', 'Timeline', 'BaftTimeline', 'BaftTimelineComponent'),
  component('data-grid', 'data', 'گرید داده', 'Data Grid', 'BaftDataGrid', 'BaftDataGridComponent', ['rrg-ng-grid', 'جدول داده']),
  component('crud-table', 'data', 'جدول مدیریت رکوردها', 'CRUD Table', 'GenericCrudTable', 'GenericCrudTableComponent'),
  component('crud-form', 'data', 'فرم مدیریت رکورد', 'CRUD Form', 'CrudSimpleForm', 'CrudSimpleFormComponent'),
  component('crud-wizard', 'data', 'فرم مرحله‌ای رکورد', 'CRUD Wizard', 'CrudWizard', 'CrudWizardComponent'),
  component('price-tier-display', 'data', 'نمایش قیمت پلکانی', 'Price Tier Display', 'PriceTierDisplay', 'PriceTierDisplayComponent'),
  component('audit-log-table', 'data', 'جدول سوابق تغییرات', 'Audit Log Table', 'AuditLogTable', 'AuditLogTableComponent'),
  component('tabs', 'navigation', 'زبانه‌ها', 'Tabs', 'BaftTabs', 'BaftTabsComponent'),
  component('pagination', 'navigation', 'صفحه‌بندی', 'Pagination', 'BaftPagination', 'BaftPaginationComponent', ['Page Navigation']),
  component('stepbar', 'navigation', 'نوار مراحل', 'Step Bar', 'BaftStepbar', 'BaftStepbarComponent'),
  component('breadcrumb', 'navigation', 'مسیر صفحه', 'Breadcrumb', 'BaftBreadcrumb', 'BaftBreadcrumbComponent'),
  component('menu', 'navigation', 'منوی ناوبری', 'Navigation Menu', 'BaftMenu', 'BaftMenuComponent'),
  component('action-menu', 'navigation', 'منوی عملیات', 'Action Menu', 'BaftActionMenu', 'BaftActionMenuComponent', ['Menu Button', 'فهرست عملیات']),
  component('tree-view', 'navigation', 'نمای درختی', 'Tree View', 'BaftTreeView', 'BaftTreeViewComponent', ['Tree Navigation', 'درخت']),
  component('cart-menu', 'navigation', 'منوی سبد خرید', 'Cart Menu', 'CartMenu', 'UiCartMenuComponent'),
  component('quick-access-menu', 'navigation', 'منوی دسترسی سریع', 'Quick Access Menu', 'QuickAccessMenu', 'UiQuickAccessMenuComponent'),
  component('notification-menu', 'navigation', 'منوی اعلان‌ها', 'Notification Menu', 'NotificationMenu', 'UiNotificationMenuComponent'),
  component('global-search', 'navigation', 'جست‌وجوی سراسری', 'Global Search', 'GlobalSearch', 'UiGlobalSearchComponent'),
  component('smart-guide-assistant', 'navigation', 'راهنمای هوشمند', 'Smart Guide Assistant', 'SmartGuideAssistant', 'UiSmartGuideAssistantComponent'),
  component('workspace-menu', 'navigation', 'منوی فضای کاری', 'Workspace Menu', 'WorkspaceMenu', 'UiWorkspaceMenuDirective'),
  component('theme-toggle', 'navigation', 'تغییر حالت نمایش', 'Theme Toggle', 'BaftThemeToggle', 'BaftThemeToggleComponent', ['Dark Mode', 'Light Mode', 'System Theme', 'حالت تیره', 'حالت روشن']),
  component('app-shell', 'navigation', 'پوستهٔ برنامه', 'App Shell', 'BaftAppShell', 'BaftAppShell'),
  component('platform-admin-page-shell', 'navigation', 'پوستهٔ صفحهٔ مدیریت', 'Platform Admin Page Shell', 'PlatformAdminPageShell', 'PlatformAdminPageShellComponent'),
  component('splash', 'feedback', 'صفحهٔ آغازین', 'Splash Screen', 'BaftSplash', 'BaftSplash'),
  component('loading-bar', 'feedback', 'نوار بارگذاری', 'Loading Bar', 'BaftLoadingBar', 'BaftLoadingBar'),
  component('progress-ring', 'feedback', 'نشانگر پیشرفت حلقه‌ای', 'Progress Ring', 'BaftProgressRing', 'BaftProgressRingComponent', ['Circular Progress', 'نمودار پیشرفت']),
  component('alert', 'feedback', 'هشدار درون‌صفحه', 'Alert', 'BaftAlert', 'BaftAlertComponent', ['Inline Alert', 'پیام وضعیت']),
  component('skeleton', 'feedback', 'جای‌نگهدار بارگذاری', 'Skeleton', 'BaftSkeleton', 'BaftSkeletonComponent'),
  component('busy-indicator', 'feedback', 'نشانگر پردازش', 'Busy Indicator', 'BaftBusyIndicator', 'BaftBusyIndicatorComponent'),
  component('data-state', 'feedback', 'وضعیت داده', 'Data State', 'DataState', 'UiDataStateComponent'),
  component('error-summary', 'feedback', 'خلاصهٔ خطاها', 'Error Summary', 'BaftErrorSummary', 'BaftErrorSummaryComponent'),
  component('notification', 'feedback', 'اعلان', 'Notification', 'BaftNotification', 'BaftNotificationComponent', ['Toast', 'توست']),
  component('notification-outlet', 'feedback', 'جایگاه اعلان‌ها', 'Notification Outlet', 'BaftNotificationOutlet', 'BaftNotificationOutletComponent', ['Toast Outlet', 'جایگاه توست']),
  component('dialog', 'feedback', 'پنجرهٔ گفت‌وگو', 'Dialog', 'BaftDialog', 'BaftDialogComponent', ['Modal', 'مودال']),
  component('drawer', 'feedback', 'پنل کناری', 'Drawer', 'BaftDrawer', 'BaftDrawerComponent', ['Side Panel', 'کشوی کناری']),
  component('popover', 'feedback', 'پنجرهٔ شناور', 'Popover', 'BaftPopover', 'BaftPopoverComponent', ['Contextual Panel', 'پاپ‌اور']),
  component('filter-bar', 'feedback', 'نوار فیلترهای فعال', 'Filter Bar', 'BaftFilterBar', 'BaftFilterBarComponent', ['Active Filters', 'فیلترها']),
  component('message-box', 'feedback', 'پنجرهٔ پیام', 'Message Box', 'BaftMessageBox', 'BaftMessageBoxComponent'),
  component('confirm-dialog', 'feedback', 'پنجرهٔ تأیید', 'Confirm Dialog', 'ConfirmDialog', 'ConfirmDialogComponent'),
  component('notification-details-dialog', 'feedback', 'پنجرهٔ جزئیات اعلان', 'Notification Details Dialog', 'NotificationDetailsDialog', 'UiNotificationDetailsDialogComponent'),
  component('setup-prerequisite-dialog', 'feedback', 'پنجرهٔ پیش‌نیاز راه‌اندازی', 'Setup Prerequisite Dialog', 'SetupPrerequisiteDialog', 'SetupPrerequisiteDialogComponent'),
  component('select-public-product-dialog', 'feedback', 'پنجرهٔ انتخاب محصول عمومی', 'Public Product Picker Dialog', 'SelectPublicProductDialog', 'SelectPublicProductDialogComponent'),
] as const;

export type CatalogComponent = typeof componentCatalog[number];
export type CatalogReactExport = CatalogComponent['reactExport'];
export const componentCount = componentCatalog.length;

export const componentsInCategory = (category: ComponentCategory) => componentCatalog.filter(component => component.category === category);
export const catalogSections = (Object.keys(componentCategories) as ComponentCategory[]).map(id => ({
  id, label: componentCategories[id], components: componentsInCategory(id),
}));
export const formatCatalogCount = (count: number) => `${count.toLocaleString('fa')} کامپوننت`;
