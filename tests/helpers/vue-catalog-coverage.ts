import assert from 'node:assert/strict';
import {componentCatalog} from '../../examples/component-catalog';

// Compatibility names must reference the very same catalog component.
const aliases = {
  BaftEntityPicker: 'BaftLookup', // Older name for the lookup control.
  DataGrid: 'BaftDataGrid', // Short name for the data grid.
} as const satisfies Record<string, (typeof componentCatalog)[number]['reactExport']>;

// Explicit reasons rather than guessing from capitalization or from Vue component shape:
// functions can be components too, and both components and config can be objects.
const nonCatalog = {
  baftIdPrefix: 'Injection key for app-scoped IDs.',
  baftPageRange: 'Pagination label formatter.',
  baftDateRangePresetIds: 'Default date-range preset IDs.',
  resolveDateRangePreset: 'Civil date-range preset resolver.',
  supportedTimeZones: 'Runtime time-zone list helper.',
  baftWeekdays: 'ISO weekday constants.',
  defaultDurationSeconds: 'Default duration options.',
  formatBaftDuration: 'Elapsed duration formatter.',
  toggleWeekday: 'ISO weekday selection helper.',
  formatBaftNumber: 'Number formatter.',
  formatBaftTimestamp: 'Timestamp formatter.',
  maskDigits: 'Input mask formatter.',
  BAFT_TEXT_EDITOR_DEFAULT_TOOLBAR: 'Default toolbar configuration.',
  baftMenuIcons: 'Menu icon lookup data.',
  crudFormMessagesFa: 'Persian CRUD message preset.',
  ToastQueue: 'Toast state queue, not a notification view.',
  BaftToastQueue: 'Baft-prefixed name for the toast state queue.',
  defaultQuery: 'Grid query initializer.',
  nextSort: 'Grid sort state helper.',
  queryRows: 'Grid row query helper.',
  toRrgRequest: 'Grid request translator.',
  isSelected: 'Grid selection predicate.',
  toggleKey: 'Grid selection state helper.',
  resolveGridColumns: 'Grid column configuration resolver.',
  exportRows: 'Grid export row helper.',
  fetchExportRows: 'Grid export data fetch helper.',
  toCsv: 'CSV export serializer.',
  toXlsx: 'XLSX export writer helper.',
} as const;

export function assertVueCatalogCoverage(api: Readonly<Record<string, unknown>>) {
  const components = new Map<unknown, string>();
  const accountedFor = new Set<string>();
  const accountFor = (name: string) => {
    assert.ok(!accountedFor.has(name), `${name} has more than one Vue catalog classification`);
    assert.ok(Object.hasOwn(api, name), `Missing Vue public export ${name}`);
    accountedFor.add(name);
  };

  for (const {reactExport: name} of componentCatalog) {
    accountFor(name);
    const component = api[name];
    assert.ok(component && (typeof component === 'object' || typeof component === 'function'),
      `${name} is not a Vue component export`);
    assert.ok(!components.has(component), `${name} is not distinct from ${components.get(component)}`);
    components.set(component, name);
  }
  for (const [name, target] of Object.entries(aliases)) {
    accountFor(name);
    assert.equal(api[name], api[target], `${name} must alias ${target}`);
  }
  for (const name of Object.keys(nonCatalog)) {
    accountFor(name);
    assert.ok(!components.has(api[name]), `${name} aliases ${components.get(api[name])}; classify it as a component alias`);
  }
  const unclassified = Object.keys(api).filter(name => !accountedFor.has(name)).sort();
  assert.deepEqual(unclassified, [], 'Unclassified Vue public exports: add catalog entries or justify aliases/noncatalog exports');
}
