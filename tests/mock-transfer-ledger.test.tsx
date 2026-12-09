import assert from 'node:assert/strict';
import test from 'node:test';
import {MockTransferLedger} from './fixtures/hosts/angular/src/mock-transfer-ledger';
import {createTransferQuote} from './fixtures/hosts/angular/src/transfer-quote';

function review(minorUnits: string) {
  const quote = createTransferQuote('everyday', 'reserve', {unit: 'USD', scale: 2, minorUnits});
  assert.ok(quote);
  return quote;
}

test('lost mock response can be replayed with the same receipt and no second registration', () => {
  const ledger = new MockTransferLedger();
  const quote = review('900719925474099301');
  const request = ledger.prepare(quote);
  assert.notStrictEqual(request.quote, quote);
  for (const field of ['amount', 'fee', 'total'] as const) {
    assert.notStrictEqual(request.quote[field], quote[field]);
    assert.ok(Object.isFrozen(request.quote[field]));
  }
  assert.ok(Object.isFrozen(request) && Object.isFrozen(request.quote));
  assert.equal(ledger.attempts, 0);
  assert.equal(ledger.registrations, 0);

  const original = ledger.send(request);
  const replay = ledger.send(JSON.parse(JSON.stringify(request)));
  assert.strictEqual(replay, original);
  assert.equal(replay.reference, request.key);
  assert.equal(ledger.attempts, 2);
  assert.equal(ledger.registrations, 1);

  // An intentional new transfer may have identical terms, but gets its own key.
  const another = ledger.prepare(quote);
  assert.notEqual(ledger.send(another).reference, replay.reference);
  assert.equal(ledger.registrations, 2);
});

test('mock ledger rejects attempts to change the terms behind a recorded key', () => {
  const ledger = new MockTransferLedger();
  const request = ledger.prepare(review('2000'));
  const original = ledger.send(request);
  for (const quote of [review('2001'), {...request.quote, from: 'reserve', to: 'everyday'}]) {
    assert.throws(() => ledger.send({...request, quote}), /different terms/);
  }
  assert.equal(ledger.registrations, 1);
  assert.strictEqual(ledger.send(request), original);
  assert.equal(ledger.attempts, 4);
});
