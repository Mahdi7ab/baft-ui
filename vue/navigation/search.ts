import {computed, defineComponent, h, nextTick, ref, vModelText, withDirectives, type PropType} from 'vue';
import {useBaftId} from '../ids';

export interface SearchResult { id: string; label: string; detail?: string; value?: string }
export interface SearchGroup { id: string; label: string; results: readonly SearchResult[] }
export interface SearchSelection { groupId: string; result: SearchResult }

export const GlobalSearch = defineComponent({
  name: 'GlobalSearch',
  props: {
    query: String,
    groups: {type: Array as PropType<readonly SearchGroup[]>, default: () => []},
    loading: Boolean,
    open: {type: Boolean, default: undefined},
    label: {type: String, default: 'جستجو'},
    prompt: {type: String, default: 'نام محصول یا تأمین‌کننده را وارد کنید'},
    emptyLabel: {type: String, default: 'نتیجه‌ای یافت نشد'},
    clearLabel: {type: String, default: 'پاک کردن'},
    loadingLabel: {type: String, default: 'در حال جستجو…'},
    onQueryChange: Function as PropType<(query: string) => void>,
    onOpenChange: Function as PropType<(open: boolean) => void>,
    onSelectResult: Function as PropType<(selection: SearchSelection) => void>,
  },
  emits: {'update:query': (_query: string) => true, 'update:open': (_open: boolean) => true},
  setup(props, {emit}) {
    const {id, anchor} = useBaftId();
    const panelId = `${id}-results`;
    const input = ref<HTMLInputElement>();
    const panel = ref<HTMLElement>();
    const localQuery = ref('');
    const localOpen = ref(true);
    const query = computed(() => props.query ?? localQuery.value);
    const open = computed(() => props.open ?? localOpen.value);

    function setOpen(value: boolean) {
      if (open.value === value) return;
      if (props.open === undefined) localOpen.value = value;
      emit('update:open', value);
      props.onOpenChange?.(value);
    }
    function setQuery(value: string) {
      if (props.query === undefined) localQuery.value = value;
      emit('update:query', value);
      props.onQueryChange?.(value);
      setOpen(true);
      // Reconcile the native input if a controlled owner rejects the change.
      void nextTick(() => {
        if (input.value && input.value.value !== query.value) input.value.value = query.value;
      });
    }
    async function onKeydown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing) return;
      if (event.key === 'Escape' && open.value) {
        event.preventDefault();
        input.value?.focus();
        setOpen(false);
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        const fromInput = event.target === input.value;
        if (fromInput && event.key === 'ArrowUp') return;
        if (fromInput && !open.value) {
          event.preventDefault();
          setOpen(true);
          await nextTick();
        }
        const buttons = Array.from(panel.value?.querySelectorAll('button:not(:disabled)') ?? []) as HTMLButtonElement[];
        const index = buttons.indexOf(event.target as HTMLButtonElement);
        if (!fromInput && index < 0) return;
        const next = fromInput ? buttons[0] : event.key === 'ArrowDown' ? buttons[index + 1] : buttons[index - 1] ?? input.value;
        if (!next) return;
        event.preventDefault();
        next.focus();
      }
    }

    return () => h('section', {
      ...anchor, role: 'search', class: 'ui-nav', 'aria-label': props.label, onKeydown,
      onFocusout: (event: FocusEvent) => {
        if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) setOpen(false);
      },
    }, [
      h('div', {class: 'ui-nav-row'}, [
        withDirectives(h('input', {
          ref: input, type: 'search', 'aria-label': props.label, 'aria-controls': panelId,
          placeholder: props.label, onFocus: () => setOpen(true), 'onUpdate:modelValue': setQuery,
        }), [[vModelText, query.value]]),
        query.value ? h('button', {type: 'button', onClick: () => { input.value?.focus(); setQuery(''); }}, props.clearLabel) : null,
      ]),
      // Keep the aria-controls target mounted while the result panel is closed.
      h('div', {id: panelId, ref: panel, hidden: !open.value, class: open.value ? 'ui-nav-panel ui-nav-stack' : undefined},
        !open.value ? [] : props.loading ? [h('p', {role: 'status'}, props.loadingLabel)] : !query.value.trim() ? [h('p', props.prompt)] :
          props.groups.some(group => group.results.length) ? props.groups.filter(group => group.results.length).map(group =>
            h('section', {key: group.id, class: 'ui-nav-stack', 'aria-label': group.label}, [
              h('strong', group.label), ...group.results.map(result => h('button', {
                key: result.id, type: 'button', disabled: !props.onSelectResult,
                onClick: () => props.onSelectResult?.({groupId: group.id, result}),
              }, [result.label, result.detail || result.value ? h('small', [result.detail, result.value].filter(Boolean).join(' ')) : null])),
            ])) : [h('p', {role: 'status'}, props.emptyLabel)]),
    ]);
  },
});
