import assert from 'node:assert/strict';
import test from 'node:test';
import {featuredOrder, sampleDestinations, sampleOrders, sampleShipmentForOrder, sampleShipments} from '../examples/demo-data';
import {shipmentFields} from '../examples/shipment-fields';
import {readValue} from '../shared/calendar';

test('the synthetic demo data links each coordinated order to one valid shipment', () => {
  const orders = new Map(sampleOrders.map(order => [order.id, order]));
  const destinations = new Set(sampleDestinations.map(destination => destination.key));
  const shipmentOrderIds = new Set(sampleShipments.map(shipment => shipment.orderId));
  assert.equal(orders.size, sampleOrders.length);
  assert.equal(destinations.size, sampleDestinations.length);
  assert.equal(shipmentOrderIds.size, sampleShipments.length);
  assert.equal(orders.get(featuredOrder.id), featuredOrder);
  assert.ok(sampleShipments.length > 0);

  for (const shipment of sampleShipments) {
    assert.ok(orders.has(shipment.orderId), `Unknown order: ${shipment.orderId}`);
    assert.ok(destinations.has(shipment.destinationKey), `Unknown destination: ${shipment.destinationKey}`);
    assert.ok(readValue('date', shipment.deliveryDate).every(part => part !== null));
    assert.ok(readValue('time', shipment.deliveryTime).every(part => part !== null));
    assert.equal(sampleShipmentForOrder(shipment.orderId), shipment);
  }
  for (const order of sampleOrders) {
    assert.equal(shipmentOrderIds.has(order.id), order.status !== 'needs-scheduling');
  }
  assert.equal(sampleShipmentForOrder(featuredOrder.id), undefined);
  assert.equal(sampleShipmentForOrder('ناموجود'), undefined);
});

test('shipment details resolve the destination and format the local delivery date and time in Persian', () => {
  assert.deepEqual(shipmentFields({orderId: 'آزمایشی', destinationKey: 'west', deliveryDate: '2026-12-01', deliveryTime: '09:05'}), [
    {label: 'مقصد ارسال', value: 'انبار غرب'},
    {label: 'تاریخ تحویل', value: '۱۰ آذر ۱۴۰۵'},
    {label: 'ساعت تحویل', value: '۰۹:۰۵'},
  ]);
});
