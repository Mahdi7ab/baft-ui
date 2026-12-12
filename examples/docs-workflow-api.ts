import type {DocsApiRows, DocsFrameworkApi} from './docs-component-guide';

const crudFields = (wizard: boolean): DocsApiRows => [
  {name: 'fields', values: 'readonly CrudField[]',
    description: 'الزامی؛ نوع، عنوان و قواعد فیلدها مانند اجباری بودن و بازهٔ عددی را تعریف می‌کند.',
    descriptionEn: 'Required. Define each field’s type, label and validation rules, such as whether it is required or has a numeric range.'},
  ...wizard ? [
    {name: 'fields[].step', values: 'number (optional)',
      description: 'فیلدهای قابل‌نمایش با شمارهٔ یکسان در یک مرحله قرار می‌گیرند. ترتیب صعودی است و پیش‌فرض ۱ است.',
      descriptionEn: 'Visible fields with the same step number appear together. Steps run in ascending order. The default step is 1.'},
    {name: 'fields[].stepTitle', values: 'string (optional)',
      description: 'عنوان مرحله از نخستین فیلد قابل‌نمایش دارای عنوان در همان مرحله خوانده می‌شود.',
      descriptionEn: 'Each step takes its title from the first visible field in that step that specifies stepTitle.'},
  ] : [],
  {name: 'busy', values: 'boolean (optional)',
    description: 'ورودی‌ها و دکمه‌ها را هنگام عملیات میزبان غیرفعال می‌کند؛ ذخیره‌سازی بر عهدهٔ میزبان است.',
    descriptionEn: 'Disables inputs and buttons while your app processes a request. Your app is responsible for saving the data.'},
  {name: 'messages', values: 'Partial<CrudFormMessages> (optional)',
    description: 'متن‌های داخلی را بدون تغییر قواعد اعتبارسنجی عوض کنید. preset فارسی crudFormMessagesFa از ورودی عمومی هر آداپتور قابل وارد کردن است؛ کلیدهای تعیین‌نشده پیش‌فرض انگلیسی را نگه می‌دارند.',
    descriptionEn: 'Override built-in text without changing validation rules. Import the Persian preset crudFormMessagesFa from the public entry point of any adapter. Unspecified keys keep their English defaults.'},
];

const draft = 'با هر ویرایش، پیش‌نویس به‌روز را دریافت و دوباره به ورودی values بدهید.';
const draftEn = 'On each edit, receive the updated draft and pass it back through values.';
const save = 'پس از ثبت معتبر، مقادیر نهایی را دریافت کنید.';
const saveEn = 'Receive the final values after a valid submission.';
const cancel = 'درخواست انصراف را در میزبان مدیریت کنید.';
const cancelEn = 'Handle the cancellation request in your app.';
const controlledValuesEn = 'Required. The controlled form draft.';

export function crudFormApi(wizard: boolean): DocsFrameworkApi {
  const component = wizard ? 'CrudWizard' : 'CrudSimpleForm';
  const fields = crudFields(wizard);
  return {
    React: {component, members: [
      ...fields,
      {name: 'values', values: 'CrudValues',
        description: 'الزامی؛ پیش‌نویس کنترل‌شدهٔ فرم.',
        descriptionEn: controlledValuesEn},
      {name: 'onValuesChange', values: '(values: CrudValues) => void', description: draft, descriptionEn: draftEn},
      {name: 'onSave', values: '(values: CrudValues) => void', description: save, descriptionEn: saveEn},
      {name: 'onCancel', values: '() => void (optional)',
        description: `${cancel} دکمه تنها با ارائهٔ این تابع نمایش داده می‌شود.`,
        descriptionEn: `${cancelEn} The cancel button appears only when you supply this callback.`},
    ]},
    Angular: {component: `${component}Component`, selector: wizard ? 'baft-crud-wizard' : 'baft-crud-simple-form', members: [
      ...fields,
      {name: 'values', values: 'CrudValues',
        description: 'ورودی الزامی؛ پیش‌نویس کنترل‌شدهٔ فرم.',
        descriptionEn: controlledValuesEn},
      {name: 'showCancel', values: 'boolean (optional; default: false)',
        description: 'نمایش دکمهٔ انصراف را کنترل می‌کند.',
        descriptionEn: 'Controls whether the cancel button appears.'},
      {name: '(valuesChange)', values: 'CrudValues', description: draft, descriptionEn: draftEn},
      {name: '(saved)', values: 'CrudValues', description: save, descriptionEn: saveEn},
      {name: '(canceled)', values: 'void', description: cancel, descriptionEn: cancelEn},
    ]},
    Vue: {component, members: [
      ...fields,
      {name: 'values', values: 'CrudValues (optional)',
        description: 'بدون این ورودی فرم پیش‌نویس محلی دارد. برای پیش‌نویس کنترل‌شده از v-model:values استفاده کنید.',
        descriptionEn: 'If you omit values, the form keeps a local draft. Use v-model:values to control the draft.'},
      {name: '@update:values', values: 'CrudValues',
        description: 'با هر ویرایش منتشر می‌شود و قرارداد v-model:values است.',
        descriptionEn: 'Emitted on each edit to update v-model:values.'},
      {name: 'onValuesChange', values: '(values: CrudValues) => void (optional)',
        description: 'تابع اختیاری برای دریافت همان پیش‌نویس هنگام ویرایش؛ برای به‌روزرسانی مدل، یکی از این دو روش کافی است.',
        descriptionEn: 'This optional callback receives the same draft on each edit. Use either this callback or @update:values to update the model.'},
      {name: '@save', values: 'CrudValues', description: save, descriptionEn: saveEn},
      {name: 'onCancel', values: '() => void (optional)',
        description: `${cancel} در قالب با @cancel این تابع را وصل کنید تا دکمه نمایش داده شود.`,
        descriptionEn: `${cancelEn} In a template, bind the handler with @cancel to show the cancel button.`},
    ]},
  };
}

const productInputs: DocsApiRows = [
  {name: 'products', values: 'readonly T[] (T extends PublicProduct)',
    description: 'الزامی؛ محصولات دریافت‌شده و مجاز را بدهید. جست‌وجو فقط همین فهرست را بررسی می‌کند. کنترل دسترسی به داده و قیمت بر عهدهٔ میزبان است.',
    descriptionEn: 'Required. Pass only the products already loaded that the user may view. Search covers only this list. Your app must enforce access to product data and prices.'},
  {name: 'title', values: 'string (optional)',
    description: 'عنوان و نام دسترس‌پذیر پنجره؛ پیش‌فرض «انتخاب محصول» است.',
    descriptionEn: 'The dialog title also serves as its accessible name. The default is the Persian equivalent of “Select a product”.'},
  {name: 'isLoading', values: 'boolean (optional)',
    description: 'وضعیت دریافت را نشان می‌دهد و دکمه‌های دریافت بیشتر و تلاش دوباره را غیرفعال می‌کند.',
    descriptionEn: 'Shows the loading status and disables the load more and retry buttons.'},
  {name: 'hasMore', values: 'boolean (optional)',
    description: 'اگر صفحهٔ دیگری مانده است، نشان دهید که جست‌وجو و شمارش هنوز کامل نیست.',
    descriptionEn: 'Set this when another page is available to indicate that search results and counts are incomplete.'},
  {name: 'errorMessage', values: 'string (optional)',
    description: 'خطای دریافت را نشان می‌دهد؛ تا وقتی خطا هست دکمهٔ دریافت بیشتر نمایش داده نمی‌شود.',
    descriptionEn: 'Displays the loading error and hides the load more button until the error clears.'},
];

const chooseProduct = 'محصول انتخاب‌شده را دریافت کنید؛ بستن پنجره پس از انتخاب بر عهدهٔ میزبان است.';
const chooseProductEn = 'Receive the selected product. Your app closes the dialog after selection.';
const dismissProduct = 'درخواست بستن پنجره را مدیریت کنید.';
const dismissProductEn = 'Handle requests to close the dialog.';
const nextProducts = 'صفحهٔ بعدی محصولات را از میزبان درخواست می‌کند.';
const nextProductsEn = 'Requests the next page of products from your app.';
const retryProducts = 'در صورت خطا، دریافت محصولات را دوباره امتحان کنید.';
const retryProductsEn = 'Retry loading products after an error.';
const loadMoreCallbackEn = `${nextProductsEn} Without this callback, the button is disabled.`;
const retryCallbackEn = `${retryProductsEn} The retry button appears only when you supply this callback.`;

export const publicProductPickerApi = {
  React: {component: 'SelectPublicProductDialog', members: [
    ...productInputs,
    {name: 'onSelect', values: '(product: T) => void', description: chooseProduct, descriptionEn: chooseProductEn},
    {name: 'onDismiss', values: '() => void', description: dismissProduct, descriptionEn: dismissProductEn},
    {name: 'onLoadMore', values: '() => void (optional)',
      description: `${nextProducts} بدون تابع، دکمه غیرفعال است.`,
      descriptionEn: loadMoreCallbackEn},
    {name: 'onRetry', values: '() => void (optional)',
      description: `${retryProducts} دکمه فقط با ارائهٔ تابع نمایش داده می‌شود.`,
      descriptionEn: retryCallbackEn},
  ]},
  Angular: {component: 'SelectPublicProductDialogComponent', selector: 'app-select-public-product-dialog', members: [
    ...productInputs,
    {name: '(selected)', values: 'T', description: chooseProduct, descriptionEn: chooseProductEn},
    {name: '(dismissed)', values: 'void', description: dismissProduct, descriptionEn: dismissProductEn},
    {name: '(loadMore)', values: 'void', description: nextProducts, descriptionEn: nextProductsEn},
    {name: '(retry)', values: 'void', description: retryProducts, descriptionEn: retryProductsEn},
  ]},
  Vue: {component: 'SelectPublicProductDialog', members: [
    ...productInputs,
    {name: '@select', values: '(product: T) => void',
      description: `تابع الزامی onSelect در کد رندر. ${chooseProduct}`,
      descriptionEn: `In render functions, onSelect is required. ${chooseProductEn}`},
    {name: '@dismiss', values: '() => void',
      description: `تابع الزامی onDismiss در کد رندر. ${dismissProduct}`,
      descriptionEn: `In render functions, onDismiss is required. ${dismissProductEn}`},
    {name: '@load-more', values: '() => void (optional)',
      description: `تابع onLoadMore در کد رندر. ${nextProducts} بدون تابع، دکمه غیرفعال است.`,
      descriptionEn: `Use onLoadMore in render functions. ${loadMoreCallbackEn}`},
    {name: '@retry', values: '() => void (optional)',
      description: `تابع onRetry در کد رندر. ${retryProducts} دکمه فقط با ارائهٔ تابع نمایش داده می‌شود.`,
      descriptionEn: `Use onRetry in render functions. ${retryCallbackEn}`},
  ]},
} satisfies DocsFrameworkApi;
