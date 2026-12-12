export type ReportLocale = 'fa' | 'en';

const fa = new Intl.NumberFormat('fa-IR');
const en = new Intl.NumberFormat('en-US');

export const priceTierMessages = {
  fa: {
    title: 'فروش پلکانی', number: fa,
    quantity: (count: number, unit?: string) => `از ${fa.format(count)} ${unit || 'واحد'}`,
    more: (count: number) => `${fa.format(count)} قیمت دیگر در جزئیات محصول`,
  },
  en: {
    title: 'Tiered pricing', number: en,
    quantity: (count: number, unit?: string) => `From ${en.format(count)} ${unit || (count === 1 ? 'unit' : 'units')}`,
    more: (count: number) => `${en.format(count)} more ${count === 1 ? 'price' : 'prices'} in product details`,
  },
} as const;

const auditLabels = {
  fa: {
    loading: 'در حال دریافت آخرین فعالیت‌ها…', failed: 'دریافت فعالیت‌ها با خطا مواجه شد.', retry: 'تلاش دوباره',
    empty: 'هنوز فعالیتی ثبت نشده است', label: 'گزارش آخرین فعالیت کاربران',
    user: 'کاربر', action: 'عملیات', level: 'سطح', workspace: 'فضای کاری', result: 'نتیجه', time: 'زمان',
    systemUser: 'کاربر سیستم', workshop: 'کارگاه', store: 'فروشگاه', platform: 'مدیریت پلتفرم', personal: 'فضای شخصی',
    success: 'موفق', error: 'خطا', warning: 'هشدار', info: 'اطلاعات', milliseconds: 'میلی‌ثانیه', seconds: 'ثانیه',
  },
  en: {
    loading: 'Loading recent activity…', failed: 'Could not load recent activity.', retry: 'Retry',
    empty: 'No activity recorded yet.', label: 'Recent user activity',
    user: 'User', action: 'Action', level: 'Level', workspace: 'Workspace', result: 'Result', time: 'Time',
    systemUser: 'System user', workshop: 'Workshop', store: 'Store', platform: 'Platform administration', personal: 'Personal workspace',
    success: 'Success', error: 'Error', warning: 'Warning', info: 'Info', milliseconds: 'ms', seconds: 's',
  },
} as const;

interface Workspace {
  workshopName?: string | null; storeName?: string | null; workspaceName?: string | null; workspaceType?: string | null;
}

function auditMessages(locale: ReportLocale) {
  const labels = auditLabels[locale];
  const dateTime = new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'fa-IR', {
    dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Tehran',
  });
  return {
    ...labels,
    formatDate(value: string) {
      const time = Date.parse(value);
      return Number.isFinite(time) ? dateTime.format(time) : value;
    },
    workspaceName(entry: Workspace) {
      if (entry.workshopName) return `${labels.workshop}: ${entry.workshopName}`;
      if (entry.storeName) return `${labels.store}: ${entry.storeName}`;
      if (entry.workspaceType === 'platform-admin') return labels.platform;
      if (entry.workspaceType === 'crm') return 'CRM';
      return entry.workspaceName || labels.personal;
    },
    levelName: (value: string) => value === 'error' ? labels.error : value === 'warning' ? labels.warning : labels.info,
    resultName: (code: number) => code >= 200 && code < 400 ? labels.success : `${labels.error} (${code})`,
    // Keep the existing ASCII status codes and one-decimal seconds in both languages.
    duration: (ms: number) => ms < 1000 ? `${ms} ${labels.milliseconds}` : `${(ms / 1000).toFixed(1)} ${labels.seconds}`,
  };
}

export const auditLogMessages = {fa: auditMessages('fa'), en: auditMessages('en')};
