export type FeedbackLocale = 'fa' | 'en';

const labels = {
  fa: {
    productTitle: 'انتخاب محصول', close: 'بستن', retry: 'تلاش دوباره',
    loading: 'در حال دریافت محصولات…', back: 'بازگشت به تأمین‌کنندگان',
    productSearch: 'جست‌وجوی محصول', noProducts: 'محصولی پیدا نشد.',
    chooseSupplier: 'ابتدا تأمین‌کننده را انتخاب کنید', supplierSearch: 'جست‌وجوی تأمین‌کننده',
    noSuppliers: 'تأمین‌کننده‌ای پیدا نشد.', loaded: 'محصول دریافت‌شده',
    incomplete: 'جستجو و شمارش هنوز کامل نیست', loadMore: 'دریافت محصولات بیشتر',
    setupTitle: 'مرحله راه‌اندازی تکمیل نشده است', later: 'بعداً', completeSetup: 'تکمیل راه‌اندازی',
    threshold: 'آستانهٔ هشدار افزایش قیمت', codeChanges: 'تغییر کد محصولات',
    product: 'محصول', oldCode: 'کد قبلی', newCode: 'کد جدید', noCode: 'بدون کد',
    priceWarnings: 'هشدارهای افزایش قیمت', oldPrice: 'قیمت قبلی', newPrice: 'قیمت جدید',
    increase: 'افزایش', cancel: 'انصراف', confirm: 'حذف شود', percent: '٪',
  },
  en: {
    productTitle: 'Select a product', close: 'Close', retry: 'Try again',
    loading: 'Loading products…', back: 'Back to suppliers',
    productSearch: 'Search products', noProducts: 'No products found.',
    chooseSupplier: 'Select a supplier first', supplierSearch: 'Search suppliers',
    noSuppliers: 'No suppliers found.', loaded: 'products loaded',
    incomplete: 'Search and counts are incomplete', loadMore: 'Load more products',
    setupTitle: 'Setup is incomplete', later: 'Later', completeSetup: 'Complete setup',
    threshold: 'Price increase warning threshold', codeChanges: 'Product code changes',
    product: 'Product', oldCode: 'Previous code', newCode: 'New code', noCode: 'No code',
    priceWarnings: 'Price increase warnings', oldPrice: 'Previous price', newPrice: 'New price',
    increase: 'Increase', cancel: 'Cancel', confirm: 'Delete', percent: '%',
  },
} as const;

/** Persian remains the default for existing integrations. */
export function feedbackLabels(locale: FeedbackLocale = 'fa') {
  return labels[locale];
}

export function feedbackNumber(value: number, locale: FeedbackLocale = 'fa') {
  return value.toLocaleString(locale === 'en' ? 'en-US' : 'fa-IR');
}
