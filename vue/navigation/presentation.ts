import {computed, defineComponent, h, mergeProps, ref, watch, type PropType, type VNodeChild} from 'vue';
import {useBaftId} from '../ids';
import {focusTab, observeSelectedTab} from '../../shared/tabs';

export interface BaftTabItem { label: string; disabled?: boolean; content?: VNodeChild }

export const BaftTabs = defineComponent({
  name: 'BaftTabs',
  inheritAttrs: false,
  props: {
    idPrefix: String,
    tabs: {type: Array as PropType<readonly BaftTabItem[]>, required: true},
    label: {type: String, default: 'زبانه‌ها'},
    disabled: Boolean,
    selectedIndex: Number,
    defaultSelectedIndex: {type: Number, default: 0},
    onSelectedIndexChange: Function as PropType<(index: number) => void>,
  },
  emits: {'update:selectedIndex': (_index: number) => true},
  setup(props, {attrs, emit}) {
    const {id, anchor} = useBaftId();
    const tablist = ref<HTMLElement>();
    const local = ref(props.defaultSelectedIndex);
    const enabled = computed(() => props.tabs.flatMap((tab, i) => tab.disabled ? [] : [i]));
    const active = computed(() => {
      const requested = props.selectedIndex ?? local.value;
      return enabled.value.includes(requested) ? requested : enabled.value[0];
    });
    watch([active, tablist], (_, __, onCleanup) => {
      const index = active.value, list = tablist.value;
      const tab = index === undefined ? undefined : list?.children.item(index) as HTMLElement | null | undefined;
      if (list && tab) onCleanup(observeSelectedTab(list, tab));
    }, {flush: 'post'});

    function select(i: number) {
      if (props.disabled || active.value === i || !enabled.value.includes(i)) return;
      if (props.selectedIndex === undefined) local.value = i;
      emit('update:selectedIndex', i);
      props.onSelectedIndexChange?.(i);
    }

    function navigate(event: KeyboardEvent, i: number) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const indices = enabled.value;
      if (props.disabled || !indices.includes(i)) return;
      let next: number;
      if (event.key === 'Home') next = indices[0];
      else if (event.key === 'End') next = indices[indices.length - 1];
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        const target = event.currentTarget as HTMLElement;
        const rtl = target.ownerDocument.defaultView?.getComputedStyle(target).direction === 'rtl';
        const delta = (event.key === 'ArrowRight') !== rtl ? 1 : -1;
        next = indices[(indices.indexOf(i) + delta + indices.length) % indices.length];
      } else return;
      event.preventDefault();
      const list = tablist.value, tab = list?.children.item(next) as HTMLButtonElement | null | undefined;
      if (list && tab) focusTab(list, tab);
      select(next);
    }

    return () => {
      const prefix = props.idPrefix ?? id;
      return [
        h('div', mergeProps(attrs, {...anchor, ref: tablist, class: 'bf-tabs', role: 'tablist', 'aria-label': props.label}),
          props.tabs.map((tab, i) => h('button', {
            key: i, type: 'button', role: 'tab', id: `${prefix}-tab-${i}`, 'aria-controls': `${prefix}-panel-${i}`,
            'aria-selected': active.value === i, tabindex: !props.disabled && active.value === i ? 0 : -1,
            disabled: props.disabled || tab.disabled, onClick: () => select(i), onKeydown: (e: KeyboardEvent) => navigate(e, i),
          }, tab.label))),
        ...props.tabs.map((tab, i) => h('div', {
          key: i, class: 'bf-tabpanel', role: 'tabpanel', id: `${prefix}-panel-${i}`, 'aria-labelledby': `${prefix}-tab-${i}`,
          hidden: active.value !== i, tabindex: 0,
        }, [tab.content])),
      ];
    };
  },
});

export interface BaftStep { label: string; completed?: boolean; disabled?: boolean }

export const BaftStepbar = defineComponent({
  name: 'BaftStepbar',
  props: {
    steps: {type: Array as PropType<readonly BaftStep[]>, required: true},
    selectedIndex: {type: Number, required: true},
    linear: {type: Boolean, default: true},
    label: {type: String, default: 'مراحل'},
    onSelectedIndexChange: Function as PropType<(index: number) => void>,
  },
  emits: {'update:selectedIndex': (_index: number) => true},
  setup(props, {emit}) {
    return () => {
      const firstIncomplete = props.steps.findIndex(step => !step.completed && !step.disabled);
      return h('nav', {'aria-label': props.label}, [h('ol', {class: 'bf-stepbar'}, props.steps.map((step, i) => {
        const current = i === props.selectedIndex;
        const disabled = step.disabled || (props.linear && i > props.selectedIndex && firstIncomplete >= 0 && i > firstIncomplete);
        return h('li', {key: i}, [h('button', {
          type: 'button', 'aria-current': current ? 'step' : undefined, disabled,
          onClick: () => {
            if (disabled || current) return;
            emit('update:selectedIndex', i);
            props.onSelectedIndexChange?.(i);
          },
        }, [h('span', {'aria-hidden': 'true'}, `${i + 1}. `), step.label])]);
      }))]);
    };
  },
});

export interface BaftBreadcrumbItem { label: string; link?: string; disabled?: boolean }

export const BaftBreadcrumb = defineComponent({
  name: 'BaftBreadcrumb',
  props: {
    items: {type: Array as PropType<readonly BaftBreadcrumbItem[]>, required: true},
    label: {type: String, default: 'مسیر صفحه'},
    separator: {type: String, default: '/'},
    clickableLastItem: Boolean,
    onItemClick: Function as PropType<(item: BaftBreadcrumbItem, event: MouseEvent) => void>,
  },
  setup(props) {
    return () => h('nav', {'aria-label': props.label}, [h('ol', {class: 'bf-breadcrumb'}, props.items.map((item, i) => {
      const last = i === props.items.length - 1;
      const current = {'aria-current': last ? 'page' : undefined};
      return h('li', {key: i}, [
        i > 0 ? h('span', {'aria-hidden': 'true'}, props.separator) : null,
        item.link && !item.disabled && (!last || props.clickableLastItem)
          ? h('a', {...current, href: item.link, onClick: (e: MouseEvent) => props.onItemClick?.(item, e)}, item.label)
          : h('span', current, item.label),
      ]);
    }))]);
  },
});
