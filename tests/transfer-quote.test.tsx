import assert from 'node:assert/strict';
import test from 'node:test';
import {createTransferQuote, formatTransferAmount} from './fixtures/hosts/angular/src/transfer-quote';

const usd = (minorUnits: string) => ({unit: 'USD', scale: 2, minorUnits});
const quote = (amount: ReturnType<typeof usd> | null) => createTransferQuote('everyday', 'reserve', amount);

test('mock transfer snapshots exact USD amounts and rejects totals outside the minor-unit limit', () => {
  const amount = usd('900719925474099301');
  const reviewed = quote(amount);
  assert.ok(reviewed);
  amount.minorUnits = '1';
  assert.equal(formatTransferAmount(reviewed.amount), '9007199254740993.01 USD');
  assert.equal(formatTransferAmount(reviewed.fee), '1.25 USD');
  assert.equal(formatTransferAmount(reviewed.total), '9007199254740994.26 USD');
  const maximum = 10n ** 38n - 1n;
  assert.equal(quote(usd(String(maximum - 125n)))?.total.minorUnits, String(maximum));
  assert.equal(quote(usd(String(maximum - 124n))), null);
});

test('mock transfer rejects identical or unknown accounts and incompatible amounts', () => {
  assert.equal(createTransferQuote('reserve', 'reserve', usd('1')), null);
  assert.equal(createTransferQuote('unknown', 'reserve', usd('1')), null);
  for (const invalid of [null, usd('0'), usd('-1'), usd('01'), usd('1.01'), {...usd('1'), unit: 'IRR'}, {...usd('1'), scale: 0}]) {
    assert.equal(quote(invalid), null);
  }
});
