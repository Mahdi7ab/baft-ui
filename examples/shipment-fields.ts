import type {BaftRecordField} from '../react/record-views';
import {sampleDestinations, type SampleShipment} from './demo-data';

const date = new Intl.DateTimeFormat('fa-IR', {calendar: 'persian', dateStyle: 'long', timeZone: 'UTC'});
const timePart = new Intl.NumberFormat('fa', {minimumIntegerDigits: 2, useGrouping: false});

export function shipmentFields(shipment: SampleShipment): BaftRecordField[] {
  return [
    {label: 'مقصد ارسال', value: sampleDestinations.find(destination => destination.key === shipment.destinationKey)?.label},
    {label: 'تاریخ تحویل', value: date.format(new Date(shipment.deliveryDate))},
    {label: 'ساعت تحویل', value: shipment.deliveryTime.split(':').map(part => timePart.format(Number(part))).join(':')},
  ];
}
