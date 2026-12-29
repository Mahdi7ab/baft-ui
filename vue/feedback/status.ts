import {normalizeProgress} from '../../shared/feedback/progress';
import { defineComponent, Fragment, h, mergeProps, onMounted, shallowRef, watch, type PropType } from 'vue';
import {
  defaultErrorSummaryHeading, errorSummaryAnnouncement, focusErrorField, type BaftErrorSummaryItem,
} from '../../shared/error-summary';
import { skeletonPlaceholder, type BaftSkeletonVariant } from '../../shared/skeleton';

export const BaftSplash = defineComponent({
  name: 'BaftSplash',
  setup(_, { slots }) {
    return () => h('div', { class: 'bf-shell-splash', role: 'status' }, slots.default?.() ?? 'در حال بارگذاری…');
  },
});

export const BaftLoadingBar = defineComponent({
  name: 'BaftLoadingBar',
  props: {
    label: { type: String, default: 'در حال بارگذاری' },
    value: Number as PropType<number | null>,
    max: { type: Number, default: 1 },
  },
  setup(props) {
    return () => {
      const progress = normalizeProgress(props.value, props.max);
      // Vue 3.0 can clear the DOM value property to zero instead of removing the attribute.
      // Replace the native element only when crossing the determinate/indeterminate boundary.
      return h('progress', { key: progress ? 'known' : 'unknown', class: 'bf-shell-progress', 'aria-label': props.label, ...progress });
    };
  },
});

export const BaftSkeleton = defineComponent({
  name: 'BaftSkeleton',
  props: {
    lines: { type: Number, default: 3 },
    variant: { type: String as PropType<BaftSkeletonVariant>, default: 'text' },
  },
  setup(props) {
    return () => {
      const { shape, rows } = skeletonPlaceholder(props.variant, props.lines);
      return h('div', { class: 'bf-skeleton', 'aria-hidden': 'true', 'data-variant': shape }, rows.map(key => h('span', { key })));
    };
  },
});

/** The default slot stays mounted while its wrapper is inert. The live status sits outside it. */
export const BaftBusyIndicator = defineComponent({
  name: 'BaftBusyIndicator',
  props: {
    busy: { type: Boolean, default: false },
    label: { type: String, default: 'در حال پردازش' },
  },
  setup(props, { slots }) {
    return () => h('div', { class: 'bf-busy-region' }, [
      h('div', { 'aria-busy': props.busy, inert: props.busy ? '' : undefined }, slots.default?.()),
      h('div', { class: 'bf-busy-status', role: 'status' }, props.busy ? [h('span', props.label)] : []),
    ]);
  },
});

export type DataStateValue = 'ready' | 'loading' | 'empty' | 'error';
const stateLabels = {
  loading: 'در حال دریافت اطلاعات',
  empty: 'هنوز اطلاعاتی وجود ندارد',
  error: 'دریافت اطلاعات ناموفق بود',
};

export const DataState = defineComponent({
  name: 'DataState',
  props: {
    state: { type: String as PropType<DataStateValue>, default: 'ready' },
    stateTitle: String,
    description: String,
    onRetry: Function as PropType<() => void>,
    retryLabel: { type: String, default: 'تلاش مجدد' },
  },
  setup(props) {
    return () => props.state === 'ready' ? null : h('div', { class: 'bf-state', 'data-state': props.state, 'aria-busy': props.state === 'loading' }, [
      h('strong', { role: 'status' }, props.stateTitle || stateLabels[props.state]),
      props.description ? h('p', { class: 'bf-support' }, props.description) : null,
      props.state === 'error' && props.onRetry
        ? h('button', { class: 'bf-button', 'data-variant': 'secondary', type: 'button', onClick: () => props.onRetry?.() }, props.retryLabel)
        : null,
    ]);
  },
});

export interface BaftErrorSummaryProps {
  errors: readonly BaftErrorSummaryItem[];
  heading?: string;
  /** Focus only on appearance or when enabled while visible. */
  autoFocus?: boolean;
}

export const BaftErrorSummary = defineComponent({
  name: 'BaftErrorSummary',
  inheritAttrs: false,
  props: {
    errors: { type: Array as PropType<BaftErrorSummaryProps['errors']>, required: true },
    heading: { type: String, default: defaultErrorSummaryHeading },
    autoFocus: Boolean,
  },
  setup(props, { attrs }) {
    const panel = shallowRef<HTMLElement | null>(null);
    const shouldFocus = () => props.autoFocus && props.errors.length > 0;
    const focus = () => { if (shouldFocus()) panel.value?.focus(); };
    onMounted(focus);
    watch(shouldFocus, focus, { flush: 'post' });

    return () => h(Fragment, [
      h('div', { class: 'bf-error-summary__status', role: 'status' }, errorSummaryAnnouncement(props.heading, props.errors)),
      props.errors.length > 0 ? h('section', mergeProps({
        ref: panel, class: 'bf-error-summary', 'aria-label': props.heading, tabindex: -1,
      }, attrs), [
        h('h2', { class: 'bf-error-summary__heading' }, props.heading),
        h('ul', { class: 'bf-error-summary__list' }, props.errors.map(({ message, fieldId }, key) => h('li', { key },
          fieldId?.trim() ? [h('button', {
            class: 'bf-error-summary__action', type: 'button',
            onClick: (event: MouseEvent) => focusErrorField(event.currentTarget as HTMLButtonElement, fieldId),
          }, message)] : message))),
      ]) : null,
    ]);
  },
});
