import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import test from 'node:test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {AdminStore} from '../examples/baft-admin/store';
import {compareDiscrepancy, emptyLedgerFilters, filterLedger, ledgerCsv, ledgerReceipt, receiptMask} from '../examples/baft-admin/ledger/ledger-model';
import {parseExactAmount} from '../shared/money/exact-amount';

const sampleId = 'DEMO-1007';

test('ledger compiles against the real standalone Angular controls with strict template checking', () => {
  const {options} = readConfiguration(resolve('examples/tsconfig.angular.json'), {noEmit: true});
  const {diagnostics} = performCompilation({rootNames: [resolve('examples/baft-admin/ledger/ledger.component.ts')], options});
  assert.equal(formatDiagnostics(diagnostics), '');
});

test('ledger intersects inclusive civil dates, status and case-insensitive tracking; resolving removes a queue entry', () => {
  const store = new AdminStore();
  const filters = {status: 'review', from: '2026-12-07', to: '2026-12-07', tracking: ' demo-1007 '};
  assert.deepEqual(filterLedger(store.transactions(), filters).map(row => row.id), [sampleId]);
  assert.deepEqual(filterLedger(store.transactions(), {...filters, tracking: '1005'}), []);
  assert.deepEqual(filterLedger(store.transactions(), {...filters, from: '2026-12-08'}), []);
  store.resolve(sampleId);
  assert.deepEqual(filterLedger(store.transactions(), filters), []);
  assert.equal(filterLedger(store.transactions(), {...filters, status: 'settled'})[0]?.discrepancy, '0');
});

test('simulated transfer and ledger preserve localized large exact IRR amounts as strings', () => {
  const store = new AdminStore();
  const draft = parseExactAmount('۹۰۰۷۱۹۹۲۵۴۷۴۰۹۹۳', {unit: 'IRR', scale: 0});
  assert.equal(draft.kind, 'valid');
  if (draft.kind !== 'valid') assert.fail('Expected a valid amount');
  const {minorUnits} = draft.amount;
  assert.throws(() => store.submitTransfer('C-002', 'D-001', minorUnits));
  const id = store.submitTransfer('C-001', 'D-001', minorUnits);
  assert.equal(store.tracking(), id);
  const rows = filterLedger(store.transactions(), {...emptyLedgerFilters, tracking: store.tracking()});
  assert.equal(rows.length, 1);
  assert.equal(rows[0]?.minorUnits, '9007199254740993');
  assert.match(ledgerCsv(rows), /"9007199254740993","IRR"$/);
});

test('report CSV exports only filtered allowlisted fields and neutralizes spreadsheet formulas', () => {
  const store = new AdminStore();
  const matched = filterLedger(store.transactions(), {...emptyLedgerFilters, status: 'review'});
  const sample = {...matched[0]!, id: '  ="demo"'};
  const csv = ledgerCsv([sample, ...matched]);
  assert.equal(csv.split('\r\n').length, 4);
  assert.ok(csv.startsWith('\uFEFF"tracking_id","date","status","amount_minor_units","currency"\r\n'));
  assert.ok(csv.includes(`"'  =""demo"""`));
  assert.ok(csv.includes('"DEMO-1005"'));
  assert.ok(!csv.includes('DEMO-1008'));
  assert.doesNotMatch(csv, /C-001|D-001|0042|discrepancy/);
});

test('receipt displays a conforming mask and does not fall back to a raw destination', () => {
  const store = new AdminStore();
  assert.equal(receiptMask(store.destinations()[0]?.masked), '•••• 0042');
  assert.equal(receiptMask('123456780042'), '—');
  assert.equal(receiptMask(undefined), '—');
});

test('screen and print share only the exact, date-only demo receipt fields', () => {
  const store = new AdminStore();
  const minorUnits = '90071992547409930000000000000000000001';
  const row = {...store.transactions().find(item => item.id === sampleId)!, minorUnits, alias: 'Private alias'};
  assert.deepEqual(ledgerReceipt(row, '•••• 0042'), {
    id: sampleId, date: '2026-12-07', status: 'review', minorUnits, destination: '•••• 0042',
  });
  assert.equal(ledgerReceipt(row, '000000000042').destination, '—');
});

test('settlement compares exact expected, recorded and signed difference in whole IRR', () => {
  const recorded = '90071992547409930000000000000000';
  assert.deepEqual(compareDiscrepancy({minorUnits: recorded, discrepancy: '1'}), {
    expected: '90071992547409930000000000000001', recorded, difference: '1',
  });
  assert.deepEqual(compareDiscrepancy({minorUnits: recorded, discrepancy: '-1'}), {
    expected: '90071992547409929999999999999999', recorded, difference: '-1',
  });
  assert.equal(compareDiscrepancy({minorUnits: '1000.20', discrepancy: '1'}), null);
  assert.equal(compareDiscrepancy({minorUnits: '1', discrepancy: '-2'}), null);
});
