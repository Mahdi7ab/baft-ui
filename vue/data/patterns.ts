import {defineComponent, h, type PropType} from 'vue';

export interface PriceTier {minQuantity: number; unitPrice: number}
export interface PriceTierDisplayProps {
  tiers: readonly PriceTier[]; unitName?: string; limit?: number; formatPrice?: (value: number) => string;
}
const number = new Intl.NumberFormat('fa-IR');
export const PriceTierDisplay = defineComponent({
  name: 'PriceTierDisplay',
  props: {
    tiers: {type: Array as PropType<readonly PriceTier[]>, required: true}, unitName: String,
    limit: {type: Number, default: 2}, formatPrice: {type: Function as PropType<(value: number) => string>, default: number.format},
  },
  setup: props => () => {
    if (!props.tiers.length) return null;
    const visible = props.tiers.slice(0, Math.max(0, props.limit));
    const more = props.tiers.length - visible.length;
    return h('section', {class: 'baft-pattern-tiers'}, [
      h('strong', 'فروش پلکانی'),
      h('dl', visible.map(t => h('div', {key: t.minQuantity}, [
        h('dt', `از ${number.format(t.minQuantity)} ${props.unitName || 'واحد'}`), h('dd', props.formatPrice(t.unitPrice)),
      ]))),
      more ? h('small', `${number.format(more)} قیمت دیگر در جزئیات محصول`) : null,
    ]);
  },
});

export interface AuditLogEntry {
  id: number | string; actorDisplayName: string; actorPhoneNumber?: string | null;
  action: string; httpMethod: string; route: string; occurredAt: string;
  level: string; workspaceName?: string | null; workshopName?: string | null; storeName?: string | null;
  workspaceType?: string | null; statusCode: number; durationMilliseconds: number;
}
export interface AuditLogTableProps {
  entries?: readonly AuditLogEntry[]; isLoading?: boolean; hasError?: boolean; managementMode?: boolean; showLevel?: boolean;
  emptyMessage?: string; formatDate?: (value: string) => string; onRetry?: () => void;
}
const dateTime = new Intl.DateTimeFormat('fa-IR', {dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Tehran'});
function formatDate(value: string) {
  const time = Date.parse(value);
  return Number.isFinite(time) ? dateTime.format(time) : value;
}
function workspace(entry: AuditLogEntry) {
  if (entry.workshopName) return `کارگاه: ${entry.workshopName}`;
  if (entry.storeName) return `فروشگاه: ${entry.storeName}`;
  if (entry.workspaceType === 'platform-admin') return 'مدیریت پلتفرم';
  if (entry.workspaceType === 'crm') return 'CRM';
  return entry.workspaceName || 'فضای شخصی';
}
function result(code: number) { return code >= 200 && code < 400 ? 'موفق' : `خطا (${code})`; }
function duration(ms: number) { return ms < 1000 ? `${ms} میلی‌ثانیه` : `${(ms / 1000).toFixed(1)} ثانیه`; }
function level(value: string) { return value === 'error' ? 'خطا' : value === 'warning' ? 'هشدار' : 'اطلاعات'; }
export const AuditLogTable = defineComponent({
  name: 'AuditLogTable',
  props: {
    entries: {type: Array as PropType<readonly AuditLogEntry[]>, default: () => []},
    isLoading: Boolean, hasError: Boolean, managementMode: Boolean, showLevel: Boolean,
    emptyMessage: {type: String, default: 'هنوز فعالیتی ثبت نشده است'},
    formatDate: {type: Function as PropType<(value: string) => string>, default: formatDate},
    onRetry: Function as PropType<() => void>,
  },
  setup: props => () => {
    if (props.isLoading) return h('p', {role: 'status'}, 'در حال دریافت آخرین فعالیت‌ها…');
    if (props.hasError) return h('div', {role: 'alert'}, ['دریافت فعالیت‌ها با خطا مواجه شد. ',
      props.onRetry ? h('button', {type: 'button', onClick: () => props.onRetry?.()}, 'تلاش دوباره') : null]);
    if (!props.entries.length) return h('p', {role: 'status'}, props.emptyMessage);
    const header = ['کاربر', 'عملیات', ...(props.showLevel ? ['سطح'] : []), ...(props.managementMode ? ['فضای کاری', 'نتیجه'] : []), 'زمان'];
    return h('div', {class: 'baft-pattern-audit'}, [h('table', {'aria-label': 'گزارش آخرین فعالیت کاربران'}, [
      h('thead', [h('tr', header.map(label => h('th', {scope: 'col', key: label}, label)))]),
      h('tbody', props.entries.map(e => h('tr', {key: e.id}, [
        h('th', {scope: 'row'}, [e.actorDisplayName || 'کاربر سیستم', e.actorPhoneNumber ? h('small', {dir: 'ltr'}, e.actorPhoneNumber) : null]),
        h('td', [e.action, h('small', {dir: 'ltr'}, `${e.httpMethod} · ${e.route}`)]),
        props.showLevel ? h('td', level(e.level)) : null,
        ...(props.managementMode ? [h('td', workspace(e)), h('td', [result(e.statusCode), h('small', duration(e.durationMilliseconds))])] : []),
        h('td', [h('time', {datetime: e.occurredAt}, props.formatDate(e.occurredAt))]),
      ]))),
    ])]);
  },
});
