import {defineComponent, h, type PropType, type VNodeChild} from 'vue';
import {withBaftSlots} from '../typed-slots';
import {useBaftId} from '../ids';
import {createAccordionDisclosure} from '../../shared/accordion';

export interface BaftAccordionItem {
  /** Stable and unique within the accordion. */
  id: string;
  label: string;
  content?: VNodeChild;
}

export const BaftAccordion = withBaftSlots<{panel?: (scope: {item: BaftAccordionItem}) => VNodeChild}>()(defineComponent({
  name: 'BaftAccordion',
  props: {
    items: {type: Array as PropType<readonly BaftAccordionItem[]>, required: true},
    label: String,
    multiple: Boolean,
    /** Initial defaults only. The browser owns live state. */
    defaultOpenIds: {type: Array as PropType<readonly string[]>, default: () => []},
  },
  emits: {openChange: (_openIds: string[]) => true},
  setup(props, {emit, slots}) {
    const {id, anchor} = useBaftId();
    const name = `bf-accordion-${id}`;
    const disclosure = createAccordionDisclosure(props.items, props.defaultOpenIds, props.multiple ?? false);

    function handleToggle(event: Event) {
      const group = (event.currentTarget as HTMLDetailsElement).parentElement;
      if (event.target !== event.currentTarget || !group) return;
      const next = disclosure.readChange(group);
      if (next) emit('openChange', next);
    }

    return () => {
      const label = props.label?.trim() || undefined;
      return h('div', {...anchor, class: 'bf-accordion', role: label ? 'group' : undefined, 'aria-label': label},
        props.items.map(item => h('details', {
          class: 'bf-accordion-item', key: item.id, 'data-baft-accordion-id': item.id,
          name: props.multiple ? undefined : name, open: disclosure.isInitiallyOpen(item.id), onToggle: handleToggle,
        }, [
          h('summary', {class: 'bf-accordion-summary'}, [h('span', item.label),
            h('svg', {class: 'bf-accordion-chevron', 'aria-hidden': 'true', focusable: 'false', viewBox: '0 0 16 16'}, [
              h('path', {d: 'm4 6 4 4 4-4', fill: 'none', stroke: 'currentColor',
                'stroke-width': '1.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}),
            ]),
          ]),
          h('div', {class: 'bf-accordion-panel'}, [slots.panel?.({item}) ?? item.content]),
        ])),
      );
    };
  },
}));
