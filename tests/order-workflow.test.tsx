import assert from 'node:assert/strict';
import test from 'node:test';
import {createOrderWorkflow, createSimulatedOrderHost, validateOrder, type OrderHost, type OrderRequest} from '../examples/workflows/order-workflow';

test('order validation normalizes localized digits without accepting non-integer syntax', () => {
  for (const quantity of ['۲', '٢', '2']) {
    assert.deepEqual(validateOrder({recipient: '  سارا احمدی ', quantity}), {ok: true, order: {recipient: 'سارا احمدی', quantity: 2}});
  }
  for (const quantity of ['', '۰', '100', '۱٫۵', '2e1', '+2', '٢x']) {
    const result = validateOrder({recipient: 'سارا احمدی', quantity});
    assert.ok(!result.ok && result.errors.quantity, `Should reject ${JSON.stringify(quantity)}`);
  }
});

test('workflow skips invalid requests, synchronously guards pending, retries the same request and shows a saved receipt', async () => {
  const waits: (() => void)[] = [];
  const requests: OrderRequest[] = [];
  const fixture = createSimulatedOrderHost(() => new Promise(resolve => waits.push(resolve)));
  const host: OrderHost = {register(request) {requests.push(request); return fixture.register(request);}};
  const workflow = createOrderWorkflow(host);

  await workflow.submit();
  assert.equal(requests.length, 0);
  assert.equal(workflow.snapshot().focus, 'errors');
  workflow.edit('recipient', 'سارا احمدی');
  workflow.edit('quantity', '۲');
  const first = workflow.submit();
  assert.equal(workflow.snapshot().phase, 'pending');
  workflow.edit('quantity', '۹');
  await workflow.submit();
  assert.equal(requests.length, 1);
  waits.shift()!();
  await first;
  assert.equal(workflow.snapshot().phase, 'failed');
  assert.deepEqual(workflow.snapshot().draft, {recipient: 'سارا احمدی', quantity: '۲'});
  workflow.viewResult();
  assert.equal(workflow.snapshot().phase, 'failed');

  const retry = workflow.submit();
  assert.equal(workflow.snapshot().phase, 'pending');
  assert.equal(requests.length, 2);
  assert.strictEqual(requests[0], requests[1]);
  waits.shift()!();
  await retry;
  assert.equal(workflow.snapshot().phase, 'success');
  workflow.viewResult();
  const result = workflow.snapshot();
  assert.equal(result.phase, 'result');
  assert.deepEqual(result.receipt, {orderNumber: 'ORD-1042', order: {recipient: 'سارا احمدی', quantity: 2}});
  const replay = fixture.register(requests[0]);
  waits.shift()!();
  assert.deepEqual(await replay, {ok: true, receipt: result.receipt});
  workflow.startAnother();
  assert.deepEqual(workflow.snapshot(), {phase: 'editing', focus: 'recipient', draft: {recipient: '', quantity: ''}, errors: {}});
});

test('a rejected host promise is recoverable instead of leaving the form pending', async () => {
  const workflow = createOrderWorkflow({register: async () => {throw Error('offline');}});
  workflow.edit('recipient', 'سارا احمدی');
  workflow.edit('quantity', '۳');
  await workflow.submit();
  assert.equal(workflow.snapshot().phase, 'failed');
  assert.equal(workflow.snapshot().focus, 'failure');
});
