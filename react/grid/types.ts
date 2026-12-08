import type { ReactNode } from 'react';
import type { BaftGridColumn, BaftGridKey, BaftGridQuery, BaftGridSelection } from '../../grid/core';
import type { GridColumnPreferences, GridLayoutColumn } from '../../grid/columns';
import type { ViewportOptions } from '../../grid/virtual';

export interface DataGridColumn<T> extends GridLayoutColumn, BaftGridColumn<T> {
  header: string;
  render?: (row: T) => ReactNode;
  sortable?: boolean;
  filterable?: boolean;
  footer?: ReactNode | ((pageRows: readonly T[]) => ReactNode);
}
export interface DataGridTree<T> {
  parentKey: (row: T) => BaftGridKey | null | undefined;
  hasChildren?: (row: T) => boolean;
  /** Returned flat rows must identify their parent using parentKey. */
  loadChildren?: (row: T) => Promise<readonly T[]>;
}
export interface GridExportRequest<T> {
  scope: 'page' | 'selected' | 'all';
  format: string;
  query: BaftGridQuery;
  selection: BaftGridSelection;
  /** Materialized matching rows only; remote exports must use query and selection. */
  rows: readonly T[];
  fields: readonly string[];
}
export interface DataGridProps<T extends object> {
  rows: readonly T[];
  columns: readonly DataGridColumn<T>[];
  rowKey: (row: T) => BaftGridKey;
  label?: string;
  /** Language of built-in controls; column labels and custom content are supplied by the host. */
  language?: 'fa' | 'en';
  loading?: boolean;
  loadError?: string | null;
  emptyText?: string;
  loadingText?: string;
  /** The detail close action restores focus to the row disclosure button. */
  renderDetail?: (row: T, controls: {close: () => void}) => ReactNode;
  detailRowDisabled?: (row: T) => boolean;
  detailRowLabel?: (row: T) => string;
  expandedRow?: T | null;
  onExpandedRowChange?: (row: T | null) => void;
  sortable?: boolean;
  filterable?: boolean;
  paginated?: boolean;
  selectable?: boolean;
  configurable?: boolean;
  mode?: 'client' | 'server';
  query?: BaftGridQuery;
  onQueryChange?: (query: BaftGridQuery) => void;
  pageSize?: number;
  totalRows?: number;
  selection?: BaftGridSelection;
  onSelectionChange?: (selection: BaftGridSelection) => void;
  toolbar?: ReactNode | ((selection: BaftGridSelection) => ReactNode);
  columnPreferences?: GridColumnPreferences;
  onColumnPreferencesChange?: (prefs: GridColumnPreferences) => void;
  footer?: ReactNode;
  onExport?: (request: GridExportRequest<T>) => void;
  exportFormats?: readonly string[];
  tree?: DataGridTree<T>;
  expandedKeys?: ReadonlySet<BaftGridKey>;
  onExpandedKeysChange?: (keys: ReadonlySet<BaftGridKey>) => void;
  virtual?: Omit<ViewportOptions, 'scrollTop' | 'variableHeight'>;
}
