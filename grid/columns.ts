export type GridPin = 'start' | 'end';

export interface GridLayoutColumn {
  field: string;
  width?: number;
  minWidth?: number;
  maxWidth?: number;
  fixed?: boolean;
  hidden?: boolean;
  pinned?: GridPin | null;
}

export interface GridColumnPreferences {
  order?: readonly string[];
  /** When present, replaces (rather than supplements) the schema's hidden defaults. */
  hidden?: readonly string[];
  widths?: Readonly<Record<string, number>>;
  pinned?: Readonly<Record<string, GridPin | null>>;
}

export type ResolvedGridColumn<C extends GridLayoutColumn> = Omit<C, 'width' | 'pinned'> & {
  width: number | undefined;
  pinned: GridPin | null;
  /** Logical inset from the pinned edge, in pixels (excluding adapter utility tracks). */
  pinnedOffset: number | undefined;
  track: string;
};

/** Ignore non-finite values; clamp finite widths to positive pixel bounds. Min wins conflicting bounds. */
export function clampGridWidth(value: number | undefined, column: Pick<GridLayoutColumn, 'minWidth' | 'maxWidth'> = {}) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return undefined;
  const min = Number.isFinite(column.minWidth) ? Math.max(1, column.minWidth!) : 1;
  const max = Number.isFinite(column.maxWidth) ? Math.max(min, column.maxWidth!) : Number.POSITIVE_INFINITY;
  return Math.min(max, Math.max(min, value));
}

/** Ignore unknown/duplicate saved fields and append newly introduced fields in schema order. */
export function orderGridColumns<C extends GridLayoutColumn>(columns: readonly C[], order: readonly string[] = []): C[] {
  const remaining = new Map(columns.map(c => [c.field, c]));
  const result: C[] = [];
  for (const field of order) {
    const c = remaining.get(field);
    if (c) { result.push(c); remaining.delete(field); }
  }
  return [...result, ...remaining.values()];
}

function hiddenFields(columns: readonly GridLayoutColumn[], prefs: GridColumnPreferences) {
  return new Set(prefs.hidden ?? columns.filter(c => c.hidden).map(c => c.field));
}

function own<T>(record: Readonly<Record<string, T>> | undefined, field: string) {
  return record && Object.hasOwn(record, field) ? record[field] : undefined;
}

export function resolveGridColumns<C extends GridLayoutColumn>(columns: readonly C[], prefs: GridColumnPreferences = {}): ResolvedGridColumn<C>[] {
  const ordered = orderGridColumns(columns, prefs.order);
  const hidden = hiddenFields(ordered, prefs);
  const visible = ordered.filter(c => !hidden.has(c.field));
  if (!visible.length && ordered.length) visible.push(ordered[0]);
  const resolved = visible.map((c): ResolvedGridColumn<C> => {
    const preference = own(prefs.pinned, c.field);
    const pin = preference === undefined ? c.pinned : preference;
    const pinned = pin === 'start' || pin === 'end' ? pin : null;
    // Intrinsic tracks cannot provide a deterministic sticky offset without DOM measurement.
    const width = clampGridWidth(own(prefs.widths, c.field), c) ?? clampGridWidth(c.width, c) ?? (pinned ? clampGridWidth(160, c) : undefined);
    return { ...c, width, pinned, pinnedOffset: undefined, track: '' };
  });
  const hasAuto = resolved.some(c => c.width === undefined);
  const lastAuto = resolved.map(c => c.width).lastIndexOf(undefined);
  let start = 0, end = 0;
  const ends = resolved.filter(c => c.pinned === 'end');
  for (let i = ends.length - 1; i >= 0; i--) { ends[i].pinnedOffset = end; end += ends[i].width!; }
  for (const [index, c] of resolved.entries()) {
    if (c.pinned === 'start') { c.pinnedOffset = start; start += c.width!; }
    const resized = Number.isFinite(own(prefs.widths, c.field));
    const min = Number.isFinite(c.minWidth) ? Math.max(1, c.minWidth!) : undefined;
    const max = Number.isFinite(c.maxWidth) ? Math.max(min ?? 1, c.maxWidth!) : undefined;
    if (c.width === undefined) {
      // Bound intrinsic text width, and let the last unconstrained column fill spare space.
      c.track = max !== undefined
        ? min !== undefined ? `minmax(${min}px, ${max}px)` : `fit-content(${max}px)`
        : index === lastAuto ? `minmax(${min === undefined ? 'min(12rem, 100%)' : `${min}px`}, 1fr)`
          : min !== undefined ? `minmax(${min}px, max(20rem, ${min}px))` : 'fit-content(20rem)';
    } else {
      c.track = c.pinned || c.fixed || resized || hasAuto ? `${c.width}px`
        : `minmax(${c.width}px, ${max === undefined ? 'auto' : `${max}px`})`;
    }
  }
  return [...resolved.filter(c => c.pinned === 'start'), ...resolved.filter(c => !c.pinned), ...ends];
}

/** Returns the original preferences for unknown fields, redundant edits or hiding the final visible column. */
export function setGridColumnVisible(columns: readonly GridLayoutColumn[], prefs: GridColumnPreferences, field: string, visible: boolean): GridColumnPreferences {
  if (!columns.some(c => c.field === field)) return prefs;
  const shown = new Set(resolveGridColumns(columns, prefs).map(c => c.field));
  if (shown.has(field) === visible || (!visible && shown.size === 1)) return prefs;
  if (visible) shown.add(field); else shown.delete(field);
  return { ...prefs, hidden: columns.filter(c => !shown.has(c.field)).map(c => c.field) };
}
