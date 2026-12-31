import {defineComponent, h, onBeforeUnmount, onMounted, ref, shallowRef, watch, type PropType} from 'vue';
import {commandPaletteKey, commandPaletteModel, isCommandPaletteEscape, syncCommandDialog, type BaftCommand} from '../shared/command-palette';
export type {BaftCommand} from '../shared/command-palette';

export const BaftCommandPalette = defineComponent({name: 'BaftCommandPalette',
  props: {label: {type: String, required: true}, commands: {type: Array as PropType<readonly BaftCommand[]>, required: true},
    open: Boolean, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  emits: {openChange: (_open: boolean) => true, commandSelect: (_id: string) => true},
  setup(p, {emit}) {
    const dialog = shallowRef<HTMLDialogElement | null>(null), query = ref('');
    onMounted(() => {if (dialog.value) syncCommandDialog(dialog.value, !!p.open);});
    watch(() => p.open, open => {if (!open) query.value = ''; if (dialog.value) syncCommandDialog(dialog.value, !!open);}, {flush: 'post'});
    onBeforeUnmount(() => {if (dialog.value) syncCommandDialog(dialog.value, false);});
    const choose = (id: string) => {emit('commandSelect', id); emit('openChange', false);};
    return () => {
      const m = commandPaletteModel(p.commands, query.value, p.locale);
      return h('dialog', {ref: dialog, class: 'bf-command', lang: p.locale, dir: p.dir, 'aria-label': p.label,
        onCancel: (event: Event) => {event.preventDefault(); emit('openChange', false);},
        onKeydown: (event: KeyboardEvent) => {
          if (isCommandPaletteEscape(event)) {event.preventDefault(); emit('openChange', false); return;}
          const id = commandPaletteKey(event, dialog.value!); if (id) choose(id);
        }}, [
        h('header', [h('h2', p.label), h('button', {type: 'button', onClick: () => emit('openChange', false)}, m.text.close)]),
        h('label', {class: 'bf-command__search'}, [m.text.search, h('input', {type: 'search', value: query.value, autocomplete: 'off',
          onInput: (event: Event) => {query.value = (event.target as HTMLInputElement).value;}})]),
        m.error || !m.items.length ? h('p', {role: 'status'}, m.error || m.text.empty) :
          h('ul', {class: 'bf-command__list'}, m.items.map(c => h('li', {key: c.id}, [
            h('button', {type: 'button', 'data-command-id': c.id, disabled: c.disabled, onClick: () => choose(c.id)}, [
              h('span', c.label), c.group ? h('small', c.group) : null,
            ]),
          ]))),
      ]);
    };
  },
});
