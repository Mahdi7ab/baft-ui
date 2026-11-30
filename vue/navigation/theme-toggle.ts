import {defineComponent, h, ref, type PropType} from 'vue';
import {useBaftId} from '../ids';
import {defaultThemeModeLabels, themeIcons, themeModes, type BaftThemeMode, type BaftThemeModeLabels} from '../../shared/menu/theme';
export type {BaftThemeMode, BaftThemeModeLabels} from '../../shared/menu/theme';

export const BaftThemeToggle = defineComponent({
  name: 'BaftThemeToggle',
  props: {
    modelValue: String as PropType<BaftThemeMode>,
    defaultValue: {type: String as PropType<BaftThemeMode>, default: 'light'},
    label: {type: String, default: 'حالت نمایش'},
    labels: {type: Object as PropType<BaftThemeModeLabels>, default: () => defaultThemeModeLabels},
    onValueChange: Function as PropType<(value: BaftThemeMode) => void>,
    iconsOnly: Boolean,
    disabled: Boolean,
  },
  emits: {'update:modelValue': (_mode: BaftThemeMode) => true},
  setup(props, {emit}) {
    const {id, anchor} = useBaftId();
    const localValue = ref(props.defaultValue);
    return () => h('div', {...anchor, class: 'bf-theme-toggle', role: 'radiogroup', 'aria-label': props.label,
      'data-icons-only': props.iconsOnly ? 'true' : undefined}, themeModes.map(mode => h('label', {
      key: mode, class: 'bf-theme-option', title: props.iconsOnly ? props.labels[mode] : undefined,
    }, [
      h('input', {type: 'radio', name: id, value: mode, checked: (props.modelValue ?? localValue.value) === mode, disabled: props.disabled,
        onChange: () => {
          if (props.modelValue === undefined) localValue.value = mode;
          emit('update:modelValue', mode);
          props.onValueChange?.(mode);
        }}),
      h('span', {class: 'bf-theme-segment'}, [h('svg', {viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false'}, [
        h('path', {d: themeIcons[mode]}),
      ]), h('span', {class: 'bf-theme-label'}, props.labels[mode])]),
    ])));
  },
});
