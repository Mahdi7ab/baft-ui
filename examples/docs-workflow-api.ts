import type {DocsApiRows, DocsFrameworkApi} from './docs-component-guide';

const crudFields = (wizard: boolean): DocsApiRows => [
  {name: 'fields', values: 'readonly CrudField[]', description: 'الزامی؛ نوع، عنوان و قواعد فیلدها مانند اجباری بودن و بازهٔ عددی را تعریف می‌کند.'},
  ...wizard ? [
    {name: 'fields[].step', values: 'number (optional)', description: 'فیلدهای قابل‌نمایش با شمارهٔ یکسان در یک مرحله قرار می‌گیرند. ترتیب صعودی است و پیش‌فرض ۱ است.'},
    {name: 'fields[].stepTitle', values: 'string (optional)', description: 'عنوان مرحله از نخستین فیلد قابل‌نمایش دارای عنوان در همان مرحله خوانده می‌شود.'},
  ] : [],
  {name: 'busy', values: 'boolean (optional)', description: 'ورودی‌ها و دکمه‌ها را هنگام عملیات میزبان غیرفعال می‌کند؛ ذخیره‌سازی بر عهدهٔ میزبان است.'},
  {name: 'messages', values: 'Partial<CrudFormMessages> (optional)', description: 'متن‌های داخلی را بدون تغییر قواعد اعتبارسنجی عوض کنید. preset فارسی crudFormMessagesFa از ورودی عمومی هر آداپتور قابل وارد کردن است؛ کلیدهای تعیین‌نشده پیش‌فرض انگلیسی را نگه می‌دارند.'},
];

const draft = 'با هر ویرایش، پیش‌نویس به‌روز را دریافت و دوباره به ورودی values بدهید.';
const save = 'پس از ثبت معتبر، مقادیر نهایی را دریافت کنید.';
const cancel = 'درخواست انصراف را در میزبان مدیریت کنید.';

export function crudFormApi(wizard: boolean): DocsFrameworkApi {
  const component = wizard ? 'CrudWizard' : 'CrudSimpleForm';
  const fields = crudFields(wizard);
  return {
    React: {component, members: [
      ...fields,
      {name: 'values', values: 'CrudValues', description: 'الزامی؛ پیش‌نویس کنترل‌شدهٔ فرم.'},
      {name: 'onValuesChange', values: '(values: CrudValues) => void', description: draft},
      {name: 'onSave', values: '(values: CrudValues) => void', description: save},
      {name: 'onCancel', values: '() => void (optional)', description: `${cancel} دکمه تنها با ارائهٔ این تابع نمایش داده می‌شود.`},
    ]},
    Angular: {component: `${component}Component`, selector: wizard ? 'baft-crud-wizard' : 'baft-crud-simple-form', members: [
      ...fields,
      {name: 'values', values: 'CrudValues', description: 'ورودی الزامی؛ پیش‌نویس کنترل‌شدهٔ فرم.'},
      {name: 'showCancel', values: 'boolean (optional; default: false)', description: 'نمایش دکمهٔ انصراف را کنترل می‌کند.'},
      {name: '(valuesChange)', values: 'CrudValues', description: draft},
      {name: '(saved)', values: 'CrudValues', description: save},
      {name: '(canceled)', values: 'void', description: cancel},
    ]},
    Vue: {component, members: [
      ...fields,
      {name: 'values', values: 'CrudValues (optional)', description: 'بدون این ورودی فرم پیش‌نویس محلی دارد. برای پیش‌نویس کنترل‌شده از v-model:values استفاده کنید.'},
      {name: '@update:values', values: 'CrudValues', description: 'با هر ویرایش منتشر می‌شود و قرارداد v-model:values است.'},
      {name: 'onValuesChange', values: '(values: CrudValues) => void (optional)', description: 'تابع اختیاری برای دریافت همان پیش‌نویس هنگام ویرایش؛ برای به‌روزرسانی مدل، یکی از این دو روش کافی است.'},
      {name: '@save', values: 'CrudValues', description: save},
      {name: 'onCancel', values: '() => void (optional)', description: `${cancel} در قالب با @cancel این تابع را وصل کنید تا دکمه نمایش داده شود.`},
    ]},
  };
}

const productInputs: DocsApiRows = [
  {name: 'products', values: 'readonly T[] (T extends PublicProduct)', description: 'الزامی؛ محصولات دریافت‌شده و مجاز را بدهید. جست‌وجو فقط همین فهرست را بررسی می‌کند. کنترل دسترسی به داده و قیمت بر عهدهٔ میزبان است.'},
  {name: 'title', values: 'string (optional)', description: 'عنوان و نام دسترس‌پذیر پنجره؛ پیش‌فرض «انتخاب محصول» است.'},
  {name: 'isLoading', values: 'boolean (optional)', description: 'وضعیت دریافت را نشان می‌دهد و دکمه‌های دریافت بیشتر و تلاش دوباره را غیرفعال می‌کند.'},
  {name: 'hasMore', values: 'boolean (optional)', description: 'اگر صفحهٔ دیگری مانده است، نشان دهید که جست‌وجو و شمارش هنوز کامل نیست.'},
  {name: 'errorMessage', values: 'string (optional)', description: 'خطای دریافت را نشان می‌دهد؛ تا وقتی خطا هست دکمهٔ دریافت بیشتر نمایش داده نمی‌شود.'},
];

const chooseProduct = 'محصول انتخاب‌شده را دریافت کنید؛ بستن پنجره پس از انتخاب بر عهدهٔ میزبان است.';
const dismissProduct = 'درخواست بستن پنجره را مدیریت کنید.';
const nextProducts = 'صفحهٔ بعدی محصولات را از میزبان درخواست می‌کند.';
const retryProducts = 'در صورت خطا، دریافت محصولات را دوباره امتحان کنید.';

export const publicProductPickerApi = {
  React: {component: 'SelectPublicProductDialog', members: [
    ...productInputs,
    {name: 'onSelect', values: '(product: T) => void', description: chooseProduct},
    {name: 'onDismiss', values: '() => void', description: dismissProduct},
    {name: 'onLoadMore', values: '() => void (optional)', description: `${nextProducts} بدون تابع، دکمه غیرفعال است.`},
    {name: 'onRetry', values: '() => void (optional)', description: `${retryProducts} دکمه فقط با ارائهٔ تابع نمایش داده می‌شود.`},
  ]},
  Angular: {component: 'SelectPublicProductDialogComponent', selector: 'app-select-public-product-dialog', members: [
    ...productInputs,
    {name: '(selected)', values: 'T', description: chooseProduct},
    {name: '(dismissed)', values: 'void', description: dismissProduct},
    {name: '(loadMore)', values: 'void', description: nextProducts},
    {name: '(retry)', values: 'void', description: retryProducts},
  ]},
  Vue: {component: 'SelectPublicProductDialog', members: [
    ...productInputs,
    {name: '@select', values: '(product: T) => void', description: `تابع الزامی onSelect در کد رندر. ${chooseProduct}`},
    {name: '@dismiss', values: '() => void', description: `تابع الزامی onDismiss در کد رندر. ${dismissProduct}`},
    {name: '@load-more', values: '() => void (optional)', description: `تابع onLoadMore در کد رندر. ${nextProducts} بدون تابع، دکمه غیرفعال است.`},
    {name: '@retry', values: '() => void (optional)', description: `تابع onRetry در کد رندر. ${retryProducts} دکمه فقط با ارائهٔ تابع نمایش داده می‌شود.`},
  ]},
} satisfies DocsFrameworkApi;
