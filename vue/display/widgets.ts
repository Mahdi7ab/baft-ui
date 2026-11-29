import {defineComponent, h, type PropType, type VNodeChild} from 'vue';
import {withBaftSlots} from '../typed-slots';
import {DataState, type DataStateValue} from '../feedback/status';

export const ActionCard = defineComponent({
  name: 'ActionCard',
  props: {
    title: {type: String, required: true},
    description: String,
    href: String,
    disabled: Boolean,
  },
  emits: {activate: () => true},
  setup(props, {emit}) {
    return () => {
      const content = [h('strong', props.title),
        props.description ? h('span', {class: 'bf-support'}, props.description) : null,
      ];
      return props.href && !props.disabled
        ? h('a', {class: 'bf-action', href: props.href}, content)
        : h('button', {
          class: 'bf-action', type: 'button', disabled: props.disabled,
          onClick: () => { if (!props.disabled) emit('activate'); },
        }, content);
    };
  },
});

const shellProps = {
  title: {type: String, required: true},
  subtitle: String,
  state: {type: String as PropType<DataStateValue>, default: 'ready'},
  stateTitle: String,
  description: String,
  retryLabel: String,
  onRetry: Function as PropType<() => void>,
  actions: {type: null as unknown as PropType<VNodeChild>},
  footer: {type: null as unknown as PropType<VNodeChild>},
} as const;

type WidgetSlots = {
  default?: () => VNodeChild;
  actions?: () => VNodeChild;
  footer?: () => VNodeChild;
};

export const WidgetShell = withBaftSlots<WidgetSlots>()(defineComponent({
  name: 'WidgetShell',
  props: shellProps,
  setup(props, {slots}) {
    return () => {
      const ready = props.state === 'ready';
      const footer = ready ? (slots.footer?.() ?? props.footer) : undefined;
      return h('section', {class: 'bf-widget', 'aria-label': props.title}, [
        h('header', [h('h3', props.title),
          props.subtitle ? h('p', {class: 'bf-support'}, props.subtitle) : null,
          slots.actions?.() ?? props.actions,
        ]),
        h('div', {class: 'bf-body'}, ready ? [slots.default?.()] : [h(DataState, {
          state: props.state, stateTitle: props.stateTitle, description: props.description,
          retryLabel: props.retryLabel, onRetry: props.onRetry,
        })]),
        footer != null && footer !== false ? h('footer', [footer]) : null,
      ]);
    };
  },
}));

export const StatCard = withBaftSlots<WidgetSlots>()(defineComponent({
  name: 'StatCard',
  props: {
    ...shellProps,
    value: {type: [String, Number, null] as PropType<string | number | null>, required: true},
    unit: String,
  },
  setup(props, {slots}) {
    return () => {
      const {value, unit, ...shell} = props;
      return h(WidgetShell, shell, {
        ...slots,
        default: () => [
          h('div', [h('strong', {class: 'bf-value'}, String(value ?? '—')), unit ? ` ${unit}` : null]),
          slots.default?.(),
        ],
      });
    };
  },
}));
