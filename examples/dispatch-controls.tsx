import React, {useState} from 'react';
import {BaftDatePicker, BaftTimePicker} from '../react/calendar';
import {BaftMultiSelect, type BaftFieldKey} from '../react/fields';
import {BaftTabs} from '../react/presentation';
import {FormField} from '../react/primitives';
import {BaftMaskedInput} from '../react/utilities';
const destinations = [{key:'central',label:'انبار مرکزی'},{key:'west',label:'انبار غرب'},{key:'north',label:'انبار شمال'}];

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
        <BaftMultiSelect label="انبارهای مقصد" options={destinations} value={places} onChange={setPlaces}/>
        <FormField label="تلفن همراه گیرنده" hint="شمارهٔ آزمایشی وارد کنید؛ اطلاعات ارسال نمی‌شود.">{attrs=><BaftMaskedInput {...attrs} className="bf-input" mask="mobile" dir="ltr" value={phone} onValueChange={setPhone}/>}</FormField>
      </div>},
    ]}/>
  </section>;
}
