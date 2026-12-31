import {createApp, createSSRApp, createVNode, defineComponent, h, nextTick, ref} from 'vue';
import {BaftAccordion, BaftActionMenu, BaftAvailabilityPicker, BaftDataGrid, BaftDateRangePresets, BaftDiffViewer, BaftInlineEdit, BaftLoadingBar, BaftPasswordInput, BaftPasswordRequirements, BaftSkeleton, BaftTabs, BaftThemeToggle, BaftTimeZonePicker, Button, FormField, Input, type BaftDateRangePreset, baftIdPrefix} from '../../vue';

const tabs = [{label: 'First', content: 'First panel'}, {label: 'Second', content: 'Second panel'}];
const rows = [{id: 2}, {id: 1}];
const View = defineComponent({
  setup() {
    const value = ref(''), append = ref(false), inline = ref('Original'), action = ref(''), password = ref(''), booking = ref<string | null>(null);
    const preset = ref<BaftDateRangePreset | null>('today'), zone = ref<string | null>('Asia/Tehran');
    const field = (label: string) => h(FormField, {label, hint: 'Help'}, {
      default: (fieldAttrs: object) => createVNode(Input, {...fieldAttrs, modelValue: value.value,
        'onUpdate:modelValue': (text: string | number) => {value.value = String(text);}}),
    });
    return () => h('main', [
      field('First input'), field('Second input'), append.value ? field('Extra input') : null,
      h('output', value.value), h(Button, {onClick: () => {append.value = true;}}, () => 'Add'),
      h(BaftSkeleton, {variant: append.value ? 'text' : 'avatar', lines: 4}),
      h(BaftLoadingBar, {value: append.value ? undefined : 2, max: 5}),
      h(BaftThemeToggle, {defaultValue: 'light'}),
      h(BaftTabs, {tabs}), h(BaftAccordion, {items: [{id: 'one', label: 'Details'}]}),
      h(BaftDataGrid<{id: number}>, {rows, columns: [{field: 'id', header: 'ID'}], rowKey: (row: {id: number}) => row.id,
        sortable: true, renderDetail: () => 'Record details'}),
      h(BaftActionMenu, {label: 'Actions', actions: [{id: 'view', label: 'View'}, {id: 'rename', label: 'Rename'}],
        onAction: (id: string) => {action.value = id;}, onOpenChange: (_open: boolean) => {}}),
      h(BaftInlineEdit, {label: 'Name', value: inline.value, locale: 'en', required: true,
        save: (next: string) => {inline.value = next;}}),
      h(BaftPasswordInput, {label: 'Password', locale: 'en', modelValue: password.value,
        'onUpdate:modelValue': (next: string) => {password.value = next;}}),
      h(BaftPasswordRequirements, {value: password.value, policy: {minLength: 4, requireNumber: true}, locale: 'en'}),
      h(BaftAvailabilityPicker, {label: 'Appointments', locale: 'en', timeZoneLabel: 'Tehran', modelValue: booking.value,
        slots: [{id: 'first', date: '2026-04-06', time: '09:00'}, {id: 'second', date: '2026-04-06', time: '10:00'}],
        'onUpdate:modelValue': (next: string) => {booking.value = next;}}),
      h(BaftDateRangePresets, {label: 'Period', today: '2026-04-06', locale: 'en', modelValue: preset.value,
        'onUpdate:modelValue': (next: BaftDateRangePreset) => {preset.value = next;}}),
      h(BaftTimeZonePicker, {label: 'Zone', locale: 'en', timeZones: ['UTC', 'Asia/Tehran'], modelValue: zone.value,
        referenceTime: Date.UTC(2026, 3, 6), 'onUpdate:modelValue': (next: string | null) => {zone.value = next;}}),
      h(BaftDiffViewer, {before: 'First\nOld', after: 'First\nNew', locale: 'en'}),
      h('span', {'data-selected-action': ''}, action.value),
    ]);
  },
});

export function ssrApp(prefix: string) {
  return createSSRApp(View).provide(baftIdPrefix, prefix);
}

export async function verifyBrowser() {
  const assert = (ok: unknown, message: string) => {if (!ok) throw Error(message);};
  const left = document.querySelector<HTMLElement>('#left')!, right = document.querySelector<HTMLElement>('#right')!;
  const read = (host: HTMLElement) => [...host.querySelectorAll<HTMLElement>('[data-baft-id]')]
    .map(node => node.dataset.baftId);
  const original = [...read(left), ...read(right)];
  const rightInput = right.querySelector('input');
  const warnings: string[] = [];
  for (const [host, name] of [[right, 'right'], [left, 'left']] as const) {
    const app = ssrApp(name);
    app.config.warnHandler = message => warnings.push(message);
    app.mount(host);
  }
  assert(right.querySelector('input') === rightInput, 'hydrate the original DOM');
  assert(JSON.stringify([...read(left), ...read(right)]) === JSON.stringify(original), 'preserve each SSR id');
  assert(warnings.length === 0, warnings.join('\n'));

  assert(right.querySelectorAll('.bf-skeleton[data-variant=avatar] > span').length === 1, 'hydrate the decorative avatar');
  assert(right.querySelector('progress')?.position === 0.4, 'hydrate known progress');
  const system = right.querySelector<HTMLInputElement>('.bf-theme-toggle input[value=system]')!;
  system.click();
  await nextTick();
  assert(system.checked && left.querySelector<HTMLInputElement>('.bf-theme-toggle input[value=light]')?.checked,
    'choose the system theme after hydration without changing the other app');

  const tab = right.querySelectorAll<HTMLButtonElement>('[role=tab]')[1];
  tab.click();
  const input = right.querySelector('input')!;
  input.value = 'شماره';
  input.dispatchEvent(new Event('input', {bubbles: true}));
  right.querySelector<HTMLButtonElement>('.bf-button')!.click();
  right.querySelector<HTMLButtonElement>('.bf-grid-sort')!.click();
  await nextTick();
  right.querySelector<HTMLButtonElement>('.ui-grid-toggle-cell button')!.click();
  await nextTick();
  assert(right.querySelector('output')?.textContent === 'شماره', 'update v-model after hydration');
  assert(right.querySelector('progress')?.position === -1, 'return to indeterminate progress after hydration');
  assert(right.querySelectorAll('.bf-skeleton > span').length === 4, 'switch the hydrated avatar to text lines');
  assert(tab.getAttribute('aria-selected') === 'true', 'select tab after hydration');
  assert(right.querySelector('tbody td:last-child')?.textContent === '1', 'sort grid after hydration');
  const details = right.querySelector('.ui-grid-detail');
  assert(details?.textContent === 'Record details', 'expand grid row after hydration');
  assert(details?.id === right.querySelector('.ui-data-grid')?.parentElement?.dataset.baftId,
    'newly expanded grid details use their original server ID');

  const menu = right.querySelector<HTMLButtonElement>('.bf-action-menu__trigger')!;
  menu.click();
  await nextTick();
  const firstAction = right.querySelector<HTMLButtonElement>('[role=menuitem]')!;
  assert(menu.getAttribute('aria-expanded') === 'true' && document.activeElement === firstAction, 'open hydrated menu with focus');
  firstAction.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowDown', bubbles: true}));
  assert(document.activeElement?.textContent === 'Rename', 'move between hydrated menu actions');
  (document.activeElement as HTMLButtonElement).click();
  await nextTick();
  assert(right.querySelector('[data-selected-action]')?.textContent === 'rename', 'emit the hydrated menu action');
  const edit = right.querySelector<HTMLButtonElement>('[data-inline-trigger]')!;
  edit.click();
  const draft = right.querySelector<HTMLInputElement>('[data-inline-input]')!;
  assert(document.activeElement === draft && draft.value === 'Original', 'focus the hydrated inline editor');
  draft.value = 'Updated';
  draft.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', bubbles: true}));
  await nextTick(); await nextTick();
  assert(right.querySelector('.bf-inline-edit__value')?.textContent === 'Updated' && document.activeElement === edit,
    'save and restore focus after hydration');

  const password = right.querySelector<HTMLInputElement>('.bf-password-input input')!;
  const visibility = right.querySelector<HTMLButtonElement>('.bf-password-input button')!;
  assert(password.type === 'password', 'mask the hydrated password');
  visibility.click(); await nextTick();
  assert(password.type === 'text' && visibility.getAttribute('aria-label') === 'Hide Password', 'reveal the hydrated password');
  visibility.click(); await nextTick();
  assert(password.type === 'password', 'mask the hydrated password again');
  password.value = 'ab3!'; password.dispatchEvent(new Event('input', {bubbles: true})); await nextTick();
  assert(right.querySelector('.bf-password-requirements__summary')?.textContent === '2 of 2 requirements met.',
    'update password guidance after hydration');
  const slot = right.querySelectorAll<HTMLInputElement>('.bf-availability input')[1];
  slot.click(); await nextTick();
  assert(slot.checked && !left.querySelector<HTMLInputElement>('.bf-availability input:checked'),
    'select a hydrated appointment without affecting another app');
  const zoneGroup = right.querySelector('.bf-availability')!;
  assert(document.getElementById(zoneGroup.getAttribute('aria-describedby')!)?.textContent?.trim() === 'Time zone Tehran',
    'preserve the time-zone description after hydration');
  const preset = right.querySelector<HTMLInputElement>('.bf-range-presets input[value=last-7-days]')!;
  preset.click(); await nextTick();
  assert(preset.checked && !!left.querySelector('.bf-range-presets input[value=today]:checked'), 'isolate hydrated date presets');
  const zone = right.querySelector<HTMLSelectElement>('.bf-time-zone select')!;
  assert(zone.value === 'Asia/Tehran', 'hydrate the selected time zone');
  zone.value = 'UTC'; zone.dispatchEvent(new Event('change', {bubbles: true})); await nextTick();
  assert(zone.value === 'UTC' && left.querySelector<HTMLSelectElement>('.bf-time-zone select')?.value === 'Asia/Tehran',
    'isolate hydrated time-zone selections');
  assert(right.querySelectorAll('.bf-diff-viewer tr[data-kind=added]').length === 1 &&
    right.querySelectorAll('.bf-diff-viewer tr[data-kind=removed]').length === 1, 'hydrate the text comparison');

  for (const selector of ['#client-a', '#client-b']) createApp(View).mount(selector);
  const ids = [...document.querySelectorAll<HTMLElement>('[id]')].map(node => node.id);
  assert(ids.length === new Set(ids).size, 'keep IDs unique across SSR and client-only roots');
  const radios = [...document.querySelectorAll<HTMLInputElement>('.bf-theme-toggle input:checked')].map(node => node.name);
  assert(radios.length === 4 && new Set(radios).size === radios.length, 'keep theme groups separate');
  const names = [...document.querySelectorAll('details[name]')].map(node => node.getAttribute('name'));
  assert(names.length === 4 && new Set(names).size === names.length, 'keep accordion groups separate');
  for (const host of document.querySelectorAll<HTMLElement>('.fixture')) {
    for (const [selector, attribute] of [['label[for]', 'for'], ['[aria-controls]', 'aria-controls'],
      ['[aria-describedby]', 'aria-describedby'], ['[aria-labelledby]', 'aria-labelledby']]) {
      for (const node of host.querySelectorAll(selector)) {
        for (const id of (node.getAttribute(attribute) ?? '').split(' ')) {
          assert(host.contains(document.getElementById(id)), `${attribute} ${id} points outside its app`);
        }
      }
    }
  }
}
