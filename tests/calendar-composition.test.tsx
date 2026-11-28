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
