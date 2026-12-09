/** Labels for the Angular option fields. Keep Persian as the backwards-compatible default. */
export const optionFieldMessages = {
  fa: {search: 'جستجو', select: 'انتخاب', unselected: 'بدون انتخاب', empty: 'نتیجه‌ای یافت نشد',
    browse: 'مرور فهرست', selectResults: 'انتخاب نتایج', deselectResults: 'لغو انتخاب نتایج', ungrouped: 'بدون گروه'},
  en: {search: 'Search', select: 'Select', unselected: 'No selection', empty: 'No results found',
    browse: 'Browse list', selectResults: 'Select results', deselectResults: 'Deselect results', ungrouped: 'Ungrouped'},
} as const;

export type BaftOptionFieldLocale = keyof typeof optionFieldMessages;
