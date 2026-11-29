import assert from 'node:assert/strict';
import test from 'node:test';
import {featuredOrder, sampleOrders, sampleShipments} from '../examples/demo-data';
import {ordersAwaitingShipment, scheduleShipment, type ShipmentDraft} from '../examples/shipment-scheduling';

const initial = {orders: sampleOrders, shipments: sampleShipments};
const draft: ShipmentDraft = {orderId: featuredOrder.id, destinationKey: 'north', deliveryDate: '2026-12-01', deliveryTime: '09:05'};

test('scheduling adds exactly one linked shipment and moves the selected order out of the queue', () => {
  const secondOrder = ordersAwaitingShipment(initial).find(order => order.id !== draft.orderId)!;
  const secondDraft = {...draft, orderId: secondOrder.id};
  const result = scheduleShipment(initial, secondDraft);
  assert.ok(result.ok);
  assert.deepEqual(result.data.shipments, [...initial.shipments, secondDraft]);
  assert.deepEqual(result.data.orders.map(order => order.id), initial.orders.map(order => order.id));
  for (const previous of initial.orders) {
    const next = result.data.orders.find(order => order.id === previous.id);
    if (previous === secondOrder) assert.deepEqual(next, {...previous, status: 'ready-to-ship'});
    else assert.equal(next, previous);
  }
  assert.deepEqual(ordersAwaitingShipment(result.data), [featuredOrder]);
  assert.equal(ordersAwaitingShipment(initial).length, 2);
  assert.equal(scheduleShipment(result.data, secondDraft).ok, false);

  const last = scheduleShipment(result.data, draft);
  assert.ok(last.ok);
  assert.deepEqual(ordersAwaitingShipment(last.data), []);
  assert.deepEqual(initial.shipments, sampleShipments);
  assert.equal(initial.shipments.length, 2);
});

test('invalid and incomplete shipment values report specific fields without changing the fixtures', () => {
  const before = structuredClone(initial);
  for (const [field, values] of Object.entries({
    orderId: ['', 'missing', ...sampleShipments.map(shipment => shipment.orderId)],
    destinationKey: ['', 'unknown'], deliveryDate: ['', '1405', '2026-02-30', '2026-12-01T00:00:00Z'],
    deliveryTime: ['', '09', '09:5', '24:00', '09:60'],
  })) {
    for (const value of values) {
      const result = scheduleShipment(initial, {...draft, [field]: value});
      assert.ok(!result.ok);
      assert.deepEqual(Object.keys(result.errors), [field]);
    }
  }
  const duplicate = {orders: initial.orders, shipments: [...initial.shipments, {...sampleShipments[0], orderId: draft.orderId}]};
  assert.ok(!scheduleShipment(duplicate, draft).ok);
  assert.ok(!ordersAwaitingShipment(duplicate).includes(featuredOrder));
  assert.deepEqual(initial, before);
});
