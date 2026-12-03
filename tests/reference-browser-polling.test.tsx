import assert from 'node:assert/strict';
import test from 'node:test';
import {waitFor} from './helpers/reference-browser';

test('browser polling tolerates an execution context replaced during navigation', async () => {
  let reads = 0;
  const value = await waitFor('new document', async () => {
    if (++reads === 1) throw Error('Runtime.evaluate: Inspected target navigated or closed');
    return 'ready';
  });
  assert.equal(value, 'ready');
  assert.equal(reads, 2);
});

test('browser polling fails immediately for unrelated errors', async () => {
  const issue = Error('Runtime.evaluate: unusual protocol failure');
  let reads = 0;
  await assert.rejects(waitFor('invalid document', async () => { ++reads; throw issue; }), error => error === issue);
  assert.equal(reads, 1);
});

test('browser polling still fails if the context keeps being replaced', async () => {
  const issue = Error('Runtime.evaluate: Cannot find context with specified id');
  await assert.rejects(waitFor('unstable document', async () => { throw issue; }, 25), error =>
    error instanceof Error && error.message === 'Timed out waiting for unstable document' && error.cause === issue);
});
