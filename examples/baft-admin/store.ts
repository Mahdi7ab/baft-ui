import {Injectable, signal} from '@angular/core';

export interface AdminCustomer {id:string; label:string; verified:boolean}
export interface AdminDestination {id:string; label:string; masked:string}
export interface AdminTransaction {id:string; customerId:string; destinationId:string; minorUnits:string; date:string; status:'settled'|'review'; discrepancy:string}
export type ActivityKind = 'customer'|'verification'|'destination'|'transfer'|'resolution'|'reset';
const customers: AdminCustomer[] = [{id:'C-001',label:'Amber / کهربا',verified:true},{id:'C-002',label:'Indigo / نیلی',verified:false}];
const destinations: AdminDestination[] = [{id:'D-001',label:'Studio / استودیو',masked:'•••• 0042'}];
const transactions = (): AdminTransaction[] => ['4200000','350000','900000','1280000','190000','350000','625000','230000'].map((minorUnits,i) => ({
  id:`DEMO-${1008-i}`, customerId:'C-001', destinationId:'D-001', minorUnits, date:`2026-12-0${8-i}`,
  status:i===1 || i===3 ? 'review' : 'settled', discrepancy:i===1 || i===3 ? '1000' : '0',
}));

/** Session-only application boundary. Never store raw identity fields, destinations or request payloads here. */
@Injectable()
export class AdminStore {
  private readonly customerData = signal<readonly AdminCustomer[]>(customers);
  private readonly destinationData = signal<readonly AdminDestination[]>(destinations);
  private readonly transactionData = signal<readonly AdminTransaction[]>(transactions());
  private readonly activityData = signal<readonly {kind:ActivityKind;at:string}[]>([]);
  readonly customers = this.customerData.asReadonly();
  readonly destinations = this.destinationData.asReadonly();
  readonly transactions = this.transactionData.asReadonly();
  readonly activity = this.activityData.asReadonly();
  readonly tracking = signal('');
  readonly epoch = signal(0);
  private event(kind:ActivityKind) { this.activityData.update(rows => [{kind,at:new Date().toISOString()}, ...rows].slice(0,100)); }
  addCustomer(label:string) {
    const id = `C-${this.customers().length+1}`;
    if (!label.trim()) throw Error('Missing sample alias');
    this.customerData.update(rows => [...rows,{id,label:label.trim().slice(0,64),verified:false}]); this.event('customer'); return id;
  }
  verifyCustomer(id:string) {
    if (!this.customers().some(c=>c.id===id && !c.verified)) return;
    this.customerData.update(rows => rows.map(c=>c.id===id?{...c,verified:true}:c)); this.event('verification');
  }
  saveDestination(label:string,masked:string,id?:string) {
    const tail=masked.match(/[0-9]{1,4}$/)?.[0];
    if (!label.trim() || !tail || (id && !this.destinations().some(d=>d.id===id))) throw Error('Invalid sample destination');
    const entry={id:id ?? `D-${this.destinations().length+1}`,label:label.trim().slice(0,64),masked:`•••• ${tail}`};
    this.destinationData.update(rows=> id ? rows.map(d=>d.id===id?entry:d) : [...rows,entry]); this.event('destination');
  }
  submitTransfer(customerId:string,destinationId:string,minorUnits:string) {
    if (!this.customers().some(c=>c.id===customerId && c.verified) || !this.destinations().some(d=>d.id===destinationId) || !/^[1-9][0-9]{0,59}$/.test(minorUnits)) throw Error('Invalid simulated transfer');
    const id=`DEMO-${1001+this.transactions().length}`;
    this.transactionData.update(rows=>[{id,customerId,destinationId,minorUnits,date:new Date().toISOString().slice(0,10),status:'settled',discrepancy:'0'},...rows]);
    this.tracking.set(id); this.event('transfer'); return id;
  }
  resolve(id:string) {
    if (!this.transactions().some(row=>row.id===id && row.status==='review')) return;
    this.transactionData.update(rows=>rows.map(row=>row.id===id?{...row,status:'settled',discrepancy:'0'}:row)); this.event('resolution');
  }
  reset() { this.customerData.set(customers); this.destinationData.set(destinations); this.transactionData.set(transactions()); this.tracking.set(''); this.activityData.set([]); this.event('reset'); this.epoch.update(n=>n+1); }
}
