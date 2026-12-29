import assert from 'node:assert/strict';
import test from 'node:test';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftFileUpload, BaftLookup, BaftMaskedInput, BaftMultiSelect, Button, Choice, FormField, GroupedNumberInput, Input, PriceInput, Select, Textarea} from '../vue/forms';

const render = (draw: () => ReturnType<typeof h>) => renderToString(createSSRApp({render: draw}));

test('Vue native controls preserve Baft styling and form associations on the server', async () => {
  const markup = await render(() => h('form', [
    h(FormField, {id: 'order', label: 'سفارش', hint: 'شماره را وارد کنید', error: 'الزامی', required: true}, {
      default: (attrs: Record<string, unknown>) => h(Input, {...attrs, name: 'order', modelValue: 0}),
    }),
    h(Button, {loading: true, fullWidth: true, class: 'submit'}, () => 'ذخیره'),
    h(Textarea, {name: 'note', modelValue: 'یادداشت'}), h(Choice, {modelValue: true}),
    h(Select, {modelValue: 'two'}, () => [h('option', {value: 'one'}, 'یک'), h('option', {value: 'two'}, 'دو')]),
    h(BaftMaskedInput, {mask: 'grouped', modelValue: '۱۲۳۴'}),
    h(PriceInput, {modelValue: 1234.5}), h(GroupedNumberInput, {modelValue: -1234.5}),
  ]));
  assert.match(markup, /<label for="order">/);
  assert.match(markup, /<input[^>]*id="order"[^>]*aria-describedby="order-hint order-error"[^>]*aria-invalid="true"[^>]*value="0"/);
  assert.match(markup, /<button[^>]*class="submit bf-button full-width"[^>]*type="button"[^>]*disabled[^>]*aria-busy="true"/);
  assert.match(markup, /<textarea[^>]*>یادداشت<\/textarea>/);
  assert.match(markup, /type="checkbox"[^>]*checked/);
  assert.match(markup, /<option value="two" selected>/);
  assert.match(markup, /value="1,234"/);
  assert.match(markup, /value="1,234\.5"/);
  assert.match(markup, /value="-1,234\.5"/);
});

test('Vue composite fields preserve typed choice keys, disabled options, and local file limits', async () => {
  const options = [{key: 0, label: 'صفر'}, {key: '0', label: 'متن صفر', disabled: true}];
  const markup = await render(() => h('div', [
    h(BaftMultiSelect, {label: 'گزینه‌ها', options, name: 'item', modelValue: [0]}),
    h(BaftLookup, {label: 'مشتری', options, name: 'customer', modelValue: 0, browsable: true}),
    h(BaftFileUpload, {label: 'پیوست', maxFiles: 1, allowedTypes: ['image/*'], modelValue: [new File(['x'], 'sample.png', {type: 'image/png'})]}),
  ]));
  assert.match(markup, /type="checkbox" checked/);
  assert.match(markup, /type="checkbox" disabled/);
  assert.match(markup, /type="hidden" name="item" value="0"/);
  assert.match(markup, /value="number:0" selected/);
  assert.match(markup, /value="string:0" disabled/);
  assert.match(markup, /type="hidden" name="customer" value="0"/);
  assert.match(markup, /type="file"[^>]*accept="image\/\*"/);
  assert.match(markup, /type="file"[^>]*aria-label="انتخاب فایل"/);
  assert.doesNotMatch(markup, /type="file"[^>]*multiple/);
  assert.match(markup, /aria-label="حذف sample.png"/);
  assert.doesNotMatch(markup, /<img/);
});
