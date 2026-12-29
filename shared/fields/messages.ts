/** Built-in copy only. Labels, options, chip text and file names belong to the host. */
export const fieldMessages = {
  fa: {
    search: 'جستجو', select: 'انتخاب', unselected: 'بدون انتخاب', empty: 'نتیجه‌ای یافت نشد',
    options: 'گزینه‌ها', selectedCount: (count: number) => `${count.toLocaleString('fa-IR')} مورد انتخاب شده`,
    browse: 'مرور فهرست', selectResults: 'انتخاب نتایج', deselectResults: 'لغو انتخاب نتایج', ungrouped: 'بدون گروه',
    remove: (text: string) => `حذف ${text}`,
    chooseFile: (_multiple: boolean) => 'انتخاب فایل',
    dropFile: (_multiple: boolean) => 'یا فایل را اینجا رها کنید',
    fileErrors: {
      duplicate: 'قبلاً انتخاب شده است', type: 'نوع فایل مجاز نیست',
      count: 'تعداد فایل‌ها بیش از حد مجاز است', size: 'حجم کل بیش از حد مجاز است',
    },
    separator: '؛ ',
  },
  en: {
    search: 'Search', select: 'Select', unselected: 'No selection', empty: 'No results found',
    options: 'Options', selectedCount: (count: number) => `${count.toLocaleString('en')} selected`,
    browse: 'Browse list', selectResults: 'Select results', deselectResults: 'Deselect results', ungrouped: 'Ungrouped',
    remove: (text: string) => `Remove ${text}`,
    chooseFile: (multiple: boolean) => multiple ? 'Choose files' : 'Choose file',
    dropFile: (multiple: boolean) => multiple ? 'Or drop files here' : 'Or drop a file here',
    fileErrors: {
      duplicate: 'Already selected', type: 'File type is not allowed',
      count: 'Too many files', size: 'Total file size exceeds the limit',
    },
    separator: '; ',
  },
} as const;

export type BaftOptionFieldLocale = keyof typeof fieldMessages;
