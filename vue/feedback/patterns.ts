import { createVNode, defineComponent, h, type PropType, type VNodeChild } from 'vue';
import { ModalFrame } from './dialog';
import { useBaftId } from '../ids';
import { feedbackLabels, feedbackNumber, type FeedbackLocale } from '../../shared/feedback/pattern-labels';

export interface PriceWarning {
  id: number | string;
  name: string;
  oldPrice: string;
  newPrice: string;
  increasePercent: number;
}

export interface CodeChange {
  productId: number | string;
  productName: string;
  oldCode?: string | null;
  newCode: string;
}

export interface ConfirmDialogData {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  thresholdPercent?: number;
  priceWarnings?: readonly PriceWarning[];
  codeChanges?: readonly CodeChange[];
}

function previewTable<T>(caption: string, headings: string[], rows: readonly T[], keyOf: (row: T) => string | number,
  cellsOf: (row: T) => [string, ...VNodeChild[]]) {
  return h('table', [
    h('caption', caption),
    h('thead', [h('tr', headings.map(label => h('th', { scope: 'col' }, label)))]),
    h('tbody', rows.map(row => {
      const [label, ...cells] = cellsOf(row);
      return h('tr', { key: keyOf(row) }, [h('th', { scope: 'row' }, label), ...cells.map(cell => h('td', [cell]))]);
    })),
  ]);
}

export const ConfirmDialog = defineComponent({
  name: 'ConfirmDialog',
  props: {
    data: { type: Object as PropType<ConfirmDialogData>, required: true },
    locale: { type: String as PropType<FeedbackLocale>, default: 'fa' },
  },
  emits: { result: (_confirmed: boolean) => true },
  setup(props, { emit }) {
    const cancel = () => emit('result', false);
    const {id, anchor} = useBaftId();
    const messageId = `${id}-confirm-message`;
    return () => {
      const data = props.data;
      const l = feedbackLabels(props.locale);
      return createVNode(ModalFrame, { ...anchor, title: data.title, lang: props.locale, describedBy: messageId, onDismiss: cancel }, {
        default: () => [
          h('p', {id: messageId}, data.message),
          data.thresholdPercent == null ? null : h('p', `${l.threshold}: ${feedbackNumber(data.thresholdPercent, props.locale)}${l.percent}`),
          data.codeChanges?.length ? previewTable(l.codeChanges, [l.product, l.oldCode, l.newCode], data.codeChanges,
            change => change.productId, change => [change.productName, h('bdi', change.oldCode || l.noCode), h('bdi', change.newCode)]) : null,
          data.priceWarnings?.length ? previewTable(l.priceWarnings, [l.product, l.oldPrice, l.newPrice, l.increase], data.priceWarnings,
            warning => warning.id, warning => [warning.name, warning.oldPrice, warning.newPrice, `${feedbackNumber(warning.increasePercent, props.locale)}${l.percent}`]) : null,
          h('footer', [
            h('button', { type: 'button', autofocus: true, onClick: cancel }, data.cancelLabel || l.cancel),
            h('button', { type: 'button', class: 'danger', onClick: () => emit('result', true) }, data.confirmLabel || l.confirm),
          ]),
        ],
      });
    };
  },
});

/** Structurally compatible with a notification-menu item. */
export interface NotificationDetailsItem {
  id: string;
  title: string;
  message: string;
  isRead: boolean;
  workspaceName?: string;
  time?: string;
  targetUrl?: string;
}

export const NotificationDetailsDialog = defineComponent({
  name: 'NotificationDetailsDialog',
  props: {
    item: { type: Object as PropType<NotificationDetailsItem>, required: true },
    closeLabel: { type: String, default: 'بستن' },
    targetLabel: { type: String, default: 'مشاهده بخش مرتبط' },
    onNavigate: Function as PropType<(item: NotificationDetailsItem) => void>,
  },
  emits: { dismiss: () => true },
  setup(props, { emit }) {
    return () => {
      const item = props.item;
      return createVNode(ModalFrame, {
        title: item.title, nativeDismiss: true, frameClass: 'ui-nav ui-nav-panel ui-nav-dialog', onDismiss: () => emit('dismiss'),
      }, {
        default: () => [
          h('small', [item.workspaceName, item.time].filter(Boolean).join(' ')),
          h('p', item.message),
          h('footer', { class: 'ui-nav-row' }, [
            h('form', { method: 'dialog' }, [h('button', { type: 'submit', autofocus: true }, props.closeLabel)]),
            item.targetUrl && props.onNavigate
              ? h('button', { type: 'button', onClick: () => props.onNavigate?.(item) }, props.targetLabel)
              : null,
          ]),
        ],
      });
    };
  },
});

export const SetupPrerequisiteDialog = defineComponent({
  name: 'SetupPrerequisiteDialog',
  props: {
    title: String,
    locale: { type: String as PropType<FeedbackLocale>, default: 'fa' },
    detail: { type: String, required: true },
    requiredStep: { type: String, required: true },
  },
  emits: { dismiss: () => true, setup: (_step: string) => true },
  setup(props, { emit }) {
    const dismiss = () => emit('dismiss');
    return () => createVNode(ModalFrame, { title: props.title || feedbackLabels(props.locale).setupTitle, lang: props.locale, onDismiss: dismiss }, {
      default: () => [h('p', props.detail), h('footer', [
        h('button', { type: 'button', onClick: dismiss }, feedbackLabels(props.locale).later),
        h('button', { type: 'button', onClick: () => emit('setup', props.requiredStep) }, feedbackLabels(props.locale).completeSetup),
      ])],
    });
  },
});
