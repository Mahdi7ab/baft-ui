import {toCsv} from '../../../grid';
import type {AdminTransaction} from '../store';

export const emptyLedgerFilters = {status: '', from: '', to: '', tracking: ''};
export type LedgerFilters = typeof emptyLedgerFilters;

export function filterLedger(rows: readonly AdminTransaction[], filters: LedgerFilters) {
  const tracking = filters.tracking.trim().toUpperCase();
  return rows.filter(row => (!filters.status || row.status === filters.status)
    && (!filters.from || row.date >= filters.from)
    && (!filters.to || row.date <= filters.to)
    && (!tracking || row.id.toUpperCase().includes(tracking)));
}

/** In the demo, the signed discrepancy is expected minus recorded, in whole IRR. */
export function compareDiscrepancy({minorUnits, discrepancy}: Pick<AdminTransaction, 'minorUnits' | 'discrepancy'>) {
  if (!/^(?:0|[1-9][0-9]*)$/.test(minorUnits) || !/^(?:0|-?[1-9][0-9]*)$/.test(discrepancy)) return null;
  const expected = BigInt(minorUnits) + BigInt(discrepancy);
  return expected < 0n ? null : {expected: expected.toString(), recorded: minorUnits, difference: discrepancy};
}

/** Only the store's masked display value may cross the receipt boundary. */
export function receiptMask(masked: string | undefined) {
  return masked && /^•••• [0-9]{1,4}$/.test(masked) ? masked : '—';
}

/** Export the filtered dataset, not the current page; no customer or destination details. */
export function ledgerCsv(rows: readonly AdminTransaction[]) {
  return toCsv(rows, [
    {field: 'id', header: 'tracking_id'}, {field: 'date'},
    {field: 'status'}, {field: 'minorUnits', header: 'amount_minor_units'},
    {field: 'currency', value: () => 'IRR'},
  ]);
}
