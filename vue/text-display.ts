import {computed, defineComponent, h, ref, type PropType} from 'vue';
import {baftRelativeTime, baftTextDisplayLabels, baftTextPreview, type BaftTimeValue} from '../shared/text-display';
import {useBaftId} from './ids';

export const BaftRelativeTime = defineComponent({
  name: 'BaftRelativeTime',
  props: {value: {type: [Date, Number, String] as PropType<BaftTimeValue>}, now: {type: Number, required: true},
    locale: {type: String, default: 'fa'}, timeZone: {type: String, default: 'UTC'}, showAbsolute: Boolean},
  setup: p => () => {
    const result = baftRelativeTime(p.value, p.now, p.locale, p.timeZone);
    return h('span', {class: 'bf-relative-time', lang: result?.locale || (p.locale.toLowerCase().startsWith('en') ? 'en' : 'fa')}, result ? [
      h('time', {datetime: result.iso, title: result.absolute}, result.relative),
      h('span', {class: p.showAbsolute ? 'bf-relative-time__absolute' : 'bf-visually-hidden'}, result.absolute),
    ] : baftTextDisplayLabels(p.locale).unavailable);
  },
});

export const BaftExpandableText = defineComponent({
  name: 'BaftExpandableText',
  props: {text: {type: String, required: true}, maxWords: {type: Number, default: 35}, locale: {type: String, default: 'fa'},
    expanded: {type: Boolean, default: undefined}, defaultExpanded: Boolean, moreLabel: String, lessLabel: String},
  emits: {'update:expanded': (_value: boolean) => true},
  setup: (p, {emit}) => {
    const {id, anchor} = useBaftId(), local = ref(p.defaultExpanded);
    const open = computed(() => p.expanded ?? local.value), preview = computed(() => baftTextPreview(p.text, p.maxWords));
    function toggle() { const next = !open.value; if (p.expanded === undefined) local.value = next; emit('update:expanded', next); }
    return () => {
      const labels = baftTextDisplayLabels(p.locale);
      return h('div', {...anchor, class: 'bf-expandable-text'}, [
        h('div', {id: `${id}-content`, dir: 'auto', class: 'bf-expandable-text__content'}, open.value ? p.text : preview.value.preview),
        preview.value.truncated && h('button', {type: 'button', class: 'bf-expandable-text__toggle', 'aria-expanded': open.value,
          'aria-controls': `${id}-content`, onClick: toggle}, open.value ? p.lessLabel || labels.less : p.moreLabel || labels.more),
      ]);
    };
  },
});
