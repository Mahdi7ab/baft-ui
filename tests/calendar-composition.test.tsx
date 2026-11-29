import assert from 'node:assert/strict';
import test from 'node:test';
import {decode, edit, encode, fields, limits, options, validation} from '../shared/calendar/composition';
test('inclusive range bounds and opposite endpoint restrict selectable days across Nowruz', () => {
  const kind = 'range', bounds = limits(kind, '2025-03-19','2025-03-21');
  const range = {from:'2025-03-20',to:'2025-03-21'}, p = decode(kind, range);
  assert.deepEqual(encode(kind,p),range);
  assert.deepEqual(options(kind,p,fields(kind)[2],bounds),[29,30]);
  assert.deepEqual(options(kind,p,fields(kind)[5],bounds),[1]);
  assert.ok(validation(kind,{from:range.to,to:range.from},bounds));
  assert.ok(validation(kind,{from:'2025-03-18',to:range.to},bounds)?.min);
  assert.equal(validation(kind,{from:range.to,to:range.to},bounds),null);
});
test('local minute precision, exact boundaries, malformed or reversed limits fail closed', () => {
  const k='datetime', b=limits(k,'2025-03-20T22:45','2025-03-21');
  const p=decode(k,'2025-03-20T22:45');
  assert.deepEqual(options(k,p,fields(k)[3],b),[22,23]);
  assert.equal(options(k,p,fields(k)[4],b)[0],45);
  assert.equal(encode(k,p),'2025-03-20T22:45');
  assert.equal(validation(k,'2025-03-21T23:59',b),null);
  for(const v of ['2025-03-20T22:45Z','2025-03-20T22:45+03:30','2025-03-20T22:44','2025-03-20T22:45:00']) assert.ok(validation(k,v,b));
  for(const bad of [limits(k,'2025-02-29'),limits(k,'2025-03-22','2025-03-20')]) assert.deepEqual(options(k,p,fields(k)[0],bad),[]);
  assert.equal(encode(k,edit(k,p,0,'',b)),null);
});

test('calendar switches only reinterpret display parts; date and minute bounds stay Gregorian', () => {
  const kind = 'datetime', segments = fields(kind), value = '2025-03-20T23:58';
  for (const [calendar, civilParts, permittedDays] of [
    ['jalali', [1403,12,30], [30]],
    ['gregorian', [2025,3,20], [20,21]],
    ['islamic-civil', [1446,9,20], [20,21]],
  ] as const) {
    const bounds = limits(kind, '2025-03-20T23:58', '2025-03-21', calendar);
    const parts = decode(kind, value, calendar);
    assert.deepEqual(parts, [...civilParts,23,58]);
    assert.equal(encode(kind, parts, calendar), value);
    assert.deepEqual(options(kind, parts, segments[2], bounds), permittedDays);
    assert.deepEqual(options(kind, parts, segments[4], bounds), [58,59]);
    assert.equal(edit(kind, parts, 4, '57', bounds), parts);
    assert.equal(encode(kind, edit(kind, parts, 4, '59', bounds), calendar), '2025-03-20T23:59');
    assert.ok(validation(kind, '2025-03-20T23:57', bounds)?.min);
    assert.equal(validation(kind, '2025-03-21T23:59', bounds), null);
    assert.ok(validation(kind, '2025-03-22T00:00', bounds)?.max);
    const range = {from: '2025-03-20', to: '2025-03-21'};
    assert.deepEqual(encode('range', decode('range', range, calendar), calendar), range);
  }
});
