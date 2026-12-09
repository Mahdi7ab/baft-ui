import assert from 'node:assert/strict';
import test from 'node:test';
import {canonicalInquiryMobile, createDemoInquiryProvider, CustomerInquiry, inquiryFixtures, type InquiryState} from '../examples/baft-admin/people/inquiry';

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((res, rej) => { resolve = res; reject = rej; });
  return {promise, resolve, reject};
}

test('demo inquiry reports pending, transient failure, then verifies on retry and ignores duplicate triggers', async () => {
  const states: InquiryState[] = [];
  const gates = [deferred<void>(), deferred<void>()];
  let requests = 0;
  let verifications = 0;
  const verify = () => { verifications++; };
  const inquiry = new CustomerInquiry(createDemoInquiryProvider(() => gates[requests++].promise), state => states.push(state));
  const first = inquiry.run(inquiryFixtures.retry, verify);
  await inquiry.run(inquiryFixtures.retry, verify);
  assert.equal(requests, 1);
  assert.deepEqual(states, [{status: 'pending', attempt: 1}]);
  gates[0].resolve();
  await first;
  assert.deepEqual(states.at(-1), {status: 'unavailable', attempt: 1});
  assert.equal(verifications, 0);
  const retry = inquiry.run(inquiryFixtures.retry, verify);
  assert.deepEqual(states.at(-1), {status: 'pending', attempt: 2});
  gates[1].resolve();
  await retry;
  assert.deepEqual(states.at(-1), {status: 'verified', attempt: 2});
  await inquiry.run(inquiryFixtures.retry, verify);
  assert.equal(requests, 2);
  assert.equal(verifications, 1);
});

test('a no-match result does not verify or offer a retry until the details change', async () => {
  const states: InquiryState[] = [];
  const inquiry = new CustomerInquiry(createDemoInquiryProvider(async () => {}), state => states.push(state));
  let verifications = 0;
  const verify = () => { verifications++; };
  await inquiry.run(inquiryFixtures.notFound, verify);
  await inquiry.run(inquiryFixtures.verified, verify);
  assert.deepEqual(states, [{status: 'pending', attempt: 1}, {status: 'not-found', attempt: 1}]);
  assert.equal(verifications, 0);
  inquiry.reset();
  await inquiry.run(inquiryFixtures.verified, verify);
  assert.deepEqual(states.slice(2), [{status: 'idle'}, {status: 'pending', attempt: 1}, {status: 'verified', attempt: 1}]);
  assert.equal(verifications, 1);
});

for (const outcome of ['verified', 'not-found', 'rejected'] as const) {
  test(`reset ignores stale ${outcome} from a previous profile or edited request`, async () => {
    const states: InquiryState[] = [];
    const old = deferred<'verified' | 'not-found'>();
    const active = deferred<'verified' | 'not-found'>();
    const verified: string[] = [];
    const inquiry = new CustomerInquiry(details => details === inquiryFixtures.retry ? old.promise : active.promise, state => states.push(state));
    const oldRun = inquiry.run(inquiryFixtures.retry, () => verified.push('old'));
    inquiry.reset();
    const activeRun = inquiry.run(inquiryFixtures.verified, () => verified.push('active'));
    if (outcome === 'rejected') old.reject(new Error('Stale failure'));
    else old.resolve(outcome);
    await oldRun;
    assert.deepEqual(states, [{status: 'pending', attempt: 1}, {status: 'idle'}, {status: 'pending', attempt: 1}]);
    assert.deepEqual(verified, []);
    active.resolve('verified');
    await activeRun;
    assert.deepEqual(states.at(-1), {status: 'verified', attempt: 1});
    assert.deepEqual(verified, ['active']);
  });
}

test('local and international mobile spellings reach the same demo match', async () => {
  const provider = createDemoInquiryProvider(async () => {});
  for (const raw of ['09000000001', '+989000000001', '+۹۸ ۹۰۰-۰۰۰-۰۰۰۱', '00989000000001']) {
    const mobile = canonicalInquiryMobile(raw);
    assert.equal(mobile, inquiryFixtures.verified.mobile);
    await assert.doesNotReject(async () => {
      assert.equal(await provider({national: inquiryFixtures.verified.national, mobile}, 1), 'verified');
    });
  }
  for (const raw of ['989000000001', '09000000001x', '+98 09000000001', '0900--0000001']) {
    assert.equal(canonicalInquiryMobile(raw), null);
  }
});
