export const defaultLabels = {
  toolbar: 'ابزارهای ویرایش متن', required: 'اجباری', characters: 'نویسه',
  loading: 'در حال آماده‌سازی ویرایشگر…', loadError: 'بارگذاری ویرایشگر انجام نشد.',
  undo: 'واگرد', redo: 'انجام دوباره', bold: 'پررنگ', italic: 'مورب', underline: 'زیرخط',
  strike: 'خط‌خورده', heading1: 'عنوان اصلی', heading2: 'عنوان فرعی', bulletList: 'فهرست نشانه‌دار',
  orderedList: 'فهرست شماره‌دار', blockquote: 'نقل‌قول', codeBlock: 'قطعه کد',
  alignRight: 'راست‌چین', alignCenter: 'وسط‌چین', alignLeft: 'چپ‌چین', justify: 'تراز دوطرفه',
  link: 'درج یا ویرایش پیوند', unlink: 'حذف پیوند',
  image: 'درج تصویر', table: 'درج جدول', clear: 'حذف قالب‌بندی', url: 'نشانی', imageAlt: 'متن جایگزین تصویر', apply: 'اعمال', cancel: 'انصراف',
  invalidUrl: 'نشانی معتبر و مجاز وارد کنید.', addRow: 'افزودن ردیف', addColumn: 'افزودن ستون',
  deleteRow: 'حذف ردیف', deleteColumn: 'حذف ستون', deleteTable: 'حذف جدول',
};

export const icons = {
  undo: 'M9 4 4 9l5 5M4 9h9a7 7 0 0 1 7 7v3',
  redo: 'm15 4 5 5-5 5m5-5h-9a7 7 0 0 0-7 7v3',
  bold: 'M7 4h6a4 4 0 0 1 0 8H7zm0 8h7a4 4 0 0 1 0 8H7z',
  italic: 'M10 4h9M5 20h9M15 4 9 20', underline: 'M6 3v7a6 6 0 0 0 12 0V3M4 21h16',
  strike: 'M17 5c-4-3-10-1-10 2 0 2 2 3 5 4m-7 1h14m-2 4c0 5-8 5-11 2',
  heading1: 'M4 5v14M14 5v14M4 12h10m4-2 3-2v11',
  heading2: 'M3 5v14M12 5v14M3 12h9m4-2c1-3 6-2 6 1 0 2-6 5-6 8h6',
  bulletList: 'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',
  orderedList: 'M10 6h11M10 12h11M10 18h11M3 3h2v5M2 12c0-3 4-3 4 0l-4 4h4M2 19h4l-2 2',
  blockquote: 'M4 5h6v7H4zm10 0h6v7h-6zM10 12c0 5-3 7-6 7m16-7c0 5-3 7-6 7',
  codeBlock: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
  alignRight: 'M3 5h18M9 10h12M3 15h18M9 20h12',
  alignCenter: 'M3 5h18M7 10h10M3 15h18M7 20h10',
  alignLeft: 'M3 5h18M3 10h12M3 15h18M3 20h12',
  justify: 'M3 5h18M3 10h18M3 15h18M3 20h18',
  link: 'm10 13 4-4m-6 6-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m2 3 2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0',
  unlink: 'm3 3 18 18M8 15l-2 2a4 4 0 0 1-6-6l3-3m10 1 2-2a4 4 0 0 1 6 6l-3 3',
  image: 'M3 3h18v18H3zM3 17l6-6 4 4 3-3 5 5M15 7h1',
  table: 'M3 3h18v18H3zm0 6h18M3 15h18M9 3v18M15 3v18',
  clear: 'm8 3 12 0M14 3 8 17m-4-3 7 7m5-6 6 6m0-6-6 6',
};
export type BaftTextEditorAction = keyof typeof icons;
export type BaftTextEditorLabels = Record<keyof typeof defaultLabels, string>;
export const BAFT_TEXT_EDITOR_DEFAULT_TOOLBAR: readonly BaftTextEditorAction[] = Object.freeze(Object.keys(icons) as BaftTextEditorAction[]);

const commands: Partial<Record<BaftTextEditorAction, readonly [string,string?]>> = {
  strike:['strikeThrough'], heading1:['formatBlock','h1'], heading2:['formatBlock','h2'],
  blockquote:['formatBlock','blockquote'], codeBlock:['formatBlock','pre'], bulletList:['insertUnorderedList'],
  orderedList:['insertOrderedList'], alignRight:['justifyRight'], alignLeft:['justifyLeft'],
  alignCenter:['justifyCenter'], justify:['justifyFull'], clear:['removeFormat'],
};
export function commandFor(action: BaftTextEditorAction): readonly [string,string?] {
  return commands[action] ?? [action];
}
