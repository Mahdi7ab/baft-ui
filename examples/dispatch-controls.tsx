import React, {useState} from 'react';
import {BaftDatePicker, BaftTimePicker} from '../react/calendar';
import {BaftMultiSelect, type BaftFieldKey} from '../react/fields';
import {BaftTabs} from '../react/presentation';
import {FormField} from '../react/primitives';
import {BaftMaskedInput} from '../react/utilities';
import {BaftRecordDetails} from '../react/record-views';
import {sampleDestinations, sampleShipments} from './demo-data';
import {shipmentFields} from './shipment-fields';

/** This workbench is entirely local: no contact details or form values are transmitted. */
export function DispatchControls() {
  const [day,setDay]=useState<string|null>(null), [time,setTime]=useState<string|null>(null);
  const [phone,setPhone]=useState(''), [places,setPlaces]=useState<BaftFieldKey[]>([]);
  return <section className="dispatch-controls"><h2>هماهنگی ارسال</h2>
    <BaftTabs idPrefix="dispatch" label="تنظیمات ارسال" tabs={[
      {label:'زمان تحویل',content:<div className="dispatch-options">
        <BaftDatePicker label="تاریخ تحویل" value={day} onChange={setDay}/>
        <BaftTimePicker label="ساعت تحویل" value={time} onChange={setTime}/>
      </div>},
      {label:'مقصد و تماس',content:<div className="dispatch-options">
        <BaftMultiSelect label="انبارهای مقصد" options={sampleDestinations} value={places} onChange={setPlaces}/>
        <FormField label="تلفن همراه گیرنده" hint="شمارهٔ آزمایشی وارد کنید؛ اطلاعات ارسال نمی‌شود.">{attrs=><BaftMaskedInput {...attrs} className="bf-input" mask="mobile" dir="ltr" value={phone} onValueChange={setPhone}/>}</FormField>
      </div>},
    ]}/>
    <section className="dispatch-records" aria-labelledby="dispatch-records-title">
      <h3 id="dispatch-records-title">ارسال‌های نمونه</h3>
      <ul role="list">
        {sampleShipments.map(shipment => <li key={shipment.orderId}>
          <BaftRecordDetails label={`ارسال سفارش ${shipment.orderId}`} fields={[
            {label: 'شماره سفارش', value: shipment.orderId}, ...shipmentFields(shipment),
          ]}/>
        </li>)}
      </ul>
    </section>
  </section>;
}
