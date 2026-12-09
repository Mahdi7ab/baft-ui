import assert from 'node:assert/strict';
import test from 'node:test';
import {readMatchingTransactions, readTransactionPage, type Transaction, type TransactionFilters} from './fixtures/hosts/angular/src/transaction-history-data';

const all: TransactionFilters = {from: '', to: '', status: ''};
const ids = (rows: readonly Transaction[]) => rows.map(row => row.id);

test('history deduplicates IDs and sorts newest first with stable same-day ordering', () => {
  const rows = readMatchingTransactions(all);
  assert.deepEqual(ids(rows), ['TX-006', 'TX-005', 'TX-004', 'TX-003', 'TX-002', 'TX-001']);
  assert.equal(rows[1].date, rows[2].date);
  assert.deepEqual(rows[1].amount, {unit: 'USD', scale: 2, minorUnits: '-4250'});
  assert.deepEqual(rows[2].amount, {unit: 'JPY', scale: 0, minorUnits: '-1200'});
});

test('history combines inclusive ISO dates and status, with optional bounds', () => {
  assert.deepEqual(ids(readMatchingTransactions({from: '2026-04-03', to: '2026-04-04', status: ''})),
    ['TX-005', 'TX-004', 'TX-003']);
  assert.deepEqual(ids(readMatchingTransactions({from: '2026-04-04', to: '2026-04-04', status: 'posted'})),
    ['TX-005', 'TX-004']);
  assert.deepEqual(ids(readMatchingTransactions({...all, from: '2026-04-05'})), ['TX-006']);
  assert.deepEqual(ids(readMatchingTransactions({...all, to: '2026-04-02'})), ['TX-002', 'TX-001']);
  assert.deepEqual(readMatchingTransactions({from: '2026-04-05', to: '2026-04-04', status: ''}), []);
});

test('history pages filtered, deduplicated rows and reports the total before slicing', () => {
  const filters: TransactionFilters = {...all, status: 'posted'};
  const first = readTransactionPage(filters, 0, 2);
  const second = readTransactionPage(filters, 1, 2);
  assert.deepEqual(ids(first.rows), ['TX-006', 'TX-005']);
  assert.deepEqual(ids(second.rows), ['TX-004']);
  assert.equal(first.total, 3);
  assert.equal(second.total, 3);
  assert.deepEqual(readTransactionPage(filters, 2, 2), {rows: [], total: 3});
  assert.deepEqual(readTransactionPage({...filters, to: '2026-04-01'}, 0, 2), {rows: [], total: 0});
  assert.deepEqual(readTransactionPage(filters, -1, 2), {rows: [], total: 3});
});

test('history results cannot mutate the underlying fixture records', () => {
  const [first] = readMatchingTransactions(all);
  first.description = 'Edited locally';
  first.amount = {unit: 'USD', scale: 2, minorUnits: '0'};
  const [fresh] = readTransactionPage(all, 0, 1).rows;
  assert.equal(fresh.description, 'Account deposit');
  assert.equal(fresh.amount.minorUnits, '900719925474099301');
});
