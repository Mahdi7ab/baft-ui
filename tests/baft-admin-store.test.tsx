import assert from 'node:assert/strict';
import test from 'node:test';
import {AdminStore} from '../examples/baft-admin/store';

test('only a verified sample customer and a known destination can be submitted; money is exact',()=>{
  const store=new AdminStore(); const initial=store.transactions().length;
  const customer=store.addCustomer('Quartz'); const destination=store.destinations()[0].id;
  const submit=(amount:string)=>store.submitTransfer(customer,destination,amount);
  assert.throws(()=>submit('9007199254740993')); store.verifyCustomer(customer);
  for(const amount of ['0','00','-1','1.1','1e4','1,0','1'.repeat(61)]) assert.throws(()=>submit(amount));
  assert.throws(()=>store.submitTransfer(customer,'missing','1'));
  const id=submit('9007199254740993'); assert.equal(store.tracking(),id);
  assert.equal(store.transactions()[0].minorUnits,'9007199254740993');assert.equal(store.transactions().length,initial+1);
  store.reset();assert.equal(store.transactions().length,initial);assert.equal(store.tracking(),'');assert.equal(store.epoch(),1);
  assert.equal(store.customers().some(c=>c.id===customer),false);
});

test('only masked destination suffixes enter the store; events contain no business input',()=>{
  const store=new AdminStore();store.saveDestination('Quartz','•••• 0067');
  const row=store.destinations().at(-1)!;assert.equal(row.masked,'•••• 0067');
  store.saveDestination('Amber','•••• 0048',row.id);assert.equal(store.destinations().at(-1)?.masked,'•••• 0048');
  assert.equal(JSON.stringify(store.activity()).includes('Quartz'),false);
  const review=store.transactions().find(t=>t.status==='review')!;
  store.resolve(review.id);store.resolve(review.id);assert.equal(store.activity().filter(e=>e.kind==='resolution').length,1);
  assert.equal(store.transactions().find(t=>t.id===review.id)?.discrepancy,'0');
});
