import assert from 'node:assert/strict';
import test from 'node:test';
import {readChromePage, waitFor} from './helpers/reference-browser';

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

test('Chrome startup retries transient endpoint failures until the page is available', async () => {
  let requests = 0;
  const request = (async () => {
    switch (++requests) {
      case 1: throw new DOMException('Request timed out', 'TimeoutError');
      case 2: throw new TypeError('fetch failed', {cause: Object.assign(Error('Connection refused'), {code: 'ECONNREFUSED'})});
      case 3: return new Response('', {status: 503});
      case 4: return Response.json([{type: 'browser'}]);
      default: return Response.json([{type: 'page', webSocketDebuggerUrl: 'ws://127.0.0.1/page'}]);
    }
  }) as typeof fetch;
  assert.equal(await waitFor('Chrome page', () => readChromePage('1234', request)), 'ws://127.0.0.1/page');
  assert.equal(requests, 5);
});

test('Chrome startup reports permanent endpoint and response errors', async () => {
  const issue = new TypeError('Invalid request');
  await assert.rejects(readChromePage('1234', (async () => { throw issue; }) as typeof fetch), error => error === issue);
  await assert.rejects(readChromePage('1234', (async () => new Response('', {status: 401})) as typeof fetch),
    /HTTP 401/);
  await assert.rejects(readChromePage('1234', (async () => new Response('invalid JSON')) as typeof fetch), SyntaxError);
});
