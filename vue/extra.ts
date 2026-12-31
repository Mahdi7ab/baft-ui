import {defineComponent, h, onBeforeUnmount, onMounted, ref, watch, type PropType} from 'vue';
import {useBaftId} from './ids';
import {navigateSegments, segmentOptions, type BaftSegmentOption} from '../shared/segments';
import {addTags, focusAfterTagRemoval, observeTagInputDeparture, tagLabels, type TagIssue} from '../shared/tag-input';
import type {BaftAlertTone} from '../shared/alert';
import {observeTooltip, type TooltipPlacement} from '../shared/tooltip';
export type {BaftAlertTone} from '../shared/alert';
export type {BaftSegmentOption} from '../shared/segments';

export const BaftAlert = defineComponent({name: 'BaftAlert',
  props: {title: {type: String, required: true}, message: String, tone: {type: String as PropType<BaftAlertTone>, default: 'info'},
    urgent: Boolean, dismissible: Boolean, dismissLabel: {type: String, default: 'بستن'}},
  emits: {dismiss: () => true},
  setup: (p, {emit, slots}) => () => h('section', {class: 'bf-alert', 'data-tone': p.tone, role: p.urgent ? 'alert' : 'status'}, [
    h('span', {class: 'bf-alert-symbol', 'aria-hidden': 'true'}, p.tone === 'success' ? '✓' : p.tone === 'info' ? 'i' : '!'),
    h('div', {class: 'bf-alert-content'}, [h('strong', p.title), p.message ? h('p', p.message) : null, slots.default?.()]),
    p.dismissible ? h('button', {type: 'button', class: 'bf-alert-close', 'aria-label': p.dismissLabel, onClick: () => emit('dismiss')}, [
      h('svg', {'aria-hidden': 'true', focusable: 'false', width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none'}, [
        h('path', {d: 'M4 4l8 8m0-8-8 8', stroke: 'currentColor', 'stroke-width': 1.75, 'stroke-linecap': 'round'}),
      ]),
    ]) : null,
  ]),
});

export const BaftSegmentedControl = defineComponent({name: 'BaftSegmentedControl',
  props: {label: {type: String, required: true}, options: {type: Array as PropType<readonly BaftSegmentOption[]>, required: true},
    modelValue: {type: String as PropType<string | null>, default: null}, name: String, disabled: Boolean},
  emits: {'update:modelValue': (_value: string) => true},
  setup(p, {emit}) {
    const {id, anchor} = useBaftId();
    return () => h('fieldset', {...anchor, class: 'bf-segments', disabled: p.disabled,
      onKeydown: (event: KeyboardEvent) => navigateSegments(event, event.currentTarget as HTMLFieldSetElement)}, [h('legend', p.label),
      h('div', {class: 'bf-segments-options'}, segmentOptions(p.options).map(option => h('label', {key: option.value, class: 'bf-segment'}, [
        h('input', {type: 'radio', name: p.name || id, value: option.value, checked: p.modelValue === option.value,
          disabled: option.disabled, onChange: () => emit('update:modelValue', option.value)}), h('span', option.label),
      ]))),
    ]);
  },
});

export const BaftTagInput = defineComponent({name: 'BaftTagInput',
  props: {label: {type: String, required: true}, modelValue: {type: Array as PropType<readonly string[]>, default: () => []},
    maxTags: {type: Number, default: 20}, locale: {type: String, default: 'fa'}, disabled: Boolean, commitOnBlur: {type: Boolean, default: true}},
  emits: {'update:modelValue': (_value: string[]) => true},
  setup(p, {emit}) {
    const {id, anchor} = useBaftId();
    const draft = ref(''), issue = ref<TagIssue>(null), entry = ref<HTMLInputElement | null>(null), root = ref<HTMLElement | null>(null);
    let stopDeparture: (() => void) | undefined;
    onMounted(() => {if (root.value) stopDeparture = observeTagInputDeparture(root.value, () => {if (p.commitOnBlur) add(false);});});
    onBeforeUnmount(() => stopDeparture?.());
    function add(focus = true) {
      if (p.disabled || !draft.value.trim()) return;
      const result = addTags(p.modelValue, draft.value, p.maxTags);
      if (result.tags.length !== p.modelValue.length) emit('update:modelValue', result.tags);
      draft.value = result.remainder; issue.value = result.issue; if (focus) entry.value?.focus();
    }
    function remove(index: number, event?: MouseEvent) {
      if (p.disabled) return;
      if (event) focusAfterTagRemoval(event.currentTarget as HTMLButtonElement, index);
      emit('update:modelValue', p.modelValue.filter((_, i) => i !== index)); issue.value = null; if (!event) entry.value?.focus();
    }
    function key(e: KeyboardEvent) {
      if (e.isComposing || e.keyCode === 229) return;
      if ((e.key === 'Enter' && draft.value.trim()) || [',', '،'].includes(e.key)) { e.preventDefault(); add(); }
      else if (e.key === 'Backspace' && !draft.value && p.modelValue.length) { e.preventDefault(); remove(p.modelValue.length - 1); }
    }
    return () => {
      const t = tagLabels(p.locale, p.commitOnBlur);
      return h('div', {...anchor, ref: root, class: 'bf-tag-input'}, [h('label', [p.label, h('input', {ref: entry, value: draft.value, disabled: p.disabled,
        'aria-invalid': issue.value ? true : undefined, 'aria-describedby': `${id}-hint${issue.value ? ` ${id}-issue` : ''}`,
        onInput: (e: Event) => { draft.value = (e.target as HTMLInputElement).value; issue.value = null; }, onKeydown: key})]),
      h('div', {class: 'bf-tag-actions'}, [h('button', {type: 'button', disabled: p.disabled || !draft.value.trim(), onClick: () => add()}, t.add)]),
      h('span', {id: `${id}-hint`, class: 'bf-tag-hint'}, t.hint), h('span', {id: `${id}-issue`, class: 'bf-tag-issue', role: 'status'}, issue.value ? t[issue.value] : ''),
      p.modelValue.length ? h('ul', {class: 'bf-tag-list'}, p.modelValue.map((tag, index) => h('li', {key: `${tag}-${index}`}, [
        h('bdi', tag), h('button', {type: 'button', 'data-tag-remove': '', disabled: p.disabled, 'aria-label': `${t.remove} ${tag}`, onClick: (event: MouseEvent) => remove(index, event)}, [
          h('svg', {'aria-hidden': 'true', focusable: 'false', width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none'}, [
            h('path', {d: 'M4 4l8 8m0-8-8 8', stroke: 'currentColor', 'stroke-width': 1.75, 'stroke-linecap': 'round'}),
          ]),
        ]),
      ]))) : null]);
    };
  },
});

export const BaftTooltip = defineComponent({name: 'BaftTooltip',
  props: {label: {type: String, required: true}, text: {type: String, required: true},
    placement: {type: String as PropType<TooltipPlacement>, default: 'bottom'}},
  setup(p) {
    const {id, anchor} = useBaftId(), hover = ref(false), focus = ref(false), dismissed = ref(false);
    const trigger = ref<HTMLButtonElement | null>(null), tooltip = ref<HTMLSpanElement | null>(null);
    const open = () => (hover.value || focus.value) && !dismissed.value;
    watch(() => [open(), p.placement, trigger.value, tooltip.value] as const, ([visible, placement, button, tip], _, onCleanup) => {
      if (visible && button && tip) onCleanup(observeTooltip(button, tip, placement));
    }, {flush: 'post'});
    function escape(e: KeyboardEvent) { if (e.key === 'Escape' && open()) { e.stopPropagation(); dismissed.value = true; } }
    onMounted(() => document.addEventListener('keydown', escape, true));
    onBeforeUnmount(() => document.removeEventListener('keydown', escape, true));
    return () => h('span', {...anchor, class: 'bf-tooltip', 'data-placement': p.placement,
      onMouseenter: () => { hover.value = true; if (!focus.value) dismissed.value = false; },
      onMouseleave: () => { hover.value = false; if (!focus.value) dismissed.value = false; }}, [
      h('button', {ref: trigger, type: 'button', 'aria-label': p.label, 'aria-describedby': id,
        onClick: (event: MouseEvent) => { dismissed.value = false; (event.currentTarget as HTMLButtonElement).focus(); },
        onFocus: () => { focus.value = true; if (!hover.value) dismissed.value = false; },
        onBlur: () => { focus.value = false; if (!hover.value) dismissed.value = false; }}, [
          h('svg', {'aria-hidden': 'true', focusable: 'false', width: 18, height: 18, viewBox: '0 0 20 20', fill: 'none'}, [
            h('path', {d: 'M7 7a3 3 0 0 1 6 0c0 2-3 2.5-3 5m0 3h.01', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round'}),
          ]),
        ]),
      h('span', {ref: tooltip, id, class: 'bf-tooltip-text', role: 'tooltip', hidden: !open()}, p.text),
    ]);
  },
});
