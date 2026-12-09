import type {ExactAmount} from '../baft/angular';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  status: 'posted' | 'pending' | 'reversed';
  amount: ExactAmount;
}

export interface TransactionFilters {
  from: string;
  to: string;
  status: '' | Transaction['status'];
}

export interface TransactionPage {
  rows: readonly Transaction[];
  total: number;
}

const usdDebit: Transaction = {
  id: 'TX-005', date: '2026-04-04', description: 'Groceries', status: 'posted',
  amount: {unit: 'USD', scale: 2, minorUnits: '-4250'},
};

const records: readonly Transaction[] = [
  {id: 'TX-003', date: '2026-04-03', description: 'Utility payment', status: 'pending',
    amount: {unit: 'USD', scale: 2, minorUnits: '-7850'}},
  usdDebit,
  {id: 'TX-006', date: '2026-04-05', description: 'Account deposit', status: 'posted',
    amount: {unit: 'USD', scale: 2, minorUnits: '900719925474099301'}},
  {id: 'TX-004', date: '2026-04-04', description: 'Train ticket', status: 'posted',
    amount: {unit: 'JPY', scale: 0, minorUnits: '-1200'}},
  {id: 'TX-001', date: '2026-04-01', description: 'Card authorization', status: 'pending',
    amount: {unit: 'USD', scale: 2, minorUnits: '-1999'}},
  {...usdDebit, amount: {...usdDebit.amount}},
  {id: 'TX-002', date: '2026-04-02', description: 'Returned payment', status: 'reversed',
    amount: {unit: 'USD', scale: 2, minorUnits: '3200'}},
];

/** Empty filters are open; ISO date bounds are inclusive. Same-day rows keep source order. */
export function readMatchingTransactions({from, to, status}: TransactionFilters): readonly Transaction[] {
  const seen = new Set<string>();
  return records
    .filter(row => {
      if (seen.has(row.id)) return false;
      seen.add(row.id);
      return (!from || row.date >= from) && (!to || row.date <= to) && (!status || row.status === status);
    })
    .sort((a, b) => a.date === b.date ? 0 : a.date > b.date ? -1 : 1)
    .map(row => ({...row, amount: {...row.amount}}));
}

/** Page indices are zero-based. Total is the filtered, deduplicated count before paging. */
export function readTransactionPage(filters: TransactionFilters, page: number, pageSize: number): TransactionPage {
  const matching = readMatchingTransactions(filters);
  const validPage = Number.isSafeInteger(page) && page >= 0 && Number.isSafeInteger(pageSize) && pageSize > 0;
  const start = page * pageSize;
  return {rows: validPage ? matching.slice(start, start + pageSize) : [], total: matching.length};
}
