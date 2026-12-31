import {cloneVNode, defineComponent, h, isVNode, mergeProps, ref, watchEffect, vModelText, vModelSelect, vModelCheckbox, vModelRadio, withDirectives, type PropType, type VNode} from 'vue';
import {useBaftId} from './ids';
export {BaftChecklist} from './checklist';
export type {BaftChecklistItem} from '../shared/checklist';
import {BaftChip} from './display/presentation';
import {formatGroupedNumber, normalizeNumericInput, restoreNumericCaret} from '../shared/crud/numeric-format';
import {acceptFileDrag, filePickerIconPath, fileStatus, leavesFilePicker, selectFiles, type FileIssue} from '../shared/fields/files';
import {fieldMessages, type BaftOptionFieldLocale} from '../shared/fields/messages';
import {lookupChoices, optionId} from '../shared/fields/lookup';
import {groupOptions, setSelected, type BaftFieldKey, type BaftFieldOption} from '../shared/fields/options';
import {maskDigits, type BaftInputMask} from '../shared/utilities/format';
export {BaftSwitch, BaftSlider} from './controls';
export {BaftNumberStepper} from './number-stepper';
export {BaftPinInput, BaftColorPicker} from './entry-controls';
export {BaftSearchInput} from './search-input';
export {BaftCombobox} from './combobox';
export {BaftTransferList} from './transfer-list';
export {BaftInlineEdit} from './inline-edit';
export {BaftPasswordInput} from './password-input';
export {BaftPasswordRequirements} from './password-requirements';
export type {BaftPasswordPolicy} from './password-requirements';
export {BaftFileList} from './file-list';
export {BaftActionBar} from './action-bar';
export {BaftRangeSlider} from './range-slider';
export type {BaftRangeSliderValue} from './range-slider';
export type {BaftActionBarAlign, BaftActionBarItem, BaftActionBarTone} from './action-bar';
export type {BaftFileListItem, BaftFileStatus} from './file-list';
export type {BaftPasswordAutocomplete} from './password-input';
export type {BaftInlineSave} from './inline-edit';
export type {BaftTransferOption} from './transfer-list';
export type {BaftComboboxOption} from './combobox';
export {BaftSegmentedControl, BaftTagInput} from './extra';
export type {BaftSegmentOption} from '../shared/segments';

export type {BaftFieldKey, BaftFieldOption, BaftInputMask, BaftOptionFieldLocale};
export type {BaftFileLimits} from '../shared/fields/files';
type Size = 'sm' | 'md' | 'lg';

export const Button = defineComponent({
  name: 'BaftButton', inheritAttrs: false,
  props: {variant: {type: String as PropType<'primary' | 'secondary' | 'ghost' | 'danger'>, default: 'primary'},
    size: {type: String as PropType<Size>, default: 'md'}, type: {type: String, default: 'button'},
    disabled: Boolean, loading: Boolean, fullWidth: Boolean},
  setup: (p, {attrs, slots}) => () => h('button', mergeProps(attrs, {class: ['bf-button', {'full-width': p.fullWidth}],
    type: p.type, disabled: p.disabled || p.loading, 'data-size': p.size, 'data-variant': p.variant, 'aria-busy': p.loading || undefined}), [
    p.loading ? h('span', {class: 'bf-spinner', 'aria-hidden': 'true'}) : null, slots.default?.(),
  ]),
});

function textControl(tag: 'input' | 'textarea') {
  return defineComponent({
    name: tag === 'input' ? 'BaftInput' : 'BaftTextarea', inheritAttrs: false,
    props: {modelValue: [String, Number], controlSize: {type: String as PropType<Size>, default: 'md'}, invalid: {type: Boolean, default: undefined}},
    emits: {'update:modelValue': (_value: string | number) => true},
    setup: (p, {attrs, emit}) => () => {
      const node = h(tag, mergeProps(attrs, {class: 'bf-input', 'data-size': p.controlSize, 'aria-invalid': p.invalid ?? attrs['aria-invalid'],
        ...(p.modelValue !== undefined ? {value: p.modelValue, 'onUpdate:modelValue': (v: string | number) => emit('update:modelValue', v)} : {})}));
      return p.modelValue === undefined ? node : withDirectives(node, [[vModelText, p.modelValue]]);
    },
  });
}
export const Input = textControl('input');
export const Textarea = textControl('textarea');

type OptionValue = string | number | boolean | Record<string, unknown> | null;
type Selection = OptionValue | OptionValue[] | Set<OptionValue>;
// Native v-model sets the selection on mount; mirror selected attributes for SSR.
function selectedOptions(nodes: VNode[], value: Selection, multiple: boolean): VNode[] {
  return nodes.map(node => {
    if (node.type === 'option') {
      const option = node.props?.value ?? node.children;
      const equals = (item: unknown) => Object.is(item, option) ||
        (item != null && option != null && typeof item !== 'object' && typeof option !== 'object' && String(item) === String(option));
      return cloneVNode(node, {selected: multiple ? (Array.isArray(value) ? value.some(equals) : value instanceof Set && value.has(option as OptionValue)) : equals(value)});
    }
    if (Array.isArray(node.children)) {
      const copy = cloneVNode(node);
      copy.children = selectedOptions(node.children.filter(isVNode), value, multiple);
      return copy;
    }
    return node;
  });
}
export const Select = defineComponent({
  name: 'BaftSelect', inheritAttrs: false,
  props: {modelValue: [String, Number, Boolean, Object, Array, Set] as PropType<Selection>,
    controlSize: {type: String as PropType<Size>, default: 'md'}, invalid: {type: Boolean, default: undefined}},
  emits: {'update:modelValue': (_value: Selection) => true},
  setup: (p, {attrs, slots, emit}) => () => {
    const children = slots.default?.() ?? [];
    const node = h('select', mergeProps(attrs, {class: 'bf-input', 'data-size': p.controlSize, 'aria-invalid': p.invalid ?? attrs['aria-invalid'],
      ...(p.modelValue !== undefined ? {'onUpdate:modelValue': (v: Selection) => emit('update:modelValue', v)} : {})}),
      p.modelValue === undefined || typeof window !== 'undefined' ? children : selectedOptions(children, p.modelValue, attrs.multiple !== undefined && attrs.multiple !== false));
    return p.modelValue === undefined ? node : withDirectives(node, [[vModelSelect, p.modelValue]]);
  },
});

export const Choice = defineComponent({
  name: 'BaftChoice', inheritAttrs: false,
  props: {modelValue: {type: [String, Number, Boolean, Object, Array, Set] as PropType<Selection>, default: undefined},
    type: {type: String as PropType<'checkbox' | 'radio'>, default: 'checkbox'}},
  emits: {'update:modelValue': (_value: Selection) => true},
  setup: (p, {attrs, emit}) => () => {
    const node = h('input', mergeProps(attrs, {class: 'bf-choice', type: p.type,
      ...(p.modelValue !== undefined ? {'onUpdate:modelValue': (v: Selection) => emit('update:modelValue', v)} : {})}));
    return p.modelValue === undefined ? node : withDirectives(node, [[p.type === 'radio' ? vModelRadio : vModelCheckbox, p.modelValue]]);
  },
});

export const FormField = defineComponent({
  name: 'BaftFormField',
  props: {label: {type: String, required: true}, id: String, hint: String, error: String, required: Boolean},
  setup(p, {slots}) {
    const {id: generated, anchor} = useBaftId();
    return () => {
      const id = p.id ?? generated, hint = `${id}-hint`, error = `${id}-error`;
      return h('div', {class: 'bf-field', ...anchor}, [
        h('div', {class: 'bf-field-heading'}, [h('label', {for: id}, [p.label,
          p.required ? h('span', {'aria-hidden': 'true'}, ' *') : null]), slots.labelAction?.()]),
        slots.default?.({id, required: p.required, 'aria-describedby': [p.hint && hint, p.error && error].filter(Boolean).join(' ') || undefined,
          'aria-invalid': p.error ? true : undefined}),
        p.hint ? h('p', {id: hint}, p.hint) : null, p.error ? h('p', {id: error, role: 'alert'}, p.error) : null,
      ]);
    };
  },
});

export const BaftMaskedInput = defineComponent({
  name: 'BaftMaskedInput', inheritAttrs: false,
  props: {mask: {type: String as PropType<BaftInputMask>, required: true}, modelValue: {type: String, default: ''}},
  emits: {'update:modelValue': (_value: string) => true},
  setup: (p, {attrs, emit}) => () => h('input', mergeProps(attrs, {class: 'bf-input', type: 'text', inputmode: 'numeric',
    value: maskDigits(p.modelValue, p.mask).display, onInput: (event: Event) => {
      const input = event.currentTarget as HTMLInputElement;
      if ((event as InputEvent).isComposing) return;
      const next = maskDigits(input.value, p.mask, input.selectionStart ?? input.value.length);
      input.value = next.display; input.setSelectionRange(next.caret, next.caret);
      emit('update:modelValue', next.raw);
    }})),
});

function numericControl(name: string, allowNegative: boolean) {
  return defineComponent({
    name, inheritAttrs: false, props: {modelValue: {type: Number, default: null}},
    emits: {'update:modelValue': (_value: number | null) => true},
    setup(p, {attrs, emit}) {
      const edit = ref<ReturnType<typeof normalizeNumericInput> | null>(null);
      const options = {allowNegative};
      return () => h('input', mergeProps(attrs, {class: 'bf-input', type: 'text', inputmode: 'decimal',
        value: edit.value?.value === p.modelValue ? edit.value.display : formatGroupedNumber(p.modelValue, options),
        onBlur: (event: FocusEvent) => {
          edit.value = null;
          (event.currentTarget as HTMLInputElement).value = formatGroupedNumber(p.modelValue, options);
        },
        onInput: (event: Event) => {
          if ((event as InputEvent).isComposing) return;
          const input = event.currentTarget as HTMLInputElement, raw = input.value, caret = input.selectionStart ?? raw.length;
          const next = normalizeNumericInput(raw, options);
          input.value = next.display; restoreNumericCaret(input, raw, caret); edit.value = next;
          emit('update:modelValue', next.value);
        },
      }));
    },
  });
}
export const GroupedNumberInput = numericControl('BaftGroupedNumberInput', true);
export const PriceInput = numericControl('BaftPriceInput', false);

const ImagePreview = defineComponent({
  props: {file: {type: Object as PropType<File>, required: true}},
  setup(p) {
    const src = ref('');
    watchEffect(onCleanup => {
      // Avoid accessing browser-only object URLs during SSR.
      if (typeof window === 'undefined' || !window.URL.createObjectURL) return;
      const url = window.URL.createObjectURL(p.file);
      src.value = url;
      onCleanup(() => window.URL.revokeObjectURL(url));
    });
    return () => src.value ? h('img', {src: src.value, alt: '', width: 48, height: 48}) : null;
  },
});

const fieldLocale = {type: String as PropType<BaftOptionFieldLocale>, default: 'fa'} as const;

export const BaftFileUpload = defineComponent({
  name: 'BaftFileUpload',
  props: {label: {type: String, required: true}, locale: fieldLocale, modelValue: {type: Array as PropType<readonly File[]>, default: () => []},
    maxFiles: Number, maxBytes: Number, allowedTypes: Array as PropType<readonly string[]>, accept: String, disabled: Boolean},
  emits: {'update:modelValue': (_files: File[]) => true},
  setup(p, {emit}) {
    const issues = ref<FileIssue[]>([]), dragging = ref(false), picker = ref<HTMLInputElement | null>(null);
    const addFiles = (files: readonly File[]) => {
      const result = selectFiles(p.modelValue, files, p);
      issues.value = result.issues;
      if (result.files.length !== p.modelValue.length) emit('update:modelValue', result.files);
    };
    const drag = (event: DragEvent) => {
      if (acceptFileDrag(event, !!p.disabled) && !p.disabled) dragging.value = true;
    };
    return () => h('fieldset', {class: 'bf-option-field', disabled: p.disabled}, [h('legend', p.label),
      h('label', {class: 'bf-file-picker', 'data-dragging': dragging.value || undefined, onDragenter: drag, onDragover: drag,
        onDragleave: (event: DragEvent) => {if (leavesFilePicker(event)) dragging.value = false;},
        onDrop: (event: DragEvent) => {
          dragging.value = false;
          if (acceptFileDrag(event, !!p.disabled) && !p.disabled) addFiles(Array.from(event.dataTransfer?.files ?? []));
        }}, [
        h('span', {class: 'bf-file-picker-icon'}, [h('svg', {'aria-hidden': 'true', focusable: 'false', width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none'}, [
          h('path', {d: filePickerIconPath, stroke: 'currentColor', 'stroke-width': 1.75, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}),
        ])]),
        h('strong', fieldMessages[p.locale].chooseFile(p.maxFiles !== 1)),
        h('span', {class: 'bf-file-picker-hint'}, fieldMessages[p.locale].dropFile(p.maxFiles !== 1)),
        h('input', {ref: picker, type: 'file', 'aria-label': fieldMessages[p.locale].chooseFile(p.maxFiles !== 1),
          accept: p.accept ?? p.allowedTypes?.join(','), multiple: p.maxFiles !== 1, onChange(event: Event) {
            const input = event.currentTarget as HTMLInputElement;
            const files = Array.from(input.files ?? []); input.value = ''; addFiles(files);
          }}),
      ]), h('span', {class: 'bf-file-status', role: 'status'}, fileStatus(issues.value, p.locale)),
      h('ul', {class: 'bf-file-list'}, p.modelValue.map((file, index) => h('li', {key: JSON.stringify([file.name, file.lastModified, file.size, file.type, index])}, [
        file.type.startsWith('image/') ? h(ImagePreview, {file}) : null,
        h(BaftChip, {text: file.name, locale: p.locale, disabled: p.disabled,
          onRemove: () => {if (p.disabled) return; picker.value?.focus(); issues.value = []; emit('update:modelValue', p.modelValue.filter((_, i) => i !== index));}}),
      ]))),
    ]);
  },
});

const optionField = {label: {type: String, required: true} as const, locale: fieldLocale,
  options: {type: Array as PropType<readonly BaftFieldOption[]>, required: true} as const, name: String, disabled: Boolean};
export const BaftMultiSelect = defineComponent({
  name: 'BaftMultiSelect',
  props: {...optionField, modelValue: {type: Array as PropType<readonly BaftFieldKey[]>, default: () => []}},
  emits: {'update:modelValue': (_keys: BaftFieldKey[]) => true},
  setup(p, {emit}) {
    const search = ref('');
    const change = (options: readonly BaftFieldOption[], picked: boolean) => emit('update:modelValue', setSelected(p.modelValue, options, picked));
    return () => {
      const messages = fieldMessages[p.locale];
      const groups = groupOptions(p.options, search.value), visible = groups.flatMap(g => g.items), enabled = visible.filter(o => !o.disabled);
      const all = enabled.length > 0 && enabled.every(o => p.modelValue.includes(o.key));
      return h('fieldset', {class: 'bf-option-field', disabled: p.disabled}, [h('legend', p.label),
        h('label', [messages.search + ' ', h('input', {type: 'search', value: search.value, onInput: (e: Event) => {search.value = (e.currentTarget as HTMLInputElement).value;}})]),
        h('span', {class: 'bf-option-count', role: 'status', 'aria-atomic': 'true'}, messages.selectedCount(p.modelValue.length)),
        h('button', {type: 'button', disabled: !enabled.length, onClick: () => change(enabled, !all)}, all ? messages.deselectResults : messages.selectResults),
        groups.length ? h('div', {class: 'bf-option-results', role: 'group', 'aria-label': messages.options,
          'aria-disabled': p.disabled || undefined, tabindex: p.disabled ? -1 : 0},
        groups.map(g => h('fieldset', {key: g.name}, [h('legend', g.name || messages.ungrouped), ...g.items.map(o => h('label', {key: optionId(o.key)}, [
          h('input', {type: 'checkbox', disabled: o.disabled, checked: p.modelValue.includes(o.key), onChange: (e: Event) => change([o], (e.currentTarget as HTMLInputElement).checked)}), ` ${o.label}`,
        ]))]))) : null, !visible.length ? h('span', {role: 'status'}, messages.empty) : null,
        ...(p.name ? p.modelValue.map(key => h('input', {type: 'hidden', name: p.name, key: optionId(key), value: key})) : []),
      ]);
    };
  },
});

export const BaftLookup = defineComponent({
  name: 'BaftLookup',
  props: {...optionField, modelValue: {type: [String, Number] as PropType<BaftFieldKey | null>, default: null}, browsable: Boolean},
  emits: {'update:modelValue': (_key: BaftFieldKey | null) => true, change: (_key: BaftFieldKey | null, _entity: BaftFieldOption | null) => true,
    search: (_query: string) => true, browse: () => true},
  setup(p, {emit}) {
    const search = ref('');
    return () => {
      const messages = fieldMessages[p.locale];
      const {matches, choices} = lookupChoices(p.options, p.modelValue, search.value), selected = optionId(p.modelValue);
      return h('fieldset', {class: 'bf-option-field', disabled: p.disabled}, [h('legend', p.label),
        h('label', [messages.search + ' ', h('input', {type: 'search', value: search.value, onInput: (e: Event) => {
          search.value = (e.currentTarget as HTMLInputElement).value; emit('search', search.value);
        }})]),
        h('label', [messages.select + ' ', h('select', {value: selected, onChange: (e: Event) => {
          const entity = choices.find(o => optionId(o.key) === (e.currentTarget as HTMLSelectElement).value) ?? null;
          emit('update:modelValue', entity?.key ?? null); emit('change', entity?.key ?? null, entity);
        }}, [h('option', {value: '', selected: p.modelValue === null}, messages.unselected),
          p.modelValue !== null && !choices.some(o => o.key === p.modelValue) ? h('option', {value: selected, disabled: true, selected: true}, String(p.modelValue)) : null,
          ...choices.map(o => h('option', {key: optionId(o.key), value: optionId(o.key), disabled: o.disabled, selected: o.key === p.modelValue}, o.label)),
        ])]), !matches.length ? h('span', {role: 'status'}, messages.empty) : null,
        p.browsable ? h('button', {type: 'button', onClick: () => emit('browse')}, messages.browse) : null,
        p.name && p.modelValue !== null ? h('input', {type: 'hidden', name: p.name, value: p.modelValue}) : null,
      ]);
    };
  },
});
export {BaftLookup as BaftEntityPicker};
export * from './copy-field';
