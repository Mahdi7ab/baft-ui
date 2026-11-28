export interface ViewportOptions {
  scrollTop: number; viewportHeight: number; rowHeight: number; overscan?: number;
  /** Set when an open detail (or other variable-height item) prevents fixed-height math. */
  variableHeight?: boolean;
}
export interface ViewportWindow { start: number; end: number; before: number; after: number; virtualized: boolean; }
/** Half-open row indices, before/after spacers in pixels. Omit options for full rendering. */
export function viewportWindow(count: number, options?: ViewportOptions): ViewportWindow {
  count = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
  if (!options || options.variableHeight || !Number.isFinite(options.rowHeight) || options.rowHeight <= 0 ||
      !Number.isFinite(options.viewportHeight) || options.viewportHeight <= 0 || !Number.isFinite(count * options.rowHeight)) {
    return {start: 0, end: count, before: 0, after: 0, virtualized: false};
  }
  const {rowHeight, viewportHeight, scrollTop, overscan = 2} = options;
  const extra = Number.isFinite(overscan) ? Math.max(0, Math.floor(overscan)) : 2;
  const top = Math.max(0, Math.min(Number.isFinite(scrollTop) ? scrollTop : 0, count * rowHeight - viewportHeight));
  const start = Math.max(0, Math.floor(top / rowHeight) - extra);
  const end = Math.min(count, Math.ceil((top + viewportHeight) / rowHeight) + extra);
  return {start, end, before: start * rowHeight, after: (count - end) * rowHeight, virtualized: true};
}

