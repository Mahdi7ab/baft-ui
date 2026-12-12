import {defineComponent, h, type PropType} from 'vue';
import {auditLogMessages, priceTierMessages, type ReportLocale} from '../../shared/patterns/report-locales';

export interface PriceTier {minQuantity: number; unitPrice: number}
export interface PriceTierDisplayProps {
  tiers: readonly PriceTier[]; unitName?: string; limit?: number; formatPrice?: (value: number) => string;
  locale?: ReportLocale;
}
export const PriceTierDisplay = defineComponent({
  name: 'PriceTierDisplay',
  props: {
    locale: {type: String as PropType<ReportLocale>, default: 'fa'},
    tiers: {type: Array as PropType<readonly PriceTier[]>, required: true}, unitName: String,
    limit: {type: Number, default: 2}, formatPrice: Function as PropType<(value: number) => string>,
  },
  setup: props => () => {
    if (!props.tiers.length) return null;
    const messages = priceTierMessages[props.locale];
    const formatPrice = props.formatPrice ?? messages.number.format;
    const visible = props.tiers.slice(0, Math.max(0, props.limit));
    const more = props.tiers.length - visible.length;
    return h('section', {class: 'baft-pattern-tiers'}, [
      h('strong', messages.title),
      h('dl', visible.map(t => h('div', {key: t.minQuantity}, [
        h('dt', messages.quantity(t.minQuantity, props.unitName)), h('dd', formatPrice(t.unitPrice)),
      ]))),
      more ? h('small', messages.more(more)) : null,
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
  locale?: ReportLocale; emptyMessage?: string; formatDate?: (value: string) => string; onRetry?: () => void;
}
export const AuditLogTable = defineComponent({
  name: 'AuditLogTable',
  props: {
    locale: {type: String as PropType<ReportLocale>, default: 'fa'},
    entries: {type: Array as PropType<readonly AuditLogEntry[]>, default: () => []},
    isLoading: Boolean, hasError: Boolean, managementMode: Boolean, showLevel: Boolean,
    emptyMessage: String, formatDate: Function as PropType<(value: string) => string>,
    onRetry: Function as PropType<() => void>,
  },
  setup: props => () => {
    const messages = auditLogMessages[props.locale];
    if (props.isLoading) return h('p', {role: 'status'}, messages.loading);
    if (props.hasError) return h('div', {role: 'alert'}, [messages.failed + ' ',
      props.onRetry ? h('button', {type: 'button', onClick: () => props.onRetry?.()}, messages.retry) : null]);
    if (!props.entries.length) return h('p', {role: 'status'}, props.emptyMessage ?? messages.empty);
    const formatDate = props.formatDate ?? messages.formatDate;
    const header = [messages.user, messages.action, ...(props.showLevel ? [messages.level] : []),
      ...(props.managementMode ? [messages.workspace, messages.result] : []), messages.time];
    return h('div', {class: 'baft-pattern-audit'}, [h('table', {'aria-label': messages.label}, [
      h('thead', [h('tr', header.map(label => h('th', {scope: 'col', key: label}, label)))]),
      h('tbody', props.entries.map(e => h('tr', {key: e.id}, [
        h('th', {scope: 'row'}, [e.actorDisplayName || messages.systemUser, e.actorPhoneNumber ? h('small', {dir: 'ltr'}, e.actorPhoneNumber) : null]),
        h('td', [e.action, h('small', {dir: 'ltr'}, `${e.httpMethod} · ${e.route}`)]),
        props.showLevel ? h('td', messages.levelName(e.level)) : null,
        ...(props.managementMode ? [h('td', messages.workspaceName(e)), h('td', [messages.resultName(e.statusCode), h('small', messages.duration(e.durationMilliseconds))])] : []),
        h('td', [h('time', {datetime: e.occurredAt}, formatDate(e.occurredAt))]),
      ]))),
    ])]);
  },
});
