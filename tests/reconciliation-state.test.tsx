import assert from 'node:assert/strict';
import test from 'node:test';
import {backToReview, completeDecision, enterDecision, initialReconciliation, isUnreviewed, reconciliationRows,
  submitDecision, updateReview} from './fixtures/hosts/angular/src/reconciliation-state';

const acknowledged = () => updateReview(updateReview(initialReconciliation, 'REC-02', true), 'REC-03', true);

test('only discrepancies need review, and acknowledgement changes are immutable', () => {
  assert.deepEqual(reconciliationRows.map(({id, needsReview}) => [id, needsReview]), [
    ['REC-01', false], ['REC-02', true], ['REC-03', true],
  ]);
  for (const {statement, ledger, needsReview} of reconciliationRows) {
    assert.match(statement, /^[+-]\d+\.\d{2} USD$/);
    assert.match(ledger, /^[+-]\d+\.\d{2} USD$/);
    assert.equal(statement !== ledger, needsReview);
  }
  assert.deepEqual(initialReconciliation, {phase: 'review', reviewed: []});
  for (const id of ['REC-01', 'unknown']) {
    assert.equal(isUnreviewed(initialReconciliation, id), false);
    assert.strictEqual(updateReview(initialReconciliation, id, true), initialReconciliation);
  }
  assert.equal(isUnreviewed(initialReconciliation, 'REC-02'), true);
  assert.equal(isUnreviewed(initialReconciliation, 'REC-03'), true);
  assert.strictEqual(updateReview(initialReconciliation, 'REC-02', false), initialReconciliation);
  const once = updateReview(initialReconciliation, 'REC-02', true);
  assert.deepEqual(once.reviewed, ['REC-02']);
  assert.deepEqual(initialReconciliation.reviewed, []);
  assert.equal(isUnreviewed(once, 'REC-02'), false);
  assert.equal(isUnreviewed(once, 'REC-03'), true);
  assert.strictEqual(updateReview(once, 'REC-02', true), once);
  assert.deepEqual(updateReview(once, 'REC-02', false).reviewed, []);
});

test('decision requires every discrepancy and back preserves acknowledgements', () => {
  assert.strictEqual(enterDecision(initialReconciliation), initialReconciliation);
  const partial = updateReview(initialReconciliation, 'REC-03', true);
  assert.strictEqual(enterDecision(partial), partial);
  assert.strictEqual(backToReview(partial), partial);
  const all = acknowledged();
  const decision = enterDecision(all);
  assert.deepEqual(decision, {phase: 'decision', reviewed: ['REC-02', 'REC-03']});
  assert.strictEqual(enterDecision(decision), decision);
  assert.strictEqual(updateReview(decision, 'REC-02', false), decision);
  const back = backToReview(decision);
  assert.deepEqual(back, all);
  const reopened = updateReview(back, 'REC-02', false);
  assert.strictEqual(enterDecision(reopened), reopened);
});

test('approval and return both require trimmed reasons of 1–300 UTF-16 code units', () => {
  const decision = enterDecision(acknowledged());
  for (const choice of ['approve', 'return'] as const) {
    assert.strictEqual(submitDecision(initialReconciliation, choice, 'valid'), initialReconciliation);
    for (const reason of ['', ' \t\n ', 'x'.repeat(301), '😀'.repeat(150) + 'x']) {
      assert.strictEqual(submitDecision(decision, choice, reason), decision);
    }
    for (const reason of ['x', '😀'.repeat(150)]) {
      assert.deepEqual(submitDecision(decision, choice, ` \t${reason}\n `), {
        phase: 'pending', reviewed: ['REC-02', 'REC-03'], submission: {decision: choice, reason},
      });
    }
  }
});

test('only pending can complete, and pending or complete cannot submit or leave the phase again', () => {
  const decision = enterDecision(acknowledged());
  assert.strictEqual(completeDecision(initialReconciliation), initialReconciliation);
  assert.strictEqual(completeDecision(decision), decision);
  const pending = submitDecision(decision, 'return', 'Verify the statement');
  const complete = completeDecision(pending);
  assert.equal(pending.phase, 'pending');
  assert.deepEqual(complete, {
    phase: 'complete', reviewed: ['REC-02', 'REC-03'], submission: {decision: 'return', reason: 'Verify the statement'},
  });
  for (const state of [pending, complete]) {
    assert.strictEqual(submitDecision(state, 'approve', 'Another reason'), state);
    assert.strictEqual(backToReview(state), state);
    assert.strictEqual(enterDecision(state), state);
    assert.strictEqual(updateReview(state, 'REC-02', false), state);
  }
  assert.strictEqual(completeDecision(complete), complete);
});
