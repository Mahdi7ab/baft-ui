import {defineComponent, h, ref, type PropType, type VNodeChild} from 'vue';
import {withBaftSlots} from '../typed-slots';
import type {BaftChipAppearance, BaftChipTone} from '../../shared/fields/chip';
import {fieldMessages, type BaftOptionFieldLocale} from '../../shared/fields/messages';

export const BaftKeyHint = defineComponent({
  name: 'BaftKeyHint',
  props: {
    keys: {type: Array as PropType<readonly string[]>, required: true},
    label: {type: String, required: true},
  },
  setup(props) {
    return () => h('span', {class: 'bf-key-hint'}, [props.label, ' ', h('bdi', {dir: 'ltr'},
      props.keys.flatMap((key, index) => index ? [' + ', h('kbd', key)] : [h('kbd', key)])),
    ]);
  },
});

export const BaftCapacityMeter = defineComponent({
  name: 'BaftCapacityMeter',
  props: {
    label: {type: String, required: true},
    value: {type: Number, required: true},
    max: {type: Number, default: 100},
  },
  setup(props) {
    return () => {
      const limit = Number.isFinite(props.max) && props.max > 0 ? props.max : 100;
      const used = Math.max(0, Math.min(limit, Number.isFinite(props.value) ? props.value : 0));
      return h('label', {class: 'bf-capacity'}, [props.label,
        h('meter', {min: 0, max: limit, value: used, 'aria-label': props.label}), h('bdi', `${used} / ${limit}`),
      ]);
    };
  },
});

// Key the face by URL so a failed request never hides a subsequently supplied image.
const AvatarFace = defineComponent({
  name: 'BaftAvatarFace',
  props: {name: {type: String, required: true}, imageUrl: String},
  setup(props) {
    const failed = ref(false);
    return () => {
      if (props.imageUrl && !failed.value) {
        return h('img', {src: props.imageUrl, alt: '', onError: () => { failed.value = true; }});
      }
      const initials = props.name.trim().split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join('');
      return h('span', {'aria-hidden': 'true'}, initials || '•');
    };
  },
});

export const BaftAvatar = defineComponent({
  name: 'BaftAvatar',
  props: {
    name: {type: String, required: true},
    imageUrl: String,
    // Declared as a callback prop so the presence of @avatar-click is reactive.
    onAvatarClick: Function as PropType<() => void>,
  },
  setup(props) {
    return () => {
      const attrs = {class: 'bf-avatar', 'aria-label': props.name};
      const face = [h(AvatarFace, {key: props.imageUrl, name: props.name, imageUrl: props.imageUrl})];
      return props.onAvatarClick
        ? h('button', {...attrs, type: 'button', onClick: () => props.onAvatarClick?.()}, face)
        : h('span', {...attrs, role: 'img'}, face);
    };
  },
});

export const BaftCountBadge = defineComponent({
  name: 'BaftCountBadge',
  props: {
    count: {type: Number, required: true},
    max: {type: Number, default: 99},
    showZero: Boolean,
  },
  setup(props) {
    return () => {
      const {count, max, showZero} = props;
      if (!Number.isSafeInteger(count) || count < 0 || (count === 0 && !showZero)) return null;
      const capped = Number.isSafeInteger(max) && max >= 0 && count > max;
      return h('span', {class: 'bf-count-badge'}, [
        h('bdi', {'aria-hidden': 'true'}, capped ? `${max}+` : String(count)),
        h('span', {class: 'bf-count-value'}, String(count)),
      ]);
    };
  },
});

export const BaftChip = defineComponent({
  name: 'BaftChip',
  props: {
    text: {type: String, required: true},
    locale: {type: String as PropType<BaftOptionFieldLocale>, default: 'fa'},
    tone: {type: String as PropType<BaftChipTone>, default: 'primary'},
    appearance: {type: String as PropType<BaftChipAppearance>, default: 'filled'},
    disabled: Boolean,
    onRemove: Function as PropType<() => void>,
  },
  setup(props) {
    return () => h('span', {class: 'bf-chip', 'data-tone': props.tone, 'data-appearance': props.appearance}, [
      h('span', props.text),
      props.onRemove ? h('button', {
        type: 'button', disabled: props.disabled, 'aria-label': fieldMessages[props.locale].remove(props.text),
        onClick: () => { if (!props.disabled) props.onRemove?.(); },
      }, [h('svg', {'aria-hidden': 'true', focusable: 'false', width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none'}, [
          h('path', {d: 'M4 4l8 8m0-8-8 8', stroke: 'currentColor', 'stroke-width': 1.75, 'stroke-linecap': 'round'}),
        ])]) : null,
    ]);
  },
});

export type StatusBadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export const StatusBadge = withBaftSlots<{icon?: () => VNodeChild}>()(defineComponent({
  name: 'StatusBadge',
  props: {
    label: {type: String, required: true},
    tone: {type: String as PropType<StatusBadgeTone>, default: 'neutral'},
    icon: {type: null as unknown as PropType<VNodeChild>},
  },
  setup(props, {slots}) {
    return () => {
      const icon = slots.icon?.() ?? props.icon;
      return h('span', {class: 'bf-badge', 'data-tone': props.tone}, [
        icon ? h('span', {'aria-hidden': 'true'}, [icon]) : null, props.label,
      ]);
    };
  },
}));

export const BaftCard = defineComponent({
  name: 'BaftCard',
  props: {cardTitle: String},
  setup(props, {slots}) {
    return () => h('section', {class: 'bf-presentation-card'}, [
      props.cardTitle ? h('h2', props.cardTitle) : null, slots.default?.(),
    ]);
  },
});
