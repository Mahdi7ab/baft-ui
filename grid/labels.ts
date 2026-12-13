import type {BaftGridSelection} from './core';

// Host-provided headings, values and messages are never translated here.
const en = {
  table: 'Data table', loading: 'Loading data', empty: 'No data yet', tools: 'Tools',
  columns: 'Columns', show: 'Show', width: 'Width', pin: 'Pin', unpinned: 'Unpinned', start: 'Start', end: 'End',
  scope: 'Export scope', thisPage: 'This page', selected: 'Selected rows', all: 'All results', format: 'Export format', download: 'Download export',
  selectAll: 'Select all results', clear: 'Clear selection', selectPage: 'Select rows on this page', selectRow: 'Select row',
  details: 'Details', openDetails: 'Open details for', closeDetails: 'Close details for', sort: 'Sort by', filter: 'Filter', clearFilters: 'Clear filters',
  children: 'Child rows for', childrenError: 'Could not load child rows', retry: 'Retry',
  pagination: 'Pagination', previous: 'Previous page', next: 'Next page', pageSize: 'Rows per page',
  selection({all, keys: {length: n}}: BaftGridSelection) {
    const count = `${n} ${n === 1 ? 'row' : 'rows'}`;
    return all ? (n ? `All results selected except ${count}` : 'All results selected') : `${count} selected`;
  },
  page: (page: number, pages: number, count: number) => `Page ${page} of ${pages} (${count} ${count === 1 ? 'row' : 'rows'})`,
};

const fa: typeof en = {
  table: 'جدول داده‌ها', loading: 'در حال دریافت اطلاعات', empty: 'هنوز اطلاعاتی وجود ندارد', tools: 'ابزارها',
  columns: 'ستون‌ها', show: 'نمایش', width: 'عرض', pin: 'سنجاق', unpinned: 'آزاد', start: 'ابتدا', end: 'انتها',
  scope: 'محدوده خروجی', thisPage: 'این صفحه', selected: 'ردیف‌های انتخابی', all: 'همه نتایج', format: 'قالب خروجی', download: 'دریافت خروجی',
  selectAll: 'انتخاب همه نتایج', clear: 'لغو انتخاب', selectPage: 'انتخاب ردیف‌های این صفحه', selectRow: 'انتخاب ردیف',
  details: 'جزئیات', openDetails: 'باز کردن جزئیات', closeDetails: 'بستن جزئیات', sort: 'مرتب‌سازی', filter: 'فیلتر', clearFilters: 'پاک‌کردن فیلترها',
  children: 'زیرردیف‌های', childrenError: 'دریافت زیرردیف‌ها ناموفق بود', retry: 'تلاش دوباره',
  pagination: 'صفحه‌بندی', previous: 'صفحه قبل', next: 'صفحه بعد', pageSize: 'تعداد در صفحه',
  selection({all, keys: {length: n}}) {
    return all ? `همه نتایج انتخاب شده‌اند${n ? ` به‌جز ${n} ردیف` : ''}` : `${n} ردیف انتخاب شده`;
  },
  page: (page, pages, count) => `صفحه ${page} از ${pages} (${count} ردیف)`,
};

export type GridLabels = typeof en;
export const gridLabels = (locale?: 'fa' | 'en'): GridLabels => locale === 'en' ? en : fa;
